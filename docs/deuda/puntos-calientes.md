# Puntos calientes de TEFIIS (Lab 13)

Medición sobre `74deeacf1762fe5d28e104effb81e617445d3c0c` de `develop`, la misma base del análisis de acoplamiento del #89. Se midieron 171 archivos versionados, 15 de `sistema-admin` y 156 de `sistema-reclamos`.

## Primeros 10 para el backlog

| Archivo | Cambios | Complejidad | Producto |
| --- | ---: | ---: | ---: |
| [`sistema-admin/src/App.jsx`](../../sistema-admin/src/App.jsx#L306) | 2 | 3143 | 6286 |
| [`sistema-reclamos/src/features/admin/components/ReclamosPanel.tsx`](../../sistema-reclamos/src/features/admin/components/ReclamosPanel.tsx#L30) | 5 | 1157 | 5785 |
| [`sistema-admin/src/App.css`](../../sistema-admin/src/App.css) | 2 | 1895 | 3790 |
| [`sistema-reclamos/src/features/admin/hooks/useReclamos.ts`](../../sistema-reclamos/src/features/admin/hooks/useReclamos.ts#L86) | 4 | 784 | 3136 |
| [`sistema-reclamos/backend/tests/resiliencia.test.js`](../../sistema-reclamos/backend/tests/resiliencia.test.js) | 4 | 343 | 1372 |
| [`sistema-reclamos/backend/modulos/reclamos/presentacion/rutas.js`](../../sistema-reclamos/backend/modulos/reclamos/presentacion/rutas.js) | 4 | 339 | 1356 |
| [`sistema-reclamos/backend/modulos/reclamos/tests/cursosResueltos.test.js`](../../sistema-reclamos/backend/modulos/reclamos/tests/cursosResueltos.test.js) | 7 | 187 | 1309 |
| [`sistema-reclamos/backend/server.js`](../../sistema-reclamos/backend/server.js) | 10 | 126 | 1260 |
| [`sistema-reclamos/src/App.tsx`](../../sistema-reclamos/src/App.tsx) | 4 | 310 | 1240 |
| [`sistema-reclamos/backend/modulos/reclamos/tests/registrarReclamo.test.js`](../../sistema-reclamos/backend/modulos/reclamos/tests/registrarReclamo.test.js) | 3 | 410 | 1230 |

El tamaño pone primero a `sistema-admin/src/App.jsx` con dos cambios. El archivo con más cambios de estos diez es `backend/server.js`, con diez. Para incorporar un punto al backlog, hay que identificar qué trabajo extra provoca cada vez que se toca.

## Cómo se midió

- **Alcance.** Código JS, JSX, TS, TSX, CJS, MJS, CSS, HTML, SQL y Java de ambos proyectos. Incluye las pruebas, los scripts, el código del laboratorio Java y el cliente OpenAPI generado que está versionado. Quedan fuera los datos JSON, los metadatos de configuración y dependencias, las imágenes y el código fuera de esos dos directorios.
- **Complejidad.** Líneas de código por archivo según [cloc 2.06](https://github.com/AlDanial/cloc/releases/tag/v2.06), descontando comentarios y líneas vacías. Es una aproximación por tamaño. Se activa `--skip-uniqueness` para medir cada ruta aunque dos archivos tengan el mismo contenido.
- **Cambios.** Un conteo por commit que tocó el archivo desde el 1 de septiembre de 2026 a las 00:00, hora de Lima, incluyendo su incorporación en ese periodo. Se recorre todo el historial alcanzable desde el commit medido con `git log --follow --no-merges --since-as-filter=2026-09-01T00:00:00-05:00 --format=%H`. Git sigue los renombres que detecta y se excluyen los commits de merge del conteo.
- **Producto.** Cambios multiplicados por complejidad. Se ordena de mayor a menor y los empates se ordenan por ruta ascendente.

Desde la raíz de un clon con el historial completo, con Python 3.10 o superior y `cloc` 2.06 en el PATH:

```bash
python3 docs/deuda/medir-puntos-calientes.py 74deeacf1762fe5d28e104effb81e617445d3c0c > docs/deuda/puntos-calientes.csv
python3 docs/deuda/medir-puntos-calientes.py 74deeacf1762fe5d28e104effb81e617445d3c0c --todos > docs/deuda/medicion-completa.csv
```

[CSV de 30 puntos calientes](puntos-calientes.csv) · [Medición completa de 171 archivos](medicion-completa.csv)
