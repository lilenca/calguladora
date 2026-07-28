# Arquitectura del proyecto "calculadora"

Resumen

- Aplicación frontend estática: HTML, CSS y JavaScript.
- Propósito: demo local con formulario de login y calculadora en el navegador.
- No hay servidor ni base de datos en esta versión; la autenticación es de ejemplo en `app.js`.

Componentes

- Interfaz de usuario (UI)
  - `index.html`: formulario de login.
  - `calculator.html`: interfaz de la calculadora.
  - `styles.css`: estilos compartidos.

- Lógica del cliente
  - `app.js`: contiene la lógica de validación de credenciales (demo), navegación entre páginas y la lógica de la calculadora (captura de botones, construcción de la expresión y evaluación segura).

Decisiones de diseño

- Arquitectura simple y estática para facilitar su uso local y su comprensión.
- Evaluación de expresiones: se valida la cadena antes de usar `Function()` para minimizar inyecciones; aun así, para producción usar un parser o cálculo en el servidor.

Extensiones recomendadas

- Añadir backend (por ejemplo Flask, Express o PHP) para autenticación y almacenamiento de usuarios.
- Reemplazar la evaluación con una librería de parsing matemático para seguridad y funciones avanzadas.
- Añadir tests automatizados y CI.
