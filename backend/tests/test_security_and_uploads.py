import io
import pytest
from app.config import validate_production_config
from app.models.project import Project
from app.models.skill import Skill
from app.services.seed_service import seed_database


# Valid minimal file signatures
MINIMAL_PNG = b'\x89PNG\r\n\x1a\n' + b'\x00\x00\x00\rIHDR' + b'\x00' * 16
MINIMAL_JPEG = b'\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01' + b'\x00' * 16
MINIMAL_WEBP = b'RIFF\x24\x00\x00\x00WEBPVP8 ' + b'\x00' * 16
MINIMAL_PDF = b'%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n'


def test_production_config_rejects_missing_or_weak_secrets():
    with pytest.raises(RuntimeError) as exc_info:
        validate_production_config({
            'SECRET_KEY': '',
            'JWT_SECRET_KEY': 'short',
            'SQLALCHEMY_DATABASE_URI': '',
            'CORS_ORIGINS': [],
            'ADMIN_PASSWORD': 'password',
        })
    msg = str(exc_info.value)
    assert 'SECRET_KEY' in msg
    assert 'JWT_SECRET_KEY' in msg
    assert 'DATABASE_URL' in msg
    assert 'CORS_ORIGINS' in msg
    assert 'ADMIN_PASSWORD' in msg


def test_production_config_rejects_identical_secrets():
    same = 'a' * 40
    with pytest.raises(RuntimeError, match='different from SECRET_KEY'):
        validate_production_config({
            'SECRET_KEY': same,
            'JWT_SECRET_KEY': same,
            'SQLALCHEMY_DATABASE_URI': 'postgresql+psycopg://u:p@db:5432/app',
            'CORS_ORIGINS': ['https://example.com'],
            'ADMIN_PASSWORD': 'VeryStrong#Password2026',
        })


def test_production_config_accepts_strong_values():
    validate_production_config({
        'SECRET_KEY': 'x' * 48,
        'JWT_SECRET_KEY': 'y' * 48,
        'SQLALCHEMY_DATABASE_URI': 'postgresql+psycopg://u:p@db:5432/app',
        'CORS_ORIGINS': ['https://saikumari.dev'],
        'ADMIN_PASSWORD': 'VeryStrong#Password2026',
    })


def test_health_verifies_database(client):
    res = client.get('/api/health')
    assert res.status_code == 200
    body = res.get_json()
    assert body['status'] == 'ok'
    assert body['database'] == 'connected'


def test_seed_is_idempotent(app):
    with app.app_context():
        p_before = Project.query.count()
        s_before = Skill.query.count()
        seed_database()
        seed_database()
        assert Project.query.count() == p_before
        assert Skill.query.count() == s_before


def test_skills_crud_and_duplicate_conflict(client, admin_headers):
    res = client.post(
        '/api/admin/skills',
        headers=admin_headers,
        json={'name': 'Kubernetes', 'category': 'Infrastructure and Tools', 'icon_key': 'layers'},
    )
    assert res.status_code == 201
    sid = res.get_json()['skill']['id']

    # Duplicate in same category must return 409 Conflict
    dup = client.post(
        '/api/admin/skills',
        headers=admin_headers,
        json={'name': 'Kubernetes', 'category': 'Infrastructure and Tools', 'icon_key': 'layers'},
    )
    assert dup.status_code == 409

    # Update skill
    upd = client.put(
        f'/api/admin/skills/{sid}',
        headers=admin_headers,
        json={'name': 'K8s', 'display_order': 99},
    )
    assert upd.status_code == 200
    assert upd.get_json()['skill']['name'] == 'K8s'

    # Delete skill
    assert client.delete(f'/api/admin/skills/{sid}', headers=admin_headers).status_code == 200
    assert client.delete(f'/api/admin/skills/{sid}', headers=admin_headers).status_code == 404


