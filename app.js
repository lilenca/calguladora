// Credenciales de ejemplo (demo)
const CREDENTIALS = { user: 'user', pass: '1234' };

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('user').value.trim();
    const p = document.getElementById('pass').value;
    const err = document.getElementById('error');
    if (u === CREDENTIALS.user && p === CREDENTIALS.pass) {
      location.href = 'calculator.html';
    } else {
      err.textContent = 'Usuario o contraseña incorrectos.';
    }
  });
}

// Calculadora
const display = document.getElementById('display');
if (display) {
  let expr = '';
  const keys = document.querySelectorAll('.keys button');
  keys.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.val;
      const op = btn.dataset.op;
      if (btn.id === 'clear') { expr = ''; update(); return }
      if (btn.id === 'equals') { calculate(); return }
      if (btn.id === 'logout') { location.href = 'index.html'; return }
      if (val !== undefined) { expr += val; update(); return }
      if (op !== undefined) { expr += op; update(); return }
    })
  });

  function update(){ display.textContent = expr || '0' }

  function calculate(){
    // Validar expresión: permitir sólo dígitos, operadores y paréntesis
    if (!/^[0-9+\-*/.() ]+$/.test(expr)){
      display.textContent = 'Error';
      expr = '';
      return
    }
    try {
      // Evaluación controlada
      const result = Function('return (' + expr + ')')();
      expr = String(result);
      update();
    } catch (e){
      display.textContent = 'Error';
      expr = '';
    }
  }
}
