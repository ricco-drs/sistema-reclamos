# Backlog de deuda técnica de TEFIIS (Lab13)

Síntomas comprobados sobre el commit `74deeac` de `develop`. Los ítems A a E salen de la [medición de acoplamiento](acoplamiento/2026-11-28.md) (#89), y F y G del [análisis estático](deuda/analisis/README.md) (#88). Los cruzamos con los [puntos calientes](deuda/puntos-calientes.md) (#90). El análisis estático se midió en `a6bd9bf`, que tiene el mismo código y solo agrega dos documentos.

## Cómo se estima

- **Interés:** horas extra por mes que cuesta la deuda.
- **Costo:** horas para corregirla.
- **Riesgo:** alto, medio o bajo, con su motivo.
- **Recuperación:** costo dividido entre interés, en meses. Supone que la corrección elimina todo el interés.

Las horas son estimaciones del equipo, no mediciones. El historial muestra cuántas veces cambió un archivo, pero no cuántas horas tomó cada cambio.

Ordenamos por interés, de mayor a menor. Si dos ítems empatan, va primero el de menor costo. B y G empatan en los dos valores, así que su orden entre sí no indica prioridad.

## Resumen

| Orden | Ítem | Interés (h/mes) | Costo (h) | Riesgo | Recuperación |
|---:|---|---:|---:|---|---:|
| 1 | A. La regla no detecta subpaquetes de npm | 0.5 | 1 | Bajo | 2 meses |
| 2 | E. El registro de reclamos no usa el cliente generado | 0.5 | 2 | Bajo | 4 meses |
| 3 | F. El lint no cubre TypeScript ni corre en la CI | 0.5 | 3 | Bajo | 6 meses |
| 4 | C. Las reglas de arquitectura solo revisan el backend | 0.5 | 4 | Bajo | 8 meses |
| 5 | D. Ciclo entre carpetas en el panel | 0.25 | 1 | Bajo | 4 meses |
| 6 | B. El backend importa un JSON del front | 0.25 | 2 | Bajo | 8 meses |
| 7 | G. Hooks del panel con dependencias incompletas | 0.25 | 2 | Bajo | 8 meses |

Cada ítem conserva la letra con la que lo discutimos.

## Ítems

### 1. A. La regla de arquitectura no detecta subpaquetes de npm

- **Síntoma:** `sistema-reclamos/.dependency-cruiser.cjs:93`. Con `import 'firebase-admin/app'` en `backend/modulos/reclamos/dominio/cursosResueltos.js`, `npm run arch:check` sale en verde; con `import 'express'` falla por `dominio-sin-paquetes`.
- **Interés:** 0.5 h/mes. Suponemos un caso cada cuatro meses y 2 h para corregirlo.
- **Costo:** 1 h. Ya probamos en una copia de la configuración que, con `enhancedResolveOptions` para leer `exports`, el import de `firebase-admin/app` falla por `dominio-sin-paquetes` y `paquetes-declarados`.
- **Riesgo y motivo:** bajo. Para que cause un problema, alguien tiene que importar un subpaquete donde las reglas lo prohíben. En el backend actual solo encontramos `firebase-admin/app` y `firebase-admin/auth`, los dos en `backend/modulos/acceso/presentacion/rutas.js`, y ninguno en `dominio/`.
- **Estado:** atendido el 09/12/2026 en el PR [Lab14 — corregir la detección de subpaquetes npm #102](https://github.com/ricco-drs/sistema-reclamos/pull/102).

### 2. E. El registro de reclamos no usa el cliente generado desde el contrato

- **Síntoma:** `sistema-reclamos/src/features/admin/hooks/useReclamos.ts:867` llama a `/api/reclamos` con `fetch` escrito a mano. La aplicación no importa `src/api/`, así que un cambio del contrato no produce un error de compilación en esa llamada. El archivo es el cuarto punto caliente.
- **Interés:** 0.5 h/mes. Suponemos un cambio de esa ruta cada dos meses y 1 h extra. En el historial de `develop`, después de la versión inicial esa llamada cambió una vez, en `d775631`, para enviar `avisos: 'api'`.
- **Costo:** 2 h, solo para migrar el registro (`POST /api/reclamos`). El envoltorio `src/api/reclamos.ts` ya existe y lo usa `pruebas/probar-cliente-generado.ts`.
- **Riesgo y motivo:** bajo. El contrato de esta ruta se revisó y acordó en la versión 2.0.0 ([acta](api/acta-ambiguedades.md)), así que esperamos pocos cambios. Si cambiara sin actualizar esta llamada, podría fallar el registro de un reclamo.

### 3. F. El lint no cubre TypeScript ni corre en la CI

- **Síntoma:** `sistema-reclamos/eslint.config.js:10` y `sistema-admin/eslint.config.js:10` aplican las reglas solo a `.js` y `.jsx`. Quedan fuera los 15 archivos TypeScript del portal escritos a mano, entre ellos `ReclamosPanel.tsx`, `useReclamos.ts` y `App.tsx` (segundo, cuarto y noveno punto caliente), y `sistema-admin/src/components/MallaCurricular.tsx`. En `sistema-reclamos/` tampoco se revisan `pruebas/probar-cliente-generado.ts`, que ESLint no abre, ni 8 archivos `.cjs` y `.mjs`, que abre sin ninguna regla activa. Además, `.github/workflows/ci.yml:19` y `:20` corren las pruebas y las reglas de arquitectura de `sistema-reclamos/`, pero no el lint de ninguna carpeta.
- **Interés:** 0.5 h/mes. Suponemos un problema cada dos meses y 1 h extra.
- **Costo:** 3 h para analizar TypeScript y correr el lint en la CI, lo que incluye corregir los 3 errores actuales del panel. No incluye activar reglas para los `.cjs` y `.mjs`. No medimos cuántos hallazgos aparecerán en TypeScript, así que es la estimación más incierta.
- **Riesgo y motivo:** bajo. El front cambia poco y la revisión de los PR puede detectar los problemas, aunque no hay un control automático.

### 4. C. Las reglas de arquitectura solo revisan el backend

- **Síntoma:** `sistema-reclamos/package.json:19`, el script `arch:check` solo recorre `backend/`. La aplicación de estudiantes y el panel no tienen reglas. En el front están el primero, segundo y cuarto punto caliente.
- **Interés:** 0.5 h/mes. Estimamos cerca de un cambio funcional al mes entre los dos front y 0.5 h extra de revisión por cambio. Los conteos de puntos calientes (`App.jsx` 3, `ReclamosPanel.tsx` 5 y `useReclamos.ts` 4) incluyen la versión inicial, traslados y limpieza, por lo que no son todos cambios funcionales. Si dividimos `App.jsx` o `ReclamosPanel.tsx` en varios cambios por mes, habrá que revisar esta estimación.
- **Costo:** 4 h.
- **Riesgo y motivo:** bajo. Con pocos cambios, la revisión de los PR puede detectar una dependencia indebida, aunque no hay un control automático.

### 5. D. El panel tiene un ciclo entre carpetas y no hay regla que lo impida

- **Síntoma:** `sistema-admin/src/components/HorarioCursos.jsx:2`, `sistema-admin/src/components/MallaCurricular.tsx:3` y `sistema-admin/src/data/planEstudios.js:3` importan dos JSON de `src/` (`carga_horaria_2026.json` y `plan_software_2026.json`), y `sistema-admin/src/App.jsx:41` a `:47` importa de esas carpetas.
- **Interés:** 0.25 h/mes. Suponemos un cambio cada cuatro meses y 1 h extra. Los dos JSON no han cambiado en este repositorio desde que el panel se integró el 18/10.
- **Costo:** 1 h para mover los dos JSON a `src/data/` y actualizar cuatro imports, incluido `App.jsx:45`. No incluye agregar una regla contra ciclos.
- **Riesgo y motivo:** bajo. Es un ciclo entre carpetas, no entre archivos.

### 6. B. El backend importa un JSON de la carpeta del front

- **Síntoma:** `sistema-reclamos/backend/server.js:24` importa `../src/data/cursos_secciones.json`. El archivo es el octavo punto caliente, aunque sus cambios no se deben solo a este import.
- **Interés:** 0.25 h/mes. Suponemos que el catálogo cambia por ciclo académico, dos veces al año. En el historial no encontramos cambios de contenido desde la versión inicial del 16/09; después solo se trasladó.
- **Costo:** 2 h. Lo referencian `backend/server.js`, `Dockerfile`, `src/features/admin/hooks/useReclamos.ts` y `pruebas/probar-registro-con-bus.mjs`.
- **Riesgo y motivo:** bajo. El archivo casi no cambia. Si se mueve sin actualizar la ruta del servidor y el `Dockerfile`, el backend o su imagen pueden fallar.

### 7. G. Hooks del panel con dependencias incompletas

- **Síntoma:** `sistema-admin/src/App.jsx`, líneas 795, 1326, 1389, 1588 y 1598: cinco avisos de `react-hooks/exhaustive-deps`. El archivo es el primer punto caliente.
- **Interés:** 0.25 h/mes. Suponemos un problema cada cuatro meses y 1 h extra.
- **Costo:** 2 h para revisar los cinco casos, porque una omisión puede ser intencional.
- **Riesgo y motivo:** bajo. Son avisos y no hemos reproducido una falla. Si alguna omisión es un error, el panel podría mostrar datos desactualizados.

## Fuera del backlog

Los 3 errores que ESLint encontró en el panel se corrigen de paso: una función sin usar (`App.jsx:967`), un escape innecesario (`utils/pdfParser.js:318`) y `process` sin definir en la configuración (`vite.config.js:52`).

## Primer ítem: se paga en el Lab14

- **Ítem:** A, la regla que no detecta subpaquetes de npm.
- **Razón:** está entre los de mayor interés (0.5 h/mes) y, entre ellos, es el de menor costo (1 h). Con estas estimaciones, recuperaríamos el costo en 2 meses.
- **Quién lo defiende en el aula:** Lenin Castro.
