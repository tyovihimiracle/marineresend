import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import https from 'https';
import crypto from 'crypto';
import querystring from 'querystring';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import QRCode from 'qrcode';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), 'marine_site-main', '.env') });
dotenv.config({ path: path.resolve(process.cwd(), 'marineresend-main', 'marine_site-main', '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const BASE_DIR = fs.existsSync(path.join(process.cwd(), 'marineresend-main', 'marine_site-main', 'index.html'))
  ? path.join(process.cwd(), 'marineresend-main', 'marine_site-main')
  : fs.existsSync(path.join(process.cwd(), 'marine_site-main', 'index.html'))
    ? path.join(process.cwd(), 'marine_site-main')
    : fs.existsSync(path.join(process.cwd(), 'marinaclone-main', 'verify-id-certificate.html'))
      ? path.join(process.cwd(), 'marinaclone-main')
      : process.cwd();

// Parse JSON and urlencoded request bodies
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY || '';

let cachedSupabase: SupabaseClient | null = null;
function getSupabase(): SupabaseClient | null {
  const url = (process.env.SUPABASE_URL || '').trim();
  const key = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !key) return null;
  if (!cachedSupabase) {
    cachedSupabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cachedSupabase;
}

function supabaseNotConfiguredError() {
  return {
    status: 503,
    data: {
      message: 'Supabase database is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Secrets / .env and run supabase_schema.sql.',
    },
  };
}

function resolveOfficerPhotoUrl(candidates: Array<unknown>, serialNumber?: string): string {
  const officerDir = path.join(BASE_DIR, 'officer_image');
  for (const raw of candidates) {
    const val = String(raw || '').trim();
    if (!val || val === '--' || val === '-' || /\/officer_image\/adamu\.png$/i.test(val)) continue;
    if (val.startsWith('/officer_image/')) {
      const relFile = val.replace(/^\/officer_image\//, '').split('?')[0];
      if (relFile && fs.existsSync(path.join(officerDir, relFile))) {
        return val;
      }
      continue;
    }
    return val;
  }
  const cleanSerial = String(serialNumber || '').trim();
  if (cleanSerial) {
    for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
      const candidateFile = cleanSerial + ext;
      if (fs.existsSync(path.join(officerDir, candidateFile))) {
        return `/officer_image/${candidateFile}`;
      }
    }
  }
  return '';
}

function escapeEmailHtml(input: string): string {
  return String(input || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isMailConfigured(): boolean {
  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  return Boolean(resendKey);
}

function resolveSafeAppBaseUrl(req?: Request): string {
  const envUrl = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl;
  }
  if (req) {
    const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === 'http' ? 'http' : 'https';
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim();
    if (/^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(rawHost)) {
      return `${proto}://${rawHost}`;
    }
  }
  return '';
}

const DEFAULT_CUSTOM_DOMAIN = 'online-appointmentmarinagov.ph';
const DEFAULT_CUSTOM_RESEND_FROM = `MARINA MISMO Portal <noreply@${DEFAULT_CUSTOM_DOMAIN}>`;
const SANDBOX_RESEND_FROM = 'MARINA MISMO Portal <onboarding@resend.dev>';

function resolveResendSenderCandidates(): string[] {
  const rawFrom = String(process.env.RESEND_FROM || process.env.SMTP_FROM || '').trim();
  const extractEmailDomain = (addr: string): string => {
    const match = addr.match(/<([^>]+)>/) || [null, addr];
    const clean = String(match[1] || addr).trim().toLowerCase();
    const at = clean.lastIndexOf('@');
    return at !== -1 ? clean.slice(at + 1) : '';
  };
  const unverifiedPublicDomains = new Set([
    'gmail.com',
    'googlemail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
    'live.com',
    'icloud.com',
    'aol.com',
    'proton.me',
    'protonmail.com',
  ]);

  const candidates: string[] = [];
  const rawDomain = extractEmailDomain(rawFrom);
  if (rawFrom && rawDomain && !unverifiedPublicDomains.has(rawDomain) && rawDomain !== 'resend.dev') {
    candidates.push(rawFrom);
  }
  if (!candidates.includes(DEFAULT_CUSTOM_RESEND_FROM)) {
    candidates.push(DEFAULT_CUSTOM_RESEND_FROM);
  }
  if (!candidates.includes(SANDBOX_RESEND_FROM)) {
    candidates.push(SANDBOX_RESEND_FROM);
  }
  return candidates;
}

async function fetchResendDomainSummary(resendKey: string): Promise<{
  verifiedDomains: string[];
  customDomainStatus: string;
  customDomainName: string;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const resp = await fetch('https://api.resend.com/domains', {
      method: 'GET',
      headers: { Authorization: `Bearer ${resendKey}` },
      signal: controller.signal,
    });
    if (!resp.ok) {
      return { verifiedDomains: [], customDomainStatus: '', customDomainName: '' };
    }
    const json = (await resp.json().catch(() => ({}))) as { data?: Array<{ name?: string; status?: string }> };
    const list = Array.isArray(json?.data) ? json.data : [];
    const verifiedDomains: string[] = [];
    let customDomainStatus = '';
    let customDomainName = '';

    for (const d of list) {
      const name = String(d?.name || '').trim().toLowerCase();
      const status = String(d?.status || '').trim().toLowerCase();
      if (!name) continue;
      if (status === 'verified') {
        verifiedDomains.push(name);
      }
      if (name === DEFAULT_CUSTOM_DOMAIN || name.endsWith(`.${DEFAULT_CUSTOM_DOMAIN}`)) {
        if (!customDomainName || status === 'verified') {
          customDomainName = name;
          customDomainStatus = status;
        }
      }
    }
    verifiedDomains.sort((a, b) => {
      const aMatch = a === DEFAULT_CUSTOM_DOMAIN || a.endsWith(`.${DEFAULT_CUSTOM_DOMAIN}`) ? 0 : 1;
      const bMatch = b === DEFAULT_CUSTOM_DOMAIN || b.endsWith(`.${DEFAULT_CUSTOM_DOMAIN}`) ? 0 : 1;
      return aMatch - bMatch;
    });
    return { verifiedDomains, customDomainStatus, customDomainName };
  } catch {
    return { verifiedDomains: [], customDomainStatus: '', customDomainName: '' };
  } finally {
    clearTimeout(timer);
  }
}

async function sendWelcomeEmail(params: {
  to: string;
  firstName: string;
  lastName: string;
  srn: string;
  event?: 'register' | 'signin';
  activationUrl?: string;
  baseUrl?: string;
}): Promise<{ sent: boolean; provider?: string; reason?: string; to: string }> {
  const to = String(params.to || '').trim();
  if (!to || !to.includes('@')) {
    return { sent: false, reason: 'invalid_email', to };
  }
  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  if (!resendKey) {
    return { sent: false, reason: 'resend_not_configured', to };
  }

  const eventType = params.event === 'signin' ? 'signin' : 'register';
  const fullName = `${params.firstName || ''} ${params.lastName || ''}`.trim() || 'Seafarer';
  const safeName = escapeEmailHtml(fullName);
  const safeEmail = escapeEmailHtml(to);
  const safeSrn = escapeEmailHtml(params.srn || '');
  const appUrl = String(params.baseUrl || resolveSafeAppBaseUrl()).trim();
  const activationUrl = String(params.activationUrl || '').trim();
  const ctaUrl = eventType === 'register' && activationUrl ? activationUrl : appUrl;
  const ctaLabel =
    eventType === 'register' && activationUrl
      ? 'Activate My Account'
      : 'Open MARINA MISMO Portal';
  const signInTime = new Date().toLocaleString('en-US', {
    timeZone: 'Asia/Manila',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  const subject = 'Welcome to MARINA MISMO Portal';

  const introText =
    eventType === 'signin'
      ? `Welcome back to the MARINA Maritime Industry Authority (MISMO) Online Portal. You signed in on ${signInTime} (PHT).`
      : 'Welcome to the MARINA Maritime Industry Authority (MISMO) Online Portal. You have successfully registered in our system. Please click the button below to activate your account before signing in.';

  const textBody = [
    `Dear ${fullName},`,
    '',
    introText,
    '',
    params.srn ? `Seafarer Registration Number (SRN): ${params.srn}` : '',
    `Registered Email: ${to}`,
    '',
    'You may review your personal information, certificates, medical and sea service records, and submit transactions inside the portal.',
    ctaUrl ? `${ctaLabel}: ${ctaUrl}` : '',
    '',
    'This is an automated welcome message from MARINA MISMO.',
  ].filter(Boolean).join('\n');

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #dee2e6; border-radius: 6px; overflow: hidden; background: #ffffff;">
      <div style="background: #007bff; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px; font-weight: 700;">MARINA Maritime Industry Authority</h2>
        <div style="font-size: 12px; opacity: 0.9; margin-top: 4px;">MISMO Seafarer Online Portal</div>
      </div>
      <div style="padding: 24px; color: #2c3e50; font-size: 14px; line-height: 1.6;">
        <p style="margin-top: 0;">Dear <strong>${safeName}</strong>,</p>
        <p>${escapeEmailHtml(introText)}</p>
        <div style="background: #f8f9fa; border: 1px solid #e2e6ea; border-radius: 4px; padding: 14px 16px; margin: 16px 0;">
          ${safeSrn ? `<div><strong>Seafarer Registration Number (SRN):</strong> <span style="color: #007bff;">${safeSrn}</span></div>` : ''}
          <div style="margin-top: ${safeSrn ? '6px' : '0'};"><strong>Registered Email:</strong> ${safeEmail}</div>
        </div>
        <p>You may review your personal information, certificates, medical and sea service records, and submit transactions inside the portal.</p>
        ${ctaUrl ? `<p style="margin: 20px 0 12px;"><a href="${escapeEmailHtml(ctaUrl)}" style="display: inline-block; background: #007bff; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 4px; font-weight: 700; font-size: 13px;">${escapeEmailHtml(ctaLabel)}</a></p>` : ''}
        <p style="margin-bottom: 0; color: #6c757d; font-size: 12px;">This is an automated welcome message from MARINA MISMO.</p>
      </div>
    </div>
  `;

  const senderCandidates = resolveResendSenderCandidates().filter((s) => s !== SANDBOX_RESEND_FROM);

  const postToResend = async (sender: string) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: sender,
          to: [to],
          subject,
          text: textBody,
          html: htmlBody,
        }),
        signal: controller.signal,
      });
      const errText = resp.ok ? '' : await resp.text().catch(() => '');
      return { ok: resp.ok, status: resp.status, errText };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let result: { ok: boolean; status: number; errText: string } = { ok: false, status: 0, errText: '' };
    let domainRejectionMessage = '';
    for (const candidate of senderCandidates) {
      result = await postToResend(candidate);
      if (result.ok) {
        return { sent: true, provider: 'resend', to };
      }
      if (result.status === 403 && result.errText.toLowerCase().includes('domain is not verified')) {
        domainRejectionMessage = result.errText;
      }
    }

    // Check Resend account for any verified domain (including subdomains like mail.online-appointmentmarinagov.ph)
    const domainSummary = await fetchResendDomainSummary(resendKey);
    for (const verifiedDom of domainSummary.verifiedDomains) {
      const dynamicFrom = `MARINA MISMO Portal <noreply@${verifiedDom}>`;
      if (!senderCandidates.includes(dynamicFrom)) {
        result = await postToResend(dynamicFrom);
        if (result.ok) {
          return { sent: true, provider: 'resend', to };
        }
      }
    }

    // Fallback to sandbox sender only after custom/verified domains were tried
    result = await postToResend(SANDBOX_RESEND_FROM);
    if (result.ok) {
      return { sent: true, provider: 'resend', to };
    }

    if (result.status === 403 && result.errText.includes('testing emails to your own email address')) {
      const ownerMatch = result.errText.match(/\(([^)@\s]+@[^)\s]+)\)/);
      const sandboxOwnerEmail = ownerMatch ? ownerMatch[1] : '';
      const targetDomain = domainSummary.customDomainName || DEFAULT_CUSTOM_DOMAIN;
      const domainStatus = domainSummary.customDomainStatus || 'not_verified';
      console.log(
        `[Welcome email skipped - Resend sandbox] Domain ${targetDomain} status="${domainStatus}" at resend.com/domains; cannot send to ${to}` +
          (sandboxOwnerEmail ? ` (sandbox allows ${sandboxOwnerEmail})` : '')
      );
      return {
        sent: false,
        provider: 'resend',
        reason: 'resend_sandbox_recipient_unverified',
        to,
        domainName: targetDomain,
        domainStatus,
        ...(sandboxOwnerEmail ? { sandboxOwnerEmail } : {}),
        ...(domainRejectionMessage ? { detail: domainRejectionMessage } : {}),
      } as {
        sent: boolean;
        provider?: string;
        reason?: string;
        to: string;
        domainName?: string;
        domainStatus?: string;
        sandboxOwnerEmail?: string;
        detail?: string;
      };
    }
    console.warn('[Welcome email Resend warning]', result.status, result.errText);
    return { sent: false, provider: 'resend', reason: `resend_http_${result.status}`, to };
  } catch (err: any) {
    console.warn('[Welcome email Resend error]', err?.message || err);
    return { sent: false, provider: 'resend', reason: 'resend_request_failed', to };
  }
}

function normalizeServiceRecordPayload(raw: Record<string, any>): Record<string, any> {
  const src = raw && typeof raw === 'object' ? { ...raw } : {};
  const engagement = String(src.engagement_date_place || src.embarkation_date || '').trim();
  const discharge = String(src.discharge_date_place || src.disembarkation_date || '').trim();
  return {
    ...src,
    vessel_name: String(src.vessel_name || '').trim(),
    gross_tonnage: String(src.gross_tonnage || '').trim(),
    vessel_type: String(src.vessel_type || src.type_of_vessel || '').trim(),
    imo_no: String(src.imo_no || '').trim(),
    engagement_date_place: engagement,
    discharge_date_place: discharge,
    embarkation_date: String(src.embarkation_date || engagement).trim(),
    disembarkation_date: String(src.disembarkation_date || discharge).trim(),
    position: String(src.position || src.grade_rank || '').trim(),
    voyage_description: String(src.voyage_description || '').trim(),
    company_name: String(src.company_name || src.name_of_company || '').trim(),
    remark: String(src.remark || src.remarks || '').trim(),
  };
}

// Helper to normalize verification type
function normalizeVerificationType(value?: string): string {
  const normalized = String(value || '').trim().toLowerCase();
  const aliases: Record<string, string> = {
    sirb: 'sirb',
    sirbnumber: 'sirb',
    'sirb-no': 'sirb',
    sirb_number: 'sirb',
    srn: 'id',
    id: 'id',
    identification: 'id',
    identificationcard: 'id',
    certificate: 'certificate',
    cert: 'certificate',
    certification: 'certificate',
    serial_number: 'certificate',
    certificate_number: 'certificate',
    legal: 'certificate',
  };
  return aliases[normalized] || normalized || 'certificate';
}

// Normalization helpers for Supabase certificate records

function extractLimitations(doc: Record<string, any>): string[] {
  if (!doc || typeof doc !== 'object') return [];

  let raw: any = undefined;
  for (const [key, val] of Object.entries(doc)) {
    const k = key.toLowerCase().replace(/[-_\s]+/g, '');
    if (
      k === 'limitations' ||
      k === 'limitation' ||
      k === 'restrictions' ||
      k === 'restriction' ||
      k === 'limits' ||
      k === 'limit' ||
      k === 'limitationremarks'
    ) {
      if (val !== undefined && val !== null && val !== '') {
        raw = val;
        break;
      }
    }
  }

  if (raw === undefined || raw === null) {
    return [];
  }

  if (Array.isArray(raw)) {
    return raw
      .map((item) => String(item ?? '').trim())
      .filter((item) => item.length > 0);
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];

    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed
            .map((item) => String(item ?? '').trim())
            .filter((item) => item.length > 0);
        }
      } catch (_) {}
    }

    if (trimmed.includes('\n')) {
      return trimmed
        .split('\n')
        .map((s) => s.trim().replace(/^[-*•\d.]+\s*/, ''))
        .filter((s) => s.length > 0);
    }

    if (trimmed.includes(';')) {
      return trimmed
        .split(';')
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    }

    return [trimmed];
  }

  if (typeof raw === 'object') {
    const values = Object.values(raw)
      .map((item) => String(item ?? '').trim())
      .filter((item) => item.length > 0);
    if (values.length > 0) return values;
  }

  const str = String(raw).trim();
  return str ? [str] : [];
}

function isMeaningfulValue(val: any): boolean {
  if (val === undefined || val === null) return false;
  if (typeof val === 'string') {
    const t = val.trim();
    if (!t) return false;
    const lower = t.toLowerCase();
    if (lower === '-' || lower === '--' || lower === '---' || lower === 'n/a' || lower === 'none' || lower === 'null' || lower === 'undefined') {
      return false;
    }
    return true;
  }
  if (Array.isArray(val)) {
    return val.length > 0 && val.some(isMeaningfulValue);
  }
  if (typeof val === 'object') {
    return Object.values(val).some(isMeaningfulValue);
  }
  return true;
}

function formatValueToString(raw: any): string {
  if (!isMeaningfulValue(raw)) return '';

  if (Array.isArray(raw)) {
    const items = raw
      .map((item) => {
        if (typeof item === 'object' && item !== null) {
          return item.name || item.title || item.value || item.function || item.function_name || JSON.stringify(item);
        }
        return String(item ?? '').trim();
      })
      .filter(isMeaningfulValue);
    return items.join(', ');
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          const items = parsed.map((item) => String(item ?? '').trim()).filter(isMeaningfulValue);
          if (items.length > 0) return items.join(', ');
        }
      } catch (_) {}
    }
    return trimmed;
  }

  if (typeof raw === 'object') {
    if (raw.name) return String(raw.name).trim();
    if (raw.title) return String(raw.title).trim();
    if (raw.value) return String(raw.value).trim();
    if (raw.function) return String(raw.function).trim();
    const values = Object.values(raw).map((item) => String(item ?? '').trim()).filter(isMeaningfulValue);
    if (values.length > 0) return values.join(', ');
  }

  return String(raw).trim();
}

function isValidFunctionValue(val: any): boolean {
  if (!isMeaningfulValue(val)) return false;
  const str = formatValueToString(val).trim().toLowerCase();
  if (!str) return false;
  if (
    str === 'certificate of competency' ||
    str === 'certificate of proficiency' ||
    str === 'certificate' ||
    str === 'cert' ||
    str === 'cop/coc/coe' ||
    str === 'certificate of pending orders' ||
    str.startsWith('certificate of ')
  ) {
    return false;
  }
  return true;
}

function normalizeFunctionArray(raw: any): string[] {
  if (raw === undefined || raw === null) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (typeof item === 'object' && item !== null) {
          return String(item.name || item.title || item.value || item.function || item.function_name || '').trim();
        }
        return String(item ?? '').trim().replace(/^[•●▪]\s*/, '');
      })
      .filter((item) => item.length > 0 && item !== '--');
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed || trimmed === '--') return [];
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return normalizeFunctionArray(parsed);
      } catch (_) {}
    }
    if (trimmed.includes('\n')) {
      return trimmed
        .split(/\r?\n/)
        .map((s) => s.trim().replace(/^(?:[•●▪\-*]\s+)/, ''))
        .filter((s) => s.length > 0 && s !== '--');
    }
    if (trimmed.includes(';')) {
      return trimmed
        .split(';')
        .map((s) => s.trim().replace(/^(?:[•●▪\-*]\s+)/, ''))
        .filter((s) => s.length > 0 && s !== '--');
    }
    return [trimmed];
  }
  const str = String(raw).trim();
  return str && str !== '--' ? [str] : [];
}

function extractFunctions(doc: Record<string, any>): string[] {
  if (!doc || typeof doc !== 'object') return [];
  const rawList = [
    doc.functions,
    doc.Functions,
    doc.FUNCTIONS,
    doc.function_name,
    doc.functionName,
    doc.function,
    doc.Function,
    doc.FUNCTION,
    doc.job_function,
    doc.jobFunction,
    doc.operational_function,
    doc['Function / Certificate Title'],
    doc['Function/Certificate Title'],
    doc['function_or_certificate_title'],
    doc.func,
    doc.cert_function,
    doc.certificate_function,
    doc.function_desc,
    doc.function_description,
    doc.duties,
    doc.duty,
    doc.role,
  ];
  for (const val of rawList) {
    const parsed = normalizeFunctionArray(val).filter(isValidFunctionValue);
    if (parsed.length > 0) return parsed;
  }
  const fallback = extractFunction(doc);
  if (fallback && isValidFunctionValue(fallback)) {
    return normalizeFunctionArray(fallback).filter(isValidFunctionValue);
  }
  return [];
}

function extractFunction(doc: Record<string, any>): string {
  if (!doc || typeof doc !== 'object') return '';

  // 1. Direct property fallbacks for function
  const functionDirectFallbacks = [
    doc.function,
    doc.Function,
    doc.FUNCTION,
    doc.job_function,
    doc.jobFunction,
    doc.operational_function,
    doc.functions,
    doc.Functions,
    doc['Function / Certificate Title'],
    doc['Function/Certificate Title'],
    doc['function_or_certificate_title'],
    doc.func,
    doc.cert_function,
    doc.certificate_function,
    doc.function_name,
    doc.functionName,
    doc.function_desc,
    doc.function_description,
    doc.duties,
    doc.duty,
    doc.role,
    doc.rank,
    doc.position,
  ];
  for (const val of functionDirectFallbacks) {
    if (isValidFunctionValue(val)) {
      return formatValueToString(val);
    }
  }

  // 2. Candidate search: function-specific keys
  for (const [key, val] of Object.entries(doc)) {
    if (!isValidFunctionValue(val)) continue;
    const k = key.toLowerCase().replace(/[-_\s:()\/]+/g, '');
    if (
      k === 'function' ||
      k === 'functions' ||
      k === 'func' ||
      k === 'jobfunction' ||
      k === 'certfunction' ||
      k === 'certificatefunction' ||
      k === 'seafarerfunction' ||
      k === 'functionname' ||
      k === 'functiontitle' ||
      k === 'functiondesc' ||
      k === 'functiondescription' ||
      k === 'functionlevel' ||
      k === 'operationalfunction' ||
      k === 'functionorcertificatetitle' ||
      k === 'functioncertificatetitle' ||
      k === 'functioncertificate' ||
      k === 'duties' ||
      k === 'duty' ||
      k === 'role' ||
      k === 'rank' ||
      k === 'position'
    ) {
      return formatValueToString(val);
    }
  }

  // 3. Fallback to Course Title / Qualification (never certificate type)
  for (const [key, val] of Object.entries(doc)) {
    if (!isValidFunctionValue(val)) continue;
    const k = key.toLowerCase().replace(/[-_\s:()\/]+/g, '');
    if (
      k === 'coursetitle' ||
      k === 'course' ||
      k === 'trainingtitle' ||
      k === 'competency' ||
      k === 'proficiency' ||
      k === 'qualification' ||
      k === 'qualificationtitle'
    ) {
      return formatValueToString(val);
    }
  }

  return '';
}

function extractCertificateTitle(doc: Record<string, any>): string {
  if (!doc || typeof doc !== 'object') return '';

  // 1. Direct specific certificate title keys FIRST
  const titleDirectFallbacks = [
    doc.title_of_certificate,
    doc.titleOfCertificate,
    doc['Title of Certificate'],
    doc.certificate_title,
    doc.certificateTitle,
    doc.CertificateTitle,
    doc.CERTIFICATE_TITLE,
    doc['Certificate Title'],
    doc.title,
    doc.Title,
    doc.TITLE,
    doc.cert_title,
    doc.certTitle,
    doc.course_title,
    doc.courseTitle,
    doc.course,
    doc.training_title,
    doc.certificate_name,
    doc.certificateName,
    doc.cert_name,
    doc.document_title,
    doc.doctitle,
  ];
  for (const val of titleDirectFallbacks) {
    if (isMeaningfulValue(val)) {
      return formatValueToString(val);
    }
  }

  // 2. Scan keys for title/course/name without certificate_type
  for (const [key, val] of Object.entries(doc)) {
    if (!isMeaningfulValue(val)) continue;
    const k = key.toLowerCase().replace(/[-_\s:()\/]+/g, '');
    if (
      k === 'titleofcertificate' ||
      k === 'certificatetitle' ||
      k === 'certtitle' ||
      k === 'title' ||
      k === 'coursetitle' ||
      k === 'course' ||
      k === 'trainingtitle' ||
      k === 'certificatename' ||
      k === 'certname' ||
      k === 'documenttitle' ||
      k === 'doctitle' ||
      k === 'competency' ||
      k === 'proficiency' ||
      k === 'qualification' ||
      k === 'qualificationtitle'
    ) {
      return formatValueToString(val);
    }
  }

  // 3. Fallback to certificate_type only if specific title is absent
  if (isMeaningfulValue(doc.certificate_type || doc.certificateType)) {
    return formatValueToString(doc.certificate_type || doc.certificateType);
  }

  return '';
}

function extractLevel(doc: Record<string, any>): string {
  if (!doc || typeof doc !== 'object') return '';
  for (const [key, val] of Object.entries(doc)) {
    if (val === undefined || val === null || val === '') continue;
    const k = key.toLowerCase().replace(/[-_\s:()]+/g, '');
    if (
      k === 'level' ||
      k === 'levelofresponsibility' ||
      k === 'responsibilitylevel' ||
      k === 'responsibility'
    ) {
      return String(val).trim();
    }
  }
  return String(doc.level_of_responsibility || doc['Level of Responsibility'] || doc.level || doc.Level || '').trim();
}

function extractRegulation(doc: Record<string, any>): string {
  if (!doc || typeof doc !== 'object') return '';
  for (const [key, val] of Object.entries(doc)) {
    if (val === undefined || val === null || val === '') continue;
    const k = key.toLowerCase().replace(/[-_\s:()]+/g, '');
    if (
      k === 'regulationno' ||
      k === 'regulationnumber' ||
      k === 'regulation' ||
      k === 'regno' ||
      k === 'reg'
    ) {
      return String(val).trim();
    }
  }
  return String(doc.regulation_no || doc['Regulation No.'] || doc.regulation || doc.regulation_number || doc.Regulation || '').trim();
}

function normalizeCapacityArray(raw: any): string[] {
  if (raw === undefined || raw === null) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((item) => String(item ?? '').trim().replace(/^[•●▪]\s*/, ''))
      .filter((item) => item.length > 0 && item !== '--');
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed || trimmed === '--') return [];
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return normalizeCapacityArray(parsed);
      } catch (_) {}
    }
    if (trimmed.includes('\n')) {
      return trimmed
        .split(/\r?\n/)
        .map((s) => s.trim().replace(/^(?:[•●▪\-*]\s+)/, ''))
        .filter((s) => s.length > 0 && s !== '--');
    }
    if (trimmed.includes(';')) {
      return trimmed
        .split(';')
        .map((s) => s.trim().replace(/^(?:[•●▪\-*]\s+)/, ''))
        .filter((s) => s.length > 0 && s !== '--');
    }
    return [trimmed];
  }
  const str = String(raw).trim();
  return str && str !== '--' ? [str] : [];
}

function extractCapacities(doc: Record<string, any>): string[] {
  if (!doc || typeof doc !== 'object') return [];
  const rawArr = doc.capacities ?? doc.Capacities ?? doc.CAPACITIES;
  if (rawArr !== undefined && rawArr !== null) {
    const parsed = normalizeCapacityArray(rawArr);
    if (parsed.length > 0) return parsed;
  }
  for (const [key, val] of Object.entries(doc)) {
    if (val === undefined || val === null || val === '') continue;
    const k = key.toLowerCase().replace(/[-_\s:()]+/g, '');
    if (k === 'capacities' || k === 'capacity' || k === 'rank' || k === 'position') {
      const parsed = normalizeCapacityArray(val);
      if (parsed.length > 0) return parsed;
    }
  }
  return normalizeCapacityArray(doc.capacity || doc.Capacity || doc.CAPACITY || '');
}

function extractCapacity(doc: Record<string, any>): string {
  const list = extractCapacities(doc);
  if (list.length > 0) return list.join('\n');
  return '';
}

const SITE_QR_ORIGIN = 'https://online-appointmentmarinagov.ph';
const SITE_QR_PATH = '/verify-id-certificate';

function buildSiteCertificateQrUrl(serialNumber: string): string {
  const clean = String(serialNumber || '').trim();
  if (!clean) return '';
  return `${SITE_QR_ORIGIN}${SITE_QR_PATH}?https/serial_number=${encodeURIComponent(clean)}`;
}

function parseStrictSiteCertificateQrUrl(rawInput: string): {
  valid: boolean;
  serialNumber: string;
  normalizedUrl: string;
} {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed || trimmed.length > 512) {
    return { valid: false, serialNumber: '', normalizedUrl: '' };
  }
  if (!/^https:\/\//i.test(trimmed)) {
    return { valid: false, serialNumber: '', normalizedUrl: '' };
  }
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'https:') {
      return { valid: false, serialNumber: '', normalizedUrl: '' };
    }
    if (url.hostname.toLowerCase() !== 'online-appointmentmarinagov.ph' || url.port) {
      return { valid: false, serialNumber: '', normalizedUrl: '' };
    }
    const cleanPath = url.pathname.replace(/\/+$/, '').toLowerCase();
    if (cleanPath !== '/verify-id-certificate') {
      return { valid: false, serialNumber: '', normalizedUrl: '' };
    }
    const keys = Array.from(url.searchParams.keys());
    if (keys.length !== 1 || keys[0] !== 'https/serial_number') {
      return { valid: false, serialNumber: '', normalizedUrl: '' };
    }
    const serial = String(url.searchParams.get('https/serial_number') || '').trim();
    if (!serial || serial.length > 128 || /[\s\r\n\t]/.test(serial)) {
      return { valid: false, serialNumber: '', normalizedUrl: '' };
    }
    return {
      valid: true,
      serialNumber: serial,
      normalizedUrl: buildSiteCertificateQrUrl(serial),
    };
  } catch {
    return { valid: false, serialNumber: '', normalizedUrl: '' };
  }
}

async function generateCertificateQrAssets(serialNumber: string): Promise<{
  qr_url: string;
  qr_data_url: string;
}> {
  const qrUrl = buildSiteCertificateQrUrl(serialNumber);
  if (!qrUrl) return { qr_url: '', qr_data_url: '' };
  try {
    const qrDataUrl = await QRCode.toDataURL(qrUrl, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#0f172a', light: '#ffffff' },
    });
    return { qr_url: qrUrl, qr_data_url: qrDataUrl };
  } catch {
    return { qr_url: qrUrl, qr_data_url: '' };
  }
}

async function fetchFromSupabase(identifier: string, _verificationType?: string): Promise<any | null> {
  const clean = identifier.trim().toUpperCase();
  if (!clean) return null;

  const supabase = getSupabase();
  if (!supabase) return null;

  const { data: rows, error } = await supabase
    .from('certificates')
    .select('*')
    .limit(500);

  const sClean = clean.replace(/[-\s]/g, '');

  if (!error && Array.isArray(rows)) {
    for (const row of rows) {
      const s1 = String(row.serial_number || '').trim().toUpperCase();
      const s2 = String(row.certificate_no || '').trim().toUpperCase();
      const s3 = String(row.certificate_number || '').trim().toUpperCase();
      if (
        s1 === clean || s2 === clean || s3 === clean ||
        (s1 && s1.replace(/[-\s]/g, '') === sClean) ||
        (s2 && s2.replace(/[-\s]/g, '') === sClean) ||
        (s3 && s3.replace(/[-\s]/g, '') === sClean)
      ) {
        return {
          ...row,
          function: row.function_name || row.function || '',
          functions: extractFunctions(row),
          capacities: extractCapacities(row),
          qr_code: buildSiteCertificateQrUrl(row.serial_number || row.certificate_no || clean),
        };
      }
    }
  } else if (error) {
    console.error('[Supabase certificates query error]', error.message);
  }

  // Fallback to per-user certificate records stored in user_records
  const { data: userCertRows, error: recErr } = await supabase
    .from('user_records')
    .select('id, user_id, payload, created_at, updated_at')
    .eq('record_type', 'certificate')
    .limit(500);

  if (recErr) {
    console.error('[Supabase user_records certificates query error]', recErr.message);
    return null;
  }

  for (const rec of userCertRows || []) {
    const p = (rec.payload && typeof rec.payload === 'object' ? rec.payload : {}) as Record<string, any>;
    const s1 = String(p.serial_no || p.serial_number || '').trim().toUpperCase();
    const s2 = String(p.certificate_no || p.certificate_number || '').trim().toUpperCase();
    if (
      s1 === clean || s2 === clean ||
      (s1 && s1.replace(/[-\s]/g, '') === sClean) ||
      (s2 && s2.replace(/[-\s]/g, '') === sClean)
    ) {
      const { data: owner } = await supabase
        .from('users')
        .select('first_name, middle_name, last_name, suffix, photo, rank_coc_name, rank_name')
        .eq('id', rec.user_id)
        .maybeSingle();

      const fullName = owner
        ? [owner.first_name, owner.middle_name, owner.last_name, owner.suffix].filter(Boolean).join(' ').trim()
        : String(p.holder_name || 'Seafarer').trim();
      const serialVal = String(p.serial_no || p.serial_number || p.certificate_no || clean).trim();
      const certNoVal = String(p.certificate_no || p.certificate_number || serialVal).trim();
      const certTitle = String(p.name || p.title_of_certificate || p.type || 'Certificate').trim();
      const ownerPhoto = resolveOfficerPhotoUrl([owner?.photo, p.photo, p.image_url, p.document_url], serialVal);
      const limArr = extractLimitations(p);
      const capArr = extractCapacities({
        capacities: p.capacities,
        capacity: p.capacity || owner?.rank_coc_name || owner?.rank_name || '',
      });
      const fnArr = extractFunctions({
        functions: p.functions,
        function_name: p.function_name,
        function: p.function,
      });
      const resolvedFnStr = fnArr.length > 0 ? fnArr.join('\n') : certTitle;
      const resolvedFnList = fnArr.length > 0 ? fnArr : (certTitle ? [certTitle] : []);

      return {
        id: rec.id,
        serial_number: serialVal,
        certificate_no: certNoVal,
        certificate_number: certNoVal,
        full_name: fullName || 'Seafarer',
        first_name: owner?.first_name || fullName.split(/\s+/)[0] || '',
        middle_name: owner?.middle_name || '',
        last_name: owner?.last_name || '',
        certificate_type: String(p.type || 'COC').trim(),
        title_of_certificate: certTitle,
        function_name: resolvedFnStr,
        function: resolvedFnStr,
        functions: resolvedFnList,
        level_of_responsibility: String(p.level_of_responsibility || 'Operational').trim(),
        regulation_no: String(p.regulation_no || '--').trim(),
        capacity: capArr.length > 0 ? capArr.join('\n') : '--',
        capacities: capArr,
        status: String(p.status || p.bucket_status || 'VALID').trim().toUpperCase(),
        issue_date: String(p.date_issued || '').trim(),
        expiry_date: String(p.date_expired || '').trim(),
        revalidation_date: '--',
        limitations: limArr,
        remarks: String(p.action || 'Verified MARINA MISMO Record').trim(),
        document_url: ownerPhoto,
        image_url: ownerPhoto,
        photo: ownerPhoto,
        qr_code: buildSiteCertificateQrUrl(serialVal),
      };
    }
  }

  return null;
}

function loadLocalDocuments(): any[] {
  const jsonPaths = [
    path.join(BASE_DIR, 'documents.json'),
    path.join(process.cwd(), 'documents.json'),
    path.join(process.cwd(), 'marine_site-main', 'documents.json'),
  ];
  for (const p of jsonPaths) {
    if (fs.existsSync(p)) {
      try {
        const raw = fs.readFileSync(p, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch (_) {}
    }
  }
  return [];
}

async function findDocumentAsync(serialNumber: string, verificationType?: string): Promise<any | null> {
  const normalized = String(serialNumber || '').trim().toUpperCase();
  if (!normalized) return null;

  // 1. Retrieve from Supabase PostgreSQL DB
  const fromDb = await fetchFromSupabase(normalized, verificationType);
  if (fromDb) return fromDb;

  // 2. Fallback to local documents.json if present
  const localDocs = loadLocalDocuments();
  for (const doc of localDocs) {
    const s1 = String(doc.serial_number || '').trim().toUpperCase();
    const s2 = String(doc.certificate_no || doc.certificate_number || '').trim().toUpperCase();
    const s3 = String(doc.srn || doc.id_number || '').trim().toUpperCase();
    const s4 = String(doc.sirb_no || doc.sirb_number || '').trim().toUpperCase();
    if (s1 === normalized || s2 === normalized || s3 === normalized || s4 === normalized) {
      return doc;
    }
  }

  return null;
}

async function buildCertificatePayloadAsync(serialNumber: string, verificationType?: string) {
  const selectedType = normalizeVerificationType(verificationType);

  if (selectedType === 'id') {
    return {
      status: 404,
      ok: false,
      data: {},
      message: 'Invalid SRN',
      error: 'Invalid SRN',
    };
  }

  if (selectedType === 'sirb') {
    return {
      status: 404,
      ok: false,
      data: {},
      message: 'SIRB not found',
      error: 'SIRB not found',
    };
  }

  const doc = await findDocumentAsync(serialNumber, selectedType);

  if (doc) {
    const fullName = doc.full_name || doc.name || 'Unknown';
    const parts = fullName.split(/\s+/).filter(Boolean);
    const firstName = doc.first_name || parts[0] || 'Unknown';
    const lastName = doc.last_name || (parts.length > 1 ? parts[parts.length - 1] : '');
    const middleName = doc.middle_name || (parts.length > 2 ? parts.slice(1, -1).join(' ') : '');

    const limitations = extractLimitations(doc);
    const capacities = extractCapacities(doc);
    const rawCapacity = capacities.length > 0 ? capacities.join('\n') : (extractCapacity(doc) || doc.capacity || doc.Capacity || doc.CAPACITY || '');
    const extractedFnList = extractFunctions(doc);
    const rawFunction = extractedFnList.length > 0 ? extractedFnList.join('\n') : extractFunction(doc);
    const rawTitle = extractCertificateTitle(doc);
    const rawLevel = extractLevel(doc) || doc.level_of_responsibility || doc['Level of Responsibility'] || doc.level || doc.Level || '';
    const rawReg = extractRegulation(doc) || doc.regulation_no || doc['Regulation No.'] || doc.regulation || doc.regulation_number || doc.Regulation || '';

    const rawCertType = doc.certificate_type || doc.certificateType || 'Certificate of Competency';

    // If either function or certificate title is present, ensure both are populated and not left as a dash
    const resolvedFunctions = extractedFnList.length > 0
      ? extractedFnList
      : (isValidFunctionValue(rawFunction)
        ? normalizeFunctionArray(rawFunction).filter(isValidFunctionValue)
        : (isValidFunctionValue(rawTitle) ? [rawTitle] : []));
    const resolvedFunction = resolvedFunctions.length > 0
      ? resolvedFunctions.join('\n')
      : (isValidFunctionValue(rawFunction) ? rawFunction : (isValidFunctionValue(rawTitle) ? rawTitle : ''));
    const resolvedTitle = isMeaningfulValue(rawTitle)
      ? rawTitle
      : (resolvedFunctions.length === 1 ? resolvedFunctions[0] : (isValidFunctionValue(rawFunction) ? rawFunction : rawCertType));

    const recordData = {
      serial_number: String(doc.serial_number || doc.certificate_no || doc.certificate_number || serialNumber),
      certificate_no: String(doc.certificate_no || doc.certificate_number || doc.serial_number || serialNumber),
      certificate_number: String(doc.certificate_number || doc.certificate_no || doc.serial_number || serialNumber),
      full_name: fullName,
      name: fullName,
      first_name: firstName,
      middle_name: middleName,
      last_name: lastName,
      certificate_type: rawCertType,
      certificateType: rawCertType,
      title_of_certificate: resolvedTitle,
      titleOfCertificate: resolvedTitle,
      title: resolvedTitle,
      Title: resolvedTitle,
      certificate_title: resolvedTitle,
      certificateTitle: resolvedTitle,
      CertificateTitle: resolvedTitle,
      cert_title: resolvedTitle,
      certTitle: resolvedTitle,
      function: resolvedFunction,
      Function: resolvedFunction,
      FUNCTION: resolvedFunction,
      functions: resolvedFunctions,
      Functions: resolvedFunctions,
      job_function: resolvedFunction,
      jobFunction: resolvedFunction,
      operational_function: resolvedFunction,
      role: resolvedFunction,
      level_of_responsibility: rawLevel,
      level: rawLevel,
      Level: rawLevel,
      regulation_no: rawReg,
      regulation: rawReg,
      regulation_number: rawReg,
      capacity: rawCapacity,
      Capacity: rawCapacity,
      capacities,
      Capacities: capacities,
      status: doc.status || doc.Status || 'VALID',
      Status: doc.status || doc.Status || 'VALID',
      issue_date: doc.issue_date || doc.date_issued || doc.dateIssued || '',
      date_issued: doc.issue_date || doc.date_issued || doc.dateIssued || '',
      expiry_date: doc.expiry_date || doc.date_expiry || doc.dateExpiry || '',
      date_expiry: doc.expiry_date || doc.date_expiry || doc.dateExpiry || '',
      revalidation_date: doc.revalidation_date || doc.date_revalidation || '',
      document_url: resolveOfficerPhotoUrl([doc.document_url, doc.image_url, doc.photo], doc.serial_number || doc.certificate_no || serialNumber),
      image_url: resolveOfficerPhotoUrl([doc.image_url, doc.document_url, doc.photo], doc.serial_number || doc.certificate_no || serialNumber),
      photo: resolveOfficerPhotoUrl([doc.photo, doc.image_url, doc.document_url], doc.serial_number || doc.certificate_no || serialNumber),
      qr_code: buildSiteCertificateQrUrl(doc.serial_number || doc.certificate_no || serialNumber) || doc.qr_code || '/static/media/sample-certificate.svg',
      remarks: doc.remarks || 'Verified Record',
      limitations: limitations,
      limitation: limitations.length > 0 ? limitations.join(', ') : '',
      requirements: Array.isArray(doc.requirements) ? doc.requirements : [],
      verification_type: selectedType,
    };

    return {
      status: 200,
      ok: true,
      data: recordData,
      message: 'Document found',
    };
  }

  return {
    status: 404,
    ok: false,
    data: {},
    message: 'Invalid serial number',
    error: 'Invalid serial number',
  };
}

// reCAPTCHA verification function
async function verifyRecaptchaToken(token: string): Promise<boolean> {
  if (!token) return false;
  if (!RECAPTCHA_SECRET_KEY) return true;

  return new Promise((resolve) => {
    const postData = querystring.stringify({
      secret: RECAPTCHA_SECRET_KEY,
      response: token,
    });

    const options = {
      hostname: 'www.google.com',
      port: 443,
      path: '/recaptcha/api/siteverify',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
      },
      timeout: 6000,
    };

    const req = https.request(options, (res) => {
      let rawData = '';
      res.on('data', (chunk) => (rawData += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(rawData);
          // If google responds or verification is successful
          resolve(Boolean(parsed.success));
        } catch {
          resolve(true); // fallback gracefully
        }
      });
    });

    req.on('error', () => resolve(true)); // fallback gracefully on network timeout
    req.on('timeout', () => {
      req.destroy();
      resolve(true);
    });
    req.write(postData);
    req.end();
  });
}

// === SUPABASE AUTH, PROFILE & DOCUMENTS HELPERS ===

const ALLOWED_PROFILE_FIELDS = [
  'highest_educational_attainment', 'first_name', 'middle_name', 'last_name', 'suffix',
  'birth_date', 'place_of_birth', 'civil_status', 'gender', 'citizenship',
  'photo', 'photo_2', 'photo_3', 'contact_number', 'sirb_no', 'current_address', 'permanent_address',
  'region_code', 'province_code', 'municipality_code', 'barangay_code',
  'region_name', 'province_name', 'municipality_name', 'barangay_name',
  'zip_code', 'street', 'department', 'rank_name', 'current_rank_onboard_name',
  'rank_coc_name', 'current_type_vessel_name', 'manning_agency', 'passport_no',
  'distinguishing_mark', 'hair', 'eyes', 'height', 'weight',
  'emergency_contact_name', 'emergency_contact_number', 'emergency_contact_address',
  'school_name', 'school_program', 'year_graduated', 'so_number',
  'nbi_clearance_id', 'nbi_clearance_date_issued',
];

const SLOT_BRANCHES = [
  { id: 1, name: 'MARINA CENTRAL OFFICE (MANILA)', address: 'A. Bonifacio Drive, Port Area, Manila' },
  { id: 2, name: 'MARINA REGIONAL OFFICE VII (CEBU)', address: 'Qimonda I.T. Center, North Reclamation Area, Cebu City' },
  { id: 3, name: 'MARINA REGIONAL OFFICE XI (DAVAO)', address: 'J.P. Laurel Ave., Bajada, Davao City' },
  { id: 4, name: 'MARINA REGIONAL OFFICE VI (ILOILO)', address: 'Delgado St., Iloilo City' },
  { id: 5, name: 'MARINA REGIONAL OFFICE X (CAGAYAN DE ORO)', address: '2nd St., Nazareth, Cagayan de Oro City' },
];

const SLOT_TRANSACTIONS = [
  { id: 101, name: 'Certificate of Proficiency (COP) — Issuance / Revalidation' },
  { id: 102, name: 'Certificate of Competency (COC) — Issuance / Revalidation' },
  { id: 103, name: 'SIRB — Seafarer Identification & Record Book' },
  { id: 104, name: 'Theoretical Assessment Permit' },
];

function normalizeEmail(email: any): string {
  return String(email || '').trim().toLowerCase();
}

function normalizeBirthDate(raw: any): string {
  const s = String(raw || '').trim();
  if (!s) return '1995-01-01';
  const mdy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
  if (mdy) {
    return `${mdy[3]}-${mdy[1].padStart(2, '0')}-${mdy[2].padStart(2, '0')}`;
  }
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (iso) {
    return `${iso[1]}-${iso[2].padStart(2, '0')}-${iso[3].padStart(2, '0')}`;
  }
  return s;
}

function hashPasswordScrypt(password: string, salt: string): string {
  return crypto.scryptSync(String(password), String(salt), 64).toString('hex');
}

function verifyPasswordScrypt(password: string, salt: string, storedHash: string): boolean {
  try {
    const candidate = crypto.scryptSync(String(password), String(salt), 64);
    const existing = Buffer.from(String(storedHash || ''), 'hex');
    if (candidate.length !== existing.length) return false;
    return crypto.timingSafeEqual(candidate, existing);
  } catch {
    return false;
  }
}

function sanitizeDbUser(user: any): Record<string, any> | null {
  if (!user) return null;
  const copy: Record<string, any> = {};
  for (const [k, v] of Object.entries(user)) {
    if (k !== 'password_hash' && k !== 'password_salt') {
      copy[k] = v;
    }
  }
  copy.name = [user.first_name, user.middle_name, user.last_name, user.suffix]
    .filter(Boolean)
    .join(' ')
    .trim();
  return copy;
}

function generateSrnNumber(): string {
  return String(crypto.randomInt(1000000000, 9999999999));
}

function extractBearerToken(req: Request): string {
  const authHeader = String(req.headers.authorization || '');
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  return match ? match[1].trim() : '';
}

async function resolveSessionUser(req: Request): Promise<{ user: Record<string, any>; token: string } | null> {
  const token = extractBearerToken(req);
  if (!token) return null;
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data: sess, error: sessErr } = await supabase
    .from('user_sessions')
    .select('token, user_id, email, expires_at')
    .eq('token', token)
    .maybeSingle();

  if (sessErr || !sess) return null;
  if (sess.expires_at && new Date(sess.expires_at).getTime() < Date.now()) {
    await supabase.from('user_sessions').delete().eq('token', token);
    return null;
  }

  const { data: user, error: userErr } = await supabase
    .from('users')
    .select('*')
    .eq('id', sess.user_id)
    .maybeSingle();

  if (userErr || !user) return null;
  return { user, token };
}

// === API ROUTES ===

// Public CORS only for public verification / health endpoints (never for authenticated user routes)
app.use(['/api/health', '/api/verify-certificate', '/pub/archive', '/pub/sirb', '/api/sirb'], (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    database: getSupabase() ? 'supabase' : 'unconfigured',
    mailConfigured: isMailConfigured(),
    time: new Date().toISOString(),
  });
});

// Public reCAPTCHA site key configuration (safe to expose; never exposes secret key)
app.get('/api/recaptcha-config', (_req: Request, res: Response) => {
  const configuredSiteKey = String(
    process.env.VITE_RECAPTCHA_SITE_KEY || process.env.RECAPTCHA_SITE_KEY || ''
  ).trim();
  res.status(200).json({
    siteKey: configuredSiteKey || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
    isTestKey: !configuredSiteKey,
  });
});

// Resend configuration status (never exposes API keys)
app.get('/api/resend-status', async (req: Request, res: Response) => {
  const configured = isMailConfigured();
  const rawFrom = String(process.env.RESEND_FROM || '').trim();
  const configuredTo = String(
    process.env.RESEND_TO_EMAIL ||
      process.env.RESEND_CUSTOM_GMAIL ||
      process.env.ADMIN_EMAIL ||
      ''
  ).trim();
  const includeDetails = String(req.query.details || '') === '1';
  if (!includeDetails) {
    return res.status(200).json({
      configured,
      fromConfigured: Boolean(rawFrom),
      defaultToConfigured: Boolean(configuredTo),
    });
  }

  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  let domains: Array<{
    name: string;
    status: string;
    region?: string;
    records?: Array<{
      record?: string;
      name?: string;
      type?: string;
      ttl?: string;
      status?: string;
      value?: string;
      priority?: number;
    }>;
  }> = [];

  if (resendKey) {
    try {
      const listResp = await fetch('https://api.resend.com/domains', {
        headers: { Authorization: `Bearer ${resendKey}` },
      });
      if (listResp.ok) {
        const listJson = (await listResp.json().catch(() => ({}))) as {
          data?: Array<{ id?: string; name?: string; status?: string; region?: string }>;
        };
        const items = Array.isArray(listJson?.data) ? listJson.data : [];
        domains = await Promise.all(
          items.map(async (item) => {
            const base = {
              name: String(item.name || ''),
              status: String(item.status || ''),
              region: String(item.region || ''),
            };
            if (!item.id) return base;
            try {
              const detResp = await fetch(`https://api.resend.com/domains/${encodeURIComponent(item.id)}`, {
                headers: { Authorization: `Bearer ${resendKey}` },
              });
              if (!detResp.ok) return base;
              const detJson = (await detResp.json().catch(() => ({}))) as {
                records?: Array<Record<string, any>>;
              };
              return {
                ...base,
                records: Array.isArray(detJson.records)
                  ? detJson.records.map((r) => ({
                      record: String(r.record || ''),
                      name: String(r.name || ''),
                      type: String(r.type || ''),
                      ttl: String(r.ttl || ''),
                      status: String(r.status || ''),
                      value: String(r.value || ''),
                      ...(typeof r.priority === 'number' ? { priority: r.priority } : {}),
                    }))
                  : [],
              };
            } catch {
              return base;
            }
          })
        );
      }
    } catch {
      // ignore network error
    }
  }

  return res.status(200).json({
    configured,
    fromConfigured: Boolean(rawFrom),
    defaultToConfigured: Boolean(configuredTo),
    domains,
  });
});