def test_experience_crud(client, admin_headers):
    create = client.post(
        '/api/admin/experience',
        headers=admin_headers,
        json={
            'company': 'Test Corp',
            'position': 'Backend Engineer',
            'duration': '2026 – Present',
            'employment_type': 'Full-Time',
            'technologies': ['Python', 'Flask'],
            'is_current': False,
        },
    )
    assert create.status_code == 201
    eid = create.get_json()['experience']['id']

    upd = client.put(
        f'/api/admin/experience/{eid}',
        headers=admin_headers,
        json={'position': 'Senior Backend Engineer'},
    )
    assert upd.status_code == 200
    assert upd.get_json()['experience']['position'] == 'Senior Backend Engineer'

    assert client.delete(f'/api/admin/experience/{eid}', headers=admin_headers).status_code == 200


@pytest.mark.parametrize(
    'filename,mime,payload,media_type',
    [
        ('avatar.png', 'image/png', MINIMAL_PNG, 'photo'),
        ('avatar.jpg', 'image/jpeg', MINIMAL_JPEG, 'photo'),
        ('avatar.webp', 'image/webp', MINIMAL_WEBP, 'photo'),
        ('resume.pdf', 'application/pdf', MINIMAL_PDF, 'resume'),
    ],
)
def test_upload_valid_media_and_serve(client, admin_headers, filename, mime, payload, media_type):
    res = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': media_type, 'file': (io.BytesIO(payload), filename, mime)},
        content_type='multipart/form-data',
    )
    assert res.status_code == 201
    url = res.get_json()['url']
    assert url.startswith(f'/api/uploads/{media_type}_')

    fetch = client.get(url)
    assert fetch.status_code == 200
    assert fetch.headers.get('X-Content-Type-Options') == 'nosniff'


def test_upload_rejects_spoofed_and_invalid_files(client, admin_headers):
    # Spoofed HTML disguised as PNG
    r1 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': 'photo', 'file': (io.BytesIO(b'<script>alert(1)</script>'), 'evil.png', 'image/png')},
        content_type='multipart/form-data',
    )
    assert r1.status_code == 400

    # JPEG bytes disguised as .png extension mismatch
    r2 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': 'photo', 'file': (io.BytesIO(MINIMAL_JPEG), 'fake.png', 'image/png')},
        content_type='multipart/form-data',
    )
    assert r2.status_code == 400

    # Empty file
    r3 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': 'photo', 'file': (io.BytesIO(b''), 'empty.png', 'image/png')},
        content_type='multipart/form-data',
    )
    assert r3.status_code == 400

    # Unsupported SVG (XSS vector)
    r4 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': 'photo', 'file': (io.BytesIO(b'<svg></svg>'), 'icon.svg', 'image/svg+xml')},
        content_type='multipart/form-data',
    )
    assert r4.status_code == 400

    # Invalid media_type
    r5 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': '../evil', 'file': (io.BytesIO(MINIMAL_PNG), 'ok.png', 'image/png')},
        content_type='multipart/form-data',
    )
    assert r5.status_code == 400

    # Non-PDF uploaded as resume
    r6 = client.post(
        '/api/admin/upload-media',
        headers=admin_headers,
        data={'type': 'resume', 'file': (io.BytesIO(MINIMAL_PNG), 'resume.pdf', 'application/pdf')},
        content_type='multipart/form-data',
    )
    assert r6.status_code == 400


def test_upload_requires_auth_and_blocks_traversal(client):
    assert client.post('/api/admin/upload-media').status_code == 401
    assert client.get('/api/uploads/../../run.py').status_code == 404
    assert client.get('/api/uploads/..%2f..%2frun.py').status_code == 404
    assert client.get('/api/uploads/secret.env').status_code == 404


def test_rejects_non_dict_json_payloads(client, admin_headers):
    assert client.post('/api/contact', json=['not', 'a', 'dict']).status_code == 400
    assert client.post('/api/auth/login', json=['bad']).status_code == 400
    assert client.post('/api/admin/projects', headers=admin_headers, json=['bad']).status_code == 400
    assert client.post('/api/admin/skills', headers=admin_headers, json=['bad']).status_code == 400
