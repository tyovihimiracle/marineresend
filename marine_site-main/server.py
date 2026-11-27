import json
import os
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from flask import Flask, abort, jsonify, request, send_file, Response

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, static_folder='static', static_url_path='/static')


def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return response


def load_environment_from_dotenv():
    dotenv_path = Path(BASE_DIR) / '.env'
    if not dotenv_path.exists():
        return

    for line in dotenv_path.read_text(encoding='utf-8').splitlines():
        line = line.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, value = line.split('=', 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


load_environment_from_dotenv()

RECAPTCHA_SECRET_KEY = os.environ.get('RECAPTCHA_SECRET_KEY', '').strip()
DOCUMENTS_JSON_PATH = Path(BASE_DIR) / 'documents.json'


def build_verify_response(payload, secret_key=None):
    token = (payload.get('token') or '').strip() if isinstance(payload, dict) else ''
    if not token:
        return {'ok': False, 'error': 'missing token'}, 400

    if not secret_key:
        return {'ok': True, 'message': 'reCAPTCHA verification skipped (no secret configured)'}, 200

    try:
        data = urlencode({'secret': secret_key, 'response': token}).encode('utf-8')
        req = Request(
            'https://www.google.com/recaptcha/api/siteverify',
            data=data,
            headers={'Content-Type': 'application/x-www-form-urlencoded'},
        )
        with urlopen(req, timeout=5) as response:
            result = json.load(response)
    except Exception:
        return {'ok': False, 'error': 'verification request failed'}, 200

    return {'ok': bool(result.get('success'))}, 200


def _send_html_file(path):
    return send_file(path, mimetype='text/html; charset=utf-8')


@app.route('/')
def serve_index():
    return _send_html_file(os.path.join(BASE_DIR, 'index.html'))


@app.route('/<path:path>')
def serve_site(path):
    if path.startswith('static/'):
        return app.send_static_file(path[len('static/'):])

    if path.lower().endswith('.json'):
        abort(404)

    candidate = os.path.normpath(os.path.join(BASE_DIR, path))
    if os.path.commonpath([BASE_DIR, candidate]) != BASE_DIR:
        abort(404)

    if os.path.isdir(candidate):
        candidate = os.path.join(candidate, 'index.html')

    if os.path.isfile(candidate):
        return _send_html_file(candidate)

    html_candidate = os.path.normpath(os.path.join(BASE_DIR, f'{path}.html'))
    if os.path.commonpath([BASE_DIR, html_candidate]) == BASE_DIR and os.path.isfile(html_candidate):
        return _send_html_file(html_candidate)

    abort(404)


@app.route('/verify-recaptcha', methods=['POST', 'OPTIONS'])
def verify_recaptcha():
    if request.method == 'OPTIONS':
        return add_cors_headers(jsonify({'ok': True})), 200

    try:
        payload = request.get_json(silent=True) or {}
        if not isinstance(payload, dict):
            payload = {}
        token = (payload.get('token') or request.form.get('token') or request.args.get('token') or '').strip()
        if token:
            payload['token'] = token
        response, status = build_verify_response(payload, RECAPTCHA_SECRET_KEY)
        return add_cors_headers(jsonify(response)), status
    except Exception:
        return add_cors_headers(jsonify({'ok': False, 'error': 'verification request failed'})), 200


@app.route('/api/verify-recaptcha', methods=['POST', 'OPTIONS'])
def api_verify_recaptcha():
    if request.method == 'OPTIONS':
        return add_cors_headers(jsonify({'ok': True})), 200

    try:
        payload = request.get_json(silent=True) or {}
        if not isinstance(payload, dict):
            payload = {}
        token = (payload.get('token') or request.form.get('token') or request.args.get('token') or '').strip()
        if token:
            payload['token'] = token
        response, status = build_verify_response(payload, RECAPTCHA_SECRET_KEY)
        return add_cors_headers(jsonify(response)), status
    except Exception:
        return add_cors_headers(jsonify({'ok': False, 'error': 'verification request failed'})), 200


def load_documents_from_json():
    try:
        with DOCUMENTS_JSON_PATH.open('r', encoding='utf-8') as handle:
            data = json.load(handle)
            if isinstance(data, list):
                return data
    except Exception:
        return []
    return []


def fetch_certificate_from_local_json(serial_number):
    serial_number = (serial_number or '').strip().upper()
    documents = load_documents_from_json()
    for item in documents:
        if str(item.get('serial_number') or '').strip().upper() == serial_number:
            return item
        if str(item.get('certificate_number') or item.get('certificate_no') or '').strip().upper() == serial_number:
            return item
    return None


def normalize_verification_type(value):
    normalized = (value or '').strip().lower()
    aliases = {
        'sirb': 'sirb',
        'sirbnumber': 'sirb',
        'sirb-no': 'sirb',
        'sirb_number': 'sirb',
        'srn': 'id',
        'id': 'id',
        'identification': 'id',
        'identificationcard': 'id',
        'certificate': 'certificate',
        'cert': 'certificate',
        'certification': 'certificate',
        'serial_number': 'certificate',
        'certificate_number': 'certificate',
        'legal': 'certificate',
    }
    return aliases.get(normalized, normalized or 'certificate')


def verification_type_matches(row, verification_type):
    if not row:
        return False

    selected_type = normalize_verification_type(verification_type)
    row_values = ' '.join([
        str(row.get('verification_type') or ''),
        str(row.get('certificate_type') or ''),
        str(row.get('record_type') or ''),
    ]).lower()

    if selected_type == 'sirb':
        return 'sirb' in row_values or 'certificate' in row_values or 'cop' in row_values or 'coc' in row_values or 'coe' in row_values

    if selected_type == 'id':
        return 'id' in row_values or 'identification' in row_values

    return 'certificate' in row_values or 'cert' in row_values or 'cop' in row_values or 'coc' in row_values or 'coe' in row_values


def split_name_parts(full_name):
    if not full_name:
        return '', '', ''

    parts = [part for part in str(full_name).split() if part]
    if not parts:
        return '', '', ''

    first_name = parts[0]
    last_name = parts[-1] if len(parts) > 1 else ''
    middle_name = ' '.join(parts[1:-1]) if len(parts) > 2 else ''
    return first_name, middle_name, last_name


def is_meaningful_value(val):
    if val is None:
        return False
    if isinstance(val, str):
        t = val.strip()
        if not t:
            return False
        lower = t.lower()
        if lower in ('-', '--', '---', 'n/a', 'none', 'null', 'undefined'):
            return False
        return True
    if isinstance(val, list):
        return len(val) > 0 and any(is_meaningful_value(x) for x in val)
    if isinstance(val, dict):
        return any(is_meaningful_value(x) for x in val.values())
    return True


def format_value_to_string(raw):
    if not is_meaningful_value(raw):
        return ''
    if isinstance(raw, list):
        items = []
        for x in raw:
            if isinstance(x, dict):
                items.append(str(x.get('name') or x.get('title') or x.get('value') or x.get('function') or x).strip())
            else:
                items.append(str(x).strip())
        return ', '.join([i for i in items if is_meaningful_value(i)])
    if isinstance(raw, str):
        trimmed = raw.strip()
        if not trimmed:
            return ''
        if trimmed.startswith('[') and trimmed.endswith(']'):
            try:
                parsed = json.loads(trimmed)
                if isinstance(parsed, list):
                    return ', '.join([str(x).strip() for x in parsed if is_meaningful_value(str(x).strip())])
            except Exception:
                pass
        return trimmed
    if isinstance(raw, dict):
        for sub_k in ('name', 'title', 'value', 'function'):
            if raw.get(sub_k) and is_meaningful_value(raw.get(sub_k)):
                return str(raw.get(sub_k)).strip()
        vals = [str(v).strip() for v in raw.values() if is_meaningful_value(str(v).strip())]
        if vals:
            return ', '.join(vals)
    return str(raw).strip()


def extract_function(row):
    if not isinstance(row, dict):
        return ''
    for key, val in row.items():
        if not is_meaningful_value(val):
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '').replace(':', '').replace('(', '').replace(')', '').replace('/', '')
        if k in (
            'function', 'functions', 'func', 'jobfunction', 'certfunction', 'certificatefunction',
            'seafarerfunction', 'functionname', 'functiontitle', 'functiondesc', 'functiondescription',
            'functionlevel', 'operationalfunction', 'functionorcertificatetitle', 'functioncertificatetitle',
            'functioncertificate', 'duties', 'duty', 'role', 'rank', 'position'
        ):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    direct_function_keys = [
        row.get('function'), row.get('Function'), row.get('FUNCTION'),
        row.get('functions'), row.get('Functions'),
        row.get('Function / Certificate Title'), row.get('Function/Certificate Title'),
        row.get('function_or_certificate_title'),
        row.get('func'), row.get('job_function'), row.get('jobFunction'),
        row.get('cert_function'), row.get('certificate_function'), row.get('operational_function'),
        row.get('role'), row.get('rank'), row.get('position')
    ]
    for val in direct_function_keys:
        if is_meaningful_value(val):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    for key, val in row.items():
        if not is_meaningful_value(val):
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '').replace(':', '').replace('(', '').replace(')', '').replace('/', '')
        if k in (
            'certificatetitle', 'titleofcertificate', 'certtitle', 'title',
            'coursetitle', 'course', 'trainingtitle', 'certificatename', 'certname',
            'documenttitle', 'doctitle', 'competency', 'proficiency', 'qualification',
            'qualificationtitle', 'certificate', 'cert', 'certificatetype', 'certtype'
        ):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    direct_title_keys = [
        row.get('certificate_title'), row.get('certificateTitle'), row.get('CertificateTitle'),
        row.get('CERTIFICATE_TITLE'), row.get('Certificate Title'),
        row.get('title_of_certificate'), row.get('titleOfCertificate'),
        row.get('Title of Certificate'), row.get('title'), row.get('Title'), row.get('TITLE'),
        row.get('cert_title'), row.get('certTitle'), row.get('course_title'), row.get('courseTitle'),
        row.get('course'), row.get('training_title'), row.get('certificate_name'),
        row.get('certificateName'), row.get('cert_name'), row.get('document_title'),
        row.get('certificate_type'), row.get('certificateType')
    ]
    for val in direct_title_keys:
        if is_meaningful_value(val):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    return ''