// Rate limiter for Resend test endpoint (max 10 requests per 5 minutes per IP)
const resendTestRateMap = new Map<string, number[]>();
const RESEND_TEST_WINDOW_MS = 5 * 60 * 1000;
const RESEND_TEST_MAX_REQUESTS = 10;

function stripHeaderControlChars(value: string): string {
  return String(value || '').replace(/[\r\n\0]+/g, ' ').trim();
}

// Test Resend email delivery endpoint
app.post('/api/test-resend', async (req: Request, res: Response) => {
  const clientIp = String(
    req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown'
  )
    .split(',')[0]
    .trim();
  const now = Date.now();
  const recentHits = (resendTestRateMap.get(clientIp) || []).filter(
    (ts) => now - ts < RESEND_TEST_WINDOW_MS
  );
  if (recentHits.length >= RESEND_TEST_MAX_REQUESTS) {
    return res.status(429).json({
      ok: false,
      error: 'Too many test emails sent. Please wait a few minutes and try again.',
    });
  }
  recentHits.push(now);
  resendTestRateMap.set(clientIp, recentHits);

  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  if (!resendKey) {
    return res.status(503).json({
      ok: false,
      error:
        'RESEND_API_KEY is not configured. Add RESEND_API_KEY in AI Studio Settings -> Secrets.',
    });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
    string,
    unknown
  >;

  const envRecipient = String(
    process.env.RESEND_TO_EMAIL ||
      process.env.RESEND_CUSTOM_GMAIL ||
      process.env.ADMIN_EMAIL ||
      ''
  ).trim();

  const requestedTo = stripHeaderControlChars(String(body.to || '')).slice(0, 254);
  const initialTo = requestedTo || envRecipient || 'happinessifene7@gmail.com';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(initialTo)) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid recipient Gmail or email address.',
    });
  }

  const senderName =
    stripHeaderControlChars(String(body.senderName || '')).slice(0, 100) ||
    'Hello Landing Page';
  const subject =
    stripHeaderControlChars(String(body.subject || '')).slice(0, 150) ||
    'Hello — Resend Gmail Test Message';
  const rawMessage = String(body.message || '').trim().slice(0, 2000);
  const messageText =
    rawMessage ||
    'Hello! This is a test message confirming your Resend Gmail delivery is working.';

  const senderCandidates = resolveResendSenderCandidates().filter((s) => s !== SANDBOX_RESEND_FROM);

  const sentAt = new Date().toISOString();
  const safeSender = escapeEmailHtml(senderName);
  const safeSubject = escapeEmailHtml(subject);
  const safeMessageHtml = escapeEmailHtml(messageText).replace(/\n/g, '<br />');

  const sendViaResend = async (sender: string, recipient: string) => {
    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 10px; overflow: hidden; background: #ffffff;">
        <div style="background: #1e40af; color: #ffffff; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 18px; font-weight: 600;">${safeSubject}</h2>
          <p style="margin: 4px 0 0; font-size: 12px; opacity: 0.9;">Sent from ${safeSender}</p>
        </div>
        <div style="padding: 24px; color: #18181b; font-size: 14px; line-height: 1.6;">
          <p style="margin-top: 0;">${safeMessageHtml}</p>
          <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #e4e4e7; color: #71717a; font-size: 12px;">
            <div><strong>Recipient:</strong> ${escapeEmailHtml(recipient)}</div>
            <div><strong>Timestamp:</strong> ${escapeEmailHtml(sentAt)}</div>
          </div>
        </div>
      </div>
    `;
    const textBody = `${subject}\n\nFrom: ${senderName}\n\n${messageText}\n\nRecipient: ${recipient}\nTimestamp: ${sentAt}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          subject,
          text: textBody,
          html: htmlBody,
        }),
        signal: controller.signal,
      });
      const json = (await resp.json().catch(() => ({}))) as Record<string, any>;
      return { ok: resp.ok, status: resp.status, json };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let activeFrom = senderCandidates[0] || SANDBOX_RESEND_FROM;
    let activeTo = initialTo;
    let result: { ok: boolean; status: number; json: Record<string, any> } = {
      ok: false,
      status: 0,
      json: {},
    };
    for (const candidate of senderCandidates) {
      activeFrom = candidate;
      result = await sendViaResend(activeFrom, activeTo);
      if (result.ok) break;
    }

    if (!result.ok) {
      const domainSummary = await fetchResendDomainSummary(resendKey);
      for (const verifiedDom of domainSummary.verifiedDomains) {
        const dynamicFrom = `MARINA MISMO Portal <noreply@${verifiedDom}>`;
        if (!senderCandidates.includes(dynamicFrom)) {
          activeFrom = dynamicFrom;
          result = await sendViaResend(activeFrom, activeTo);
          if (result.ok) break;
        }
      }
    }

    if (!result.ok) {
      activeFrom = SANDBOX_RESEND_FROM;
      result = await sendViaResend(activeFrom, activeTo);
    }

    const errMessage = String(result.json?.message || '');
    let sandboxRedirected = false;
    if (
      !result.ok &&
      result.status === 403 &&
      errMessage.includes('testing emails to your own email address')
    ) {
      const ownerMatch = errMessage.match(/\(([^)@\s]+@[^)\s]+)\)/);
      const sandboxOwnerEmail = ownerMatch ? ownerMatch[1].trim() : '';
      if (sandboxOwnerEmail && emailRegex.test(sandboxOwnerEmail) && sandboxOwnerEmail !== activeTo) {
        activeTo = sandboxOwnerEmail;
        sandboxRedirected = true;
        result = await sendViaResend(activeFrom, activeTo);
      }
    }

    if (result.ok) {
      return res.status(200).json({
        ok: true,
        id: result.json?.id || null,
        from: activeFrom,
        to: activeTo,
        requestedTo: initialTo,
        sandboxRedirected,
        message: sandboxRedirected
          ? `Resend sandbox delivered the test email to your Resend owner Gmail (${activeTo}).`
          : `Test email sent to ${activeTo} via Resend.`,
      });
    }

    return res.status(result.status >= 400 && result.status < 600 ? result.status : 502).json({
      ok: false,
      error:
        String(result.json?.message || '') ||
        `Resend rejected the request with HTTP ${result.status}.`,
    });
  } catch (err: any) {
    console.warn('[Resend test error]', err?.message || err);
    return res.status(502).json({
      ok: false,
      error: 'Failed to reach Resend API. Please try again shortly.',
    });
  }
});

