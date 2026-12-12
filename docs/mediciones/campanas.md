# Campañas de verificación de E1, E3, E4, E5 y E6

Corridas del 11 de diciembre de 2026 sobre `c9ea924`, en Docker Compose de laboratorio (nunca producción). Las ejecuta `sistema-reclamos/pruebas/campanas.mjs` (`e1`, `e3`, `e6`); el detalle caso por caso queda en `docs/mediciones/campanas/*-resultado.json`. Las sesiones de admin salen del emulador oficial de Firebase y las de estudiante se firman con el `JWT_SECRET` de Compose.

| Escenario | Meta | Resultado | ¿Se cumple? |
|---|---|---|---|
| E1 | 0 perdidos, 0 números repetidos, 0 duplicados por reenvío, menos de 1 % de 5xx | 660 peticiones, todas 201. 0 perdidos, 0 repetidos, 0 respuestas 5xx. **60 de 60 reenvíos simultáneos crearon un duplicado.** | **No** (duplicados) |
| E3 | 26 casos con el código esperado y 0 campos ajenos | 26 de 26 con el código esperado; 26 de 26 sin datos ajenos en la respuesta | Sí |
| E4 | 0 archivos fuera de `dominio/` y `tests/` | 2 archivos cambiados, ambos dentro de `dominio/` y `tests/`; 115 pruebas y `arch:check` en verde | Sí, con una observación |
| E5 | 100 envíos aceptados por otro proveedor, con el conteo de llamadas por proveedor, y 0 respuestas en el historial sin correo | 100 de 100 aceptados por Resend con Brevo en 401, en 429 y lento; 0 llamadas a Mailjet; 0 respuestas en el historial cuando fallan los tres proveedores | Sí |
| E6 | 90 decisiones con autor y fecha | 90 de 90 con autor del token y fecha, aunque el cuerpo traía otro autor | Sí, salvo la falla inyectada (no corrida) |

## E1. Cierre del plazo

Tres rondas de 200 estudiantes distintos (600 estudiantes), cada una enviada a la vez con `Promise.all`; en cada ronda, 20 estudiantes (el 10 %) enviaron su reclamo dos veces en el mismo instante. En total, 660 peticiones. Una sola instancia de la API, PostgreSQL y PostgREST.

- Respuestas: 660 de 660 con 201. 0 respuestas 5xx y 0 respuestas 503.
- Perdidos: 0. Los 660 números recibidos existen en `reclamos`.
- Números repetidos: 0.
- **Duplicados por reenvío: 60 de 60.** Con los dos envíos simultáneos, la API respondió 201 a ambos y la tabla quedó con dos filas del mismo estudiante y la misma descripción. El reenvío solo se reconoce si el primero ya se guardó (lee primero y escribe después), que es el riesgo que el escenario declaraba. El hallazgo justifica corregirlo, por ejemplo con una restricción única o un bloqueo por estudiante y descripción.
- Límites de esta corrida: se usó un `Promise.all` de Node y no k6 con 200 usuarios durante 5 minutos, así que mide la ráfaga y no el sostenimiento. El 503 por falta de número no se provocó.

## E3. Acceso a reclamos ajenos

Matriz de 26 casos, ruta × actor, con los tokens de estudiante firmados con el secreto de Compose y los de admin del emulador de Firebase.

- Estudiante, `GET /api/reclamos/mine/:id`: sin token, vencido y falsificado dan 401; el dueño, 200; un estudiante ajeno, 404.
- Estudiante, `POST /api/reclamos`: sin token, vencido y falsificado dan 401; el dueño con una evidencia suya, 201; una evidencia de otro estudiante, 403.
- Admin, `PATCH`, `PUT cursos-resueltos` y `POST responder`: sin token, vencido y falsificado dan 401; la cuenta de solo lectura, 403; la cuenta de escritura no es rechazada por autorización.
- Un cuerpo con otro correo no cambia el dueño: el reclamo queda a nombre del correo del token.
- En ninguna respuesta rechazada aparece el correo ni el texto del reclamo ajeno.

Observaciones: en admin, el token «vencido» es un JWT que el verificador rechaza por firma, y no un ID token de Firebase vencido de verdad. En el caso 25 (`responder`, escritura) la respuesta fue 500 porque ese Compose no tenía proveedor de correo; la autorización pasó.

