def test_contact_submission_success(client, admin_headers):
    res = client.post(
        '/api/contact',
        json={
            'full_name': 'Priya Sharma',
            'email': 'priya.sharma@example.com',
            'subject': 'Backend Engineering Role',
            'message': 'We would love to connect regarding a Python backend engineering position.',
        },
    )
    assert res.status_code == 201
    msg_id = res.get_json()['data']['id']

    # Verify stored and visible to admin
    admin_res = client.get('/api/admin/messages', headers=admin_headers)
    assert admin_res.status_code == 200
    messages = admin_res.get_json()['messages']
    assert any(m['id'] == msg_id for m in messages)


def test_contact_validation_errors(client):
    res = client.post(
        '/api/contact',
        json={
            'full_name': 'A',
            'email': 'not-an-email',
            'subject': 'Hi',
            'message': 'short',
        },
    )
    assert res.status_code == 400
    details = res.get_json()['details']
    assert 'email' in details
    assert 'full_name' in details


def test_contact_honeypot_blocks_storage(client, admin_headers):
    res = client.post(
        '/api/contact',
        json={
            'full_name': 'Bot User',
            'email': 'bot@example.com',
            'subject': 'Spam Subject',
            'message': 'This is an automated spam message payload.',
            'website': 'http://spam.example.com',
        },
    )
    assert res.status_code == 201
    admin_res = client.get('/api/admin/messages', headers=admin_headers)
    assert admin_res.get_json()['pagination']['total'] == 0
