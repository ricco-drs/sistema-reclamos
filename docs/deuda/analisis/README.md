# Análisis estático de TEFIIS (Lab13, #88)

| | |
|---|---|
| **Commit medido** | `a6bd9bf` en `main` (26/11/2026, «Merge pull request #87 from ricco-drs/develop»). `main` tiene el mismo código que `develop`; solo suma dos documentos. |
| **Herramienta** | ESLint 9.39.4, con las configuraciones versionadas de cada carpeta (`sistema-reclamos/eslint.config.js` y `sistema-admin/eslint.config.js`), sin cambiarlas. |
| **Entorno** | Node 22.16.0, dependencias instaladas con `npm ci` en cada carpeta, Windows. |
| **Fecha** | 29/11/2026 |
| **Salida completa** | [`eslint-sistema-reclamos.json`](eslint-sistema-reclamos.json) y [`eslint-sistema-admin.json`](eslint-sistema-admin.json), en el formato `json` de ESLint. |

## Comandos

Desde la raíz del repositorio:

```bash
git switch --detach a6bd9bf
cd sistema-reclamos && npm ci
npx eslint . --format json --output-file ../docs/deuda/analisis/eslint-sistema-reclamos.json
cd ../sistema-admin && npm ci
npx eslint . --format json --output-file ../docs/deuda/analisis/eslint-sistema-admin.json
```

Los JSON traen las rutas absolutas de la máquina donde se corrió (`D:\sistema-reclamos\…`) y, en los archivos con hallazgos, el código fuente completo del archivo (campo `source`), como los escribe ESLint.

## Resultado

| Carpeta | Archivos analizados | Con hallazgos | Errores | Avisos | Código de salida |
|---|---|---|---|---|---|
| `sistema-reclamos` (backend, scripts y pruebas en JavaScript) | 71 | 0 | 0 | 0 | 0 |
| `sistema-admin` (panel del Tercio) | 11 | 3 | 3 | 5 | 1 |

## Lo que la configuración no analiza

Las dos configuraciones solo aplican a `**/*.{js,jsx}`. ESLint se salta en silencio todo lo demás, así que el 0 de `sistema-reclamos` no quiere decir que el portal esté limpio: **el portal no se analizó**.

| Carpeta | Archivos sin analizar | Cuáles |
|---|---|---|
| `sistema-reclamos` | 24, sin contar los 52 generados de `src/api/generado/` | Los 15 del portal de estudiantes (`src/`, en `.ts` y `.tsx`: `App.tsx`, `ReclamosPanel.tsx`, `useReclamos.ts`, `ChatArea.tsx`, `useChat.ts`, `ProfilePage.tsx`, `useAuth.ts`, `reclamos.ts` y otros), y 9 scripts y pruebas en `.mjs`, `.cjs` o `.ts` (`generar-interfaces.mjs`, `validar-openapi.cjs`, `probar-cliente-generado.ts`, `probar-registro-con-bus.mjs`, `.dependency-cruiser.cjs` y otros). |
| `sistema-admin` | 1 | `src/components/MallaCurricular.tsx` |

Además, la integración continua (`.github/workflows/ci.yml`) corre solo en `sistema-reclamos/`, con `npm test` y `npm run arch:check`: no corre ESLint en ninguna de las dos carpetas, y no mira `sistema-admin/`. Por eso los errores del panel llegaron a `main` sin que nada fallara.

## Grupos de hallazgos

| Grupo | Regla | Cantidad | Dónde | Qué dice |
|---|---|---|---|---|
| **G1. Dependencias incompletas en hooks de React** | `react-hooks/exhaustive-deps` | 5 avisos | `sistema-admin/src/App.jsx`, líneas 795, 1326, 1389, 1588 y 1598 | Un `useEffect` o un `useMemo` usa valores que no figuran en su lista de dependencias (`fetchReclamos`, `fetchEstudiantes`, `cursoCoincide`, `especialidadDeReclamo`, `reclamoDocs.*`, `resolveSignedDoc`). Cuando esos valores cambian, el efecto no se vuelve a ejecutar y el panel puede mostrar datos de antes. Hay que revisar caso por caso: a veces la omisión es a propósito. |
| **G2. Código sin usar** | `no-unused-vars` | 1 error | `sistema-admin/src/App.jsx:967` | `marcarMatriculado` se define y nunca se llama. |
| **G3. Escape innecesario** | `no-useless-escape` | 1 error | `sistema-admin/src/utils/pdfParser.js:318` | Una barra `\/` escapada sin necesidad dentro de una expresión regular. No cambia el comportamiento. |
| **G4. La configuración del panel no conoce Node** | `no-undef` | 1 error | `sistema-admin/vite.config.js:52` | `process` no está definido. `vite.config.js` corre en Node, pero la configuración del panel le aplica los globales del navegador. `sistema-reclamos` ya lo resuelve con un bloque aparte para `*.config.js`; el panel no lo tiene. |
| **G5. Código que el análisis no cubre** | — | 25 archivos | Ver la sección anterior | No es un aviso de ESLint: sale de comparar lo que se analizó con lo que hay en el repositorio. |

## Para el backlog (#91)

Propuesta de qué pasa al backlog y qué no. La decisión final la toma el equipo al armar `docs/deuda.md`.

- **Al backlog:**
  - **G5:** el portal de estudiantes, que es la parte que usan los estudiantes, no tiene análisis estático, y la CI no corre lint en ninguna carpeta.
  - **G1:** son los avisos con más riesgo, porque pueden dejar el panel mostrando datos viejos, y están en el archivo más grande del panel (`App.jsx`, 3 681 líneas).
- **Fuera del backlog:**
  - **G2, G3 y G4:** se corrigen en minutos, no generan interés (no frenan ningún cambio ni causan fallas) y no hace falta planificarlos: se pueden corregir de paso.
