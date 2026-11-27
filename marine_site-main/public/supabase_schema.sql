-- ============================================================================
-- MARINA MISMO Portal - Supabase PostgreSQL Schema & Seed Certificates
-- Run this entire script in your Supabase Dashboard -> SQL Editor
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Verified Certificates Table (Certificate / QR Verification)
CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  serial_number TEXT NOT NULL UNIQUE,
  certificate_no TEXT NOT NULL DEFAULT '',
  certificate_number TEXT NOT NULL DEFAULT '',
  full_name TEXT NOT NULL,
  first_name TEXT NOT NULL DEFAULT '',
  middle_name TEXT NOT NULL DEFAULT '',
  last_name TEXT NOT NULL DEFAULT '',
  certificate_type TEXT NOT NULL DEFAULT 'Certificate of Competency',
  title_of_certificate TEXT NOT NULL DEFAULT '',
  function_name TEXT NOT NULL DEFAULT '',
  level_of_responsibility TEXT NOT NULL DEFAULT '',
  regulation_no TEXT NOT NULL DEFAULT '',
  capacity TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'VALID',
  issue_date TEXT NOT NULL DEFAULT '',
  expiry_date TEXT NOT NULL DEFAULT '',
  revalidation_date TEXT NOT NULL DEFAULT '--',
  limitations JSONB NOT NULL DEFAULT '["NONE"]'::jsonb,
  remarks TEXT NOT NULL DEFAULT 'Verified MARINA MISMO Record',
  document_url TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',
  qr_code TEXT NOT NULL DEFAULT '/static/media/sample-certificate.svg',
  verification_type TEXT NOT NULL DEFAULT 'certificate',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_certificates_serial_upper ON public.certificates (upper(serial_number));
CREATE INDEX IF NOT EXISTS idx_certificates_certno_upper ON public.certificates (upper(certificate_number));

-- 2. Seafarer Users Table (Sign Up, Sign In, Profile, Photos)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  srn TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  first_name TEXT NOT NULL DEFAULT '',
  middle_name TEXT NOT NULL DEFAULT '',
  last_name TEXT NOT NULL DEFAULT '',
  suffix TEXT NOT NULL DEFAULT '',
  gender TEXT NOT NULL DEFAULT 'MALE',
  birth_date TEXT NOT NULL DEFAULT '1995-01-01',
  place_of_birth TEXT NOT NULL DEFAULT '',
  sirb_no TEXT NOT NULL DEFAULT '',
  contact_number TEXT NOT NULL DEFAULT '',
  civil_status TEXT NOT NULL DEFAULT '',
  citizenship TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',
  photo_2 TEXT NOT NULL DEFAULT '',
  photo_3 TEXT NOT NULL DEFAULT '',
  current_address TEXT NOT NULL DEFAULT '',
  permanent_address TEXT NOT NULL DEFAULT '',
  street TEXT NOT NULL DEFAULT '',
  zip_code TEXT NOT NULL DEFAULT '',
  region_code TEXT NOT NULL DEFAULT '',
  province_code TEXT NOT NULL DEFAULT '',
  municipality_code TEXT NOT NULL DEFAULT '',
  barangay_code TEXT NOT NULL DEFAULT '',
  region_name TEXT NOT NULL DEFAULT '',
  province_name TEXT NOT NULL DEFAULT '',
  municipality_name TEXT NOT NULL DEFAULT '',
  barangay_name TEXT NOT NULL DEFAULT '',
  highest_educational_attainment TEXT NOT NULL DEFAULT 'COLLEGE',
  school_name TEXT NOT NULL DEFAULT '',
  school_program TEXT NOT NULL DEFAULT '',
  year_graduated TEXT NOT NULL DEFAULT '',
  so_number TEXT NOT NULL DEFAULT '',
  department TEXT NOT NULL DEFAULT '',
  rank_name TEXT NOT NULL DEFAULT '',
  current_rank_onboard_name TEXT NOT NULL DEFAULT '',
  rank_coc_name TEXT NOT NULL DEFAULT '',
  current_type_vessel_name TEXT NOT NULL DEFAULT '',
  manning_agency TEXT NOT NULL DEFAULT '',
  passport_no TEXT NOT NULL DEFAULT '',
  nbi_clearance_id TEXT NOT NULL DEFAULT '',
  nbi_clearance_date_issued TEXT NOT NULL DEFAULT '',
  distinguishing_mark TEXT NOT NULL DEFAULT 'NONE',
  hair TEXT NOT NULL DEFAULT '',
  eyes TEXT NOT NULL DEFAULT '',
  height TEXT NOT NULL DEFAULT '',
  weight TEXT NOT NULL DEFAULT '',
  emergency_contact_name TEXT NOT NULL DEFAULT '',
  emergency_contact_number TEXT NOT NULL DEFAULT '',
  emergency_contact_address TEXT NOT NULL DEFAULT '',
  profile_type TEXT NOT NULL DEFAULT 'SiteUser',
  is_verified BOOLEAN NOT NULL DEFAULT true,
  is_first_login INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_users_email_lower ON public.users (lower(email));

