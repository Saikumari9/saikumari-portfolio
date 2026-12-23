def test_health_check(client):
    res = client.get('/api/health')
    assert res.status_code == 200
    assert res.get_json()['status'] == 'ok'


def test_get_full_portfolio(client):
    res = client.get('/api/portfolio')
    assert res.status_code == 200
    data = res.get_json()
    assert data['profile']['full_name'] == 'Saikumari Pilli'
    assert data['profile']['email'] == 'saikumaripilli10@gmail.com'
    assert data['profile']['linkedin_url'] == ''
    assert data['profile']['github_url'] == ''
    assert len(data['projects']) == 4
    assert len(data['experiences']) == 2
    assert len(data['achievements']) == 4
    assert len(data['education']) == 1
    assert len(data['skill_categories']) == 7


def test_list_projects_pagination(client):
    res = client.get('/api/projects?page=1&per_page=2')
    assert res.status_code == 200
    data = res.get_json()
    assert len(data['projects']) == 2
    assert data['pagination']['total'] == 4


def test_get_single_project_and_404(client):
    res = client.get('/api/projects')
    first_id = res.get_json()['projects'][0]['id']
    assert client.get(f'/api/projects/{first_id}').status_code == 200
    assert client.get('/api/projects/99999').status_code == 404