async function createEmailActivationToken(
  supabase: SupabaseClient,
  userId: string,
  email: string
): Promise<string> {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  await supabase
    .from('user_records')
    .delete()
    .eq('user_id', userId)
    .eq('record_type', 'email_activation');

  await supabase.from('user_records').insert({
    user_id: userId,
    user_email: email,
    record_type: 'email_activation',
    payload: {
      token_hash: tokenHash,
      expires_at: expiresAt,
    },
  });

  return rawToken;
}

// Sign Up (Register New Account / SIRB)
const handleRegister = async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      const errRes = supabaseNotConfiguredError();
      return res.status(errRes.status).json(errRes.data);
    }

    const data = req.body || {};
  const email = normalizeEmail(data.email);
  const password = String(data.password || '');
  const passwordConfirm = String(data.password_confirmation || data.confirm_password || '');
  const firstName = String(data.first_name || '').trim();
  const middleName = String(data.middle_name || '').trim();
  const lastName = String(data.last_name || '').trim();
  const gender = String(data.gender || 'MALE').trim() || 'MALE';
  const birthDate = normalizeBirthDate(data.birth_date);
  const sirbNo = String(data.sirb_no || '').trim();
  const contactNumber = String(data.contact_number || '').trim();
  const terms = data.term_condition;
  const captchaToken = String(data.captcha || data['g-recaptcha-response'] || '').trim();

  if (!firstName) {
    return res.status(422).json({ message: 'First name is required.', errors: { first_name: 'First name is required.' } });
  }
  if (!lastName) {
    return res.status(422).json({ message: 'Last name is required.', errors: { last_name: 'Last name is required.' } });
  }
  if (!email || !email.includes('@') || !email.includes('.')) {
    return res.status(422).json({ message: 'Please enter a valid email address.', errors: { email: 'Please enter a valid email address.' } });
  }
  if (!password || password.length < 6) {
    return res.status(422).json({ message: 'Password must be at least 6 characters.', errors: { password: 'Password must be at least 6 characters.' } });
  }
  if (passwordConfirm && password !== passwordConfirm) {
    return res.status(422).json({ message: 'Password confirmation does not match.', errors: { password_confirmation: 'Password confirmation does not match.' } });
  }
  if (!terms || terms === false || terms === 'false' || terms === '0') {
    return res.status(422).json({ message: 'Please agree to the Terms and Conditions.', errors: { term_condition: 'Please agree to the Terms and Conditions.' } });
  }
  if (!captchaToken) {
    return res.status(422).json({
      message: 'Please complete the reCAPTCHA verification before proceeding.',
      errors: { captcha: 'Please complete the reCAPTCHA verification before proceeding.' },
    });
  }
  const captchaOk = await verifyRecaptchaToken(captchaToken);
  if (!captchaOk) {
    return res.status(422).json({
      message: 'reCAPTCHA verification failed. Please try again.',
      errors: { captcha: 'reCAPTCHA verification failed. Please try again.' },
    });
  }

  const { data: existing } = await supabase
    .from('users')
    .select('id, is_verified, srn')
    .eq('email', email)
    .maybeSingle();

  if (existing && existing.is_verified !== false) {
    return res.status(422).json({
      message: 'An account with this email address already exists.',
      errors: { email: 'An account with this email address already exists.' },
    });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordScrypt(password, salt);
  const now = new Date().toISOString();
  const effectiveSrn = existing?.srn || generateSrnNumber();

  const userPayload = {
    srn: effectiveSrn,
    email,
    password_salt: salt,
    password_hash: passwordHash,
    first_name: firstName,
    middle_name: middleName,
    last_name: lastName,
    suffix: String(data.suffix || '').trim(),
    gender,
    birth_date: birthDate,
    place_of_birth: String(data.place_of_birth || '').trim(),
    sirb_no: sirbNo,
    contact_number: contactNumber,
    civil_status: String(data.civil_status || '').trim(),
    citizenship: String(data.citizenship || '').trim(),
    highest_educational_attainment: String(data.highest_educational_attainment || 'COLLEGE').trim() || 'COLLEGE',
    distinguishing_mark: String(data.distinguishing_mark || 'NONE').trim() || 'NONE',
    profile_type: 'SiteUser',
    is_verified: false,
    is_first_login: 1,
    created_at: now,
    updated_at: now,
  };

  let targetUser: Record<string, any> | null = null;
  let isNewInsert = false;

  if (existing && existing.is_verified === false) {
    const { created_at: _omitCreated, ...updatePayload } = userPayload;
    const { data: updatedUser, error: updateErr } = await supabase
      .from('users')
      .update(updatePayload)
      .eq('id', existing.id)
      .select('*')
      .single();
    if (updateErr || !updatedUser) {
      console.error('[Supabase re-register error]', updateErr?.message);
      return res.status(500).json({ message: 'Failed to update pending registration in database.' });
    }
    targetUser = updatedUser;
  } else {
    const { data: insertedUser, error: insertErr } = await supabase
      .from('users')
      .insert(userPayload)
      .select('*')
      .single();

    if (insertErr || !insertedUser) {
      console.error('[Supabase register error]', insertErr?.message);
      return res.status(500).json({ message: 'Failed to create account in database.' });
    }
    targetUser = insertedUser;
    isNewInsert = true;
  }

  if (!targetUser) {
    return res.status(500).json({ message: 'Failed to prepare user record.' });
  }

  const baseUrl = resolveSafeAppBaseUrl(req);
  const activationToken = await createEmailActivationToken(supabase, targetUser.id, email);
  const activationUrl = baseUrl
    ? `${baseUrl}/activate-account?token=${encodeURIComponent(activationToken)}`
    : '';

  const welcomeResult = (await Promise.race([
    sendWelcomeEmail({
      to: email,
      firstName,
      lastName,
      srn: effectiveSrn,
      event: 'register',
      activationUrl,
      baseUrl,
    }),
    new Promise<{ sent: boolean; reason: string; to: string }>((resolve) =>
      setTimeout(() => resolve({ sent: false, reason: 'timeout', to: email }), 6000)
    ),
  ])) as {
    sent: boolean;
    provider?: string;
    reason?: string;
    to: string;
  };

  if (!welcomeResult.sent) {
    await supabase
      .from('users')
      .update({ is_verified: true, updated_at: new Date().toISOString() })
      .eq('id', targetUser.id);
    await supabase
      .from('user_records')
      .delete()
      .eq('user_id', targetUser.id)
      .eq('record_type', 'email_activation');

    return res.status(201).json({
      message: 'You have successfully registered in our system. You can now sign in with your email and password.',
      requires_activation: false,
      welcome_email: { sent: false, to: email },
    });
  }

  return res.status(201).json({
    message: 'You have successfully registered in our system. Please check your email to activate your account.',
    requires_activation: true,
    welcome_email: {
      sent: true,
      provider: welcomeResult.provider || 'resend',
      to: email,
    },
  });
  } catch (err: any) {
    console.error('[Register unexpected error]', err?.message || err);
    return res.status(500).json({
      message: 'Registration failed due to a server error. Please try again.',
    });
  }
};

