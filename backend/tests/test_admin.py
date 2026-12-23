def test_admin_endpoints_require_auth(client):
    assert client.get('/api/admin/overview').status_code == 401
    assert client.get('/api/admin/messages').status_code == 401
    assert client.post('/api/admin/projects', json={}).status_code == 401
    assert client.put('/api/admin/projects/1', json={}).status_code == 401
    assert client.delete('/api/admin/projects/1').status_code == 401


def test_admin_project_crud(client, admin_headers):
    create_res = client.post(
        '/api/admin/projects',
        headers=admin_headers,
        json={
            'code': '04',
            'title': 'Internal API Monitor',
            'category': 'Backend Engineering',
            'short_description': 'Monitoring service for REST API latency and error rates.',
            'technologies': ['Python', 'Flask'],
            'contributions': ['Built health checks'],
            'visual_theme': 'backend',
        },
    )
    assert create_res.status_code == 201
    pid = create_res.get_json()['project']['id']

    update_res = client.put(
        f'/api/admin/projects/{pid}',
        headers=admin_headers,
        json={'title': 'Internal API Monitor v2', 'github_url': 'https://github.com/example/repo'},
    )
    assert update_res.status_code == 200
    assert update_res.get_json()['project']['title'] == 'Internal API Monitor v2'

    delete_res = client.delete(f'/api/admin/projects/{pid}', headers=admin_headers)
    assert delete_res.status_code == 200
    assert client.get(f'/api/projects/{pid}').status_code == 404


def test_admin_skill_and_profile_update(client, admin_headers):
    skill_res = client.post(
        '/api/admin/skills',
        headers=admin_headers,
        json={'name': 'Docker', 'category': 'Infrastructure and Tools', 'icon_key': 'layers'},
    )
    assert skill_res.status_code == 201
    sid = skill_res.get_json()['skill']['id']
    assert client.delete(f'/api/admin/skills/{sid}', headers=admin_headers).status_code == 200

    prof_res = client.put(
        '/api/admin/profile',
        headers=admin_headers,
        json={'linkedin_url': 'https://www.linkedin.com/in/example-profile'},
    )
    assert prof_res.status_code == 200
    assert prof_res.get_json()['profile']['linkedin_url'] == 'https://www.linkedin.com/in/example-profile'


def test_admin_message_mark_read_and_delete(client, admin_headers):
    c_res = client.post(
        '/api/contact',
        json={
            'full_name': 'Alex Rao',
            'email': 'alex@example.com',
            'subject': 'API Collaboration',
            'message': 'Interested in collaborating on a Flask microservice.',
        },
    )
    mid = c_res.get_json()['data']['id']

    patch_res = client.patch(
        f'/api/admin/messages/{mid}/read',
        headers=admin_headers,
        json={'is_read': True},
    )
    assert patch_res.status_code == 200
    assert patch_res.get_json()['data']['is_read'] is True

    del_res = client.delete(f'/api/admin/messages/{mid}', headers=admin_headers)
    assert del_res.status_code == 200