-- 3. User Sessions Table (Active Auth Bearer Tokens)
CREATE TABLE IF NOT EXISTS public.user_sessions (
  token TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  profile_type TEXT NOT NULL DEFAULT 'SiteUser',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '7 days')
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON public.user_sessions (user_id);

-- 4. Uploaded User Documents Table (Documents Tab -> Attach Document Modal)
CREATE TABLE IF NOT EXISTS public.user_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  label TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  file_name TEXT NOT NULL DEFAULT '',
  file_data TEXT NOT NULL DEFAULT '',
  file_type TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_documents_user_id ON public.user_documents (user_id);
CREATE INDEX IF NOT EXISTS idx_user_documents_email_lower ON public.user_documents (lower(user_email));

-- 5. Portal Records Table (Service Records, Vaccination, Applications, Appointments, etc.)
CREATE TABLE IF NOT EXISTS public.user_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  record_type TEXT NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_records_user_type ON public.user_records (user_id, record_type);

-- 6. Global Examination Schedules Table
CREATE TABLE IF NOT EXISTS public.exam_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  schedule_date TEXT NOT NULL,
  period_time TEXT NOT NULL DEFAULT '8 - 12 AM',
  available INTEGER NOT NULL DEFAULT 0,
  category TEXT NOT NULL DEFAULT 'REGULAR',
  department TEXT NOT NULL DEFAULT 'ENGINE',
  venue TEXT NOT NULL DEFAULT 'MANILA',
  more_count INTEGER NOT NULL DEFAULT 0,
  extra_slots JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exam_schedules_date ON public.exam_schedules (schedule_date);

-- Enable Row Level Security (server uses SUPABASE_SERVICE_ROLE_KEY)
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_schedules ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read verified certificates" ON public.certificates;
CREATE POLICY "Public read verified certificates"
  ON public.certificates
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public read exam schedules" ON public.exam_schedules;
CREATE POLICY "Public read exam schedules"
  ON public.exam_schedules
  FOR SELECT
  USING (true);

