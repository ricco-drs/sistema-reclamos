# Puntos calientes de TEFIIS (Lab 13)

Medí 171 archivos versionados de `sistema-admin` y `sistema-reclamos` en el commit [`74deeac`](https://github.com/ricco-drs/sistema-reclamos/commit/74deeacf1762fe5d28e104effb81e617445d3c0c).

## Primeros 10 para el backlog

| Archivo | Cambios | Complejidad | Producto |
| --- | ---: | ---: | ---: |
| [`sistema-admin/src/App.jsx`](../../sistema-admin/src/App.jsx#L306) | 3 | 3143 | 9429 |
| [`sistema-reclamos/src/features/admin/components/ReclamosPanel.tsx`](../../sistema-reclamos/src/features/admin/components/ReclamosPanel.tsx#L30) | 5 | 1157 | 5785 |
| [`sistema-admin/src/App.css`](../../sistema-admin/src/App.css) | 3 | 1895 | 5685 |
| [`sistema-reclamos/src/features/admin/hooks/useReclamos.ts`](../../sistema-reclamos/src/features/admin/hooks/useReclamos.ts#L86) | 4 | 784 | 3136 |
| [`sistema-reclamos/backend/tests/resiliencia.test.js`](../../sistema-reclamos/backend/tests/resiliencia.test.js) | 4 | 343 | 1372 |
| [`sistema-reclamos/backend/modulos/reclamos/presentacion/rutas.js`](../../sistema-reclamos/backend/modulos/reclamos/presentacion/rutas.js) | 4 | 339 | 1356 |
| [`sistema-reclamos/backend/modulos/reclamos/tests/cursosResueltos.test.js`](../../sistema-reclamos/backend/modulos/reclamos/tests/cursosResueltos.test.js) | 7 | 187 | 1309 |
| [`sistema-reclamos/backend/server.js`](../../sistema-reclamos/backend/server.js) | 10 | 126 | 1260 |
| [`sistema-reclamos/src/App.tsx`](../../sistema-reclamos/src/App.tsx) | 4 | 310 | 1240 |
| [`sistema-reclamos/backend/modulos/reclamos/tests/registrarReclamo.test.js`](../../sistema-reclamos/backend/modulos/reclamos/tests/registrarReclamo.test.js) | 3 | 410 | 1230 |

## Cómo se midió

- **Alcance.** Archivos JS, JSX, TS, TSX, CJS, MJS, CSS, HTML, SQL y Java de ambos proyectos, incluidas las pruebas, los scripts y el cliente generado.
- **Complejidad.** Usé las líneas de código de cada archivo como aproximación. [cloc 2.06](https://github.com/AlDanial/cloc/releases/tag/v2.06) descuenta los comentarios y las líneas vacías.
- **Cambios.** Conté los commits desde el 1 de septiembre de 2026, hora de Lima, sin contar merges. Para los archivos importados de `sistema-admin` usé su historial desde la importación y sumé su commit inicial (`831de4b`).
- **Producto.** Cambios multiplicados por complejidad. Se ordena de mayor a menor y los empates se ordenan por ruta ascendente.

Para repetir la medición, usa un clon con el historial completo, Python 3.10 o superior y `cloc` 2.06.

```bash
python3 docs/deuda/medir-puntos-calientes.py 74deeacf1762fe5d28e104effb81e617445d3c0c > docs/deuda/puntos-calientes.csv
python3 docs/deuda/medir-puntos-calientes.py 74deeacf1762fe5d28e104effb81e617445d3c0c --todos > docs/deuda/medicion-completa.csv
```

[CSV de 30 puntos calientes](puntos-calientes.csv) · [Lista de 171 archivos por complejidad](medicion-completa.csv)
