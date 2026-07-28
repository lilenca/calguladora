# calculadora

Demo simple de una aplicación web de cliente que incluye login y una calculadora.

Contenido
- **Resumen:** una aplicación frontend (HTML/CSS/JS) con un formulario de login y una calculadora básica.
- **Arquitectura:** ver [ARCHITECTURE.md](ARCHITECTURE.md).
- **Estructura de archivos:** ver [STRUCTURE.md](STRUCTURE.md).

Credenciales de ejemplo (demo): usuario `user`, contraseña `1234`.

Cómo ejecutar localmente

1. Abrir directamente en el navegador el archivo `calguladora/index.html` (modo sin servidor).
2. O servir la carpeta con un servidor estático (recomendado para evitar problemas de rutas):

```bash
python -m http.server 8000 --directory calguladora
```

Luego abrir `http://localhost:8000/index.html` en el navegador.

Notas de seguridad

- Esta demo usa credenciales embebidas en `app.js` y no debe usarse en producción.
- Para producción, mover autenticación a un backend seguro y usar HTTPS.

Más documentación: ver [ARCHITECTURE.md](ARCHITECTURE.md) y [STRUCTURE.md](STRUCTURE.md).

Ejecutar con backend (Flask)

1. Crear un entorno virtual e instalar dependencias:

```bash
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

2. Arrancar el backend (sirve la app y los archivos estáticos):

```bash
.venv\Scripts\python backend/app.py
```

3. Abrir `http://127.0.0.1:5000` en el navegador.

Pruebas

Ejecutar las pruebas unitarias (requieren el backend en ejecución):

```bash
.venv\Scripts\python -m pytest -q tests
```