def extract_certificate_title(row):
    if not isinstance(row, dict):
        return ''
    for key, val in row.items():
        if not is_meaningful_value(val):
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '').replace(':', '').replace('(', '').replace(')', '').replace('/', '')
        if k in (
            'certificatetitle', 'titleofcertificate', 'certtitle', 'title',
            'functionorcertificatetitle', 'functioncertificatetitle',
            'coursetitle', 'course', 'trainingtitle', 'certificatename', 'certname',
            'documenttitle', 'doctitle', 'competency', 'proficiency', 'qualification',
            'qualificationtitle', 'certificate', 'cert', 'certificatetype', 'certtype'
        ):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    direct_title_keys = [
        row.get('certificate_title'), row.get('certificateTitle'), row.get('CertificateTitle'),
        row.get('CERTIFICATE_TITLE'), row.get('Certificate Title'),
        row.get('title_of_certificate'), row.get('titleOfCertificate'),
        row.get('Title of Certificate'), row.get('title'), row.get('Title'), row.get('TITLE'),
        row.get('cert_title'), row.get('certTitle'), row.get('course_title'), row.get('courseTitle'),
        row.get('course'), row.get('training_title'), row.get('certificate_name'),
        row.get('certificateName'), row.get('cert_name'), row.get('document_title'),
        row.get('certificate_type'), row.get('certificateType')
    ]
    for val in direct_title_keys:
        if is_meaningful_value(val):
            formatted = format_value_to_string(val)
            if is_meaningful_value(formatted):
                return formatted

    return extract_function(row)