-- Seed all 7 Verified Certificates extracted from the previous database
INSERT INTO public.certificates (
  id, serial_number, certificate_no, certificate_number,
  full_name, first_name, middle_name, last_name,
  certificate_type, title_of_certificate, function_name,
  level_of_responsibility, regulation_no, capacity,
  status, issue_date, expiry_date, revalidation_date,
  limitations, remarks, document_url, image_url, photo,
  qr_code, verification_type
) VALUES
(
  'COICNW200003978734',
  '66870975',
  'COICNW200003978734',
  'COICNW200003978734',
  'ADAMU JIBRIL',
  'ADAMU',
  '',
  'JIBRIL',
  'Navigation Cargo handling and stowage Controlling the operation of the ship and care for persons on board',
  'Navigation Cargo handling and stowage Controlling the operation of the ship and care for persons on board',
  'Navigation Cargo handling and stowage Controlling the operation of the ship and care for persons on board',
  'OPERATIONAL',
  'II/1',
  'OFFICER IN CHARGE OF A NAVIGATIONAL WATCH',
  'VALID',
  'JUNE 19, 2024',
  'JUNE 19, 2029',
  '--',
  '["None"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/66870975.jpg',
  '/officer_image/66870975.jpg',
  '/officer_image/66870975.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '66851884',
  '66851884',
  'GOC200003400782',
  'GOC200003400782',
  'ADAMU JIBRIL',
  'ADAMU',
  '',
  'JIBRIL',
  'Certificate of Competency',
  'Radiocommunications',
  'Radiocommunications',
  'Operational',
  'IV/2',
  'GMDSS Radio Operator',
  'VALID',
  'June 19, 2024',
  'June 19, 2029',
  '--',
  '["None"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/66851884.jpg',
  '/officer_image/66851884.jpg',
  '/officer_image/66851884.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '72465934',
  '72465934',
  'CCM200002778672',
  'CCM200002778672',
  'AKHIBI KENNETH OHIRELMEN',
  'AKHIBI',
  'KENNETH',
  'OHIRELMEN',
  'Certificate of Competency',
  'Navigation Cargo handling and stowage Controlling the operation of the ship and care for persons on board',
  'Navigation Cargo handling and stowage Controlling the operation of the ship and care for persons on board',
  'Operational',
  'Regulation II/2',
  'CHIEF MATE on ship of 3,000 GT or more',
  'VALID',
  'October 13, 2025',
  'October 13, 2030',
  '--',
  '["NONE"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/72465934.jpg',
  '/officer_image/72465934.jpg',
  '/officer_image/72465934.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '78532694',
  '78532694',
  'GOC200008575238',
  'GOC200008575238',
  'AKHIBI KENNETH OHIRELMEN',
  'AKHIBI',
  'KENNETH',
  'OHIRELMEN',
  'Certificate of Competency',
  'Radiocommunications',
  'Radiocommunications',
  'Operational',
  'IV/2',
  'GMDSS Radio Operator',
  'VALID',
  'October 13, 2025',
  'October 13, 2030',
  '--',
  '["NONE"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/78532694.jpg',
  '/officer_image/78532694.jpg',
  '/officer_image/78532694.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '74341736',
  '74341736',
  'COICEW20004864375',
  'COICEW20004864375',
  'ENIKUOMEHIN JOSEPH OLUWOLE',
  'ENIKUOMEHIN',
  'JOSEPH',
  'OLUWOLE',
  'Certificate of Competency',
  'Marine Engineering – Electrical, electronic and control engineering, maintenance and repair; controlling the operation of the ship and care for persons on board.',
  'Marine Engineering – Electrical, electronic and control engineering, maintenance and repair; controlling the operation of the ship and care for persons on board.',
  'Operational',
  'III/1',
  'OFFICER IN CHARGE OF AN ENGINEERING WATCH',
  'VALID',
  'October 13, 2025',
  'October 13, 2030',
  '--',
  '["NONE"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/74341736.jpg',
  '/officer_image/74341736.jpg',
  '/officer_image/74341736.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '78421863',
  '78421863',
  'CCE200002693486',
  'CCE200002693486',
  'MUDASIRU WASIU ALAO',
  'MUDASIRU',
  'WASIU',
  'ALAO',
  'Certificate of Competency',
  'Marine Engineering Electrical, electronic and control engineering Maintenance and repair Controlling the operation of the ship and care for persons on board.',
  'Marine Engineering Electrical, electronic and control engineering Maintenance and repair Controlling the operation of the ship and care for persons on board.',
  'Operational',
  'III/2',
  'CHIEF ENGINEER',
  'VALID',
  '11 July, 2025',
  '11 July, 2030',
  '--',
  '["NONE"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/78421863.jpg',
  '/officer_image/78421863.jpg',
  '/officer_image/78421863.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
),
(
  '73596482',
  '73596482',
  'CCE200002971327',
  'CCE200002971327',
  'AKINBULEJO HENRY AKINYELE',
  'AKINBULEJO',
  'HENRY',
  'AKINYELE',
  'Certificate of Competency',
  'Marine Engineering Electrical, electronic and control engineering Maintenance and repair Controlling the operation of the ship and care for persons on board.',
  'Marine Engineering Electrical, electronic and control engineering Maintenance and repair Controlling the operation of the ship and care for persons on board.',
  'Operational',
  'III/2',
  'CHIEF ENGINEER',
  'VALID',
  '11 July, 2025',
  '11 July, 2030',
  '--',
  '["NONE"]'::jsonb,
  'Verified MARINA MISMO Record',
  '/officer_image/73596482.jpg',
  '/officer_image/73596482.jpg',
  '/officer_image/73596482.jpg',
  '/static/media/sample-certificate.svg',
  'certificate'
)
ON CONFLICT (serial_number) DO UPDATE SET
  certificate_no = EXCLUDED.certificate_no,
  certificate_number = EXCLUDED.certificate_number,
  full_name = EXCLUDED.full_name,
  first_name = EXCLUDED.first_name,
  middle_name = EXCLUDED.middle_name,
  last_name = EXCLUDED.last_name,
  certificate_type = EXCLUDED.certificate_type,
  title_of_certificate = EXCLUDED.title_of_certificate,
  function_name = EXCLUDED.function_name,
  level_of_responsibility = EXCLUDED.level_of_responsibility,
  regulation_no = EXCLUDED.regulation_no,
  capacity = EXCLUDED.capacity,
  status = EXCLUDED.status,
  issue_date = EXCLUDED.issue_date,
  expiry_date = EXCLUDED.expiry_date,
  revalidation_date = EXCLUDED.revalidation_date,
  limitations = EXCLUDED.limitations,
  remarks = EXCLUDED.remarks,
  document_url = EXCLUDED.document_url,
  image_url = EXCLUDED.image_url,
  photo = EXCLUDED.photo,
  qr_code = EXCLUDED.qr_code,
  verification_type = EXCLUDED.verification_type,
  updated_at = now();
