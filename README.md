# Notas Matemáticas Aplicadas II

**Autor:** Marlon Gómez · Aplicaciones de las matemáticas en ingeniería y ciencias.

Libro web (Vite + React) con teoría desarrollada con lecturas guiadas (la figura cambia mientras se lee), figuras interactivas, ejercicios con datos variables y Python ejecutable en el navegador (Pyodide).

**Libro base:** https://marlongv098.github.io/Libros/Matematicas_Aplicadas_II/intro.html

## Probar en tu equipo
Necesitas Node 22 o superior. Para `test:python`, además Python 3 con `numpy` y `matplotlib`.

```bash
npm ci
npm run dev          # http://localhost:5173
npm test             # métodos numéricos y 200 variantes de cada ejercicio
npm run test:python  # celdas y retos
npm run build        # genera dist/
```

## Publicar en GitHub Pages
Cada `push` a `main` ejecuta las pruebas, pero **no publica**. Para publicar:

1. En *Settings → Pages*, la opción *Source* debe ser **GitHub Actions**.
2. Entra en *Actions → Probar y publicar → Run workflow*.

Dirección: https://marlongv098.github.io/matematicas-aplicadas-ii-interactivo/

## Dónde editar
| Qué | Archivo |
|---|---|
| Índice | `src/content/toc.js` |
| Teoría (texto) | `src/content/chapters/` |
| Figuras | `src/content/figs/` y `src/content/figures.jsx` |
| Ejercicios | `src/content/exercises.js` y `exercises1b.js` (cap. 1) y `exercises2.js` (cap. 2) y `exercises3.js` (cap. 3) |
| Código y retos | `src/content/code.js` y `code1b.js` (cap. 1) y `code2.js` (cap. 2) y `code3.js` (cap. 3) |
| Colores y diseño | `src/styles.css` |

## Antes de publicar
- Las soluciones viajan en la página: sirven para practicar, no para evaluar.
- No se ha elegido licencia. Sin ella, todos los derechos quedan reservados al autor.