## E4. Cambiar una regla de cursos resueltos

Simulacro sobre `c9ea924`, en una copia descartable y sin commit: el límite del historial pasó de 50 a 100 (`MAX_HISTORIAL` en `backend/modulos/reclamos/dominio/cursosResueltos.js`) y se ajustaron las pruebas.

```
.../modulos/reclamos/dominio/cursosResueltos.js      |  4 ++--
.../modulos/reclamos/tests/cursosResueltos.test.js   | 20 ++++++++++----------
2 files changed, 12 insertions(+), 12 deletions(-)
```

- Archivos fuera de `dominio/` y `tests/`: 0. Se cumple la medida.
- `npm test` sin `SUPABASE_URL` ni credenciales: 115 de 115 en verde. `npm run arch:check`: 0 violaciones (80 módulos, 152 dependencias).
- **Observación:** el valor 50 también aparece en la documentación del contrato (`docs/api/openapi.yaml`, líneas de `cursos-resueltos`, y los comentarios del cliente generado). No cambia el comportamiento, pero esa descripción quedaría desactualizada y habría que editarla y regenerar el cliente.
- La mejora que se hizo desde la Entrega 1 es que el límite ahora es una sola constante (`MAX_HISTORIAL`), en vez de `slice(-49)`.

## E6. Quién decidió y cuándo

30 reclamos, cada uno con las tres decisiones: un cambio de estado, un guardado de cursos resueltos y una respuesta (90 decisiones). Cada petición del cuerpo intentó imponer otro autor (`impostor@prueba.test`). Se usó el Compose con los proveedores de correo simulados (`compose.eventos.yaml`).

- Las 90 peticiones respondieron 200.
- `activity_log`: 30 `reclamo_actualizado`, 30 `cursos_resueltos` y 30 `reclamo_respondido`, todas con `actor_email` = la cuenta del token (`escritura@prueba.test`) y con fecha. Ninguna con el autor del cuerpo.
- El historial de `cursos_resueltos` de los 30 reclamos tiene como autor la cuenta del token.
- Una primera corrida sin proveedores de correo dio 500 en las 30 respuestas, y esas 30 decisiones no quedaron registradas, porque el registro se hace después de enviar el correo. Es coherente con la regla del escenario («la respuesta solo queda en el historial si el correo salió»).
- **No se corrió** el caso con la falla inyectada (un cliente de base que rechaza la inserción en `activity_log`). Por eso el riesgo de que `logActividad` pierda un registro sigue sin comprobarse.

## E5. Falla del proveedor de correo

Cien envíos por modo de falla de Brevo (`POST /api/auth/send-code`, un destinatario distinto por envío, diez a la vez). El conteo sale del servidor falso de proveedores (`GET /eventos`), en el Compose con `compose.eventos.yaml`. Las corridas están en `docs/mediciones/campanas/e5-*-resultado.json`; las ejecuta `sistema-reclamos/pruebas/campana-e5.mjs`.

Sin circuito, que es el conteo que describe el escenario (una llamada a Brevo por envío):

| Brevo en modo | Respuestas 200 | Intentos a Brevo | Intentos a Resend | Aceptados por Resend | Intentos a Mailjet | Demora media |
|---|---|---|---|---|---|---|
| 401 | 100 de 100 | 100 | 100 | 100 | 0 | 42 ms |
| 429 | 100 de 100 | 100 | 100 | 100 | 0 | 49 ms |
| lento (2 s), timeout de 500 ms | 100 de 100 | 100 | 100 | 100 | 0 | 559 ms |

Con el circuito de opossum activo (como queda por defecto), Brevo deja de ser llamado tras unos pocos fallos: 10 intentos en 401 y 10 en modo lento, con los 100 envíos igualmente aceptados por Resend y la demora media del modo lento en 80 ms. En el caso de 429 hubo 0 intentos a Brevo porque el circuito seguía abierto de la corrida anterior, ya que la API no se reinició entre ambas.

**Historial.** Con los tres proveedores en 401, `POST /api/admin/reclamos/:id/responder` responde 500 y queda 0 filas en `respuestas_reclamo`. Con el correo sano (control), responde 200 y queda 1 fila.

Límites: los proveedores son simuladores, no los reales, y la demora solo es comparable entre 401 y 429. El modo lento usa un timeout de 500 ms, como en el experimento del Lab11.