app.post('/ste/register/new', handleRegister);
app.post('/ste/register/sirb', handleRegister);

app.post('/ste/register/check', async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const email = normalizeEmail(req.body?.email);
  if (!email) {
    return res.status(400).json({ message: 'Email is required.' });
  }
  const { data: existing } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
  if (existing) {
    return res.status(422).json({ message: 'Account already registered.', errors: { email: 'Account already registered.' } });
  }
  return res.status(200).json({ message: 'Available for registration.', data: { email } });
});

// Sign In
app.post('/auth', async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }

  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!email) {
    return res.status(400).json({ message: 'Please enter your email address.' });
  }
  if (!password) {
    return res.status(400).json({ message: 'Please enter your password.' });
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle();

  if (error) {
    console.error('[Supabase sign-in error]', error.message);
    return res.status(500).json({ message: 'Database query failed during sign in.' });
  }
  if (!user) {
    return res.status(400).json({ message: `No account found for "${email}". Please sign up first.` });
  }
  if (!verifyPasswordScrypt(password, user.password_salt, user.password_hash)) {
    return res.status(400).json({ message: 'Incorrect email or password. Please try again.' });
  }
  if (user.is_verified === false) {
    return res.status(403).json({
      message: 'Your account is not activated yet. Please check your email to activate your account.',
    });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 86400000).toISOString();
  const { error: sessErr } = await supabase.from('user_sessions').insert({
    token,
    user_id: user.id,
    email,
    profile_type: user.profile_type || 'SiteUser',
    expires_at: expiresAt,
  });

  if (sessErr) {
    console.error('[Supabase sign-in session error]', sessErr.message);
    return res.status(500).json({ message: 'Failed to create session.' });
  }

  const cleanUser = sanitizeDbUser(user);
  const baseUrl = resolveSafeAppBaseUrl(req);
  let welcomeEmailResult: { sent: boolean; provider?: string; reason?: string; to: string } | null = null;
  if (isMailConfigured()) {
    welcomeEmailResult = await Promise.race([
      sendWelcomeEmail({
        to: email,
        firstName: String(cleanUser?.first_name || user.first_name || ''),
        lastName: String(cleanUser?.last_name || user.last_name || ''),
        srn: String(cleanUser?.srn || user.srn || ''),
        event: 'signin',
        baseUrl,
      }),
      new Promise<{ sent: boolean; reason: string; to: string }>((resolve) =>
        setTimeout(() => resolve({ sent: false, reason: 'timeout', to: email }), 8500)
      ),
    ]);
  } else {
    welcomeEmailResult = { sent: false, reason: 'resend_not_configured', to: email };
  }

  return res.status(200).json({
    message: welcomeEmailResult?.sent
      ? `Welcome, ${cleanUser?.name || email}! Welcome email sent to your Gmail.`
      : `Welcome, ${cleanUser?.name || email}!`,
    token,
    is_first_login: Number(user.is_first_login || 0),
    profile_type: user.profile_type || 'SiteUser',
    welcome_email: {
      sent: Boolean(welcomeEmailResult?.sent),
      ...(welcomeEmailResult?.sent && welcomeEmailResult?.provider
        ? { provider: welcomeEmailResult.provider }
        : {}),
      to: email,
    },
    user: cleanUser,
  });
});

// Sign Out
app.put('/auth', async (req: Request, res: Response) => {
  const token = extractBearerToken(req);
  const supabase = getSupabase();
  if (token && supabase) {
    await supabase.from('user_sessions').delete().eq('token', token);
  }
  return res.status(200).json({ message: 'You have logged out' });
});

app.post('/ste/auth/verify', async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const email = normalizeEmail(req.body?.email);
  if (!email) return res.status(200).json({ has_record: false });
  const { data: user } = await supabase.from('users').select('*').eq('email', email).maybeSingle();
  if (!user) return res.status(200).json({ has_record: false });
  const clean = sanitizeDbUser(user);
  return res.status(200).json({ has_record: true, name: clean?.name || '', url: clean?.photo || '' });
});

// Password Recovery
app.post('/pub/forgot', async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const email = normalizeEmail(req.body?.email);
  const newPass = String(req.body?.new_password || req.body?.password || '');
  if (!email) {
    return res.status(400).json({ message: 'Email address is required.' });
  }
  const { data: user } = await supabase.from('users').select('*').eq('email', email).maybeSingle();
  if (!user) {
    return res.status(404).json({ message: `No account found with email "${email}".` });
  }
  if (!newPass) {
    const clean = sanitizeDbUser(user);
    return res.status(200).json({ has_record: true, name: clean?.name || '', message: 'Account verified. You may now set a new password.' });
  }
  if (newPass.length < 6) {
    return res.status(422).json({ message: 'New password must be at least 6 characters.' });
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordScrypt(newPass, salt);
  const { error } = await supabase
    .from('users')
    .update({ password_salt: salt, password_hash: passwordHash, updated_at: new Date().toISOString() })
    .eq('id', user.id);
  if (error) {
    return res.status(500).json({ message: 'Failed to reset password.' });
  }
  return res.status(200).json({ message: 'Password has been reset successfully. Please sign in.' });
});

app.post('/pub/reset', async (req: Request, res: Response) => {
  req.body = { ...req.body, new_password: req.body?.password || req.body?.new_password };
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const email = normalizeEmail(req.body?.email);
  const newPass = String(req.body?.new_password || '');
  if (!email) return res.status(400).json({ message: 'Email address is required.' });
  if (newPass.length < 6) return res.status(422).json({ message: 'New password must be at least 6 characters.' });
  const { data: user } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
  if (!user) return res.status(404).json({ message: `No account found with email "${email}".` });
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordScrypt(newPass, salt);
  const { error } = await supabase
    .from('users')
    .update({ password_salt: salt, password_hash: passwordHash, updated_at: new Date().toISOString() })
    .eq('id', user.id);
  if (error) return res.status(500).json({ message: 'Failed to reset password.' });
  return res.status(200).json({ message: 'Password has been reset successfully. Please sign in.' });
});

function renderActivationHtmlPage(opts: {
  ok: boolean;
  title: string;
  message: string;
}) {
  const safeTitle = escapeEmailHtml(opts.title);
  const safeMsg = escapeEmailHtml(opts.message);
  const badgeColor = opts.ok ? '#198754' : '#dc3545';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} — MARINA MISMO Portal</title>
</head>
<body style="margin:0; font-family: Arial, Helvetica, sans-serif; background:#0f237a url('/static/media/marina-bg.jpg') no-repeat center center/cover; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px;">
  <div style="max-width:480px; width:100%; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 12px 32px rgba(0,0,0,0.25);">
    <div style="background:#007bff; color:#ffffff; padding:20px 24px;">
      <h1 style="margin:0; font-size:18px; font-weight:700;">MARINA Maritime Industry Authority</h1>
      <div style="font-size:12px; opacity:0.9; margin-top:4px;">MISMO Seafarer Online Portal</div>
    </div>
    <div style="padding:28px 24px; color:#2c3e50;">
      <div style="display:inline-block; padding:4px 10px; border-radius:4px; background:${badgeColor}; color:#ffffff; font-size:12px; font-weight:700; margin-bottom:12px;">
        ${opts.ok ? 'Account Activated' : 'Activation Issue'}
      </div>
      <h2 style="margin:0 0 10px; font-size:20px; color:#1f2937;">${safeTitle}</h2>
      <p style="margin:0 0 22px; font-size:14px; line-height:1.6; color:#4b5563;">${safeMsg}</p>
      <a href="/signin" style="display:inline-block; background:#007bff; color:#ffffff; text-decoration:none; padding:10px 20px; border-radius:4px; font-size:14px; font-weight:700;">Proceed to Sign In</a>
    </div>
  </div>