def extract_level(row):
    if not isinstance(row, dict):
        return ''
    for key, val in row.items():
        if val is None or val == '':
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '')
        if k in ('level', 'levelofresponsibility', 'responsibilitylevel', 'responsibility'):
            return str(val).strip()
    return str(row.get('level_of_responsibility') or row.get('Level of Responsibility') or row.get('level') or row.get('Level') or '').strip()


def extract_regulation(row):
    if not isinstance(row, dict):
        return ''
    for key, val in row.items():
        if val is None or val == '':
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '')
        if k in ('regulationno', 'regulationnumber', 'regulation', 'regno', 'reg'):
            return str(val).strip()
    return str(row.get('regulation_no') or row.get('Regulation No.') or row.get('regulation') or row.get('regulation_number') or row.get('Regulation') or '').strip()


def extract_capacity(row):
    if not isinstance(row, dict):
        return ''
    for key, val in row.items():
        if val is None or val == '':
            continue
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '')
        if k in ('capacity', 'rank', 'position'):
            return str(val).strip()
    return str(row.get('capacity') or row.get('Capacity') or row.get('CAPACITY') or '').strip()


def extract_limitations(row):
    if not isinstance(row, dict):
        return []
    raw = None
    for key, val in row.items():
        k = key.lower().replace('-', '').replace('_', '').replace(' ', '')
        if k in ('limitations', 'limitation', 'restrictions', 'restriction', 'limits', 'limit', 'limitationremarks'):
            if val is not None and val != '':
                raw = val
                break
    if raw is None:
        return []
    if isinstance(raw, list):
        return [str(x).strip() for x in raw if str(x).strip()]
    if isinstance(raw, str):
        trimmed = raw.strip()
        if not trimmed:
            return []
        if trimmed.startswith('[') and trimmed.endswith(']'):
            try:
                parsed = json.loads(trimmed)
                if isinstance(parsed, list):
                    return [str(x).strip() for x in parsed if str(x).strip()]
            except Exception:
                pass
        if '\n' in trimmed:
            return [x.strip().lstrip('-*•0123456789. ') for x in trimmed.split('\n') if x.strip()]
        if ';' in trimmed:
            return [x.strip() for x in trimmed.split(';') if x.strip()]
        return [trimmed]
    if isinstance(raw, dict):
        return [str(x).strip() for x in raw.values() if str(x).strip()]
    return [str(raw).strip()] if str(raw).strip() else []


