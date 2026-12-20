export interface CertificateRecord {
  serial_number: string;
  certificate_no?: string;
  certificate_number?: string;
  full_name: string;
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  certificate_type?: string;
  title_of_certificate?: string;
  function?: string;
  level_of_responsibility?: string;
  regulation_no?: string;
  capacity?: string;
  status?: string;
  issue_date?: string;
  expiry_date?: string;
  revalidation_date?: string;
  document_url?: string;
  image_url?: string;
  remarks?: string;
  limitations?: string[];
  requirements?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export async function getCertificateFromSupabase(serialNumber: string): Promise<CertificateRecord | null> {
  const cleanNumber = String(serialNumber || '').trim().toUpperCase();
  if (!cleanNumber) return null;

  try {
    const res = await fetch(`/api/verify-certificate?serial_number=${encodeURIComponent(cleanNumber)}`);
    if (!res.ok) return null;
    const body = await res.json();
    return body?.data || null;
  } catch {
    return null;
  }
}
