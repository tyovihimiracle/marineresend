/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AlertCircle, Check, Hand, Mail, Send } from 'lucide-react';

interface GreetingOption {
  id: string;
  language: string;
  word: string;
  subtitle: string;
}

interface ResendResult {
  ok: boolean;
  id?: string | null;
  from?: string;
  to?: string;
  sandboxRedirected?: boolean;
  message?: string;
  error?: string;
}

const GREETINGS: GreetingOption[] = [
  {
    id: 'en',
    language: 'English',
    word: 'Hello.',
    subtitle: 'Glad you stopped by. Wishing you a calm and productive day ahead.',
  },
  {
    id: 'fr',
    language: 'French',
    word: 'Bonjour.',
    subtitle: 'Ravi de vous accueillir. Passez une belle journée.',
  },
  {
    id: 'es',
    language: 'Spanish',
    word: 'Hola.',
    subtitle: 'Qué gusto verte por aquí. Que tengas un excelente día.',
  },
  {
    id: 'ja',
    language: 'Japanese',
    word: 'こんにちは。',
    subtitle: 'ようこそ。穏やかで心地よい一日になりますように。',
  },
];

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>('en');
  const [saidHelloCount, setSaidHelloCount] = useState<number>(0);

  const [mailConfigured, setMailConfigured] = useState<boolean | null>(null);
  const [toEmail, setToEmail] = useState<string>('');
  const [senderName, setSenderName] = useState<string>('MARINA MISMO Test');
  const [message, setMessage] = useState<string>(
    'Hello! Testing Resend email delivery to the custom Gmail.'
  );
  const [sending, setSending] = useState<boolean>(false);
  const [sendResult, setSendResult] = useState<ResendResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const activeGreeting =
    GREETINGS.find((item) => item.id === selectedId) ?? GREETINGS[0];
  const timeGreeting = getTimeGreeting();

  useEffect(() => {
    fetch('/api/resend-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.configured === 'boolean') {
          setMailConfigured(data.configured);
        }
      })
      .catch(() => {
        setMailConfigured(null);
      });
  }, []);

  const handleSendTestEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setSendResult(null);

    const trimmedTo = toEmail.trim();
    if (trimmedTo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedTo)) {
      setValidationError('Please enter a valid Gmail or email address, or leave blank to use the default.');
      return;
    }

    if (!message.trim()) {
      setValidationError('Please enter a short message to send.');
      return;
    }

    setSending(true);
    try {
      const resp = await fetch('/api/test-resend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: trimmedTo,
          senderName: senderName.trim(),
          subject: `${activeGreeting.word.replace(/\.$/, '')} — Resend Gmail Test`,
          message: message.trim(),
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as ResendResult;
      setSendResult(
        data && typeof data.ok === 'boolean'
          ? data
          : { ok: false, error: 'Unexpected response from server.' }
      );
    } catch {
      setSendResult({
        ok: false,
        error: 'Network error while contacting the server.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-8 pb-6 border-b border-neutral-200">
        <a
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-neutral-900 whitespace-nowrap shrink-0"
        >
          Hello
        </a>
        <span className="text-sm text-neutral-500 whitespace-nowrap shrink-0">
          {timeGreeting} <span aria-hidden="true">·</span>{' '}
          {mailConfigured === true
            ? 'Resend Ready'
            : mailConfigured === false
              ? 'Resend Unconfigured'
              : 'Mail Check'}
        </span>
      </header>

      <main className="w-full max-w-4xl mx-auto my-auto py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <div
              role="tablist"
              aria-label="Greeting language"
              className="inline-flex items-center gap-1 p-1 mb-8 bg-neutral-100 border border-neutral-200 rounded-lg"
            >
              {GREETINGS.map((item) => {
                const isActive = item.id === activeGreeting.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isActive
                        ? 'bg-white text-neutral-900 shadow-xs'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {item.language}
                  </button>
                );
              })}
            </div>

            <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-neutral-900 text-balance leading-[1.06]">
              {activeGreeting.word}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-md">
              {activeGreeting.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSaidHelloCount((c) => c + 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Hand className="w-4 h-4 shrink-0 text-blue-700" aria-hidden="true" />
                <span>Say hello back</span>
              </button>

              {saidHelloCount > 0 && (
                <p
                  aria-live="polite"
                  className="text-sm text-neutral-600 tabular-nums"
                >
                  {saidHelloCount === 1
                    ? 'Hello back to you!'
                    : `You waved hello ${saidHelloCount} times.`}
                </p>
              )}
            </div>
          </div>

          {/* Resend Email Test Card */}
          <section
            aria-labelledby="resend-test-heading"
            className="lg:col-span-6 bg-white border border-neutral-200 rounded-xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-500">
              <Mail className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Resend Delivery Test</span>
            </div>

            <h2
              id="resend-test-heading"
              className="font-display mt-2 text-xl font-semibold tracking-tight text-neutral-900"
            >
              Send a message to Resend Gmail
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Leave the recipient blank to deliver to the configured Resend custom Gmail, or enter a Gmail address to test directly.
            </p>

            <form onSubmit={handleSendTestEmail} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="resend-to"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Destination Gmail (optional)
                </label>
                <input
                  id="resend-to"
                  type="email"
                  value={toEmail}
                  onChange={(e) => setToEmail(e.target.value)}
                  placeholder="Uses configured Resend custom Gmail if blank"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="resend-sender"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Sender name
                </label>
                <input
                  id="resend-sender"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="resend-message"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Message
                </label>
                <textarea
                  id="resend-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{validationError}</span>
                </div>
              )}

              {sendResult && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs ${
                    sendResult.ok
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}
                >
                  {sendResult.ok ? (
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <p className="font-medium">
                      {sendResult.ok ? sendResult.message : sendResult.error}
                    </p>
                    {sendResult.ok && sendResult.id && (
                      <p className="text-emerald-800/80 tabular-nums">
                        Resend ID: {sendResult.id}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{sending ? 'Sending test email...' : 'Send Test Message'}</span>
              </button>
            </form>
          </section>
        </div>
      </main>

      <footer className="w-full max-w-4xl mx-auto pt-6 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
        <span>Hello &amp; Resend Email Test</span>
        <span className="tabular-nums">{new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
