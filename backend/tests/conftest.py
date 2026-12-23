import pytest
from app import create_app
from app.extensions import db


@pytest.fixture
def app():
    app = create_app('testing')
    with app.app_context():
        yield app
        db.session.remove()
        db.drop_all()


@pytest.fixture
def client(app):
    return app.test_client()


@pytest.fixture
def admin_headers(client, app):
    res = client.post(
        '/api/auth/login',
        json={
            'username': app.config['ADMIN_USERNAME'],
            'password': app.config['ADMIN_PASSWORD'],
        },
    )
    assert res.status_code == 200
    token = res.get_json()['access_token']
    return {'Authorization': f'Bearer {token}'}
