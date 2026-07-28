import requests

BASE = 'http://127.0.0.1:5000'

def test_login_success():
    r = requests.post(BASE + '/api/login', json={'user':'user','pass':'1234'})
    assert r.status_code == 200
    j = r.json()
    assert j.get('success') == True

def test_login_fail():
    r = requests.post(BASE + '/api/login', json={'user':'bad','pass':'x'})
    assert r.status_code == 401
    j = r.json()
    assert j.get('success') == False

def test_static_index():
    r = requests.get(BASE + '/index.html')
    assert r.status_code == 200
    assert 'Iniciar sesión' in r.text
