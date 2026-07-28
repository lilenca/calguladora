import { initAuth } from './auth.js';
import { initCalc } from './calc.js';

// Inicialización: si existe el formulario, inicializamos auth; si existe display, inicializamos calc.
initAuth('');
initCalc();
