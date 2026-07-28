# Estructura y árbol lógico

Árbol de archivos (raíz: `calguladora`)

```
calguladora/
├─ index.html         # Login
├─ calculator.html    # Calculadora
├─ app.js             # Lógica (login + calculadora)
├─ styles.css         # Estilos
├─ README.md          # Introducción y ejecución
├─ ARCHITECTURE.md    # Arquitectura y decisiones
└─ STRUCTURE.md       # Este archivo
```

Descripción de archivos

- `index.html` — Formulario simple con campos `user` y `pass`. Envío manejado por `app.js`.
- `calculator.html` — Layout de la calculadora con pantalla y botones; incluye acciones para limpiar, calcular y cerrar sesión.
- `app.js` — Módulo monolítico con dos responsabilidades: autenticación demo y lógica de la calculadora. Para escalar, separar en módulos (auth.js, calc.js).
- `styles.css` — Estilos responsivos básicos.
- `README.md` — Guía rápida y comandos para servir la carpeta.
- `ARCHITECTURE.md` — Explica decisiones, componentes y mejoras futuras.

Recomendaciones para reorganizar (si se expande el proyecto)

- `src/` para código JS modular (ej. `src/auth.js`, `src/calc.js`).
- `public/` para archivos estáticos si se añade un servidor.
- `tests/` para pruebas unitarias.
