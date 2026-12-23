def test_login_success(client, app):
    res = client.post(
        '/api/auth/login',
        json={
            'username': app.config['ADMIN_USERNAME'],
            'password': app.config['ADMIN_PASSWORD'],
        },
    )
    assert res.status_code == 200
    body = res.get_json()
    assert 'access_token' in body
    assert body['user']['role'] == 'admin'


def test_login_invalid_credentials(client):
    res = client.post(
        '/api/auth/login',
        json={'username': 'admin', 'password': 'wrongpassword'},
    )
    assert res.status_code == 401


def test_me_requires_auth(client):
    res = client.get('/api/auth/me')
    assert res.status_code == 401


def test_me_with_valid_token(client, admin_headers):
    res = client.get('/api/auth/me', headers=admin_headers)
    assert res.status_code == 200
    assert res.get_json()['user']['username'] == 'admin'