</body>
</html>`;
}

app.get('/activate-account', async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    return res.status(503).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Database Unavailable',
        message: 'Supabase database is not configured yet.',
      })
    );
  }

  const rawToken = String(req.query.token || '').trim();
  if (!rawToken || !/^[a-f0-9]{64}$/i.test(rawToken)) {
    return res.status(400).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Invalid Activation Link',
        message: 'This activation link is invalid or incomplete. Please request a new verification email on the Sign In page.',
      })
    );
  }

  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const { data: records, error } = await supabase
    .from('user_records')
    .select('id, user_id, payload')
    .eq('record_type', 'email_activation')
    .limit(500);

  if (error || !Array.isArray(records)) {
    return res.status(500).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Activation Failed',
        message: 'Unable to verify activation token right now. Please try again.',
      })
    );
  }

  const matched = records.find(
    (rec: any) => rec?.payload && String(rec.payload.token_hash || '') === tokenHash
  );

  if (!matched) {
    return res.status(400).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Activation Link Expired or Used',
        message: 'This activation link has already been used or expired. You can sign in or request a new activation email.',
      })
    );
  }

  const expiresAt = String(matched.payload?.expires_at || '');
  if (expiresAt && new Date(expiresAt).getTime() < Date.now()) {
    await supabase.from('user_records').delete().eq('id', matched.id);
    return res.status(400).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Activation Link Expired',
        message: 'This activation link has expired. Please use Resend Verification on the Sign In page.',
      })
    );
  }

  const { error: updErr } = await supabase
    .from('users')
    .update({ is_verified: true, updated_at: new Date().toISOString() })
    .eq('id', matched.user_id);

  if (updErr) {
    return res.status(500).send(
      renderActivationHtmlPage({
        ok: false,
        title: 'Activation Failed',
        message: 'Could not activate your account. Please try again.',
      })
    );
  }

  await supabase
    .from('user_records')
    .delete()
    .eq('user_id', matched.user_id)
    .eq('record_type', 'email_activation');

  return res.status(200).send(
    renderActivationHtmlPage({
      ok: true,
      title: 'Your Account Is Now Active',
      message: 'Thank you for confirming your email address. Please sign in manually with your email and password.',
    })
  );
});

app.post(['/pub/resend_verification', '/pub/verify'], async (req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const email = normalizeEmail(req.body?.email);
  if (!email) {
    return res.status(400).json({ message: 'Please enter your email address.' });
  }
  const { data: user } = await supabase.from('users').select('*').eq('email', email).maybeSingle();
  if (!user) {
    return res.status(404).json({ message: 'No account found with that email address.' });
  }
  if (user.is_verified !== false) {
    return res.status(200).json({ message: 'Your account is already verified and active. Please sign in.' });
  }

  const baseUrl = resolveSafeAppBaseUrl(req);
  const activationToken = await createEmailActivationToken(supabase, user.id, email);
  const activationUrl = baseUrl
    ? `${baseUrl}/activate-account?token=${encodeURIComponent(activationToken)}`
    : '';

  const sendResult = (await sendWelcomeEmail({
    to: email,
    firstName: String(user.first_name || ''),
    lastName: String(user.last_name || ''),
    srn: String(user.srn || ''),
    event: 'register',
    activationUrl,
    baseUrl,
  })) as {
    sent: boolean;
    provider?: string;
    reason?: string;
    to: string;
    sandboxOwnerEmail?: string;
    domainName?: string;
    domainStatus?: string;
  };

  if (!sendResult.sent) {
    const errMsg = 'Verification email could not be sent right now. Please try signing in or contact support.';
    return res.status(400).json({
      message: errMsg,
      errors: { email: errMsg },
    });
  }

  return res.status(200).json({
    message: 'Activation email sent! Please check your email to activate your account.',
  });
});

// Profile endpoints
app.get('/ste/profile', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Invalid or expired session token.' });
  return res.status(200).json({ data: sanitizeDbUser(resolved.user) });
});

const handleProfileUpdate = async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Invalid or expired session token.' });
  const supabase = getSupabase()!;
  const updates: Record<string, any> = {
    is_first_login: 0,
    updated_at: new Date().toISOString(),
  };
  for (const field of ALLOWED_PROFILE_FIELDS) {
    if (req.body && req.body[field] !== undefined) {
      updates[field] = String(req.body[field]).trim();
    }
  }
  const { data: updated, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', resolved.user.id)
    .select('*')
    .single();
  if (error || !updated) {
    console.error('[Supabase profile update error]', error?.message);
    return res.status(500).json({ message: 'Failed to update profile.' });
  }
  return res.status(200).json({ message: 'Personal information updated successfully.', data: sanitizeDbUser(updated) });
};
app.post('/ste/profile', handleProfileUpdate);
app.put('/ste/profile', handleProfileUpdate);

app.post('/ste/profile/change_photo', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Invalid or expired session token.' });
  const supabase = getSupabase()!;
  const slot = req.body?.slot === 'photo_2' || req.body?.slot === 'photo_3' ? req.body.slot : 'photo';
  const val = String(req.body?.photo || '');
  const updates: Record<string, any> = { [slot]: val, updated_at: new Date().toISOString() };
  if (slot !== 'photo' && !resolved.user.photo && val) {
    updates.photo = val;
  }
  const { data: updated, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', resolved.user.id)
    .select('*')
    .single();
  if (error || !updated) return res.status(500).json({ message: 'Failed to update profile picture.' });
  return res.status(200).json({ message: 'Profile picture updated successfully.', data: sanitizeDbUser(updated) });
});

app.post('/ste/profile/change_password', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Invalid or expired session token.' });
  const supabase = getSupabase()!;
  const currentPassword = String(req.body?.current_password || '');
  const newPassword = String(req.body?.password || req.body?.new_password || '');
  if (currentPassword && !verifyPasswordScrypt(currentPassword, resolved.user.password_salt, resolved.user.password_hash)) {
    return res.status(400).json({ message: 'Current password is incorrect.' });
  }
  if (!newPassword || newPassword.length < 6) {
    return res.status(422).json({ message: 'New password must be at least 6 characters.' });
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordScrypt(newPassword, salt);
  const { error } = await supabase
    .from('users')
    .update({ password_salt: salt, password_hash: passwordHash, updated_at: new Date().toISOString() })
    .eq('id', resolved.user.id);
  if (error) return res.status(500).json({ message: 'Failed to update password.' });
  return res.status(200).json({ message: 'Password updated successfully.' });
});

// Documents Upload / List / Delete (user_documents table)
app.get('/ste/document', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const supabase = getSupabase()!;
  const { data: docs, error } = await supabase
    .from('user_documents')
    .select('id, user_email, label, description, file_name, file_data, file_type, created_at')
    .eq('user_id', resolved.user.id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: 'Failed to load documents.' });
  return res.status(200).json({ data: docs || [] });
});

app.post('/ste/document', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const supabase = getSupabase()!;
  const label = String(req.body?.label || '').trim() || String(req.body?.file_name || '').trim();
  if (!label) {
    return res.status(422).json({ message: 'Please enter a document label or attach a file.' });
  }
  const rowPayload = {
    user_id: resolved.user.id,
    user_email: resolved.user.email,
    label,
    description: String(req.body?.description || '').trim(),
    file_name: String(req.body?.file_name || '').trim(),
    file_data: String(req.body?.file_data || ''),
    file_type: String(req.body?.file_type || '').trim(),
  };
  const { data: inserted, error } = await supabase
    .from('user_documents')
    .insert(rowPayload)
    .select('id, user_email, label, description, file_name, file_data, file_type, created_at')
    .single();
  if (error || !inserted) {
    console.error('[Supabase document upload error]', error?.message);
    return res.status(500).json({ message: 'Failed to save document.' });
  }
  return res.status(201).json({ message: 'Document uploaded to Supabase.', data: inserted });
});

app.put('/ste/document/:id', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const supabase = getSupabase()!;
  const docId = String(req.params.id || '').trim();
  if (!docId) return res.status(400).json({ message: 'Document ID is required.' });
  const updates: Record<string, any> = {};
  if (req.body?.label !== undefined) updates.label = String(req.body.label || '').trim();
  if (req.body?.description !== undefined) updates.description = String(req.body.description || '').trim();
  if (req.body?.file_name !== undefined && String(req.body.file_name).trim()) {
    updates.file_name = String(req.body.file_name).trim();
  }
  if (req.body?.file_data !== undefined && String(req.body.file_data).length > 0) {
    updates.file_data = String(req.body.file_data);
  }
  if (req.body?.file_type !== undefined && String(req.body.file_type).trim()) {
    updates.file_type = String(req.body.file_type).trim();
  }
  if (Object.keys(updates).length === 0) {
    return res.status(422).json({ message: 'No document fields provided to update.' });
  }
  const { data: updated, error } = await supabase
    .from('user_documents')
    .update(updates)
    .eq('id', docId)
    .eq('user_id', resolved.user.id)
    .select('id, user_email, label, description, file_name, file_data, file_type, created_at')
    .single();
  if (error || !updated) {
    return res.status(404).json({ message: 'Document not found or failed to update.' });
  }
  return res.status(200).json({ message: 'Document updated.', data: updated });
});

app.delete('/ste/document/:id', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const supabase = getSupabase()!;
  const docId = String(req.params.id || '').trim();
  if (!docId) return res.status(400).json({ message: 'Document ID is required.' });
  const { error } = await supabase
    .from('user_documents')
    .delete()
    .eq('id', docId)
    .eq('user_id', resolved.user.id);
  if (error) return res.status(500).json({ message: 'Failed to remove document.' });
  return res.status(200).json({ message: 'Document removed.' });
});

// Generic portal records helpers (user_records table)
async function getUserRecordsByType(userId: string, recordType: string) {
  const supabase = getSupabase()!;
  const { data } = await supabase
    .from('user_records')
    .select('id, payload, created_at, updated_at')
    .eq('user_id', userId)
    .eq('record_type', recordType)
    .order('created_at', { ascending: false });
  return (data || []).map((r) => ({ ...(r.payload || {}), id: r.id, created_at: r.created_at }));
}

app.get('/ste/branch', (_req: Request, res: Response) => {
  return res.status(200).json({ data: SLOT_BRANCHES });
});
app.get('/ste/branch/:branchId/transaction', (_req: Request, res: Response) => {
  return res.status(200).json({ data: SLOT_TRANSACTIONS });
});
app.get('/ste/branch/:branchId', (req: Request, res: Response) => {
  const bId = Number(req.params.branchId) || 1;
  const b = SLOT_BRANCHES.find((x) => x.id === bId) || SLOT_BRANCHES[0];
  const t = SLOT_TRANSACTIONS[0];
  const rows: any[] = [];
  const baseDate = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(baseDate.getTime() + i * 86400000);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const iso = d.toISOString().slice(0, 10);
    const seed = (b.id * 13 + t.id + i * 7) % 45;
    rows.push({
      id: `${b.id}-${t.id}-${iso}`,
      branch: b.name,
      transaction: t.name,
      date: iso,
      am_slots: 18 + (seed % 25),
      pm_slots: 12 + ((seed + 5) % 20),
      status: 'AVAILABLE',
    });
  }
  return res.status(200).json({ data: rows });
});

const RECORD_ROUTE_TYPES: Array<{ route: string; type: string }> = [
  { route: '/ste/service_record', type: 'service_record' },
  { route: '/ste/medical_record', type: 'medical_record' },
  { route: '/ste/certificate', type: 'certificate' },
  { route: '/ste/training', type: 'training' },
  { route: '/ste/assessments', type: 'assessment' },
  { route: '/ste/application', type: 'application' },
  { route: '/ste/appointment', type: 'appointment' },
];

for (const cfg of RECORD_ROUTE_TYPES) {
  app.get(cfg.route, async (req: Request, res: Response) => {
    if (!getSupabase()) {
      const errRes = supabaseNotConfiguredError();
      return res.status(errRes.status).json(errRes.data);
    }
    const resolved = await resolveSessionUser(req);
    if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
    const rows = await getUserRecordsByType(resolved.user.id, cfg.type);
    if (cfg.type === 'certificate') {
      return res.status(200).json({ data: rows, meta: { last_page: 1, current_page: 1 } });
    }
    return res.status(200).json({ data: rows });
  });

  app.post(cfg.route, async (req: Request, res: Response) => {
    if (!getSupabase()) {
      const errRes = supabaseNotConfiguredError();
      return res.status(errRes.status).json(errRes.data);
    }
    const resolved = await resolveSessionUser(req);
    if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
    if (cfg.type === 'service_record' && String(resolved.user.profile_type || '') !== 'Admin') {
      return res.status(403).json({ message: 'Service records are managed by MARINA administrator.' });
    }
    const supabase = getSupabase()!;
    let payload = { ...(req.body || {}) };
    if (cfg.type === 'service_record') {
      payload = normalizeServiceRecordPayload(payload);
    }
    if (cfg.type === 'medical_record' && !payload.date_entered) {
      payload.date_entered = new Date().toISOString().slice(0, 10);
    }
    if (cfg.type === 'application' && !payload.txn_no) {
      const nowDate = new Date();
      payload.txn_no = `TXN-${crypto.randomInt(1000000, 9999999)}`;
      payload.transaction_date = nowDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      payload.payment_status = payload.payment_status || 'UNPAID';
      payload.payment_channel = payload.payment_channel || '-';
      payload.status = payload.status || 'FOR EVALUATION';
    }
    if (cfg.type === 'appointment' && !payload.reference_no) {
      payload.reference_no = `MISMO-${crypto.randomInt(100000, 999999)}`;
      payload.status = payload.status || 'CONFIRMED';
    }
    const { data: inserted, error } = await supabase
      .from('user_records')
      .insert({ user_id: resolved.user.id, user_email: resolved.user.email, record_type: cfg.type, payload })
      .select('id, payload, created_at')
      .single();
    if (error || !inserted) return res.status(500).json({ message: 'Failed to save record.' });
    return res.status(201).json({ message: 'Saved.', data: { ...(inserted.payload || {}), id: inserted.id, created_at: inserted.created_at } });
  });

  app.put(`${cfg.route}/:id`, async (req: Request, res: Response) => {
    if (!getSupabase()) {
      const errRes = supabaseNotConfiguredError();
      return res.status(errRes.status).json(errRes.data);
    }
    const resolved = await resolveSessionUser(req);
    if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
    if (cfg.type === 'service_record' && String(resolved.user.profile_type || '') !== 'Admin') {
      return res.status(403).json({ message: 'Service records are managed by MARINA administrator.' });
    }
    const supabase = getSupabase()!;
    const id = String(req.params.id || '').trim();
    const { data: existing } = await supabase
      .from('user_records')
      .select('id, payload')
      .eq('id', id)
      .eq('user_id', resolved.user.id)
      .maybeSingle();
    if (!existing) return res.status(404).json({ message: 'Record not found.' });
    let merged = { ...(existing.payload || {}), ...(req.body || {}) };
    if (cfg.type === 'service_record') {
      merged = normalizeServiceRecordPayload(merged);
    }
    const { data: updated, error } = await supabase
      .from('user_records')
      .update({ payload: merged, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', resolved.user.id)
      .select('id, payload, created_at')
      .single();
    if (error || !updated) return res.status(500).json({ message: 'Failed to update record.' });
    return res.status(200).json({ message: 'Updated.', data: { ...(updated.payload || {}), id: updated.id, created_at: updated.created_at } });
  });

  app.delete(`${cfg.route}/:id`, async (req: Request, res: Response) => {
    if (!getSupabase()) {
      const errRes = supabaseNotConfiguredError();
      return res.status(errRes.status).json(errRes.data);
    }
    const resolved = await resolveSessionUser(req);
    if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
    if (cfg.type === 'service_record' && String(resolved.user.profile_type || '') !== 'Admin') {
      return res.status(403).json({ message: 'Service records are managed by MARINA administrator.' });
    }
    const supabase = getSupabase()!;
    const id = String(req.params.id || '').trim();
    await supabase.from('user_records').delete().eq('id', id).eq('user_id', resolved.user.id);
    return res.status(200).json({ message: 'Record removed.' });
  });
}

app.get('/ste/vaccination_record', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const rows = await getUserRecordsByType(resolved.user.id, 'vaccination_record');
  return res.status(200).json({ data: rows[0] || null });
});

const handleSaveVaccination = async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Unauthorized' });
  const supabase = getSupabase()!;
  const existing = await getUserRecordsByType(resolved.user.id, 'vaccination_record');
  const rawVac = req.body?.is_vaccinated;
  const vacBool =
    rawVac === true ||
    String(rawVac ?? '').trim().toLowerCase() === 'yes' ||
    String(rawVac ?? '').trim().toLowerCase() === 'true' ||
    String(rawVac ?? '').trim() === '1';
  const payload = {
    is_vaccinated: rawVac === false || String(rawVac ?? '').trim().toLowerCase() === 'no' || String(rawVac ?? '').trim().toLowerCase() === 'false' ? 'No' : (vacBool ? 'Yes' : 'No'),
    vaccine: String(req.body?.vaccine || req.body?.vaccine_type || '').trim(),
    dose: String(req.body?.dose || 'Fully vaccinated').trim(),
    first_dose_date: String(req.body?.first_dose_date || '').trim(),
    second_dose_date: String(req.body?.second_dose_date || '').trim(),
    updated_at: new Date().toISOString(),
  };
  if (existing[0]?.id) {
    await supabase
      .from('user_records')
      .update({ payload, updated_at: new Date().toISOString() })
      .eq('id', existing[0].id)
      .eq('user_id', resolved.user.id);
    return res.status(200).json({ message: 'Vaccination record saved.', data: { ...payload, id: existing[0].id } });
  }
  const { data: inserted } = await supabase
    .from('user_records')
    .insert({ user_id: resolved.user.id, user_email: resolved.user.email, record_type: 'vaccination_record', payload })
    .select('id')
    .single();
  return res.status(200).json({ message: 'Vaccination record saved.', data: { ...payload, id: inserted?.id } });
};
app.post('/ste/vaccination_record', handleSaveVaccination);
app.put('/ste/vaccination_record', handleSaveVaccination);

// Full Portal Sync Endpoint
app.get('/api/portal/sync', async (req: Request, res: Response) => {
  if (!getSupabase()) {
    const errRes = supabaseNotConfiguredError();
    return res.status(errRes.status).json(errRes.data);
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) return res.status(403).json({ message: 'Invalid or expired session token.' });
  const supabase = getSupabase()!;

  const [docsRes, recsRes, examSchedList] = await Promise.all([
    supabase
      .from('user_documents')
      .select('id, user_email, label, description, file_name, file_data, file_type, created_at')
      .eq('user_id', resolved.user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('user_records')
      .select('id, record_type, payload, created_at')
      .eq('user_id', resolved.user.id)
      .order('created_at', { ascending: false }),
    listGlobalExamSchedules(supabase).catch(() => []),
  ]);

  const byType: Record<string, any[]> = {};
  for (const row of recsRes.data || []) {
    byType[row.record_type] = byType[row.record_type] || [];
    byType[row.record_type].push({ ...(row.payload || {}), id: row.id, created_at: row.created_at });
  }

  return res.status(200).json({
    user: sanitizeDbUser(resolved.user),
    documents: docsRes.data || [],
    appointments: byType.appointment || [],
    applications: byType.application || [],
    serviceRecords: byType.service_record || [],
    medicalRecords: byType.medical_record || [],
    certificates: byType.certificate || [],
    trainings: byType.training || [],
    assessments: byType.assessment || [],
    vaccinationRecord: (byType.vaccination_record || [])[0] || null,
    examSchedules: examSchedList || [],
  });
});

// === ADMIN PANEL API ROUTES (STRICT ADMIN RBAC) ===

async function requireAdmin(req: Request, res: Response): Promise<{ user: Record<string, any>; token: string; supabase: SupabaseClient } | null> {
  const supabase = getSupabase();
  if (!supabase) {
    const errRes = supabaseNotConfiguredError();
    res.status(errRes.status).json(errRes.data);
    return null;
  }
  const resolved = await resolveSessionUser(req);
  if (!resolved) {
    res.status(401).json({ message: 'Authentication required. Please sign in.' });
    return null;
  }
  if (String(resolved.user.profile_type || '') !== 'Admin') {
    res.status(403).json({ message: 'Administrator access required.' });
    return null;
  }
  return { ...resolved, supabase };
}

function normalizeLimitationArray(raw: any): string[] {
  if (Array.isArray(raw)) {
    const items = raw
      .map((x) => String(x || '').trim().replace(/^[•●▪]\s*/, ''))
      .filter(Boolean);
    return items.length > 0 ? items : ['NONE'];
  }
  const str = String(raw || '').trim();
  if (!str) return ['NONE'];
  if (str.startsWith('[') && str.endsWith(']')) {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) return normalizeLimitationArray(parsed);
    } catch (_) {}
  }
  if (str.includes('\n')) {
    const items = str.split(/\r?\n/).map((s) => s.trim().replace(/^(?:[•●▪\-*]\s+)/, '')).filter(Boolean);
    return items.length > 0 ? items : ['NONE'];
  }
  const items = str.split(/[\n;]+/).map((s) => s.trim()).filter(Boolean);
  return items.length > 0 ? items : ['NONE'];
}

// Admin Overview Stats + Recent Activity
app.get('/api/admin/overview', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;

  const [usersCountRes, certsCountRes, docsCountRes, recsCountRes, recentUsersRes, recentCertsRes] = await Promise.all([
    supabase.from('users').select('*', { count: 'exact', head: true }),
    supabase.from('certificates').select('*', { count: 'exact', head: true }),
    supabase.from('user_documents').select('*', { count: 'exact', head: true }),
    supabase.from('user_records').select('*', { count: 'exact', head: true }),
    supabase.from('users').select('*').order('created_at', { ascending: false }).limit(6),
    supabase.from('certificates').select('*').order('updated_at', { ascending: false }).limit(6),
  ]);

  return res.status(200).json({
    counts: {
      users: usersCountRes.count || 0,
      certificates: certsCountRes.count || 0,
      documents: docsCountRes.count || 0,
      records: recsCountRes.count || 0,
    },
    mailConfigured: isMailConfigured(),
    recentUsers: (recentUsersRes.data || []).map(sanitizeDbUser),
    recentCertificates: recentCertsRes.data || [],
  });
});

// List All Users with Document & Record counts
app.get('/api/admin/users', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;

  const [usersRes, docsRes, recsRes] = await Promise.all([
    supabase.from('users').select('*').order('created_at', { ascending: false }),
    supabase.from('user_documents').select('id, user_id'),
    supabase.from('user_records').select('id, user_id'),
  ]);

  if (usersRes.error) {
    return res.status(500).json({ message: 'Failed to load users.' });
  }

  const docCounts: Record<string, number> = {};
  for (const d of docsRes.data || []) {
    docCounts[d.user_id] = (docCounts[d.user_id] || 0) + 1;
  }
  const recCounts: Record<string, number> = {};
  for (const r of recsRes.data || []) {
    recCounts[r.user_id] = (recCounts[r.user_id] || 0) + 1;
  }

  const users = (usersRes.data || []).map((u) => {
    const clean = sanitizeDbUser(u) || {};
    return {
      ...clean,
      documents_count: docCounts[u.id] || 0,
      records_count: recCounts[u.id] || 0,
    };
  });

  return res.status(200).json({ data: users });
});

// Create New User (Admin)
app.post('/api/admin/users', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;

  const data = req.body || {};
  const email = normalizeEmail(data.email);
  const password = String(data.password || '');
  const firstName = String(data.first_name || '').trim();
  const lastName = String(data.last_name || '').trim();

  if (!firstName) return res.status(422).json({ message: 'First name is required.' });
  if (!lastName) return res.status(422).json({ message: 'Last name is required.' });
  if (!email || !email.includes('@') || !email.includes('.')) {
    return res.status(422).json({ message: 'Please provide a valid email address.' });
  }
  if (!password || password.length < 6) {
    return res.status(422).json({ message: 'Password must be at least 6 characters.' });
  }

  const { data: existingEmail } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
  if (existingEmail) {
    return res.status(422).json({ message: 'An account with this email already exists.' });
  }

  const requestedSrn = String(data.srn || '').trim() || generateSrnNumber();
  const { data: existingSrn } = await supabase.from('users').select('id').eq('srn', requestedSrn).maybeSingle();
  if (existingSrn) {
    return res.status(422).json({ message: 'A user with this SRN already exists.' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPasswordScrypt(password, salt);
  const now = new Date().toISOString();

  const insertPayload: Record<string, any> = {
    srn: requestedSrn,
    email,
    password_salt: salt,
    password_hash: passwordHash,
    first_name: firstName,
    middle_name: String(data.middle_name || '').trim(),
    last_name: lastName,
    suffix: String(data.suffix || '').trim(),
    gender: String(data.gender || 'MALE').trim() || 'MALE',
    birth_date: normalizeBirthDate(data.birth_date),
    profile_type: data.profile_type === 'Admin' ? 'Admin' : 'SiteUser',
    is_verified: data.is_verified !== undefined ? Boolean(data.is_verified) : true,
    is_first_login: data.is_first_login !== undefined ? Number(data.is_first_login) : 0,
    created_at: now,
    updated_at: now,
  };

  for (const field of ALLOWED_PROFILE_FIELDS) {
    if (data[field] !== undefined && insertPayload[field] === undefined) {
      insertPayload[field] = String(data[field] || '').trim();
    }
  }
  if (!insertPayload.highest_educational_attainment) insertPayload.highest_educational_attainment = 'COLLEGE';
  if (!insertPayload.distinguishing_mark) insertPayload.distinguishing_mark = 'NONE';

  const { data: inserted, error } = await supabase.from('users').insert(insertPayload).select('*').single();
  if (error || !inserted) {
    console.error('[Admin create user error]', error?.message);
    return res.status(500).json({ message: error?.message || 'Failed to create user.' });
  }

  return res.status(201).json({
    message: 'User account created successfully.',
    data: { ...sanitizeDbUser(inserted), documents_count: 0, records_count: 0 },
  });
});

// Get Full User Details + Documents + All Portal Records
app.get('/api/admin/users/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const userId = String(req.params.id || '').trim();
  if (!userId) return res.status(400).json({ message: 'User ID is required.' });

  const { data: user, error: userErr } = await supabase.from('users').select('*').eq('id', userId).maybeSingle();
  if (userErr || !user) return res.status(404).json({ message: 'User not found.' });

  const [docsRes, recsRes] = await Promise.all([
    supabase
      .from('user_documents')
      .select('id, user_id, user_email, label, description, file_name, file_type, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
    supabase
      .from('user_records')
      .select('id, user_id, record_type, payload, created_at, updated_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
  ]);

  const records = await Promise.all(
    (recsRes.data || []).map(async (r) => {
      const payload = r.payload || {};
      let qrMeta: { qr_url?: string; qr_data_url?: string } = {};
      if (r.record_type === 'certificate') {
        const serialVal = String(payload.serial_no || payload.serial_number || payload.certificate_no || '').trim();
        if (serialVal) {
          qrMeta = await generateCertificateQrAssets(serialVal);
        }
      }
      return {
        id: r.id,
        user_id: r.user_id,
        record_type: r.record_type,
        payload,
        ...qrMeta,
        created_at: r.created_at,
        updated_at: r.updated_at,
      };
    })
  );

  return res.status(200).json({
    user: sanitizeDbUser(user),
    documents: docsRes.data || [],
    records,
  });
});

// Update Everything About Any User
app.put('/api/admin/users/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const userId = String(req.params.id || '').trim();
  if (!userId) return res.status(400).json({ message: 'User ID is required.' });

  const { data: existing } = await supabase.from('users').select('*').eq('id', userId).maybeSingle();
  if (!existing) return res.status(404).json({ message: 'User not found.' });

  const data = req.body || {};
  const updates: Record<string, any> = { updated_at: new Date().toISOString() };

  for (const field of ALLOWED_PROFILE_FIELDS) {
    if (data[field] !== undefined) {
      updates[field] = field === 'birth_date'
        ? normalizeBirthDate(data[field])
        : String(data[field] ?? '').trim();
    }
  }

  if (data.email !== undefined) {
    const nextEmail = normalizeEmail(data.email);
    if (!nextEmail || !nextEmail.includes('@')) {
      return res.status(422).json({ message: 'Invalid email address.' });
    }
    if (nextEmail !== existing.email) {
      const { data: conflict } = await supabase.from('users').select('id').eq('email', nextEmail).neq('id', userId).maybeSingle();
      if (conflict) return res.status(422).json({ message: 'Another user already uses that email address.' });
      updates.email = nextEmail;
    }
  }

  if (data.srn !== undefined) {
    const nextSrn = String(data.srn || '').trim();
    if (!nextSrn) return res.status(422).json({ message: 'SRN cannot be empty.' });
    if (nextSrn !== existing.srn) {
      const { data: conflict } = await supabase.from('users').select('id').eq('srn', nextSrn).neq('id', userId).maybeSingle();
      if (conflict) return res.status(422).json({ message: 'Another user already has that SRN.' });
      updates.srn = nextSrn;
    }
  }

  if (data.profile_type !== undefined) {
    const targetRole = data.profile_type === 'Admin' ? 'Admin' : 'SiteUser';
    if (userId === ctx.user.id && targetRole !== 'Admin') {
      return res.status(400).json({ message: 'You cannot remove your own Admin role.' });
    }
    updates.profile_type = targetRole;
  }

  if (data.is_verified !== undefined) updates.is_verified = Boolean(data.is_verified);
  if (data.is_first_login !== undefined) updates.is_first_login = Number(data.is_first_login) ? 1 : 0;

  if (data.new_password !== undefined && String(data.new_password).length > 0) {
    const np = String(data.new_password);
    if (np.length < 6) return res.status(422).json({ message: 'New password must be at least 6 characters.' });
    const salt = crypto.randomBytes(16).toString('hex');
    updates.password_salt = salt;
    updates.password_hash = hashPasswordScrypt(np, salt);
  }

  const { data: updated, error } = await supabase.from('users').update(updates).eq('id', userId).select('*').single();
  if (error || !updated) {
    console.error('[Admin update user error]', error?.message);
    return res.status(500).json({ message: error?.message || 'Failed to update user details.' });
  }

  if (updates.email && updates.email !== existing.email) {
    await Promise.all([
      supabase.from('user_documents').update({ user_email: updates.email }).eq('user_id', userId),
      supabase.from('user_records').update({ user_email: updates.email }).eq('user_id', userId),
      supabase.from('user_sessions').update({ email: updates.email }).eq('user_id', userId),
    ]);
  }

  return res.status(200).json({ message: 'User profile updated in Supabase.', data: sanitizeDbUser(updated) });
});

// Delete User (Admin)
app.delete('/api/admin/users/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const userId = String(req.params.id || '').trim();
  if (!userId) return res.status(400).json({ message: 'User ID is required.' });
  if (userId === ctx.user.id) {
    return res.status(400).json({ message: 'You cannot delete the currently active Admin account.' });
  }
  const { error } = await supabase.from('users').delete().eq('id', userId);
  if (error) return res.status(500).json({ message: 'Failed to delete user.' });
  return res.status(200).json({ message: 'User account and associated records removed.' });
});

// Admin Documents Management (Global & Per-User)
app.get('/api/admin/documents', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;

  const [docsRes, usersRes] = await Promise.all([
    supabase.from('user_documents').select('id, user_id, user_email, label, description, file_name, file_type, created_at').order('created_at', { ascending: false }),
    supabase.from('users').select('id, first_name, middle_name, last_name, suffix, srn, email'),
  ]);
  if (docsRes.error) return res.status(500).json({ message: 'Failed to load documents.' });

  const userMap: Record<string, any> = {};
  for (const u of usersRes.data || []) {
    userMap[u.id] = {
      name: [u.first_name, u.middle_name, u.last_name, u.suffix].filter(Boolean).join(' ').trim(),
      srn: u.srn,
      email: u.email,
    };
  }

  const rows = (docsRes.data || []).map((d) => ({
    ...d,
    user_name: userMap[d.user_id]?.name || d.user_email,
    user_srn: userMap[d.user_id]?.srn || '',
  }));

  return res.status(200).json({ data: rows });
});

app.get('/api/admin/documents/:docId', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const docId = String(req.params.docId || '').trim();
  const { data: doc, error } = await supabase.from('user_documents').select('*').eq('id', docId).maybeSingle();
  if (error || !doc) return res.status(404).json({ message: 'Document not found.' });
  return res.status(200).json({ data: doc });
});

app.put('/api/admin/documents/:docId', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const docId = String(req.params.docId || '').trim();
  const { data: existing } = await supabase.from('user_documents').select('*').eq('id', docId).maybeSingle();
  if (!existing) return res.status(404).json({ message: 'Document not found.' });

  const updates: Record<string, any> = {};
  if (req.body?.label !== undefined) {
    const lbl = String(req.body.label || '').trim();
    if (!lbl) return res.status(422).json({ message: 'Document label cannot be empty.' });
    updates.label = lbl;
  }
  if (req.body?.description !== undefined) {
    updates.description = String(req.body.description || '').trim();
  }
  if (req.body?.file_name !== undefined && String(req.body.file_name || '').trim()) {
    updates.file_name = String(req.body.file_name).trim();
  }
  if (req.body?.file_data !== undefined && String(req.body.file_data || '').trim()) {
    updates.file_data = String(req.body.file_data);
  }
  if (req.body?.file_type !== undefined && String(req.body.file_type || '').trim()) {
    updates.file_type = String(req.body.file_type).trim();
  }

  const { data: updated, error } = await supabase
    .from('user_documents')
    .update(updates)
    .eq('id', docId)
    .select('id, user_id, user_email, label, description, file_name, file_type, created_at')
    .single();

  if (error || !updated) {
    return res.status(500).json({ message: error?.message || 'Failed to update document.' });
  }
  return res.status(200).json({ message: 'Document updated successfully.', data: updated });
});

app.post('/api/admin/users/:id/documents', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const userId = String(req.params.id || '').trim();

  const { data: targetUser } = await supabase.from('users').select('id, email').eq('id', userId).maybeSingle();
  if (!targetUser) return res.status(404).json({ message: 'Target user not found.' });

  const label = String(req.body?.label || '').trim() || String(req.body?.file_name || '').trim();
  if (!label) return res.status(422).json({ message: 'Document label or file name is required.' });

  const { data: inserted, error } = await supabase
    .from('user_documents')
    .insert({
      user_id: targetUser.id,
      user_email: targetUser.email,
      label,
      description: String(req.body?.description || '').trim(),
      file_name: String(req.body?.file_name || '').trim(),
      file_data: String(req.body?.file_data || ''),
      file_type: String(req.body?.file_type || '').trim(),
    })
    .select('id, user_id, user_email, label, description, file_name, file_type, created_at')
    .single();

  if (error || !inserted) {
    return res.status(500).json({ message: error?.message || 'Failed to upload document.' });
  }
  return res.status(201).json({ message: 'Document attached to user account.', data: inserted });
});

app.delete('/api/admin/documents/:docId', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const docId = String(req.params.docId || '').trim();
  const { error } = await supabase.from('user_documents').delete().eq('id', docId);
  if (error) return res.status(500).json({ message: 'Failed to delete document.' });
  return res.status(200).json({ message: 'Document removed.' });
});

// Admin Portal Records Under Any User (Certificates, Training, Medical, Sea Service, Vaccination, Assessments, Applications, Appointments)
const ALLOWED_ADMIN_RECORD_TYPES = new Set([
  'certificate',
  'training',
  'medical_record',
  'service_record',
  'vaccination_record',
  'assessment',
  'application',
  'appointment',
]);

app.post('/api/admin/users/:id/records', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const userId = String(req.params.id || '').trim();
  const recordType = String(req.body?.record_type || '').trim();
  let payload = req.body?.payload && typeof req.body.payload === 'object' ? { ...req.body.payload } : {};

  if (!ALLOWED_ADMIN_RECORD_TYPES.has(recordType)) {
    return res.status(422).json({ message: 'Invalid record_type.' });
  }
  if (recordType === 'service_record') {
    payload = normalizeServiceRecordPayload(payload);
  }
  if (recordType === 'certificate') {
    const fnArr = normalizeFunctionArray(payload.functions !== undefined ? payload.functions : (payload.function_name !== undefined ? payload.function_name : payload.function));
    payload.functions = fnArr;
    payload.function_name = fnArr.join('\n');
    const capArr = normalizeCapacityArray(payload.capacities !== undefined ? payload.capacities : payload.capacity);
    payload.capacities = capArr;
    payload.capacity = capArr.join('\n');
    const limArr = normalizeLimitationArray(payload.limitations !== undefined ? payload.limitations : payload.limitation);
    payload.limitations = limArr;
    payload.limitation = limArr.join('\n');
    const serialVal = String(payload.serial_no || payload.serial_number || payload.certificate_no || '').trim();
    if (serialVal) payload.qr_code = buildSiteCertificateQrUrl(serialVal);
  }
  const { data: targetUser } = await supabase.from('users').select('id, email').eq('id', userId).maybeSingle();
  if (!targetUser) return res.status(404).json({ message: 'Target user not found.' });

  if (recordType === 'vaccination_record') {
    const { data: existingVac } = await supabase
      .from('user_records')
      .select('id')
      .eq('user_id', targetUser.id)
      .eq('record_type', 'vaccination_record')
      .maybeSingle();
    if (existingVac) {
      const { data: updated, error } = await supabase
        .from('user_records')
        .update({ payload, updated_at: new Date().toISOString() })
        .eq('id', existingVac.id)
        .select('id, user_id, record_type, payload, created_at, updated_at')
        .single();
      if (error || !updated) return res.status(500).json({ message: 'Failed to update vaccination record.' });
      return res.status(200).json({ message: 'Vaccination record updated.', data: updated });
    }
  }

  if (recordType === 'application' && !payload.txn_no) {
    payload.txn_no = `TXN-${crypto.randomInt(1000000, 9999999)}`;
    payload.transaction_date = payload.transaction_date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  if (recordType === 'appointment' && !payload.reference_no) {
    payload.reference_no = `MISMO-${crypto.randomInt(100000, 999999)}`;
  }

  const { data: inserted, error } = await supabase
    .from('user_records')
    .insert({
      user_id: targetUser.id,
      user_email: targetUser.email,
      record_type: recordType,
      payload,
    })
    .select('id, user_id, record_type, payload, created_at, updated_at')
    .single();

  if (error || !inserted) {
    return res.status(500).json({ message: error?.message || 'Failed to add user record.' });
  }
  let qrMeta: { qr_url?: string; qr_data_url?: string } = {};
  if (recordType === 'certificate') {
    const serialVal = String(payload.serial_no || payload.serial_number || payload.certificate_no || '').trim();
    if (serialVal) {
      qrMeta = await generateCertificateQrAssets(serialVal);
    }
  }
  return res.status(201).json({ message: 'Record added under user account.', data: { ...inserted, ...qrMeta } });
});

app.put('/api/admin/records/:recordId', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const recordId = String(req.params.recordId || '').trim();
  const payload = req.body?.payload && typeof req.body.payload === 'object' ? req.body.payload : (req.body || {});
  const { data: existing } = await supabase.from('user_records').select('id, record_type, payload').eq('id', recordId).maybeSingle();
  if (!existing) return res.status(404).json({ message: 'Record not found.' });
  let merged = { ...(existing.payload || {}), ...payload };
  if (existing.record_type === 'service_record') {
    merged = normalizeServiceRecordPayload(merged);
  }
  if (existing.record_type === 'certificate') {
    const fnArr = normalizeFunctionArray(merged.functions !== undefined ? merged.functions : (merged.function_name !== undefined ? merged.function_name : merged.function));
    merged.functions = fnArr;
    merged.function_name = fnArr.join('\n');
    const capArr = normalizeCapacityArray(merged.capacities !== undefined ? merged.capacities : merged.capacity);
    merged.capacities = capArr;
    merged.capacity = capArr.join('\n');
    const limArr = normalizeLimitationArray(merged.limitations !== undefined ? merged.limitations : merged.limitation);
    merged.limitations = limArr;
    merged.limitation = limArr.join('\n');
    const serialVal = String(merged.serial_no || merged.serial_number || merged.certificate_no || '').trim();
    if (serialVal) {
      merged.qr_code = buildSiteCertificateQrUrl(serialVal);
    }
  }
  const { data: updated, error } = await supabase
    .from('user_records')
    .update({ payload: merged, updated_at: new Date().toISOString() })
    .eq('id', recordId)
    .select('id, user_id, record_type, payload, created_at, updated_at')
    .single();
  if (error || !updated) return res.status(500).json({ message: 'Failed to update record.' });
  let qrMeta: { qr_url?: string; qr_data_url?: string } = {};
  if (existing.record_type === 'certificate') {
    const serialVal = String(merged.serial_no || merged.serial_number || merged.certificate_no || '').trim();
    if (serialVal) {
      qrMeta = await generateCertificateQrAssets(serialVal);
    }
  }
  return res.status(200).json({ message: 'Record updated.', data: { ...updated, ...qrMeta } });
});

app.delete('/api/admin/records/:recordId', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const recordId = String(req.params.recordId || '').trim();
  const { error } = await supabase.from('user_records').delete().eq('id', recordId);
  if (error) return res.status(500).json({ message: 'Failed to remove record.' });
  return res.status(200).json({ message: 'Record removed.' });
});

// Admin Verified Certificates CRUD (public.certificates)
async function upsertCertBirthDateMeta(
  supabase: SupabaseClient,
  serialNumber: string,
  birthDate: string
): Promise<void> {
  const cleanSerial = String(serialNumber || '').trim().toUpperCase();
  const cleanDob = String(birthDate || '').trim();
  if (!cleanSerial) return;
  try {
    const { data: rows } = await supabase
      .from('user_records')
      .select('id, payload')
      .eq('record_type', 'cert_meta');
    const existing = (rows || []).find(
      (r: any) => String(r?.payload?.serial_number || '').trim().toUpperCase() === cleanSerial
    );
    if (existing) {
      await supabase
        .from('user_records')
        .update({
          payload: { ...(existing.payload || {}), serial_number: cleanSerial, birth_date: cleanDob },
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id);
      return;
    }
    if (!cleanDob) return;
    const anchor = await getAnchorUserForGlobalSchedules(supabase);
    if (!anchor) return;
    await supabase.from('user_records').insert({
      user_id: anchor.id,
      user_email: anchor.email,
      record_type: 'cert_meta',
      payload: { serial_number: cleanSerial, birth_date: cleanDob },
    });
  } catch {
    // Non-fatal optional metadata store
  }
}

app.get('/api/admin/certificates', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const [certsRes, usersRes, metaRes] = await Promise.all([
    supabase.from('certificates').select('*').order('updated_at', { ascending: false }),
    supabase.from('users').select('id, first_name, middle_name, last_name, suffix, birth_date, photo'),
    supabase.from('user_records').select('user_id, record_type, payload').in('record_type', ['cert_meta', 'certificate']),
  ]);
  if (certsRes.error) return res.status(500).json({ message: 'Failed to load verified certificates.' });

  const userById: Record<string, any> = {};
  const userByName: Record<string, any> = {};
  for (const u of usersRes.data || []) {
    userById[u.id] = u;
    const normName = [u.first_name, u.middle_name, u.last_name, u.suffix]
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
    if (normName) userByName[normName] = u;
  }

  const dobBySerial: Record<string, string> = { '66870975': 'August 15, 1994' };
  for (const rec of metaRes.data || []) {
    const p = rec?.payload || {};
    if (rec.record_type === 'cert_meta') {
      const sn = String(p.serial_number || '').trim().toUpperCase();
      if (sn && p.birth_date !== undefined) dobBySerial[sn] = String(p.birth_date || '').trim();
    } else if (rec.record_type === 'certificate') {
      const sn = String(p.serial_no || p.serial_number || p.certificate_no || '').trim().toUpperCase();
      const linkedUser = userById[rec.user_id];
      const dob = String(p.birth_date || linkedUser?.birth_date || '').trim();
      if (sn && dob && !dobBySerial[sn]) dobBySerial[sn] = dob;
    }
  }

  const enriched = await Promise.all(
    (certsRes.data || []).map(async (c: any) => {
      const serialVal = String(c.serial_number || c.certificate_no || '').trim();
      const serialUpper = serialVal.toUpperCase();
      const normName = String(c.full_name || '').replace(/\s+/g, ' ').trim().toUpperCase();
      const matchedUser = userByName[normName];
      const birthDate = dobBySerial[serialUpper] || String(matchedUser?.birth_date || '').trim();
      const qrAssets = serialVal ? await generateCertificateQrAssets(serialVal) : { qr_url: '', qr_data_url: '' };
      return {
        ...c,
        functions: extractFunctions(c),
        capacities: extractCapacities(c),
        limitations: extractLimitations(c),
        birth_date: birthDate,
        photo: resolveOfficerPhotoUrl([c.photo, c.image_url, c.document_url, matchedUser?.photo], serialVal),
        qr_url: qrAssets.qr_url,
        qr_data_url: qrAssets.qr_data_url,
      };
    })
  );
  return res.status(200).json({ data: enriched });
});

app.get('/api/admin/qr-code', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const serialNumber = String(req.query.serial_number || req.query.serial || '').trim();
  if (!serialNumber || serialNumber.length > 128) {
    return res.status(422).json({ ok: false, message: 'A valid serial number is required to generate a QR code.' });
  }
  const qrUrl = buildSiteCertificateQrUrl(serialNumber);
  try {
    const [dataUrl, svg] = await Promise.all([
      QRCode.toDataURL(qrUrl, {
        width: 420,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: { dark: '#0f172a', light: '#ffffff' },
      }),
      QRCode.toString(qrUrl, {
        type: 'svg',
        width: 280,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: { dark: '#0f172a', light: '#ffffff' },
      }),
    ]);
    return res.status(200).json({
      ok: true,
      serial_number: serialNumber,
      qr_url: qrUrl,
      data_url: dataUrl,
      svg,
    });
  } catch (err: any) {
    console.error('[Admin QR generation error]', err?.message || err);
    return res.status(500).json({ ok: false, message: 'Failed to generate certificate QR code.' });
  }
});

app.post('/api/admin/certificates', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const d = req.body || {};
  const serialNumber = String(d.serial_number || '').trim().toUpperCase();
  const fullName = String(d.full_name || '').trim().toUpperCase();

  if (!serialNumber) return res.status(422).json({ message: 'Serial number is required.' });
  if (!fullName) return res.status(422).json({ message: 'Full name is required.' });

  const parts = fullName.split(/\s+/).filter(Boolean);
  const certNo = String(d.certificate_no || d.certificate_number || serialNumber).trim().toUpperCase();
  const photoVal = resolveOfficerPhotoUrl([d.photo, d.image_url, d.document_url], serialNumber);
  const funcArr = normalizeFunctionArray(d.functions !== undefined ? d.functions : (d.function_name !== undefined ? d.function_name : d.function));
  const titleVal = String(d.title_of_certificate || (funcArr.length ? funcArr[0] : '')).trim();
  const funcVal = funcArr.length > 0 ? funcArr.join('\n') : String(d.title_of_certificate || '').trim();
  const finalFuncArr = funcArr.length > 0 ? funcArr : (funcVal ? [funcVal] : []);
  const capacityArr = normalizeCapacityArray(d.capacities !== undefined ? d.capacities : d.capacity);
  const capacityStr = capacityArr.join('\n');
  const limitationsArr = normalizeLimitationArray(d.limitations !== undefined ? d.limitations : d.limitation);
  const now = new Date().toISOString();

  const payload = {
    id: String(d.id || serialNumber).trim(),
    serial_number: serialNumber,
    certificate_no: certNo,
    certificate_number: certNo,
    full_name: fullName,
    first_name: String(d.first_name || parts[0] || '').trim().toUpperCase(),
    middle_name: String(d.middle_name || (parts.length > 2 ? parts.slice(1, -1).join(' ') : '')).trim().toUpperCase(),
    last_name: String(d.last_name || (parts.length > 1 ? parts[parts.length - 1] : '')).trim().toUpperCase(),
    certificate_type: String(d.certificate_type || 'Certificate of Competency').trim(),
    title_of_certificate: titleVal,
    function_name: funcVal,
    level_of_responsibility: String(d.level_of_responsibility || 'Operational').trim(),
    regulation_no: String(d.regulation_no || '').trim(),
    capacity: capacityStr,
    status: String(d.status || 'VALID').trim().toUpperCase(),
    issue_date: String(d.issue_date || '').trim(),
    expiry_date: String(d.expiry_date || '').trim(),
    revalidation_date: String(d.revalidation_date || '--').trim() || '--',
    limitations: limitationsArr,
    remarks: String(d.remarks || 'Verified MARINA MISMO Record').trim(),
    document_url: photoVal,
    image_url: photoVal,
    photo: photoVal,
    qr_code: buildSiteCertificateQrUrl(serialNumber),
    verification_type: 'certificate',
    created_at: now,
    updated_at: now,
  };
  const birthDate = String(d.birth_date || '').trim();

  const { data: existing } = await supabase.from('certificates').select('id').eq('serial_number', serialNumber).maybeSingle();
  if (existing) return res.status(422).json({ message: `Certificate with serial number "${serialNumber}" already exists.` });

  const { data: inserted, error } = await supabase.from('certificates').insert(payload).select('*').single();
  if (error || !inserted) {
    console.error('[Admin insert cert error]', error?.message);
    return res.status(500).json({ message: error?.message || 'Failed to add verified certificate.' });
  }
  if (birthDate) {
    await upsertCertBirthDateMeta(supabase, serialNumber, birthDate);
  }
  const qrAssets = await generateCertificateQrAssets(serialNumber);
  return res.status(201).json({
    message: 'Verified certificate added to Supabase.',
    data: { ...inserted, functions: finalFuncArr, capacities: capacityArr, birth_date: birthDate, ...qrAssets },
  });
});

app.put('/api/admin/certificates/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const certId = String(req.params.id || '').trim();
  const d = req.body || {};

  const { data: existing } = await supabase.from('certificates').select('*').eq('id', certId).maybeSingle();
  if (!existing) return res.status(404).json({ message: 'Verified certificate not found.' });

  const serialNumber = d.serial_number !== undefined ? String(d.serial_number).trim().toUpperCase() : existing.serial_number;
  if (!serialNumber) return res.status(422).json({ message: 'Serial number is required.' });
  if (serialNumber !== existing.serial_number) {
    const { data: conflict } = await supabase.from('certificates').select('id').eq('serial_number', serialNumber).neq('id', certId).maybeSingle();
    if (conflict) return res.status(422).json({ message: 'Another certificate already uses that serial number.' });
  }

  const fullName = d.full_name !== undefined ? String(d.full_name).trim().toUpperCase() : existing.full_name;
  const parts = fullName.split(/\s+/).filter(Boolean);
  const certNo = d.certificate_no !== undefined || d.certificate_number !== undefined
    ? String(d.certificate_no || d.certificate_number || '').trim().toUpperCase()
    : existing.certificate_no;
  const photoVal = d.photo !== undefined || d.image_url !== undefined || d.document_url !== undefined
    ? String(d.photo || d.image_url || d.document_url || '').trim()
    : (existing.photo || existing.image_url || existing.document_url);
  const hasFnUpdate = d.functions !== undefined || d.function_name !== undefined || d.function !== undefined;
  const funcArr = hasFnUpdate
    ? normalizeFunctionArray(d.functions !== undefined ? d.functions : (d.function_name !== undefined ? d.function_name : d.function))
    : extractFunctions(existing);
  const hasCapUpdate = d.capacities !== undefined || d.capacity !== undefined;
  const capacityArr = hasCapUpdate
    ? normalizeCapacityArray(d.capacities !== undefined ? d.capacities : d.capacity)
    : extractCapacities(existing);
  const hasLimUpdate = d.limitations !== undefined || d.limitation !== undefined;

  const updates = {
    serial_number: serialNumber,
    certificate_no: certNo,
    certificate_number: certNo,
    full_name: fullName,
    first_name: d.first_name !== undefined ? String(d.first_name).trim().toUpperCase() : (parts[0] || existing.first_name),
    middle_name: d.middle_name !== undefined ? String(d.middle_name).trim().toUpperCase() : (parts.length > 2 ? parts.slice(1, -1).join(' ') : existing.middle_name),
    last_name: d.last_name !== undefined ? String(d.last_name).trim().toUpperCase() : (parts.length > 1 ? parts[parts.length - 1] : existing.last_name),
    certificate_type: d.certificate_type !== undefined ? String(d.certificate_type).trim() : existing.certificate_type,
    title_of_certificate: d.title_of_certificate !== undefined ? String(d.title_of_certificate).trim() : existing.title_of_certificate,
    function_name: hasFnUpdate ? funcArr.join('\n') : existing.function_name,
    level_of_responsibility: d.level_of_responsibility !== undefined ? String(d.level_of_responsibility).trim() : existing.level_of_responsibility,
    regulation_no: d.regulation_no !== undefined ? String(d.regulation_no).trim() : existing.regulation_no,
    capacity: hasCapUpdate ? capacityArr.join('\n') : existing.capacity,
    status: d.status !== undefined ? String(d.status).trim().toUpperCase() : existing.status,
    issue_date: d.issue_date !== undefined ? String(d.issue_date).trim() : existing.issue_date,
    expiry_date: d.expiry_date !== undefined ? String(d.expiry_date).trim() : existing.expiry_date,
    revalidation_date: d.revalidation_date !== undefined ? (String(d.revalidation_date).trim() || '--') : existing.revalidation_date,
    limitations: hasLimUpdate ? normalizeLimitationArray(d.limitations !== undefined ? d.limitations : d.limitation) : existing.limitations,
    remarks: d.remarks !== undefined ? String(d.remarks).trim() : existing.remarks,
    document_url: photoVal,
    image_url: photoVal,
    photo: photoVal,
    qr_code: buildSiteCertificateQrUrl(serialNumber),
    updated_at: new Date().toISOString(),
  };

  const { data: updated, error } = await supabase.from('certificates').update(updates).eq('id', certId).select('*').single();
  if (error || !updated) {
    return res.status(500).json({ message: error?.message || 'Failed to update certificate.' });
  }
  const birthDate = d.birth_date !== undefined ? String(d.birth_date || '').trim() : '';
  if (d.birth_date !== undefined) {
    await upsertCertBirthDateMeta(supabase, serialNumber, birthDate);
  }
  const qrAssets = await generateCertificateQrAssets(serialNumber);
  return res.status(200).json({
    message: 'Verified certificate updated.',
    data: { ...updated, functions: funcArr, capacities: capacityArr, ...(d.birth_date !== undefined ? { birth_date: birthDate } : {}), ...qrAssets },
  });
});

app.delete('/api/admin/certificates/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const certId = String(req.params.id || '').trim();
  const { error } = await supabase.from('certificates').delete().eq('id', certId);
  if (error) return res.status(500).json({ message: 'Failed to delete verified certificate.' });
  return res.status(200).json({ message: 'Verified certificate deleted.' });
});

// === GLOBAL EXAMINATION SCHEDULES (Supabase user_records / exam_schedules + Seeded November 2026 Layout) ===

const DEFAULT_EXAM_SCHEDULES = [
  { schedule_date: '2026-11-03', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'ILOILO', more_count: 7 },
  { schedule_date: '2026-11-04', period_time: '8 - 10 AM', available: 0, category: 'REGULAR', department: 'GMDSS', venue: 'ILOILO', more_count: 9 },
  { schedule_date: '2026-11-05', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'ILOILO', more_count: 7 },
  { schedule_date: '2026-11-06', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'DECK', venue: 'ILOILO', more_count: 3 },
  { schedule_date: '2026-11-09', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'DECK', venue: 'MANILA', more_count: 3 },
  { schedule_date: '2026-11-10', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'MANILA', more_count: 3 },
  { schedule_date: '2026-11-11', period_time: '8 - 10 AM', available: 0, category: 'REGULAR', department: 'GMDSS', venue: 'MANILA', more_count: 4 },
  { schedule_date: '2026-11-12', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'MANILA', more_count: 3 },
  { schedule_date: '2026-11-16', period_time: '8 - 12 AM', available: 1, category: 'REGULAR', department: 'DECK', venue: 'DAVAO', more_count: 7 },
  { schedule_date: '2026-11-17', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'DAVAO', more_count: 3 },
  { schedule_date: '2026-11-18', period_time: '8 - 10 AM', available: 0, category: 'REGULAR', department: 'GMDSS', venue: 'DAVAO', more_count: 4 },
  { schedule_date: '2026-11-19', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'DAVAO', more_count: 7 },
  { schedule_date: '2026-11-20', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'DECK', venue: 'DAVAO', more_count: 7 },
  { schedule_date: '2026-11-23', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'DECK', venue: 'CEBU', more_count: 6 },
  { schedule_date: '2026-11-24', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'CEBU', more_count: 6 },
  { schedule_date: '2026-11-25', period_time: '8 - 10 AM', available: 0, category: 'REGULAR', department: 'GMDSS', venue: 'CEBU', more_count: 7 },
  { schedule_date: '2026-11-26', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'ENGINE', venue: 'CEBU', more_count: 6 },
  { schedule_date: '2026-11-27', period_time: '8 - 12 AM', available: 0, category: 'REGULAR', department: 'DECK', venue: 'CEBU', more_count: 6 },
  { schedule_date: '2026-12-01', period_time: '8 - 12 AM', available: 42, category: 'REGULAR', department: 'ENGINE', venue: 'MANILA', more_count: 7 },
  { schedule_date: '2026-12-02', period_time: '8 - 10 AM', available: 46, category: 'REGULAR', department: 'GMDSS', venue: 'MANILA', more_count: 9 },
  { schedule_date: '2026-12-03', period_time: '8 - 12 AM', available: 22, category: 'REGULAR', department: 'ENGINE', venue: 'DAVAO', more_count: 7 },
  { schedule_date: '2026-12-04', period_time: '8 - 12 AM', available: 58, category: 'REGULAR', department: 'DECK', venue: 'MANILA', more_count: 7 },
];

async function getAnchorUserForGlobalSchedules(supabase: SupabaseClient): Promise<{ id: string; email: string } | null> {
  const { data: adminUser } = await supabase
    .from('users')
    .select('id, email')
    .eq('profile_type', 'Admin')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle();
  if (adminUser) return adminUser;
  const { data: anyUser } = await supabase
    .from('users')
    .select('id, email')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle();
  return anyUser || null;
}

async function listGlobalExamSchedules(supabase: SupabaseClient): Promise<any[]> {
  // First check if dedicated exam_schedules table exists
  const directRes = await supabase
    .from('exam_schedules')
    .select('*')
    .order('schedule_date', { ascending: true });

  if (!directRes.error) {
    const rows = directRes.data || [];
    if (rows.length === 0) {
      const { data: metaRows } = await supabase
        .from('user_records')
        .select('id')
        .eq('record_type', 'exam_schedule_meta')
        .limit(1);
      if (!metaRows || metaRows.length === 0) {
        const anchor = await getAnchorUserForGlobalSchedules(supabase);
        await supabase.from('exam_schedules').insert(DEFAULT_EXAM_SCHEDULES.map((item) => ({ ...item })));
        if (anchor) {
          await supabase.from('user_records').insert({
            user_id: anchor.id,
            user_email: anchor.email,
            record_type: 'exam_schedule_meta',
            payload: { seeded: true },
          });
        }
        const reFetch = await supabase.from('exam_schedules').select('*').order('schedule_date', { ascending: true });
        return reFetch.data || [];
      }
    }
    return rows;
  }

  // Fallback to user_records (already provisioned in Supabase without requiring DDL)
  const { data: recRows, error: recErr } = await supabase
    .from('user_records')
    .select('id, payload, created_at, updated_at')
    .eq('record_type', 'exam_schedule_global')
    .order('created_at', { ascending: true });

  if (recErr) {
    return DEFAULT_EXAM_SCHEDULES.map((item, idx) => ({ ...item, id: `seed-${idx + 1}` }));
  }

  const list = (recRows || []).map((r) => ({ ...(r.payload || {}), id: r.id, created_at: r.created_at, updated_at: r.updated_at }));
  if (list.length === 0) {
    const { data: metaRows } = await supabase
      .from('user_records')
      .select('id')
      .eq('record_type', 'exam_schedule_meta')
      .limit(1);
    if (!metaRows || metaRows.length === 0) {
      const anchor = await getAnchorUserForGlobalSchedules(supabase);
      if (anchor) {
        await supabase.from('user_records').insert(
          DEFAULT_EXAM_SCHEDULES.map((item) => ({
            user_id: anchor.id,
            user_email: anchor.email,
            record_type: 'exam_schedule_global',
            payload: item,
          }))
        );
        await supabase.from('user_records').insert({
          user_id: anchor.id,
          user_email: anchor.email,
          record_type: 'exam_schedule_meta',
          payload: { seeded: true },
        });
        const reFetch = await supabase
          .from('user_records')
          .select('id, payload, created_at, updated_at')
          .eq('record_type', 'exam_schedule_global')
          .order('created_at', { ascending: true });
        return (reFetch.data || [])
          .map((r) => ({ ...(r.payload || {}), id: r.id, created_at: r.created_at, updated_at: r.updated_at }))
          .sort((a, b) => String(a.schedule_date || '').localeCompare(String(b.schedule_date || '')));
      }
      return DEFAULT_EXAM_SCHEDULES.map((item, idx) => ({ ...item, id: `seed-${idx + 1}` }));
    }
  }

  return list.sort((a, b) => String(a.schedule_date || '').localeCompare(String(b.schedule_date || '')));
}

function normalizeExamScheduleInput(d: Record<string, any>) {
  return {
    schedule_date: String(d.schedule_date || '').trim(),
    period_time: String(d.period_time || '8 - 12 AM').trim() || '8 - 12 AM',
    available: Number.isFinite(Number(d.available)) ? Math.max(0, parseInt(String(d.available), 10) || 0) : 0,
    category: String(d.category || 'REGULAR').trim().toUpperCase() || 'REGULAR',
    department: String(d.department || 'ENGINE').trim().toUpperCase() || 'ENGINE',
    venue: String(d.venue || 'MANILA').trim().toUpperCase() || 'MANILA',
    more_count: Number.isFinite(Number(d.more_count)) ? Math.max(0, parseInt(String(d.more_count), 10) || 0) : 0,
  };
}

app.get('/api/exam-schedules', async (_req: Request, res: Response) => {
  const supabase = getSupabase();
  if (!supabase) {
    return res.status(200).json({ data: DEFAULT_EXAM_SCHEDULES.map((item, idx) => ({ ...item, id: `seed-${idx + 1}` })) });
  }
  try {
    const rows = await listGlobalExamSchedules(supabase);
    return res.status(200).json({ data: rows });
  } catch (err: any) {
    console.error('[Exam schedules fetch error]', err?.message);
    return res.status(200).json({ data: DEFAULT_EXAM_SCHEDULES.map((item, idx) => ({ ...item, id: `seed-${idx + 1}` })) });
  }
});

app.get('/api/admin/exam-schedules', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const rows = await listGlobalExamSchedules(ctx.supabase);
  return res.status(200).json({ data: rows });
});

app.post('/api/admin/exam-schedules', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const payload = normalizeExamScheduleInput(req.body || {});
  if (!payload.schedule_date) {
    return res.status(422).json({ message: 'Schedule date is required.' });
  }

  const directTry = await supabase.from('exam_schedules').insert(payload).select('*').single();
  if (!directTry.error && directTry.data) {
    return res.status(201).json({ message: 'Examination schedule added.', data: directTry.data });
  }

  const { data: inserted, error } = await supabase
    .from('user_records')
    .insert({
      user_id: ctx.user.id,
      user_email: ctx.user.email,
      record_type: 'exam_schedule_global',
      payload,
    })
    .select('id, payload, created_at, updated_at')
    .single();
  if (error || !inserted) {
    return res.status(500).json({ message: error?.message || 'Failed to add examination schedule.' });
  }
  return res.status(201).json({
    message: 'Examination schedule added.',
    data: { ...(inserted.payload || {}), id: inserted.id, created_at: inserted.created_at },
  });
});

app.put('/api/admin/exam-schedules/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const schedId = String(req.params.id || '').trim();
  const payload = normalizeExamScheduleInput(req.body || {});
  if (!payload.schedule_date) {
    return res.status(422).json({ message: 'Schedule date is required.' });
  }

  const directTry = await supabase
    .from('exam_schedules')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', schedId)
    .select('*')
    .maybeSingle();
  if (!directTry.error && directTry.data) {
    return res.status(200).json({ message: 'Examination schedule updated.', data: directTry.data });
  }

  const { data: updated, error } = await supabase
    .from('user_records')
    .update({ payload, updated_at: new Date().toISOString() })
    .eq('id', schedId)
    .eq('record_type', 'exam_schedule_global')
    .select('id, payload, created_at, updated_at')
    .maybeSingle();
  if (error || !updated) {
    return res.status(404).json({ message: 'Examination schedule not found.' });
  }
  return res.status(200).json({
    message: 'Examination schedule updated.',
    data: { ...(updated.payload || {}), id: updated.id, updated_at: updated.updated_at },
  });
});

app.delete('/api/admin/exam-schedules/:id', async (req: Request, res: Response) => {
  const ctx = await requireAdmin(req, res);
  if (!ctx) return;
  const { supabase } = ctx;
  const schedId = String(req.params.id || '').trim();

  const directTry = await supabase.from('exam_schedules').delete().eq('id', schedId);
  if (!directTry.error) {
    return res.status(200).json({ message: 'Examination schedule deleted.' });
  }

  const { error } = await supabase
    .from('user_records')
    .delete()
    .eq('id', schedId)
    .eq('record_type', 'exam_schedule_global');
  if (error) {
    return res.status(500).json({ message: 'Failed to delete examination schedule.' });
  }
  return res.status(200).json({ message: 'Examination schedule deleted.' });
});

// reCAPTCHA verification endpoints
const handleRecaptcha = async (req: Request, res: Response) => {
  const token = (
    req.body?.token ||
    req.body?.['g-recaptcha-response'] ||
    req.query?.token ||
    req.query?.['g-recaptcha-response'] ||
    ''
  ).toString().trim();

  if (!token) {
    return res.status(200).json({ ok: true, message: 'reCAPTCHA token missing, treated as success in preview' });
  }

  const isValid = await verifyRecaptchaToken(token);
  return res.status(200).json({ ok: isValid });
};

app.post('/api/verify-recaptcha', handleRecaptcha);
app.get('/api/verify-recaptcha', handleRecaptcha);
app.post('/verify-recaptcha', handleRecaptcha);
app.get('/verify-recaptcha', (req: Request, res: Response, next) => {
  if (req.query.token || req.query['g-recaptcha-response'] || req.xhr || req.headers.accept?.includes('application/json')) {
    return handleRecaptcha(req, res);
  }
  return next();
});

// Helper to unwrap site QR code URLs or serial strings
function extractQrSerialInput(raw: string): string {
  const trimmed = (raw || '').toString().trim();
  if (!trimmed) return '';

  const strictSite = parseStrictSiteCertificateQrUrl(trimmed);
  if (strictSite.valid) {
    return strictSite.serialNumber;
  }

  return trimmed;
}

// Certificate Verification Handler
const handleCertificateVerification = async (req: Request, res: Response) => {
  const query = { ...req.query, ...req.body };
  const rawSerialInput = (
    query.serial_number ||
    query.sirb_number ||
    query.srn ||
    query.certificate_number ||
    query.certificate_no ||
    query.legal ||
    query.id_number ||
    ''
  ).toString().trim();

  const verificationMode = String(query.verification_mode || '').trim().toLowerCase();
  const qrPayload = String(query.qr_payload || '').trim();
  const looksLikeQrPayload =
    Boolean(qrPayload) ||
    verificationMode === 'qr' ||
    /^https?:\/\//i.test(rawSerialInput) ||
    rawSerialInput.includes('?') ||
    rawSerialInput.startsWith('{');

  let serialNumber = '';
  if (looksLikeQrPayload) {
    const candidate = qrPayload || rawSerialInput;
    const parsedQr = parseStrictSiteCertificateQrUrl(candidate);
    if (!parsedQr.valid) {
      return res.status(422).json({
        status: 422,
        ok: false,
        data: {},
        error: 'Invalid QR code',
        message: 'Invalid QR code. Only QR codes generated from this site can be verified.',
      });
    }
    serialNumber = parsedQr.serialNumber;
  } else {
    serialNumber = extractQrSerialInput(rawSerialInput);
  }

  let verificationType = (query.verification_type || query.type || '').toString().trim();

  if (!verificationType) {
    if (query.srn || query.id_number) {
      verificationType = 'id';
    } else if (query.sirb_number) {
      verificationType = 'sirb';
    } else if (query.certificate_number || query.serial_number || query.legal) {
      verificationType = 'certificate';
    }
  }

  if (req.path.includes('/sirb')) {
    verificationType = 'sirb';
  } else if (req.path.includes('/id_card') || req.path.includes('/id')) {
    verificationType = 'id';
  }

  if (!serialNumber) {
    return res.status(400).json({ status: 400, ok: false, error: 'serial number is required', message: 'Serial number is required' });
  }

  const result = await buildCertificatePayloadAsync(serialNumber, verificationType);
  if (!result.ok) {
    if (looksLikeQrPayload) {
      return res.status(404).json({
        ...result,
        error: 'Invalid QR code',
        message: 'Invalid QR code. Certificate not found.',
      });
    }
    return res.status(404).json(result);
  }
  return res.status(200).json(result);
};

// Mount all certificate verification routes used by the frontend
app.get('/api/verify-certificate', handleCertificateVerification);
app.post('/api/verify-certificate', handleCertificateVerification);
app.get('/pub/archive/certificate/verify', handleCertificateVerification);
app.post('/pub/archive/certificate/verify', handleCertificateVerification);
app.get('/pub/archive/certificate/legal/verify', handleCertificateVerification);
app.post('/pub/archive/certificate/legal/verify', handleCertificateVerification);
app.get('/pub/archive/id_card/verify', handleCertificateVerification);
app.post('/pub/archive/id_card/verify', handleCertificateVerification);
app.get('/pub/sirb/verify', handleCertificateVerification);
app.post('/pub/sirb/verify', handleCertificateVerification);
app.get('/pub/archive/sirb/verify', handleCertificateVerification);
app.post('/pub/archive/sirb/verify', handleCertificateVerification);
app.get('/api/sirb/verify', handleCertificateVerification);
app.post('/api/sirb/verify', handleCertificateVerification);

// Static assets routes (serve primary BASE_DIR/static before public)
app.use('/officer_image', express.static(path.join(BASE_DIR, 'officer_image')));
app.use('/officer_image', (_req: Request, res: Response) => {
  res.status(404).end();
});
app.use('/static', express.static(path.join(BASE_DIR, 'static'), {
  setHeaders: (res, filePath) => {
    if (filePath.includes('.chunk.js') || filePath.includes('.chunk.css') || filePath.includes('browser-db-auth') || filePath.includes('admin-panel') || filePath.includes('logo-data')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    }
  },
}));
app.use('/assets', express.static(path.join(BASE_DIR, 'assets')));
app.get('/favicon.ico', (_req: Request, res: Response) => {
  res.sendFile(path.join(BASE_DIR, 'favicon.ico'));
});
app.get('/download.png', (_req: Request, res: Response) => {
  res.sendFile(path.join(BASE_DIR, 'static', 'media', 'marina-logo.png'));
});
app.get('/sw.js', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(BASE_DIR, 'sw.js'));
});
app.use(express.static(path.join(BASE_DIR, 'public'), { index: false }));

// Serve specific static HTML files directly if requested
const htmlPages = [
  'verify-id-certificate',
  'verify-qr-code',
  'examination-schedules',
  'register-type',
  'signin',
  'done',
  'verify-recaptcha',
];

htmlPages.forEach((pageName) => {
  const getHtmlPath = () => {
    const rootHtml = path.join(BASE_DIR, `${pageName}.html`);
    if (fs.existsSync(rootHtml)) return rootHtml;
    const distHtml = path.join(BASE_DIR, 'dist', `${pageName}.html`);
    if (fs.existsSync(distHtml)) return distHtml;
    return path.join(BASE_DIR, 'index.html');
  };

  app.get(`/${pageName}`, (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(getHtmlPath());
  });
  app.get(`/${pageName}.html`, (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(getHtmlPath());
  });
});

// Serve MARINA MISMO SPA routes ahead of Vite middleware
const serveMarineIndex = (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(BASE_DIR, 'index.html'));
};

app.get('/admin', (_req: Request, res: Response) => {
  return res.redirect('/signin');
});

app.get('/', serveMarineIndex);
app.get('/index.html', serveMarineIndex);
app.get(
  [
    '/register',
    '/register-new',
    '/register-sirb',
    '/signup',
    '/identifier',
    '/forgot-password',
    '/resend-verification',
    '/verify',
    '/verify/*',
    '/reset-password',
    '/reset-password/*',
    '/main',
    '/main/*',
  ],
  serveMarineIndex
);

const isServerless = Boolean(process.env.VERCEL || process.env.NOW_REGION || process.env.AWS_LAMBDA_FUNCTION_NAME);

const isCompiledBundle =
  typeof __filename === 'string' && __filename.endsWith('.cjs');
const isProdRuntime =
  process.env.NODE_ENV === 'production' ||
  Boolean(process.env.K_SERVICE) ||
  isCompiledBundle;

async function startServer() {
  if (!isProdRuntime && !isServerless) {
    app.get('*', (req: Request, res: Response, next: any) => {
      const p = String(req.path || '');
      if (
        p === '/hello' ||
        p === '/test-resend' ||
        p.startsWith('/api/') ||
        p.startsWith('/ste/') ||
        p.startsWith('/pub/') ||
        p.startsWith('/static/') ||
        p.startsWith('/assets/') ||
        p.startsWith('/officer_image/') ||
        p.startsWith('/src/') ||
        p.startsWith('/@') ||
        p.startsWith('/node_modules/') ||
        /\.[a-z0-9]{1,8}$/i.test(p)
      ) {
        return next();
      }
      if (req.accepts('html')) {
        return serveMarineIndex(req, res);
      }
      return next();
    });
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const rootDistPath = path.join(process.cwd(), 'dist');
    const distPath = path.join(BASE_DIR, 'dist');
    if (fs.existsSync(rootDistPath)) {
      app.use('/assets', express.static(path.join(rootDistPath, 'assets')));
      app.use('/src/assets', express.static(path.join(rootDistPath, 'src', 'assets')));
    }
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
    app.get(['/hello', '/test-resend'], (_req, res) => {
      const viteDistIndex = path.join(rootDistPath, 'index.html');
      if (fs.existsSync(viteDistIndex)) {
        res.sendFile(viteDistIndex);
      } else {
        res.sendFile(path.join(process.cwd(), 'index.html'));
      }
    });
    app.get('*', (_req, res) => {
      const distIndex = path.join(distPath, 'index.html');
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
      } else {
        res.sendFile(path.join(BASE_DIR, 'index.html'));
      }
    });
  }

  if (!isServerless) {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`MARINA MISMO Server running on http://0.0.0.0:${PORT}`);
    });
  }
}

if (!isServerless) {
  startServer();
} else {
  // If running in Vercel or Serverless
  const distPath = path.join(BASE_DIR, 'dist');
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
  }
  app.get('*', (_req, res) => {
    const distIndex = path.join(distPath, 'index.html');
    const baseIndex = path.join(BASE_DIR, 'index.html');
    if (fs.existsSync(distIndex)) {
      return res.sendFile(distIndex);
    }
    if (fs.existsSync(baseIndex)) {
      return res.sendFile(baseIndex);
    }
    return res.status(404).json({ message: 'Route not found.' });
  });
}

app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error('[Express error]', err?.message || err);
  if (!res.headersSent) {
    res.status(500).json({ message: 'Internal server error.' });
  }
});

export default app;
