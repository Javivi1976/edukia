# EDUKIA · Prototipo visual

Primer prototipo navegable del frontend de EDUKIA, con datos ficticios de Matemáticas de 6.º de Primaria.

Es un prototipo para revisar el diseño y la experiencia del alumno. No es la arquitectura definitiva del producto: no tiene backend, base de datos, autenticación ni llamadas a servicios externos, y el progreso no se guarda.

## Cómo verlo

- **En local:** abre `index.html` con doble clic en cualquier navegador moderno.
- **Con un servidor local** (opcional): desde esta carpeta, `python -m http.server 8000` y abre `http://localhost:8000`.
- **En un servidor en la nube:** sube el contenido de esta carpeta tal cual a cualquier hosting estático (Nginx, Apache, un bucket con web estática, Netlify, Cloudflare Pages…). Funciona en la raíz del dominio o en una subcarpeta, porque todas las rutas son relativas y la navegación usa `#/` (no hace falta configurar reescrituras en el servidor).

## Estructura

```
prototipo/
├── index.html              Punto de entrada
├── README.md
└── assets/
    ├── css/
    │   ├── base.css        Tokens de diseño (colores, tipografía, radios, sombras) y reset
    │   ├── layout.css      Estructura: menú lateral, barra superior, navegación móvil, rejillas
    │   └── componentes.css Tarjetas, botones, progreso, tema, herramientas, exámenes, gráficos
    ├── js/
    │   ├── iconos.js       Juego de iconos SVG propio
    │   ├── datos.js        Datos ficticios (alumno, unidades, preguntas, flashcards, exámenes)
    │   ├── vistas.js       Utilidades y pantallas: inicio, biblioteca, asignatura, tema, practicar, exámenes, progreso
    │   ├── herramientas.js Test, entrenador, flashcards y examen con temporizador
    │   └── app.js          Estructura fija, rutas y eventos
    └── img/
        ├── favicon.svg
        └── logo.svg
```

Los scripts se cargan en ese orden desde `index.html`. No hay dependencias ni paso de compilación.

## Pantallas y rutas

| Ruta | Pantalla |
|---|---|
| `#/inicio` | Panel principal del alumno |
| `#/biblioteca` | Asignaturas y cursos |
| `#/asignatura/matematicas` | Bloques y unidades de Matemáticas |
| `#/tema/u5` | Interior de un tema (contenido completo en u5, u8 y u12) |
| `#/practicar` | Herramientas de aprendizaje |
| `#/practicar/test/<unidad o bloque>` | Test con corrección |
| `#/practicar/entrenador/<bloque>` | Entrenador de respuesta escrita |
| `#/practicar/flashcards/<bloque>` | Flashcards |
| `#/examenes` | Próximos exámenes, simulacros e historial |
| `#/examen/s1` | Simulacro con temporizador |
| `#/progreso` | Seguimiento del progreso |

## Identidad visual (provisional)

- Color principal turquesa `#0E9F9A`, acento amarillo `#FFC23D`, coral `#F2654F` para errores y racha.
- Un color por bloque de contenido (números, fracciones, decimales, porcentajes, medidas, geometría, estadística).
- Tipografía del sistema operativo; la tipografía de marca está pendiente de decidir.
- Los tokens están en `assets/css/base.css`: cambiar un color allí lo cambia en toda la aplicación.