def build_certificate_payload(serial_number, verification_type=None):
    serial_number = (serial_number or '').strip().upper()
    selected_type = normalize_verification_type(verification_type)
    if selected_type == 'id':
        return {'ok': False, 'data': {}, 'error': 'Invalid SRN', 'message': 'Invalid SRN'}

    if selected_type == 'sirb':
        return {'ok': False, 'data': {}, 'error': 'SIRB not found', 'message': 'SIRB not found'}

    row = fetch_certificate_from_local_json(serial_number)

    if row and verification_type_matches(row, selected_type):
        full_name = row.get('full_name') or row.get('name') or 'Unknown'
        first_name, middle_name, last_name = split_name_parts(full_name)
        if row.get('first_name'):
            first_name = str(row.get('first_name'))
        if row.get('middle_name'):
            middle_name = str(row.get('middle_name'))
        if row.get('last_name'):
            last_name = str(row.get('last_name'))

        limitations = extract_limitations(row)
        raw_capacity = extract_capacity(row) or str(row.get('capacity') or '')
        raw_function = extract_function(row)
        raw_title = extract_certificate_title(row)
        raw_level = extract_level(row) or str(row.get('level_of_responsibility') or row.get('level') or '')
        raw_reg = extract_regulation(row) or str(row.get('regulation_no') or row.get('regulation') or '')

        resolved_function = raw_function if is_meaningful_value(raw_function) else (raw_title if is_meaningful_value(raw_title) else '')
        resolved_title = raw_title if is_meaningful_value(raw_title) else (raw_function if is_meaningful_value(raw_function) else str(row.get('certificate_type') or 'Certificate'))
        raw_cert_type = str(row.get('certificate_type') or row.get('certificateType') or resolved_title or 'Certificate')

        return {
            'ok': True,
            'data': {
                'serial_number': str(row.get('serial_number') or serial_number),
                'certificate_no': str(row.get('certificate_no') or row.get('certificate_number') or row.get('serial_number') or serial_number),
                'certificate_number': str(row.get('certificate_number') or row.get('certificate_no') or row.get('serial_number') or serial_number),
                'full_name': full_name,
                'name': full_name,
                'first_name': first_name or 'Unknown',
                'middle_name': middle_name or '',
                'last_name': last_name or '',
                'certificate_type': raw_cert_type,
                'certificateType': raw_cert_type,
                'title_of_certificate': resolved_title,
                'titleOfCertificate': resolved_title,
                'title': resolved_title,
                'Title': resolved_title,
                'certificate_title': resolved_title,
                'certificateTitle': resolved_title,
                'CertificateTitle': resolved_title,
                'cert_title': resolved_title,
                'certTitle': resolved_title,
                'function': resolved_function,
                'Function': resolved_function,
                'FUNCTION': resolved_function,
                'functions': [resolved_function] if resolved_function else [],
                'Functions': [resolved_function] if resolved_function else [],
                'level_of_responsibility': raw_level,
                'level': raw_level,
                'Level': raw_level,
                'regulation_no': raw_reg,
                'regulation': raw_reg,
                'regulation_number': raw_reg,
                'capacity': raw_capacity,
                'Capacity': raw_capacity,
                'status': row.get('status') or 'VALID',
                'Status': row.get('status') or 'VALID',
                'issue_date': row.get('issue_date') or row.get('date_issued') or '',
                'date_issued': row.get('issue_date') or row.get('date_issued') or '',
                'expiry_date': row.get('expiry_date') or row.get('date_expiry') or '',
                'date_expiry': row.get('expiry_date') or row.get('date_expiry') or '',
                'revalidation_date': row.get('revalidation_date') or '',
                'document_url': row.get('document_url') or row.get('image_url') or '/officer_image/adamu.png',
                'image_url': row.get('image_url') or row.get('document_url') or '/officer_image/adamu.png',
                'photo': row.get('image_url') or row.get('document_url') or '/officer_image/adamu.png',
                'qr_code': row.get('qr_code') or '/static/media/sample-certificate.svg',
                'remarks': row.get('remarks') or 'Loaded from database record',
                'limitations': limitations,
                'limitation': ', '.join(limitations) if limitations else '',
                'requirements': row.get('requirements') if isinstance(row.get('requirements'), list) else [],
                'verification_type': selected_type,
            }
        }

    if serial_number == '001':
        return {
            'ok': True,
            'data': {
                'serial_number': '001',
                'certificate_no': '001',
                'certificate_number': '001',
                'full_name': 'Test User',
                'certificate_type': 'COP/COC/COE',
                'status': 'active',
                'issue_date': '2026-01-01',
                'expiry_date': '2031-01-01',
                'document_url': '/static/media/sample-certificate.svg',
                'image_url': '/static/media/sample-certificate.svg',
                'remarks': 'Dummy test record from local backend proxy.',
                'verification_type': selected_type,
            }
        }

    if selected_type == 'sirb':
        return {'ok': False, 'data': {}, 'error': 'Sirb not found'}
    return {'ok': False, 'data': {}, 'error': 'Invalid serial number'}


