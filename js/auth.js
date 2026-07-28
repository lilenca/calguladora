// auth.js - maneja el login en el frontend usando fetch al backend
export function initAuth(baseUrl = ''){
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) =>{
    e.preventDefault();
    const u = document.getElementById('user').value.trim();
    const p = document.getElementById('pass').value;
    const err = document.getElementById('error');
    err.textContent = '';
    try{
      const res = await fetch(baseUrl + '/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: u, pass: p })
      });
      const j = await res.json();
      if (res.ok && j.success){
        window.location.href = baseUrl + '/calculator.html';
      } else {
        err.textContent = j.message || 'Usuario o contraseña incorrectos.';
      }
    } catch (e){
      err.textContent = 'Error de conexión';
    }
  });
}
