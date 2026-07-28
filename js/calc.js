// calc.js - maneja la lógica de la calculadora
export function initCalc(){
  const display = document.getElementById('display');
  if (!display) return;
  let expr = '';
  const keys = document.querySelectorAll('.keys button');
  keys.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.val;
      const op = btn.dataset.op;
      if (btn.id === 'clear') { expr = ''; update(); return }
      if (btn.id === 'equals') { calculate(); return }
      if (btn.id === 'logout') { fetch('/api/logout',{method:'POST'}).finally(()=> location.href = '/index.html'); return }
      if (val !== undefined) { expr += val; update(); return }
      if (op !== undefined) { expr += op; update(); return }
    })
  });

  function update(){ display.textContent = expr || '0' }

  function calculate(){
    if (!/^[0-9+\-*/.() ]+$/.test(expr)){
      display.textContent = 'Error';
      expr = '';
      return
    }
    try {
      const result = Function('return (' + expr + ')')();
      expr = String(result);
      update();
    } catch (e){
      display.textContent = 'Error';
      expr = '';
    }
  }
}