@app.route('/api/verify-certificate', methods=['GET', 'POST', 'OPTIONS'])
@app.route('/pub/archive/certificate/verify', methods=['GET', 'POST', 'OPTIONS'])
@app.route('/pub/archive/id_card/verify', methods=['GET', 'POST', 'OPTIONS'])
def verify_certificate_proxy():
    if request.method == 'OPTIONS':
        return add_cors_headers(jsonify({'ok': True})), 200

    payload = request.get_json(silent=True) or {}
    args = request.args.to_dict()
    if isinstance(payload, dict):
        args.update(payload)

    serial_number = (
        args.get('serial_number')
        or args.get('sirb_number')
        or args.get('srn')
        or args.get('certificate_number')
        or args.get('id_number')
        or ''
    ).strip().upper()
    captcha = (args.get('captcha') or '').strip()
    verification_type = (args.get('verification_type') or args.get('type') or '').strip()
    if not verification_type:
        if args.get('srn') or args.get('id_number'):
            verification_type = 'id'
        elif args.get('sirb_number'):
            verification_type = 'sirb'
        elif args.get('certificate_number') or args.get('serial_number') or args.get('legal'):
            verification_type = 'certificate'

    if not serial_number or not captcha:
        return jsonify({'ok': False, 'error': 'serial number and captcha are required'}), 400

    if normalize_verification_type(verification_type) == 'id':
        response_payload = {'ok': False, 'data': {}, 'error': 'Invalid SRN'}
        response = add_cors_headers(jsonify(response_payload))
        return response, 200

    if normalize_verification_type(verification_type) == 'sirb':
        response_payload = {'ok': False, 'data': {}, 'error': 'SIRB not found'}
        response = add_cors_headers(jsonify(response_payload))
        return response, 200

    response_payload = build_certificate_payload(serial_number, verification_type)
    response = add_cors_headers(jsonify(response_payload))
    return response, 200


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
