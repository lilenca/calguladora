from flask import Flask, request, jsonify, session, send_from_directory
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent.parent

app = Flask(__name__, static_folder=str(APP_DIR), static_url_path='')
app.secret_key = 'dev-secret-change-me'

# Credenciales demo
CREDENTIALS = {'user':'user','pass':'1234'}

@app.route('/')
def root():
    return app.send_static_file('index.html')

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    u = data.get('user','')
    p = data.get('pass','')
    if u == CREDENTIALS['user'] and p == CREDENTIALS['pass']:
        session['user'] = u
        return jsonify({'success': True})
    return jsonify({'success': False, 'message':'Credenciales inválidas'}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    session.pop('user', None)
    return jsonify({'success': True})

@app.route('/api/check')
def check():
    return jsonify({'auth': 'user' in session})

# Serve other static files (calculator, css, js...)
@app.route('/<path:path>')
def static_proxy(path):
    return send_from_directory(str(APP_DIR), path)

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
