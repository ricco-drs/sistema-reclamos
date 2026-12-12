# Informe del proyecto integrador · Entrega final P4

**SW708 Arquitectura de Soluciones de Software · Sección U**

**TEFIIS · Equipo N.º 2**

**Profesor:** Elio Navarrete Vilca

**Base de código verificada:** [ea7f374](https://github.com/ricco-drs/sistema-reclamos/commit/ea7f3747beb0e67c12fa4d0431a960cce6213204). El Word y el PDF indican el hash de entrega que incorpora este informe.

| N.º | Apellidos y nombres | Código | Rol |
| --- | --- | --- | --- |
| 1 | Castro Aguirre, Lenin Giomar | 20240243J | Coordinador |
| 2 | Albino Soto, Christopher Henrry | 20231158C | Integrante |
| 3 | Nuñez Villazana, Franz Pool | 20244028F | Integrante |
| 4 | Puris Ricaldi, Roy Farid | 20244011F | Integrante |
| 5 | Rashuaman Sapallanay, Ricco Didier | 20231242D | Integrante |

| Campo | Detalle |
| --- | --- |
| Repositorio | [https://github.com/ricco-drs/sistema-reclamos](https://github.com/ricco-drs/sistema-reclamos) |
| Commit de código verificado | [ea7f374 en la rama main](https://github.com/ricco-drs/sistema-reclamos/commit/ea7f3747beb0e67c12fa4d0431a960cce6213204) |

## Registro de versiones

| Versión | Fecha | Autor | Descripción de la modificación |
| --- | --- | --- | --- |
| 0.1 | 16/09/2026 | Rashuaman Sapallanay, Ricco Didier | Base del sistema, requisitos y primer modelo del módulo M3. |
| 0.2 | 17–20/10/2026 | Nuñez Villazana, Franz Pool | Modelo C4 de la Entrega 1: fuente, leyenda y vistas versionadas durante el cierre del informe (PR #7 y #13). |
| 0.3 | 09/10/2026 | Castro Aguirre, Lenin Giomar | Costo del cambio y rodaja de cursos resueltos por capas (506901e). |
| 0.4 | 14/10/2026 | Rashuaman Sapallanay, Ricco Didier | Puerto, repositorio en memoria y reglas de arquitectura en CI. |
| 0.5 | 15/10/2026 | Rashuaman Sapallanay, Ricco Didier | Escenarios, borrador del informe y ADR de numeración. |
| 0.6 | 17/10/2026 | Albino Soto, Christopher Henrry | Ficha, interfaz y organización de las carpetas del repositorio. |
| 0.7 | 18/10/2026 | Puris Ricaldi, Roy Farid | Renumeración de los ADR e incorporación del ADR-0003 (PR #3). |
| 0.8 | 19/10/2026 | Castro Aguirre, Lenin Giomar | Cierre de documentación inicial, corpus de Tefi y observaciones (PR #9 y #10). |
| 0.9 | 20/10/2026 | Puris Ricaldi, Roy Farid | Crítica de escenarios, recorrido de interfaz, evidencias del Lab07 y M2 en C4 (PR #13). |
| 1.0 | 20/10/2026 | Castro Aguirre, Lenin Giomar | Entrega 1 sobre c42fa5d. |
| 1.1 | 13/11/2026 | Rashuaman Sapallanay, Ricco Didier | ADR-0005 y mapa de reglas de negocio (PR #16 y #17). |
| 1.2 | 20–23/11/2026 | Equipo TEFIIS | Particiones del backend, módulos y límites del build. Contrato y flujo por eventos (PR #42, #58, #62, #63, #67 y #68). |
| 1.3 | 24/11/2026 | Nuñez Villazana, Franz Pool | C4 contrastado con los módulos y experimento de resiliencia en Compose (PR #70, #73 y #74). |
| 1.4 | 25–26/11/2026 | Equipo TEFIIS | Hipótesis E2, dos mediciones y decisión sobre paginar la bandeja (PR #80, #84 y #87). |
| 1.5 | 02/12/2026 | Equipo TEFIIS | Inventario de deuda técnica, medición de acoplamiento, puntos calientes y backlog priorizado (PR #95). |
| 1.6 | 09/12/2026 | Castro Aguirre, Lenin Giomar | Integración del Lab14 y consolidación del informe P4 con el código revisado en ea7f374 (PR #102). |
| 1.7 | 11/12/2026 | Castro Aguirre, Lenin Giomar | Registro de los ADR-0006 a 0009 y actualización de la trazabilidad de P4. |
| 2.0 | 11/12/2026 | Equipo TEFIIS | Versión que se entrega en P4: secciones 8 a 13, conclusiones y anexos completados según la plantilla final, con fragmentos y enlaces del commit revisado b4774f8. |
| 2.1 | 11/12/2026 | Equipo TEFIIS | Campañas de verificación de E1, E3, E4, E5 y E6 y su resultado (sección 2.4, sección 8 y conclusiones). |

## Contenido

- [1. Resumen](#1-resumen)

- [2. Escenarios de calidad](#2-escenarios-de-calidad)

- [3. Modelo C4](#3-modelo-c4)

- [4. Decisiones de arquitectura](#4-decisiones-de-arquitectura)

- [5. Diseño de la interfaz](#5-diseño-de-la-interfaz)

- [6. Rodaja vertical](#6-rodaja-vertical)

- [7. Bitácora de uso de IA](#7-bitácora-de-uso-de-ia)

- [8. Lo que falta para P4](#8-lo-que-falta-para-p4)

- [9. Módulos y límites](#9-módulos-y-límites)

- [10. Contrato OpenAPI y flujo por eventos](#10-contrato-openapi-y-flujo-por-eventos)

- [11. Despliegue con Docker y experimento de resiliencia](#11-despliegue-con-docker-y-experimento-de-resiliencia)

- [12. Medición y mejora](#12-medición-y-mejora)

- [13. Deuda técnica y refactorización](#13-deuda-técnica-y-refactorización)

- [Conclusiones](#conclusiones)

- [Bibliografía](#bibliografía)

- [Anexo A. Rúbrica de P4](#anexo-a-rúbrica-de-p4)

- [Anexo B. Acta de ambigüedades](#anexo-b-acta-de-ambigüedades)

- [Anexo C. Salidas largas](#anexo-c-salidas-largas)

## 1. Resumen

TEFIIS es la plataforma web con la que la Facultad de Ingeniería Industrial y de Sistemas de la UNI recibe y resuelve los reclamos de matrícula de sus estudiantes. El estudiante entra con su correo @uni.pe y un código de cuatro dígitos, sube su ficha académica, su avance curricular y, si la tiene, su boleta de matrícula del SIGA, elige los cursos y secciones que quiere retirar o matricular y envía el reclamo. Recibe un número de caso con la forma REC-2026-NNNN y sigue su estado desde la misma aplicación. Los miembros del Tercio, que atienden los reclamos en la facultad, los revisan desde un panel propio: cambian su estado, deciden qué cursos-sección se matriculan o se retiran de verdad y responden al estudiante por correo. El sistema incluye a Tefi, un asistente conversacional que responde dudas sobre reglamentos y trámites buscando en los documentos oficiales de la facultad (RAG con Gemini).

De dónde viene. Es la opción A del enunciado, un sistema propio iniciado en el curso de Diseño de Software por Christopher Albino y Ricco Rashuaman. El equipo partió del portal, el panel y la API existentes y documentó sus reglas en docs/reglas-de-negocio.md.

Trabajo de este ciclo. La primera entrega dejó los escenarios, el C4, las decisiones de arquitectura y la rodaja de cursos resueltos. En la segunda se completó la partición por módulos, se acordó el contrato de registro con otro equipo, se conectaron los avisos por eventos y se midieron la bandeja y la resiliencia del correo.

Qué contiene esta entrega, en este orden.

- Seis escenarios de calidad con instrumento y criterio de prioridad (sección 2).

- El C4 actualizado de contexto, contenedores y componentes, con la fuente en Structurizr DSL (sección 3).

- Nueve decisiones de arquitectura y sus referencias al repositorio (sección 4).

- Los flujos principales, la validación de interfaz y la rodaja de cursos resueltos (secciones 5 y 6).

- La bitácora de IA y la respuesta técnica a las observaciones de P2 (secciones 7 y 8).

- Módulos, OpenAPI, eventos, Docker, resiliencia, medición y deuda técnica (secciones 9 a 13).

Capacidad elegida para la rodaja: registrar los cursos resueltos de un reclamo. Es la decisión del Tercio sobre qué cursos-sección se matriculan y cuáles se retiran de verdad, que no tiene por qué coincidir con lo que pidió el estudiante. La elegimos por tres razones: es la decisión que más pesa para el estudiante; tenía reglas reales (máximo de cursos por lista, normalización de código y sección, historial con autor y fecha) mezcladas con HTTP, PostgREST y auditoría dentro de backend/server.js; y era lo bastante pequeña para aislarla sin cambiar el contrato HTTP que usa el panel ni el esquema de la base de datos.

Tabla 1.1. Integrantes del equipo

| Apellidos y nombres | Código | De qué fue responsable |
| --- | --- | --- |
| Castro Aguirre, Lenin Giomar | 20240243J | Coordinación, partición del backend, Compose, reproducibilidad de E2 y corrección de la regla del Lab14. |
| Albino Soto, Christopher Henrry | 20231158C | Particiones del backend, contrato y acta OpenAPI, tokens de prueba, análisis estático y bitácora del Lab14. |
| Nuñez Villazana, Franz Pool | 20244028F | C4 actualizado, resiliencia del correo, comparación E2, consolidación del Lab13 y cierre del ítem A. |
| Puris Ricaldi, Roy Farid | 20244011F | Entidad CursosResueltos, evento de registro, contrato OpenAPI, hipótesis E2, backlog y pruebas base del Lab14. |
| Rashuaman Sapallanay, Ricco Didier | 20231242D | ADR-0005, reglas de negocio, límites de módulos, bus de eventos, paginación E2 y casos borde del Lab14. |

Tabla 1.2. Datos de la entrega

| Campo | Detalle |
| --- | --- |
| Repositorio | [https://github.com/ricco-drs/sistema-reclamos](https://github.com/ricco-drs/sistema-reclamos) |
| Commit de código verificado | [ea7f374 · rama main](https://github.com/ricco-drs/sistema-reclamos/commit/ea7f3747beb0e67c12fa4d0431a960cce6213204) |
| Lenguaje y stack | JavaScript (Node.js 22, Express 5) en la API; TypeScript, React 19 y Vite en la aplicación web; PostgreSQL y Storage en Supabase; Firebase Authentication para el panel; Gemini para Tefi. |
| Estado del build | 115 pruebas en verde y 0 violaciones en arch:check. [Corrida CI del commit](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48446642314) |
| Comando para construir y levantar | Desde la raíz del clon: docker compose up --build --detach --wait<br>Desde la raíz del clon, con Node.js 22:<br>npm --prefix sistema-reclamos ci<br>npm --prefix sistema-reclamos test<br>npm --prefix sistema-reclamos run arch:check |

## 2. Escenarios de calidad

Partimos de los escenarios del módulo M3 y los contrastamos con el código y con la revisión del Equipo 3. Cada escenario indica quién provoca la situación, sobre qué parte del sistema, en qué condiciones y cómo se mide. El resultado de E2 se presenta en la sección 12; el experimento de fallas del correo de E5, en la sección 11. Las campañas de verificación de E1, E3, E4, E5 y E6 se resumen en la sección 2.4.

Tabla 2.1. Escenario de disponibilidad: cierre del plazo de reclamos (E1)

| Campo | Detalle |
| --- | --- |
| Fuente | 200 estudiantes de la FIIS en la última hora del plazo de reclamos de matrícula, muchos desde la red de la UNI y con una sola IP pública. |
| Estímulo | Envían su reclamo casi al mismo tiempo. El 10 % (20 estudiantes) lo envía dos veces a la vez, por un doble clic o porque la red falló. |
| Artefacto | Ruta POST /api/reclamos de la API, función siguiente_id_reclamo() y tabla reclamos en PostgreSQL. |
| Entorno | Docker Compose con PostgreSQL y PostgREST, una sola instancia de la API, ventana de reclamos abierta, sin Firebase ni proveedores reales de correo. Nunca producción. |
| Respuesta | Cada reclamo recibe un número único REC-2026-NNNN y queda guardado. Un reenvío idéntico del mismo estudiante dentro de 10 minutos devuelve el número ya asignado en lugar de crear otro reclamo. Si no se logra asignar un número tras 10 intentos, la API responde 503 con un mensaje que invita a reintentar. |
| Medida | Meta: 0 reclamos confirmados que falten en SQL, 0 números repetidos, 0 reenvíos simultáneos duplicados y menos de 1 % de 5xx. Instrumento: k6 y SQL sobre Compose; tokens sintéticos mediante pruebas/generar-tokens.js. Christopher preparó los tokens (PR #32) y Lenin el entorno (PR #29). Resultado (11/12/2026): 660 peticiones, 0 perdidos, 0 números repetidos y 0 respuestas 5xx; los 60 reenvíos simultáneos crearon 60 duplicados, así que la meta de duplicados no se cumple (sección 2.4). |

Tabla 2.2. Escenario de rendimiento: bandeja del panel del Tercio (E2)

| Campo | Detalle |
| --- | --- |
| Fuente | Hasta 10 miembros del Tercio a la vez. |
| Estímulo | Abren o recargan la bandeja de reclamos del panel. |
| Artefacto | Ruta GET /api/admin/reclamos y tabla reclamos. |
| Entorno | Docker Compose con PostgreSQL y PostgREST (sin PostgREST nunca aparece el corte de 1 000 filas), con 1 500 reclamos de ejemplo con nombres y correos ficticios. |
| Respuesta | El panel recibe todos los reclamos, sin que falte ninguno. |
| Medida | Meta: p95 menor de 1,5 s y 0 reclamos faltantes. Instrumento: k6 y PostgreSQL/PostgREST en Compose, 1 500 reclamos sembrados y 10 usuarios virtuales durante 3 min. Medición de Ricco, Franz y Lenin (PR #84 y #85). Resultado y tablas en la sección 12. |

Tabla 2.3. Escenario de seguridad: acceso a reclamos ajenos (E3)

| Campo | Detalle |
| --- | --- |
| Fuente | Un estudiante con sesión válida, o una cuenta del panel configurada como de solo lectura; también quien no trae token, trae uno vencido o uno falsificado. |
| Estímulo | Pide el detalle de un reclamo que no es suyo o adjunta la evidencia de otro estudiante; una cuenta de solo lectura intenta cambiar el estado de un reclamo; alguien manda en el cuerpo un correo distinto del de su sesión. |
| Artefacto | Middlewares requireStudentAuth y requireAdminAuth, y las consultas filtradas por el correo de la sesión, en backend/modulos/acceso/presentacion/rutas.js. |
| Entorno | Operación normal, con la suite corriendo sin credenciales reales. |
| Respuesta | Se rechaza la operación sin revelar datos: 401 sin token, vencido o falsificado; 404 para el reclamo ajeno, sin distinguir entre «no existe» y «no es tuyo»; 403 para la evidencia ajena y para cualquier escritura desde una cuenta de solo lectura. El correo que decide de quién son los datos sale siempre del token, nunca del cuerpo de la petición. |
| Medida | Meta: 26 combinaciones con el código esperado y ningún campo ajeno en respuestas rechazadas. Instrumento: node:test con token de estudiante y verificador de Firebase inyectado para el panel. Los tokens ya están disponibles (PR #32). Resultado (11/12/2026): 26 de 26 combinaciones con el código esperado y ningún dato ajeno en las respuestas rechazadas (sección 2.4). |

Tabla 2.4. Escenario de modificabilidad: cambiar una regla de cursos resueltos (E4)

| Campo | Detalle |
| --- | --- |
| Fuente | El Tercio. |
| Estímulo | Pide cambiar una regla de los cursos resueltos; el caso que se ensaya es conservar 100 entradas de historial en lugar de 50. |
| Artefacto | Dominio de la rodaja: backend/modulos/reclamos/dominio/cursosResueltos.js y sus pruebas. |
| Entorno | Tiempo de desarrollo, con el sistema en producción. |
| Respuesta | El cambio se hace en el dominio y se prueba sin Supabase, sin Firebase y sin credenciales. No cambian el adaptador, el handler, el contrato HTTP ni el panel. |
| Medida | Meta del simulacro: aumentar el historial de 50 a 100 sin modificar código fuera del dominio y pruebas de reclamos. Instrumento: comparar git diff --stat y correr la suite sin servicios externos. La entidad y el puerto ya permiten probar el dominio en aislamiento (sección 6); Resultado (11/12/2026): el simulacro modificó 2 archivos, ambos dentro de dominio y pruebas de reclamos; 115 pruebas y arch:check en verde sin servicios externos (sección 2.4). |

Tabla 2.5. Escenario de confiabilidad: falla del proveedor de correo (E5)

| Campo | Detalle |
| --- | --- |
| Fuente | Brevo, el proveedor principal de correo, deja de aceptar envíos: clave inválida (401), cuota del día agotada (429) o respuesta lenta. |
| Estímulo | El sistema debe enviar un código de verificación, la confirmación de un reclamo o la respuesta del Tercio. |
| Artefacto | Función sendEmail de la API, con la cadena de proveedores Brevo, Resend y Mailjet. |
| Entorno | Docker Compose con un servidor falso que imita las tres APIs de correo y se puede poner en modo correcto, 401, 429 o lento. No se llama a ningún proveedor real, así que no se gasta cuota ni se toca producción. |
| Respuesta | El correo sale por el siguiente proveedor disponible sin que nadie intervenga. Si fallan los tres, la API responde con error y el panel lo muestra. La respuesta al estudiante solo queda en el historial (respuestas_reclamo) si el correo salió. |
| Medida | Meta: conservar las notificaciones ante fallas de Brevo. Instrumento: proveedores simulados, conteo de envíos y medición del tiempo. Franz implementó el experimento (PR #73 y #74). Se ensayaron lotes de 100 en proceso y lotes menores en Compose; sus resultados y diferencias se indican en la sección 11. Además, con 100 envíos por modo de falla de Brevo (401, 429 y lento), los 100 fueron aceptados por Resend, ninguno llegó a Mailjet y la respuesta no quedó en el historial sin correo (sección 2.4). |

Tabla 2.6. Escenario de auditabilidad: quién decidió y cuándo (E6)

| Campo | Detalle |
| --- | --- |
| Fuente | La coordinación de la facultad, o un estudiante que cuestiona una decisión. |
| Estímulo | Pregunta quién decidió matricular o retirar un curso-sección de un reclamo, quién cambió su estado y cuándo. |
| Artefacto | Historial dentro de la columna reclamos.cursos_resueltos, tabla activity_log y tabla respuestas_reclamo. |
| Entorno | Docker Compose con PostgreSQL, nunca producción. |
| Respuesta | Cada decisión sobre cursos, cada cambio de estado y cada respuesta enviada queda registrada con su autor, tomado del token verificado y no del cuerpo de la petición, y con su fecha y detalle. Un reclamo en estado MATRICULADO ya no puede cambiar de estado (409). |
| Medida | Meta: autor y fecha comprobables en 90 decisiones de prueba, incluida la correspondencia con el token. Instrumento: HTTP y consulta SQL de activity_log con falla inyectada. La rodaja toma la identidad de la sesión; Resultado (11/12/2026): 90 de 90 decisiones con el autor del token y su fecha; la falla inyectada en activity_log no se corrió (sección 2.4). |

### 2.1 Priorización

Primero ordenamos por impacto. Si dos escenarios empatan, va primero el de mayor dificultad. Si también coinciden en dificultad, atendemos antes el que tenía menos defensa en el código al momento de priorizar (PR #65). Así, E4 va antes de E3. El orden es E1, E4, E3, E6, E2 y E5.

Tabla 2.7. Priorización de los escenarios

| Escenario | Impacto | Dificultad | Prioridad | Decisión que lo atiende |
| --- | --- | --- | --- | --- |
| E1 Disponibilidad | Alto | Alta | 1 | ADR-0003 · secuencia PostgreSQL. [ADR-0006](adr/0006-backend-por-modulos-de-negocio.md) y [ADR-0007](adr/0007-avisos-del-registro-por-eventos.md) · registro y avisos separados. |
| E4 Modificabilidad | Alto | Media | 2 | ADR-0001 y ADR-0002 · capas y puerto. [ADR-0006](adr/0006-backend-por-modulos-de-negocio.md) y [ADR-0007](adr/0007-avisos-del-registro-por-eventos.md) · límites de módulos y separación de avisos. |
| E3 Seguridad | Alto | Media | 3 | Autorización por sesión, rol y pertenencia de recursos. |
| E6 Auditabilidad | Alto | Baja | 4 | Autor y fecha del historial de cursos resueltos. |
| E2 Rendimiento | Medio | Media | 5 | [ADR-0009](adr/0009-paginacion-de-la-bandeja-en-postgrest.md) · paginación de la bandeja. |
| E5 Confiabilidad | Medio | Baja | 6 | [ADR-0008](adr/0008-timeout-y-circuit-breaker-de-correo.md) · timeout y circuito por proveedor. |

E1 guio la decisión de numerar reclamos con una secuencia de PostgreSQL. E4 motivó la separación por capas y el puerto de persistencia de la rodaja. E3 y E6 se atienden con autorización por identidad y registro de decisiones. E2 y E5 se contrastaron con mediciones; los resultados y sus límites están en las secciones 11 y 12.

La numeración atómica de E1 no evita por sí sola dos inserciones simultáneas por un reenvío. En E6, el historial de cursos resueltos queda junto al valor guardado, mientras el registro de actividad es un mecanismo aparte y su cobertura ante una caída requiere evidencia adicional.

### 2.2 Crítica cruzada

Pregunta única para cada escenario: ¿con qué instrumento concreto se mide esto, y quién lo va a correr? El equipo revisor asignado fue el Equipo 3. La tabla resume sus observaciones y la corrección que aplicamos; la columna «¿Pasa?» es su valoración, y el texto completo de cada observación está en docs/[escenarios.md](escenarios.md).

Tabla 2.8. Crítica cruzada del Equipo 3 y corrección aplicada

| ID | Observación del Equipo 3 (resumida) | ¿Pasa? | Corrección aplicada |
| --- | --- | --- | --- |
| E1 | Falta cómo exportar los números REC recibidos y cruzarlos con las filas; faltan los 200 tokens de estudiante sin Firebase; no se dice que los reenvíos sean simultáneos; el 503 choca con «0 perdidos». | Sí, falta el cómo y el quién | handleSummary exporta cada número recibido y una consulta SQL lo cruza con las filas. Un script firma los 200 tokens con el JWT_SECRET de Compose. Los reenvíos salen en un mismo http.batch. «Perdido» se define y el 503 se cuenta aparte, sin reintento. Lo corre quien arma Compose. |
| E2 | Los 1 500 reclamos no tienen script que los siembre; si Compose levanta solo PostgreSQL, el límite de 1 000 filas nunca aparece (falso verde); el umbral de 1,5 s no tiene línea base ni máquina, y «una sola mejora» no dice cuál. | Sí, entorno dudoso | scripts/sembrar-reclamos.js siembra los reclamos y lo mantiene quien arma Compose. El entorno incluye PostgREST. Se mide primero la línea base, anotando la máquina, y la única mejora es paginar la bandeja. |
| E3 | «Al menos 8 casos» no sale de ninguna lista; faltan token ausente, vencido y falsificado; ningún caso verifica que el correo salga del token; no se explica cómo se obtienen tokens sin credenciales reales ni cómo se comprueba «0 campos ajenos». | Sí | Matriz de 26 casos, ruta × actor, con los tres estados del token y el correo en el cuerpo. Tokens de estudiante firmados con un secreto de prueba y verificador falso inyectado para admin. «0 campos ajenos» se comprueba buscando en la respuesta los datos del otro estudiante. |
| E4 | dominio-limpio no se identifica como herramienta; el cambio sobre el que se mide no existe (hay que hacer el simulacro); «ya se cumple» se apoya en 12 pruebas en 0,07 s, que miden velocidad y no modificabilidad; la regla no detecta el límite de 40 duplicado; «sin red» no dice cómo se comprueba. | No del todo | dominio-limpio se identifica como regla de dependency-cruiser. La medida pasa a ser un simulacro de 50 a 100 entradas, que se hace una vez; los 12 casos quedan como dato de apoyo. Se verificó que el límite de 40 no está repetido fuera del dominio. «Sin red» se comprueba con las credenciales vacías. |
| E5 | «Buzón de prueba» no es una herramienta; no dice si Resend y Mailjet son reales (cuota y producción); una clave inválida da 401 inmediato y no equivale a caída ni a cuota agotada; falta el script de envío; depende de Compose, que se arma en la misma semana 11. | Parcial | Servidor falso de las tres APIs, sin llamadas reales, con modos 401, 429 y lento. La medida principal pasa a ser el conteo de llamadas por proveedor; la demora solo se compara en 401 y 429. Un script envía los 100 correos. La dependencia de Compose se reconoce más abajo. |
| E6 | «100 % de decisiones» no tiene denominador; una consulta sobre activity_log no detecta filas que faltan; logActividad puede perder el registro y ninguna medida inyecta esa falla; no dice sobre qué base corre ni quién. | Parcial | El denominador son 90 decisiones que la propia prueba ejecuta (30 de cada tipo) y la consulta las cruza con activity_log. Se agrega un caso con la falla inyectada. Corre sobre la base de Compose, nunca producción, y se quita «ya se cumple». |

Los tokens, la siembra E2 y el entorno Compose ya están en el repositorio. Para cada objetivo distinguimos en la sección 8 el instrumento disponible del resultado efectivamente registrado.

### 2.3 Antes y después de los escenarios

La tabla compara la versión que revisó el Equipo 3 con la que quedó después de aplicar su crítica.

Tabla 2.9. Escenarios antes y después de la crítica cruzada

| Escenario | Antes de la crítica | Después de la crítica |
| --- | --- | --- |
| E1 | k6 y consulta SQL sin explicar cómo se cruzan; reenvíos de un 10 % sin decir que son simultáneos; «0 perdidos» sin tratar el 503. | Exportación con handleSummary y consulta de cruce; 200 tokens firmados con el secreto de prueba; reenvíos en un mismo http.batch; «perdido» definido y 503 contado aparte. |
| E2 | 1 500 reclamos «de ejemplo» sin script; umbral de 1,5 s sin línea base ni máquina. | Script de siembra, PostgREST en el entorno, línea base con la máquina anotada y una sola mejora: paginar la bandeja. |
| E3 | «Al menos 8 casos» sin lista; sin token ausente, vencido ni falsificado; sin explicar de dónde salen los tokens. | Matriz de 26 casos ruta × actor, con los tres estados del token y el correo en el cuerpo; verificador falso para el admin. |
| E4 | «Ya se cumple» con 12 pruebas en 0,07 s; herramienta de la regla sin nombrar; medida sobre un cambio que no existía. | Simulacro de 50 a 100 entradas, dependency-cruiser nombrado y estado «por medir». |
| E5 | «Buzón de prueba» sin herramienta; clave inválida que no equivale a caída ni a cuota; sin script de envío. | Servidor falso de las tres APIs con modos 401, 429 y lento; conteo de llamadas por proveedor; script de 100 envíos. |
| E6 | «100 % de decisiones» sin denominador; consulta que no detecta filas faltantes; «ya se cumple» pese al riesgo conocido. | 90 decisiones ejecutadas por la prueba como denominador, cruce con activity_log, caso con la falla inyectada y «ya se cumple» retirado. |

### 2.4 Verificación de los escenarios

Las campañas se corrieron el 11/12/2026 en Docker Compose de laboratorio, nunca contra producción, y su resumen está en [docs/mediciones/campanas.md](https://github.com/ricco-drs/sistema-reclamos/blob/main/docs/mediciones/campanas.md). Las ejecutan sistema-reclamos/pruebas/campanas.mjs y campana-e5.mjs; E2 y el experimento de lentitud del correo siguen en las secciones 12 y 11.

Tabla 2.10. Resultado de las campañas de verificación

| Escenario | Meta | Resultado | ¿Se cumple? |
| --- | --- | --- | --- |
| E1 | 0 perdidos, 0 números repetidos, 0 duplicados por reenvío y menos de 1 % de 5xx | 660 peticiones, todas con 201; 0 perdidos, 0 repetidos y 0 5xx. Los 60 reenvíos simultáneos crearon 60 duplicados. | No: falla la meta de duplicados |
| E3 | 26 casos con el código esperado y ningún campo ajeno | 26 de 26 casos; ningún dato ajeno en las respuestas rechazadas | Sí |
| E4 | 0 archivos fuera de dominio y pruebas | 2 archivos modificados, ambos dentro de dominio y pruebas; 115 pruebas y arch:check en verde | Sí |
| E5 | 100 envíos aceptados por otro proveedor y 0 respuestas en el historial sin correo | Con Brevo en 401, 429 y lento, 100 de 100 aceptados por Resend y 0 llamadas a Mailjet; con los tres proveedores caídos no queda respuesta en el historial | Sí |
| E6 | 90 decisiones con autor y fecha | 90 de 90 con el autor del token, aunque el cuerpo traía otro, y con fecha | Sí |

E1 aguanta la ráfaga, pero la protección del reenvío lee primero y escribe después: dos envíos idénticos al mismo tiempo crean dos reclamos. Es el riesgo que el escenario ya anticipaba y queda como la siguiente corrección. En E4, el límite de 50 decisiones figura también en la descripción del contrato (docs/api/openapi.yaml y el cliente generado), que habría que actualizar junto con el dominio.

Alcance de las corridas: E1 se envió como una ráfaga de 200 estudiantes, repetida tres veces, y no como 5 minutos de carga sostenida con k6; E5 usó proveedores simulados; E6 no incluyó la falla inyectada en activity_log, por lo que el riesgo de perder un registro de actividad sigue sin comprobarse; en E3 el token vencido de admin es un token con firma inválida.

## 3. Modelo C4

Los tres niveles salen de docs/c4/workspace.dsl. El portal de estudiantes y el panel viven en carpetas separadas del mismo repositorio. El backend está dividido en siete paquetes workspace y conserva un único punto de composición.

### 3.1 Contexto

![c4 contexto](informe-img/p4-c4-contexto.png)

Figura 3.1. Contexto de TEFIIS. El estudiante, el Tercio y el administrador interactúan con el sistema y sus servicios externos.

Observación del equipo. El portal y el panel separan a sus usuarios. El correo y el expediente de M2 salen normalmente de consumidores de la API, con respaldo en el portal durante la transición. Gemini y Firebase Authentication siguen siendo dependencias externas.

### 3.2 Contenedores

![c4 contenedores](informe-img/p4-c4-contenedores.png)

Figura 3.2. Contenedores de TEFIIS. Portal y panel en un repositorio, con una API común y dos usos de Supabase.

Observación del equipo. La API aplica las reglas y controla el acceso a los datos. Usa PostgreSQL vía PostgREST para tablas y Storage para documentos con URL firmadas. El portal solicita los avisos con avisos: "api"; el respaldo se conserva mientras se actualizan por separado el portal y la API.

### 3.3 Componentes del módulo

![c4 componentes](informe-img/p4-c4-componentes.png)

Figura 3.3. Componentes de la API: los siete paquetes y, dentro de reclamos, el puerto RepositorioCursosResueltos con sus dos adaptadores. Se omiten las dependencias comunes hacia acceso y compartido; el modelo completo está en workspace.dsl.

Observación del equipo. server.js configura las dependencias y monta las rutas. El módulo reclamos contiene la rodaja con su entidad, caso de uso y puerto. En ejecución recibe el adaptador de Supabase; en pruebas el mismo caso de uso se ejecuta con memoria y con un doble de PostgREST. La sección 6 muestra esta frontera en código.

### 3.4 Fuente: workspace.dsl

El archivo docs/c4/workspace.dsl contiene las tres vistas. La figura 3.1 se exporta desde Structurizr; las figuras 3.2 y 3.3 se redibujaron con Archify a partir de ese modelo y del código, para que se lean en papel. La leyenda y el DSL están versionados junto al código.

**docs/c4/workspace.dsl**

```text
workspace "TEFIIS" "Gestión de reclamos estudiantiles de la FIIS-UNI" {
model {
estudiante = person "Estudiante UNI-FIIS" "Presenta reclamos de matrícula y realiza consultas a Tefi."
tercio = person "Miembro del tercio estudiantil" "Revisa los reclamos, decide los cursos y responde."
admin = person "Administrador del sistema" "Gestiona cuentas, permisos y configuración del sistema."
```

## 4. Decisiones de arquitectura

Los nueve registros viven en docs/adr/ con el formato de Nygard. Los ADR-0001 a 0005 documentan decisiones previas y los ADR-0006 a 0009 registran la partición, los avisos por eventos, la resiliencia del correo y la paginación de la bandeja.

### ADR-0001. Una sola API, con la rodaja separada por capas, en lugar de un microservicio

| Campo | Detalle |
| --- | --- |
| Estado | Aceptado, 09/10/2026. |
| Archivo | [docs/adr/0001-separacion-por-capas-api.md](adr/0001-separacion-por-capas-api.md) |

#### Contexto

TEFIIS reúne el portal de estudiantes y el panel del Tercio en dos carpetas del mismo repositorio. Al tomar esta decisión, la única API Express concentraba HTTP, persistencia y reglas en server.js. La rodaja de cursos resueltos se eligió para poder probar y cambiar una regla sin levantar infraestructura (E4).

#### Decisión

Mantener una sola API desplegable y separar la capacidad de cursos resueltos en presentación, aplicación, dominio e infraestructura. La partición del Lab09 mantuvo esas capas dentro de reclamos. La composición general parte de backend/server.js; la de la rodaja se ve en backend/modulos/reclamos/index.js.

#### Alternativas consideradas

- Dejar la lógica en el endpoint. A favor: ningún archivo nuevo, y los cambios pequeños se hacen rápido. En contra: las reglas siguen mezcladas con el transporte y la base de datos, y E4 no se puede cumplir, porque probar una regla exige el servidor completo con credenciales.

- Extraer un microservicio de cursos resueltos. A favor: despliegue y escalado independientes. En contra: la capacidad comparte con la API la autenticación de Firebase, la tabla reclamos y el registro de actividad. Sumaría otro despliegue en Railway, otro juego de secretos y una llamada de red entre servicios, sin una necesidad de escala que lo justifique: la usan unos 10 miembros del Tercio.

#### Consecuencias

- Las reglas se prueban sin servidor ni credenciales: 12 pruebas en menos de un segundo.

- El panel no cambió: la ruta y su contrato son los mismos.

- Hay más archivos, y una composición manual en server.js que alguien tiene que mantener.

- Situación en el momento del ADR: las otras 40 rutas seguían en server.js. El ADR-0006 documenta la partición aplicada después. El ADR-0001 sigue vigente para las capas que quedaron dentro del módulo reclamos. [ADR-0006](adr/0006-backend-por-modulos-de-negocio.md)

### ADR-0002. Puerto RepositorioCursosResueltos con dos adaptadores intercambiables

| Campo | Detalle |
| --- | --- |
| Estado | Aceptado, 09/10/2026. Actualizado el 14/10/2026 con el adaptador en memoria y la regla de arquitectura. |
| Archivo | [docs/adr/0002-puerto-persistencia-cursos-resueltos.md](adr/0002-puerto-persistencia-cursos-resueltos.md) |

#### Contexto

El caso de uso necesita leer el valor actual de los cursos resueltos de un reclamo y guardar el nuevo, con un historial de hasta 50 entradas, el administrador autenticado como autor y una respuesta 404 si el reclamo no existe. El dato vive en la columna jsonb reclamos.cursos_resueltos y se accede por PostgREST con sbRest. Queremos que las pruebas del caso de uso no usen la red (E4), y el curso pide un dominio que no conozca la infraestructura, con dos adaptadores y una regla automática que lo vigile.

#### Decisión

El dominio declara RepositorioCursosResueltos con obtener(id) y guardar(id, valor). El caso de uso recibe el puerto y un reloj. El adaptador de Supabase usa PostgREST y el de memoria se usa en pruebas. Los archivos están en backend/modulos/reclamos/.

#### Alternativas consideradas

- Llamar a sbRest desde el caso de uso. A favor: menos código y un solo lugar donde mirar. En contra: el caso de uso queda atado a PostgREST, cada prueba tiene que simular respuestas HTTP y cambiar de almacenamiento obliga a tocar las reglas.

- Pasar a un ORM (Prisma o Drizzle) con una tabla de historial normalizada. A favor: esquema explícito, transacciones y un historial que se consulta sin recorrer JSON. En contra: exige migrar esquema y datos en producción en plena matrícula, no resuelve por sí solo el acoplamiento (el ORM entraría igual al caso de uso) y excede la rodaja.

#### Consecuencias

- En el caso de uso no importa nada de infraestructura, y la misma prueba corre contra los dos adaptadores.

- JavaScript no comprueba que un adaptador cumpla el puerto: el contrato es un @typedef de JSDoc y nada falla si un adaptador cambia la firma. La prueba que corre contra los dos adaptadores es la única red.

- El adaptador en memoria no reproduce PostgREST (errores de esquema, límite de filas), así que no reemplaza una prueba de integración.

- Leer y luego escribir el historial no es atómico: si dos miembros del Tercio guardan el mismo reclamo a la vez, una entrada puede perderse. Resolverlo requiere control de versión o una función SQL.

- Verificación posterior del build. En el commit revisado, las reglas también cubren dependencias de aplicación, paquetes npm y rutas sin resolver. La consecuencia histórica del ADR se conserva en el archivo versionado.

### ADR-0003. La numeración de los reclamos la garantiza una secuencia de PostgreSQL, no la API

| Campo | Detalle |
| --- | --- |
| Estado | Aceptado. Registrado a posteriori: la decisión se tomó el 16/09/2026, cuando la secuencia ya figuraba en el commit inicial, y se documentó el 18/10/2026 porque atiende al escenario de mayor prioridad. Responsable: Puris Ricaldi, Roy Farid. |
| Archivo | [docs/adr/0003-secuencia-para-numerar-reclamos.md](adr/0003-secuencia-para-numerar-reclamos.md) |

#### Contexto

Cada reclamo se identifica con un número REC-AAAA-NNNN. Ese número va en el correo de confirmación, el estudiante lo usa para seguir su caso y el Tercio para hablar de él. Antes se calculaba en la API leyendo el número más alto y sumando uno. En el cierre de matrícula, cuando muchos estudiantes envían a la vez, dos peticiones leían el mismo máximo: una fallaba por clave duplicada y reintentaba, y quedaban huecos. Además, al borrar el último reclamo su número quedaba libre y el siguiente lo heredaba junto con lo que colgaba de él; así apareció la respuesta de una prueba en el reclamo de otra estudiante. E1, el escenario de mayor prioridad, exige cero reclamos perdidos y cero números repetidos.

#### Decisión

El número sale de la secuencia public.reclamos_numero mediante la función siguiente_id_reclamo(). El adaptador repositorioReclamosSupabase.js invoca el RPC y conserva el respaldo de numeración documentado. Un reenvío reconocido devuelve el reclamo existente.

#### Alternativas consideradas

- Máximo más uno en la API, con reintentos ante el error 409. A favor: no toca la base de datos. En contra: sigue siendo una carrera, deja huecos y vuelve a usar los números de reclamos borrados.

- UUID generado en la API. A favor: no choca nunca y no necesita un viaje a la base. En contra: el número deja de ser legible y fácil de dictar, se pierden el orden y el formato que estudiantes y Tercio ya usan, y habría que mantener dos identificadores.

- Columna identity como clave primaria. A favor: atómica y estándar. En contra: cambia el tipo de la clave de texto a número y obliga a migrar reclamos, respuestas_reclamo.reclamo_id y los números ya comunicados a los estudiantes.

#### Consecuencias

- nextval es atómico: dos peticiones nunca reciben el mismo número, y un número borrado no vuelve a ser usado.

- Se conserva el formato REC-AAAA-NNNN.

- La numeración puede tener huecos: un número consumido por una inserción fallida no regresa.

- Estado posterior del código. El registro usa RepositorioReclamos y el adaptador de Supabase encapsula la llamada a la secuencia. El ADR conserva la situación original y sus consecuencias.

- La secuencia no se reinicia cada año: en el año 2027 los números seguirán desde donde quedaron en 2026, no desde 0001.

### ADR-0004. Corpus documental fuera del repositorio

Aceptado, 19/10/2026.

#### Contexto

Tefi consulta un store de Gemini File Search y el repositorio conservaba 47,63 MiB de copias locales del corpus.

#### Decisión y alternativas

Mantener el store existente y retirar las copias de la versión actual. Se comparó conservarlas en Git y usar otro almacenamiento con su propio índice.

#### Consecuencias registradas por el equipo

La versión actual deja de incluir los archivos del corpus y el arranque habitual utiliza el store ya configurado en Gemini File Search. El acceso a los documentos sigue dependiendo de ese servicio y de las credenciales y configuración del entorno. Un entorno nuevo debe disponer de un store accesible y registrar su identificador.

La eliminación no reduce el peso de los commits anteriores: los archivos permanecen en el historial. Reconstruir o trasladar el corpus requiere disponer de los originales por separado; el inventario solo registra los nombres y tamaños de los archivos retirados. El script de reconstrucción ya no puede ejecutarse desde un clon limpio sin aportar antes los PDF.

Fuente del ADR. [0004-corpus-fuera-del-repositorio.md](adr/0004-corpus-fuera-del-repositorio.md)

### ADR-0005. Un solo repositorio con dos carpetas independientes

Aceptado, 18/10/2026. Registrado a posteriori.

#### Contexto

La API y el portal estudiantil estaban separados del panel en GitHub. El panel usa otra cuenta y un despliegue independiente; la API y el panel forman parte de TEFIIS.

#### Decisión y alternativas

Reunir ambas aplicaciones en un repositorio con dos proyectos instalables. Se evaluaron dos repositorios, una sola aplicación y un único workspace de npm para todo el sistema.

#### Consecuencias registradas por el equipo

El trabajo del equipo queda en un solo historial, y un cambio en la API y su ajuste en el panel pueden entrar en el mismo pull request. Los despliegues no cambian: cada uno lo seguimos haciendo desde su carpeta.

Los catálogos siguen duplicados (plan_software_2026.json es idéntico en ambas carpetas), así que un cambio en el plan de estudios hay que aplicarlo dos veces.

La integración continua solo corre en sistema-reclamos/, por lo que no nos avisa si el panel deja de construir. Y como la carpeta se llama igual que el repositorio, la ruta de trabajo es sistema-reclamos/sistema-reclamos, algo que debemos indicar con claridad en las instrucciones de construcción.

Fuente del ADR. [0005-un-repositorio-con-dos-carpetas.md](adr/0005-un-repositorio-con-dos-carpetas.md)

### ADR-0006. Backend partido en módulos de negocio

Aceptado. Implementado entre el 22 y el 23 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsables de la implementación: Ricco Rashuaman y Lenin Castro.

#### Contexto

La API Express reunía 41 rutas de distintas capacidades en un servidor compartido. En E1, cambiar el registro al cierre de matrícula obligaba a recorrer varias capas técnicas y dejaba implícita su dependencia de la ventana de reclamos. En E4, el equipo necesitaba poder cambiar y probar la regla de cursos resueltos en un límite verificable. El Lab09 comparó dos particiones antes de mover el código.

#### Decisión

Adoptar la partición B. Mantener una API y una base compartida. Declarar seis módulos de negocio y el paquete técnico compartido como workspaces de npm. Cada módulo expone su entrada pública y conserva las capas que necesita. server.js inyecta los puertos y monta las rutas. Dependency Cruiser vigila los cruces entre módulos, el acceso a sus rutas internas y las dependencias de las capas. Esta decisión amplía el alcance del ADR-0001, que sigue vigente para la separación por capas dentro de la API.

#### Alternativas consideradas

• Partición A, paquetes por capas técnicas. Aprovechaba las carpetas existentes y reducía el movimiento inicial. Una capacidad como reclamos seguía repartida entre paquetes, con una frontera de negocio difícil de controlar en el build.

• Partición B, módulos de negocio. Reúne el registro y la resolución en reclamos. La política de recepción entra por un puerto y la rodaja se puede probar de forma aislada. Requiere mover rutas y añadir reglas de límites.

• Extraer reclamos a un microservicio. Permitiría escalar su carga por separado. Requeriría resolver propiedad de datos, comunicación y operación de otro despliegue. El Lab09 deja esta opción como evolución si E1 demuestra la necesidad de escalar de forma independiente.

#### Consecuencias

De Qué gana y qué pierde, Lab09:

E1, E4 y E6 quedan dentro de un módulo; las dependencias entre módulos son puertos explícitos que inyecta server.js; el build impide cruzar las fronteras; y reclamos queda aislado si algún día el cierre del plazo pide escalarlo aparte.

• Hay más reglas: las de capa dentro de cada módulo, más las de independencia entre módulos.

• compartido puede volverse un cajón de sastre si no se vigila.

Fuente del ADR. [0006-backend-por-modulos-de-negocio.md](adr/0006-backend-por-modulos-de-negocio.md)

### ADR-0007. Avisos del registro por evento en un bus en proceso

Aceptado. Integrado el 21 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsables de la integración: Ricco Rashuaman y Roy Puris.

#### Contexto

El portal tenía pasos separados para confirmar por correo y enviar el expediente a M2. El reclamo ya podía existir cuando alguno de esos pasos fallaba. E1 requiere que el alta siga disponible al cierre de matrícula. E5 exige evaluar el efecto de una falla del proveedor de correo. Durante el cambio convivieron clientes antiguos y nuevos.

#### Decisión

Publicar ReclamoRegistrado v1 en un bus en proceso después de guardar el alta cuando el portal solicita avisos: "api". Dos consumidores separados envían el correo y el expediente a M2. El reenvío reconocido devuelve el reclamo existente sin emitir otro evento. El portal conserva la ruta anterior para respuestas que aún no confirman el modo de avisos. server.js conecta publicador y consumidores.

#### Alternativas consideradas

• Llamadas directas desde el portal. Conservaban el flujo anterior y facilitaban la compatibilidad durante el despliegue. Dejaban los pasos de aviso repartidos entre el cliente y el servidor.

• Llamadas directas desde la API durante el registro. La API concentraría el flujo y podría conocer el resultado de cada llamada. Si espera a correo y M2, su latencia y sus fallas pasan al camino de alta.

• Bus en proceso. Separa los dos consumidores dentro del mismo despliegue. Al reiniciar se pierde el trabajo de avisos que aún no terminó.

• Cola durable o tabla de eventos pendientes. Permitiría recuperar trabajo tras un reinicio. Exige persistencia de eventos y decisiones de reintento e idempotencia. Quedó fuera del alcance del Lab10.

#### Consecuencias

De Limitaciones conocidas del flujo:

• Sin reintentos. Si un consumidor falla, el error se registra y no se vuelve a intentar. El estudiante no recibe el correo o M2 no recibe el expediente hasta que alguien lo detecte en los registros.

• Se pierde lo que está en curso al reiniciar. El bus vive en el proceso: si Railway reinicia el servicio (un despliegue, por ejemplo) mientras un consumidor trabaja, ese evento no se retoma.

Fuente del ADR. [0007-avisos-del-registro-por-eventos.md](adr/0007-avisos-del-registro-por-eventos.md)

### ADR-0008. Timeout y circuit breaker por proveedor de correo

Aceptado. Integrado el 24 de noviembre de 2026, hora de Lima. Registrado a posteriori el 11 de diciembre de 2026. Responsable de la implementación y el experimento: Franz Nuñez.

#### Contexto

En E5, Brevo podía responder lentamente y demorar el paso al proveedor de respaldo. El Lab11 comparó la cascada original, una versión con solo timeout y una versión con circuito, ante fallas simuladas de Brevo y M2.

#### Decisión

Aplicar AbortSignal.timeout y un circuito de opossum por proveedor en la cascada Brevo → Resend → Mailjet. Los valores por defecto para abrir el circuito son un volumen mínimo de 3 intentos, umbral de errores de 50 % y ventana de 60 s. Se espera 30 s antes del intento de recuperación. La corrida de recuperación usa 5 s, y las corridas de comparación en Compose usan timeout de 500 ms para hacer visible el efecto. El registro del reclamo conserva el flujo del ADR-0007.

#### Alternativas consideradas

• Solo timeout. Acota cuánto tarda cada proveedor y permite pasar al siguiente. Cada envío vuelve a esperar el timeout del proveedor que sigue fallando.

• Reintentos sin circuito. Pueden recuperar una falla breve del proveedor. Ante una falla sostenida acumulan intentos sobre el mismo servicio y demoran el respaldo.

• Timeout más circuito por proveedor. Limita la espera y permite saltar un proveedor con fallas repetidas. Añade parámetros y estado en memoria por instancia.

#### Consecuencias

De Riesgos y trade-offs del Lab11:

• Abortar un fetch por timeout no garantiza que Brevo no haya recibido la solicitud antes de cortar la conexión, por lo que podría haber un correo duplicado si Brevo responde tarde y Resend también entrega. Para confirmaciones de reclamo esto es preferible a bloquear o perder la confirmación.

• Mientras el circuito de Brevo permanece abierto (30 s por defecto), el tráfico va por Resend aunque Brevo se haya recuperado segundos antes, consumiendo cuota de Resend hasta el intento de prueba en halfOpen.

Fuente del ADR. [0008-timeout-y-circuit-breaker-de-correo.md](adr/0008-timeout-y-circuit-breaker-de-correo.md)

### ADR-0009. Bandeja leída por páginas de PostgREST

Aceptado. Verificado e integrado el 26 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsable de la mejora: Ricco Rashuaman. Responsable del informe comparativo: Franz Nuñez.

#### Contexto

E2 exige traer todos los reclamos con p95 menor de 1,5 s. Con 1 500 filas, la lectura única de la bandeja devolvía 1 000 por el límite de PostgREST. La solicitud respondía con éxito y aun así omitía los 500 más antiguos. Se publicó la hipótesis antes de medir en el PR #80.

#### Decisión

Leer la bandeja con sbRestTodo en páginas de 1 000 mediante Range. Ordenar por created_at.desc,id.desc para desempatar. La API reúne los resultados y el panel conserva su contrato de un solo arreglo. Se compararon a3a73c2 y ae01f19 con el mismo script, los mismos datos y la misma carga. Con la mejora, se devuelven las 1 500 filas y el p95 se mantiene por debajo del umbral.

#### Alternativas consideradas

• Subir PGRST_DB_MAX_ROWS. Permitiría devolver las 1 500 filas actuales en una petición. Mantendría un corte para tablas mayores y cambiaría un límite del servicio que afecta a otras consultas.

• Paginar y filtrar desde el panel. Reduciría los datos enviados por consulta y ayudaría si crece el historial. Exige cambiar el contrato, los filtros y la navegación del panel. Se registró como evolución posterior.

• Paginar dentro de la API. Recupera el conjunto completo sin modificar el contrato del panel. Requiere más consultas a PostgREST y una respuesta agregada mayor.

#### Consecuencias

De Antes y después y decisión del Lab12:

• La API hace dos consultas y recibe 1 394 KB en vez de 930 KB. El p95 se mantiene por debajo de 1 500 ms.

• Se conserva la mejora de ae01f19 porque la bandeja recupera los 1 500 reclamos, cumple el umbral de latencia y mantiene el 0 % de errores HTTP.

• La API ya pagina al consultar PostgREST, pero el panel sigue recibiendo la lista completa y la filtra en memoria.

Fuente del ADR. [0009-paginacion-de-la-bandeja-en-postgrest.md](adr/0009-paginacion-de-la-bandeja-en-postgrest.md)

## 5. Diseño de la interfaz

La interfaz se documenta, no se califica por su aspecto. Para los tres flujos que más se usan anotamos qué valida la interfaz y qué valida el dominio. La regla que seguimos: la interfaz valida la forma, para que el usuario no espere; el dominio valida el significado, porque cualquiera con un token puede llamar a la API sin pasar por la interfaz.

### 5.1 Flujos principales

Tabla 5.1. Flujos principales

| Flujo | Quién lo inicia | Pasos |
| --- | --- | --- |
| Presentar un reclamo | Estudiante | 1. Pide un código con su correo @uni.pe y lo ingresa; recibe una sesión de 24 horas.<br> 2. Sube su ficha académica y su avance curricular del SIGA (la boleta es opcional) y declara su código, nombre y especialidad.<br> 3. Elige la categoría, los cursos y secciones a retirar o matricular desde el catálogo, escribe la descripción y adjunta un PDF de evidencia.<br> 4. Envía. La API valida y devuelve el número REC-2026-NNNN.<br> 5. Recibe la confirmación por correo y sigue el estado de su reclamo en la aplicación. |
| Consultar a Tefi | Estudiante, con sesión iniciada | 1. Inicia sesión con su correo @uni.pe (el chat no deja escribir antes) y escribe su pregunta.<br> 2. La API la envía a Gemini con búsqueda en los reglamentos indexados.<br> 3. Tefi responde con texto, tablas y fórmulas.<br> 4. El turno se guarda para auditoría. Si el Tercio activó el modo almuerzo, la API responde 503 y la aplicación le ofrece registrar su reclamo. |
| Resolver un reclamo | Miembro del Tercio | 1. Inicia sesión en el panel con su cuenta de Firebase.<br> 2. Abre el reclamo y revisa sus documentos, que se muestran con URL firmadas.<br> 3. Cambia el estado: EN_REVISION, ACEPTADO, ACEPTADO_PARCIALMENTE, RECHAZADO o MATRICULADO.<br> 4. Registra qué cursos-sección se matriculan o se retiran de verdad (la rodaja de la sección 6).<br> 5. Escribe la respuesta y la envía por correo; queda en el historial del reclamo. |

### 5.2 Frontera entre la interfaz y el dominio

Tabla 5.2. Qué valida cada lado

| Lo valida la interfaz (forma) | Lo valida el dominio (significado) |
| --- | --- |
| El correo termina en @uni.pe o está en la lista de excepciones; la copia de esa lista en src/utils/correosPermitidos.ts solo evita un viaje inútil. | El servidor vuelve a comprobar el dominio y sus excepciones en el módulo acceso. La lista del portal sirve para orientar al usuario. |
| El código de verificación tiene 4 caracteres: el botón no se habilita antes. | El código coincide, no venció (5 minutos) y no se superaron 5 intentos fallidos. |
| El código UNI tiene 7 u 8 dígitos y una letra final (useReclamos.ts). | La API valida y normaliza el código UNI. Un formato inválido devuelve 400 CODIGO_UNI_INVALIDO. |
| Categoría y descripción no están vacías, y los cursos se eligen de un catálogo en lugar de escribirse. | La API verifica la ventana y el catálogo. Los descartes se informan en cursos_descartados. El nombre sale del catálogo; el reenvío reconocido devuelve el reclamo anterior. |
| El archivo es un PDF (tipo y extensión). La pantalla anuncia el tope de 10 MB, pero no lo comprueba. | El servidor vuelve a exigir PDF y corta la subida por encima de 10 MB (evidencia) o 15 MB (ficha, avance y boleta). La evidencia adjunta pertenece al estudiante de la sesión. |
| El panel solo ofrece los estados válidos y oculta los botones de un reclamo MATRICULADO. | El estado pertenece a la lista cerrada de seis, y un reclamo MATRICULADO no puede cambiar de estado (409), aunque alguien llame a la API a mano. |
| Las listas de cursos resueltos se arman en el panel: cada curso se elige del catálogo con una de sus secciones, y el mismo curso-sección no se repite dentro de una lista (sistema-admin/src/App.jsx). | Cada lista tiene como máximo 40 cursos, cada curso trae código y sección (que se normalizan a mayúsculas) y el historial conserva 50 entradas con autor y fecha. |

Las validaciones del servidor están repartidas entre presentación, casos de uso y dominio. La tabla identifica qué comprueba el servidor; la ubicación concreta de las reglas se registró en docs/reglas-de-negocio.md y la rodaja se detalla en la sección 6.

### 5.3 Bocetos y recorrido cognitivo

Dos de los flujos principales se bocetaron a mano, pantalla por pantalla (figuras 5.1 a 5.3), y el Equipo 3 los recorrió con las cuatro preguntas del recorrido cognitivo. Los bocetos y el acta completa están en docs/interfaz/. Los bocetos muestran el camino, no el diseño visual.

![boceto acceso](informe-img/p4-boceto-acceso.png)

Figura 5.1. Flujo 1, presentar un reclamo: acceso (bienvenida, correo, código y menú).

![boceto reclamo](informe-img/p4-boceto-reclamo.png)

Figura 5.2. Flujo 1, presentar un reclamo: registro y confirmación del caso.

![boceto tefi](informe-img/p4-boceto-tefi.png)

Figura 5.3. Flujo 2, consultar a Tefi: tres pantallas del chat.

Tabla 5.3. Fallas halladas por el Equipo 3 en el recorrido cognitivo

| Flujo | Paso | Pregunta | Qué observó el equipo visitante |
| --- | --- | --- | --- |
| Presentar un reclamo | Pregunta «¿llegaste a matricularte?» | P3 | Los botones «Sí me matriculé» y «No me matriculé» responden una pregunta; no suenan a «registrar mi reclamo». |
| Presentar un reclamo | De Sí/No a «Reclamo registrado» | P4 | No hay pantalla intermedia: el usuario nunca describe su problema y el sistema confirma el envío. Tampoco se dibuja qué pasa con «No me matriculé». |
| Consultar a Tefi | Inicio | P1 | La única acción es «Iniciar sesión» para registrar un reclamo; quien solo quiere consultar no ve su camino. |
| Consultar a Tefi | Menú | P1, P2, P3 | No hay opción de consulta. «Conversación» es una pestaña pequeña y su etiqueta no suena a la meta del usuario. |
| Consultar a Tefi | Respuesta de Tefi | P4 | «Hasta el 02-10» es ambiguo (¿2 de octubre o 10 de febrero?), sin año ni curso. |

## 6. Rodaja vertical

La petición del panel entra por Express, pasa por el control de acceso y el handler, y el caso de uso aplica las reglas de cursos resueltos. El valor se guarda por el puerto hacia PostgreSQL o hacia el adaptador en memoria de las pruebas.

### 6.1 Estructura de paquetes

**sistema-reclamos/backend/modulos/reclamos/**

```text
dominio/          entidad CursosResueltos y puerto
aplicacion/       guardarCursosResueltos.js
infraestructura/  adaptadores de Supabase y memoria
presentacion/     guardarCursosHandler.js y rutas.js
index.js          composición del módulo
```

### 6.2 Dominio

CursosResueltos encapsula listas, autor, fecha e historial. Se validan como máximo 40 cursos por lista y se normalizan código y sección. Cada actualización conserva como máximo 50 entradas, incluida la nueva.

**sistema-reclamos/backend/modulos/reclamos/dominio/cursosResueltos.js**

```text
export class CursosResueltos {
#datos;
constructor({ matricular = [], desmatricular = [], actualizadoPor = null, actualizadoEn = null, historial = [] } = {}) {
this.#datos = congelar(structuredClone({ matricular, desmatricular, actualizadoPor, actualizadoEn, historial }));
Object.freeze(this);
}
/** Reconstruye la entidad desde lo que guarda la persistencia (puede ser null o `{}`). */
static desde(persistido) {
return new CursosResueltos({ ...persistido, historial: Array.isArray(persistido?.historial) ? persistido.historial : [] });
}
get historial() { return this.#datos.historial; }
/** Registra una decisión nueva y conserva solo las últimas 50 del historial. */
registrar(matricular, desmatricular, admin, fecha) {
const historial = [...this.#datos.historial.slice(-(MAX_HISTORIAL - 1)), { admin, fecha, matricular, desmatricular }];
return new CursosResueltos({ matricular, desmatricular, actualizadoPor: admin, actualizadoEn: fecha, historial });
}
```

ErrorDeCursos expresa el motivo del dominio. guardarCursosHandler.js traduce ese motivo al estado HTTP. La prueba de dominio comprueba que el error no conoce HTTP.

### 6.3 Puerto de salida

JavaScript no tiene interfaces. El puerto es un tipo de JSDoc declarado en el dominio, y cada adaptador anota que lo implementa (@returns). El editor y el lector lo ven; el build no lo comprueba.

**sistema-reclamos/backend/modulos/reclamos/dominio/repositorioCursosResueltos.js**

```text
/**
* Puerto de persistencia de cursos resueltos.
* @typedef {Object} RepositorioCursosResueltos
* @property {(id: string) => Promise<{cursos_resueltos: object} | null>} obtener
* @property {(id: string, valor: object) => Promise<boolean>} guardar
*/
```

### 6.4 Caso de uso

El caso de uso valida las listas, lee el estado actual, prepara el valor con el reloj y guarda por el puerto. Si el reclamo falta o desaparece al guardar, informa el motivo NO_EXISTE; presentación lo traduce a 404.

**sistema-reclamos/backend/modulos/reclamos/aplicacion/guardarCursosResueltos.js**

```text
import { cursosValidos, prepararCursosResueltos, ErrorDeCursos, MOTIVO_NO_EXISTE } from '../dominio/cursosResueltos.js';
/** @param {import('../dominio/repositorioCursosResueltos.js').RepositorioCursosResueltos} repositorio */
export function crearGuardarCursosResueltos(repositorio, reloj = () => new Date().toISOString()) {
return async ({ id, admin, matricular, desmatricular }) => {
const altas = cursosValidos(matricular, 'matricular');
const bajas = cursosValidos(desmatricular, 'desmatricular');
const actual = await repositorio.obtener(id);
if (!actual) throw new ErrorDeCursos('Ese reclamo no existe.', MOTIVO_NO_EXISTE);
const valor = prepararCursosResueltos(actual.cursos_resueltos, altas, bajas, admin, reloj());
if (!(await repositorio.guardar(id, valor))) {
throw new ErrorDeCursos('Ese reclamo no existe.', MOTIVO_NO_EXISTE);
}
return valor;
};
}
```

backend/modulos/reclamos/index.js compone el caso de uso con el adaptador de Supabase. La ruta se monta en el módulo y el servidor conecta los módulos al arrancar.

**sistema-reclamos/backend/modulos/reclamos/index.js**

```text
guardarCursosResueltos: crearGuardarCursosResueltos(crearRepositorioCursosSupabase(sbRest)),
logActividad,
}),
fuenteDeExpedientes: { obtenerParaExpediente: (id) => repositorio.obtenerParaExpediente(id) },
```

### 6.5 Prueba de dominio

Las pruebas de dominio no usan base de datos, red ni credenciales. La última del fragmento corre el mismo caso de uso contra los dos adaptadores: si el puerto está bien puesto, el caso de uso no sabe cuál recibe.

**sistema-reclamos/backend/modulos/reclamos/tests/cursosResueltos.test.js**

```text
test('dominio: ErrorDeCursos no conoce HTTP', () => {
const e = new ErrorDeCursos('x');
assert.equal(e.motivo, MOTIVO_ENTRADA_INVALIDA);
assert.equal('status' in e, false);
});
```

### 6.6 Reglas de arquitectura

Dependency Cruiser aplica reglas de capas y límites entre módulos. La aplicación no puede importar infraestructura; el dominio no puede importar paquetes de npm. En el Lab14 se habilitó la resolución de exports y se añadió sin-resolver para detectar rutas privadas o inexistentes.

**sistema-reclamos/.dependency-cruiser.cjs**

```text
name: 'sin-resolver',
comment: 'El backend solo puede importar rutas que se resuelvan, incluidas las que el paquete publica en exports.',
severity: 'error',
from: {},
to: { couldNotResolve: true },
},
```

**Resultado del build en ea7f374**

```text
# tests 115
# pass 115
# fail 0
npm run arch:check
0 violaciones (80 módulos, 152 dependencias)
```

La suite compara los dos adaptadores y comprueba también el contrato, eventos, resiliencia y las reglas de arquitectura. El resultado de CI se recoge en la tabla 6.1.

### 6.7 Integración continua

El workflow corre en cada push y en cada pull request: instala las dependencias con npm ci, corre las pruebas y la regla de arquitectura. Usa Node 22 porque dependency-cruiser 18 lo requiere.

**.github/workflows/ci.yml**

```text
name: CI
on:
push:
pull_request:
jobs:
build:
runs-on: ubuntu-latest
defaults:
run:
working-directory: sistema-reclamos
steps:
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
with:
node-version: 22
- run: npm ci
- run: npm test
- run: npm run arch:check
```

Corrida en verde del commit revisado. [GitHub Actions 48446642314](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48446642314)

### 6.8 Evidencia

Tabla 6.1. Evidencia de la rodaja

| Campo | Detalle |
| --- | --- |
| Pruebas ejecutadas | 115 en verde, 0 fallidas, con Node.js 22. |
| Regla de arquitectura | 0 violaciones; 80 módulos y 152 dependencias analizadas. |
| Estado del build | [CI de main · corrida 48446642314](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48446642314) |
| Adaptadores | Supabase por PostgREST y memoria. |
| Comando | npm --prefix sistema-reclamos test; npm --prefix sistema-reclamos run arch:check |
| Alcance | La prueba del puerto simula PostgREST. El registro real en Compose usa la evidencia de la sección 11. |

Tabla 6.2. Commits por integrante en todo el proyecto (git shortlog con .mailmap, hasta b4774f8)

| Integrante | Todo el proyecto | Después de c42fa5d (P2) | Aporte principal |
| --- | --- | --- | --- |
| Castro Aguirre, Lenin Giomar | 18 | 9 | Partición, Compose, reproducibilidad y cierre del Lab14. |
| Albino Soto, Christopher Henrry | 19 | 7 | OpenAPI, análisis estático y bitácora del Lab14. |
| Nuñez Villazana, Franz Pool | 27 | 11 | C4, resiliencia, evidencia E2 y cierre del backlog. |
| Puris Ricaldi, Roy Farid | 27 | 10 | Dominio, contrato, hipótesis E2, deuda y caracterización. |
| Rashuaman Sapallanay, Ricco Didier | 20 | 5 | Base del sistema, módulos, acoplamiento, paginación y casos borde. |

Se cuentan los 113 commits alcanzables desde b4774f8, incluidos los de merge, por autor. Los pull requests integrados con squash cuentan un solo commit para quien los integró, aunque lleven coautores. Hay además dos commits del profesor con sus observaciones (semana 3 y Entrega 1).

## 7. Bitácora de uso de IA

El cuadro resume la bitácora histórica y añade el trabajo entre la primera entrega y el Lab14. Las entradas completas hasta el Lab14 y su evidencia están en docs/bitacora-ia.md.

Tabla 7.1. Bitácora de uso de IA

| Semana | Herramienta | Para qué se usó | Qué se aceptó | Qué se descartó y por qué |
| --- | --- | --- | --- | --- |
| 1 | Claude | Preguntarle por los conceptos principales del sistema y pedirle un resumen de cómo funciona. | Todo el resumen y las explicaciones de los conceptos. | Nada: no se detectó ninguna afirmación errónea al leer las respuestas. |
| 2 | Claude | Revisar, a nivel técnico, qué se podía mejorar en los cinco escenarios de calidad del módulo M3 (ESC-M3-01 a ESC-M3-05). | Las métricas que sugirió Claude. Dos medidas se cambiaron: en rendimiento (ESC-M3-02), de 1 s o menos a 2 s; y en confiabilidad (ESC-M3-04), de 100 % de correos entregados a 95 % dentro de 15 minutos. Lo demás se aceptó. | Añadir más escenarios de calidad que no eran tan críticos. Se dejaron solo los cinco más importantes. |
| 3 | Antigravity | Analizar la consistencia del borrador hecho en clase con el diagrama de contexto de Structurizr y señalar debilidades en las tres capas del diagrama. | El cambio de sintaxis para actualizar el gráfico y las inconsistencias señaladas, que se subsanaron. | Una observación que decía que no había plan B para Brevo (servicio de envío de correo): sí hay uno configurado en el código, con Resend y Mailjet como respaldo. |
| 4 | Codex | Proponer alternativas para organizar la API y separar la persistencia de cursos resueltos (ADR 001 y 002). | La separación por capas dentro de la API existente y la inyección de un repositorio con obtener y guardar, para probar las reglas sin conectarse a Supabase. | Mantener las reglas dentro del endpoint, porque mezcla validación, HTTP y almacenamiento; crear un microservicio adicional, porque añade operación sin una necesidad demostrada; y migrar esta operación a un ORM, porque excede el alcance de la rodaja. |
| 5 | Ninguna | No se usó asistente. | No aplica. | No aplica. |
| 6 | Ninguna | No se usó asistente en el Lab06, la refactorización a puertos y adaptadores (bitácora del 14/10). | No aplica. | No aplica. |
| 7 | Claude Code | Primer borrador del informe de la Entrega 1 a partir del contenido del repositorio. | La reescritura de los escenarios de calidad sobre el comportamiento real del código (E1 a E6), la elección del ADR-0003 (la secuencia de PostgreSQL que numera los reclamos) y la estructura del informe. | Las consecuencias de los tres ADR, porque el curso exige que las escriba el equipo. El ADR-0003 ya fue reescrito por quien lo firma. |
| 7 · 18–19 oct | Claude Code | Revisar el estado del repositorio, ayuda con git y GitHub (renombrar los ADR, commits, pull request, quitar la línea de coautoría) y una guía de preguntas para redactar las consecuencias del ADR-0003. | La ayuda con git y GitHub y el método de preguntas para redactar las consecuencias. | El borrador de consecuencias de la IA: lo reescribí con mis palabras y quité dos viñetas que no pude defender (el viaje extra a la base y el respaldo del método anterior). |
| 7 · 19 oct | Claude Code | Con la crítica escrita por el Equipo 3 sobre E1 a E6, un borrador de las correcciones de [escenarios.md](escenarios.md), apoyado en lo que dice el código. | Pasar cada observación a una corrección concreta (instrumento, script y quién lo corre), la matriz de casos de E3, el denominador de E6 y las tablas de antes y después. | La matriz de E3 ponía POST /api/reclamos/evidencias como la ruta que rechaza la evidencia ajena, pero esa ruta solo sube el archivo a la carpeta del propio estudiante; el rechazo está en POST /api/reclamos. Se encontró al contrastar el borrador con el código y se corrigió en la revisión del PR #5. |
| 8 | Sin registro | docs/bitacora-ia.md no tiene entrada para esta semana y main no tiene commits entre el 21/10 y el 12/11. | No aplica. | No aplica. |
| 9 | Sin registro | docs/bitacora-ia.md no tiene entrada para esta semana y main no tiene commits entre el 21/10 y el 12/11. | No aplica. | No aplica. |
| 10 | Claude Code / Codex | OpenAPI, eventos y separación por módulos. | Revisión del contrato, flujo y pruebas. | Cambios que contradecían el contrato se ajustaron contra el código. |
| 11 | Claude Code / Codex | Arranque Compose y ensayo de resiliencia del correo. | Simuladores y timeout. | Las conclusiones se limitaron a las corridas ejecutadas. |
| 12 | Claude Code / Codex / Antigravity | Instrumentación, medición E2 y contraste de la hipótesis. Con Antigravity: comparar el C4 con los módulos (#53), añadir el circuit breaker del correo (#33) y cerrar el informe E2 (#79). | Paginación conservada por completitud; p95 bajo el umbral. Los siete módulos del C4 y el circuit breaker, comprobados con pruebas. | Se descartó atribuir el límite a CPU o al tiempo de ordenar, agregar un índice, una flecha del C4 que indicaba una dependencia prohibida y contar direcciones inválidas como fallos del proveedor. |
| 13 | Claude Code / Codex | Agrupar hallazgos de análisis estático y revisar evidencia. | Backlog y comprobación de hallazgos. El equipo eligió sus estimaciones (A1 a G1) entre tres alternativas que propuso la IA. | Una propuesta posterior de estimaciones (A2, B1 y C2), porque el equipo ya había acordado las suyas. |
| 14 | Claude Code / Codex | Caracterización, corrección de exports y revisión de la regresión. | Resolución de subpaquetes y regla sin-resolver; 115 pruebas. | El código de salida del reportero JSON no reflejaba el fallo; se verificó con el reportero normal. |
| 15 | Codex / Claude Code | Consolidar el informe P4 con el Word anterior y las fuentes versionadas. Con Claude Code: contrastarlo con el repositorio y redibujar las figuras 3.2 y 3.3 con Archify. Con Codex: trasladar al formato Nygard las decisiones ya documentadas en los laboratorios. | Estructura de P2 y evidencia del commit revisado. Corrección de rutas, enlaces, bitácora y figuras. | Se excluyeron resultados sin respaldo y se mantuvieron las consecuencias registradas por el equipo en los ADR. Las consecuencias se tomaron de la evidencia previamente escrita por el equipo. |

## 8. Lo que falta para P4

En la Entrega 1 quedaron pendientes los componentes de P4 y la verificación completa de algunos escenarios. El primer cuadro dice qué se cumplió; el segundo, qué se hizo con cada observación de P2. Cada fila enlaza el commit o el pull request de la corrección.

Tabla 8.1. Pendientes de la Entrega 1

| Lo pendiente en P2 | Estado en P4 | Dónde está la evidencia |
| --- | --- | --- |
| Partición en módulos y reglas de límites en el build (Lab09) | Cumplido | [6c887c8](https://github.com/ricco-drs/sistema-reclamos/commit/6c887c8) y [fca8e51](https://github.com/ricco-drs/sistema-reclamos/commit/fca8e51) (PR #67 y #68); sección 9. |
| Contrato OpenAPI acordado con un consumidor (Lab10) | Cumplido | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) y [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) (PR #63 y #62); sección 10. |
| Flujo por eventos del registro (Lab10) | Cumplido | [6145c1d](https://github.com/ricco-drs/sistema-reclamos/commit/6145c1d) (PR #58) y [d775631](https://github.com/ricco-drs/sistema-reclamos/commit/d775631) (PR #46); sección 10.3. |
| Despliegue con Docker Compose (Lab11) | Cumplido | [6923d76](https://github.com/ricco-drs/sistema-reclamos/commit/6923d76) (PR #29) y [d2977e1](https://github.com/ricco-drs/sistema-reclamos/commit/d2977e1) (PR #69); sección 11. |
| Experimento de resiliencia del correo (Lab11) | Cumplido | [a3c324a](https://github.com/ricco-drs/sistema-reclamos/commit/a3c324a) (PR #73); sección 11.3. |
| Medición de E2 antes y después (Lab12) | Cumplido | [d06db90](https://github.com/ricco-drs/sistema-reclamos/commit/d06db90) (hipótesis, PR #80) y [4c7c4fb](https://github.com/ricco-drs/sistema-reclamos/commit/4c7c4fb) (PR #84); sección 12. |
| Backlog de deuda y refactorización (Lab13 y Lab14) | Cumplido | [15b698f](https://github.com/ricco-drs/sistema-reclamos/commit/15b698f) (PR #95) y [ea7f374](https://github.com/ricco-drs/sistema-reclamos/commit/ea7f374) (PR #102); sección 13. |
| Registro como ADR de las decisiones de P4 (módulos, eventos, correo y bandeja) | Cumplido | [b4774f8](https://github.com/ricco-drs/sistema-reclamos/commit/b4774f8) (PR #103); ADR-0006 a ADR-0009 en la sección 4. |
| Campañas completas de verificación de E1, E3, E4 y E6 | Cumplido, con un hallazgo | Corridas del 11/12/2026 en Compose: E3, E4 y E6 cumplen su meta y E1 no cumple la de duplicados por reenvío simultáneo. Instrumentos: PR #32, #39 y #65. Sección 2.4 y docs/mediciones/campanas.md. |
| Entrega durable de eventos y escrituras concurrentes | No cumplido | El bus es local al proceso y la protección del reenvío no cubre dos envíos simultáneos (60 de 60 duplicados en la campaña de E1). ADR-0002 y secciones 2.1 y 10.3. |
| Operaciones que requieren anulación en lugar de borrado y observaciones abiertas del recorrido cognitivo | No cumplido | Quedó registrado en la sección 8 de docs/arquitectura.md ([issue #56](https://github.com/ricco-drs/sistema-reclamos/issues/56)). |

Tabla 8.2. Observaciones de P2 atendidas

| Observación del profesor | Qué se hizo | Dónde está la evidencia |
| --- | --- | --- |
| Prioridad e instrumentos de los escenarios | Desempate explícito en la priorización. Tokens, siembra y Compose versionados. | [PR #65](https://github.com/ricco-drs/sistema-reclamos/pull/65), [PR #32](https://github.com/ricco-drs/sistema-reclamos/pull/32) y [PR #39](https://github.com/ricco-drs/sistema-reclamos/pull/39); sección 2. |
| C4 y repositorio | Se corrigieron fechas y pies; siete paquetes y un repositorio. La figura 3.3 muestra el puerto y sus dos adaptadores. | [PR #37](https://github.com/ricco-drs/sistema-reclamos/pull/37), [PR #70](https://github.com/ricco-drs/sistema-reclamos/pull/70) y [PR #74](https://github.com/ricco-drs/sistema-reclamos/pull/74); sección 3. |
| ADR y reglas de negocio | Se añadió el ADR-0005 y el mapa de reglas del sistema. Se atendió el PR #1. | [PR #16](https://github.com/ricco-drs/sistema-reclamos/pull/16) y [PR #17](https://github.com/ricco-drs/sistema-reclamos/pull/17); sección 4. |
| Rodaja y reglas de arquitectura | Entidad, error sin HTTP y reglas de capas, de paquetes npm y de resolución. | [PR #23](https://github.com/ricco-drs/sistema-reclamos/pull/23), [PR #26](https://github.com/ricco-drs/sistema-reclamos/pull/26), [PR #57](https://github.com/ricco-drs/sistema-reclamos/pull/57) y [PR #102](https://github.com/ricco-drs/sistema-reclamos/pull/102); sección 6. |
| Arranque y build | Se distinguió la raíz del clon de la carpeta npm; el README explica API, portal, panel y dependencias. | [PR #29](https://github.com/ricco-drs/sistema-reclamos/pull/29), [PR #69](https://github.com/ricco-drs/sistema-reclamos/pull/69) y [PR #86](https://github.com/ricco-drs/sistema-reclamos/pull/86); secciones 1 y 11. |
| Identidad e historial | Se agregó .mailmap y se usaron issues y ramas por tarea. Los laboratorios 13 y 14 se integraron con squash. | [PR #49](https://github.com/ricco-drs/sistema-reclamos/pull/49), [PR #95](https://github.com/ricco-drs/sistema-reclamos/pull/95) y [PR #102](https://github.com/ricco-drs/sistema-reclamos/pull/102). |
| Participación | Un puntaje por persona y una marca por responsabilidad. | Informe de participación de P4, entregado aparte; tabla 6.2. |

## 9. Módulos y límites

### 9.1 Las dos particiones comparadas

Se compararon dos formas de empezar desde la misma API de 41 rutas. En A habría un paquete por capa para todo el backend. En B, cada capacidad conserva sus capas dentro del módulo que la posee. En ambas se conserva un despliegue Express y una base compartida [2].

Tabla 9.1. Particiones comparadas

| Criterio | A · Por capas técnicas | B · Por módulos de negocio |
| --- | --- | --- |
| E1 · Registro y ventana | El cambio atraviesa presentación, aplicación, dominio e infraestructura. La política de recepción queda al alcance de cualquier capa. | El cambio se concentra en reclamos. Recibe la política de configuración por un puerto inyectado. |
| E4 · Cursos resueltos | La regla se puede aislar, pero otros paquetes pueden depender de las reglas de la misma capa. | La rodaja vive en reclamos y el build bloquea los cruces entre dominios. |
| Estructura y costo | Menos movimiento inicial de archivos. Cada capacidad se reparte entre paquetes técnicos. | Mudanza de rutas y más reglas de dependencias. Las fronteras quedan explícitas. |
| Operación | Un proceso y una base. | Un proceso y una base. La separación permite considerar una extracción futura. |

Elegimos B. El criterio se fijó antes de comparar: gana la partición que tenga ventaja en el primer escenario del orden de prioridad. E1 decidió porque el registro queda reunido en reclamos y la ventana llega por un contrato. También se benefician E3 y E4 al poder montar las piezas que necesitan las pruebas.

Qué perdemos: hubo que mudar las rutas de la rodaja a backend/modulos/reclamos/ y a backend/compartido/, hay más reglas que mantener, el módulo acceso se le pasa a cada módulo y compartido puede volverse un cajón de sastre si no se vigila. Cambiaríamos de idea si los commits del backend tocaran dos o más módulos a la vez de forma habitual, si cada semana aparecieran puertos nuevos entre módulos, si un módulo necesitara leer las tablas de otro o si compartido empezara a recibir reglas de negocio [2].

### 9.2 Archivo de construcción

sistema-reclamos/package.json declara los módulos como workspaces de npm. Cada módulo tiene su propio package.json con nombre @tefiis/…, sus dependencias y un exports que solo deja entrar por su index.js.

Tabla 9.2. Responsabilidades de los módulos

| Paquete | Responsabilidad | Rutas | Frontera |
| --- | --- | --- | --- |
| reclamos | Registro, seguimiento, bandeja y cursos resueltos. | 12 | Publica ReclamoRegistrado. |
| notificaciones | Correo de confirmación y expediente M2. | 0 | Consume el evento y recibe puertos. |
| configuracion | Ventana, interruptores, salud e historial. | 14 | Expone la política de recepción. |
| documentos | Documentos académicos, evidencias y enlaces firmados. | 8 | Expone controles de pertenencia y almacenamiento. |
| tefi | Consultas a Gemini, historial y auditoría de chat. | 5 | Concentra la integración con Gemini. |
| acceso | Sesión del estudiante, Firebase y permisos del panel. | 2 | Entrega middlewares a los módulos. |
| compartido | PostgREST, almacenamiento, actividad, correo y bus. | 0 | Contiene utilidades técnicas. |

**sistema-reclamos/package.json · fragmento**

```
{
  "name": "interfaz-tefiis",
  "private": true,
  "type": "module",
  "workspaces": [
    "backend/compartido",
    "backend/modulos/*"
  ],
  "scripts": {
    "test": "node --test \"backend/**/*.test.js\"",
    "test:modulos": "npm test --workspaces --if-present",
    "arch:check": "depcruise backend --config .dependency-cruiser.cjs",
    "api:generar": "node scripts/generar-interfaces.mjs",
    "api:verificar": "node scripts/generar-interfaces.mjs --verificar"
  },
  "dependencies": {
    "@tefiis/acceso": "0.0.0",
    "@tefiis/compartido": "0.0.0",
    "@tefiis/configuracion": "0.0.0",
    "@tefiis/documentos": "0.0.0",
    "@tefiis/notificaciones": "0.0.0",
    "@tefiis/reclamos": "0.0.0",
    "@tefiis/tefi": "0.0.0",
    […]
  }
}
```

Cada módulo define sus dependencias y exporta la entrada index.js. server.js inyecta la sesión, los accesos a datos y los puertos y monta los routers. Dependency Cruiser bloquea imports entre módulos, entradas internas, dependencias que vuelven al arranque y paquetes que el módulo no declaró. Las reglas y sus pruebas corren en GitHub Actions.

### 9.3 Reglas de límites en el build

Las reglas viven en .dependency-cruiser.cjs y corren con npm run arch:check en GitHub Actions. dominio-sin-paquetes es la regla del Lab10 que prohíbe el framework y cualquier paquete de npm dentro del dominio; las demás son los límites del Lab09.

**sistema-reclamos/.dependency-cruiser.cjs · fragmento**

```
module.exports = {
  forbidden: [
    // ── Capas, dentro de cada módulo (Lab06 y Lab10) ──
    {
      name: 'dominio-sin-paquetes',
      comment: 'El dominio no puede importar paquetes de npm (express, firebase-admin, @supabase/supabase-js, etc.).',
      severity: 'error',
      from: { path: '^backend/modulos/[^/]+/dominio/' },
      to: {
        dependencyTypes: ['npm', 'npm-dev', 'npm-optional', 'npm-peer',
                          'npm-bundled', 'npm-no-pkg', 'npm-unknown'],
      },
    },
    // ── Límites entre módulos (Lab09) ──
    {
      name: 'modulo-no-importa-otro-modulo',
      comment: 'Un módulo no importa a otro. Lo que necesita de otro se lo pasa server.js por un puerto.',
      severity: 'error',
      from: { path: '^backend/modulos/([^/]+)/' },
      to: { path: '^backend/modulos/', pathNot: '^backend/modulos/$1/' },
    },
    {
      name: 'entrada-publica-de-los-modulos',
      comment: 'Desde fuera de un módulo solo se entra por su index.js, que es lo que exporta su paquete.',
      severity: 'error',
      from: { pathNot: '^backend/modulos/' },
      to: { path: '^backend/modulos/[^/]+/', pathNot: '^backend/modulos/[^/]+/index\\.js$' },
    },
    {
      name: 'paquetes-declarados',
      comment: 'Cada módulo declara en su propio package.json los paquetes de npm que importa.',
      severity: 'error',
      from: { path: '^backend/(modulos/[^/]+|compartido)/' },
      to: { dependencyTypes: ['npm-no-pkg', 'npm-unknown'] },
    },
    // […] También: sin-resolver, dominio-limpio, aplicacion-sin-infraestructura,
    //     compartido-no-importa-modulos, modulo-no-importa-el-arranque y
    //     entrada-publica-de-compartido.
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    // Resuelve los subpaquetes que npm declara en package.json mediante exports (Lab14).
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default'],
    },
  },
};
```

Evidencia. [Corrida de CI en verde del commit revisado (pruebas y arch:check)](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48910724304)

Evidencia. [Comparación de alternativas y build modular](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/particiones.md)

Evidencia. [Evidencia de los límites activados](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/evidencias/lab09-reglas-de-limites.txt)

### 9.4 Candidato a servicio aparte

Si la carga del cierre de matrícula exigiera escalar por separado, el primer candidato sería reclamos. E1 concentra allí los envíos en ráfaga y E2 las lecturas de bandeja. Antes haría falta resolver el acceso a los datos que siguen compartidos, explicitar la política de recepción y asegurar la publicación del evento con persistencia. La medición disponible no justifica una extracción hoy.

## 10. Contrato OpenAPI y flujo por eventos

### 10.1 Contrato

El contrato versionado es OpenAPI 3.0.3, versión 2.0.2 de la API. Cubre 18 rutas /api/admin/* y POST /api/reclamos. El Equipo 4 revisó el registro por medio de Benjamín, con Ricco y Christopher por TEFIIS, los días 20 y 21 de noviembre. El acta registra las decisiones y la evidencia de implementación [3].

Este es el fragmento de la operación POST /api/reclamos, con su petición, sus respuestas y sus errores. Se omiten, donde se indica, partes de la descripción y algunos ejemplos.

**docs/api/openapi.yaml · POST /api/reclamos**

```yaml
  /api/reclamos:
    post:
      tags: [Reclamos del estudiante]
      operationId: registrarReclamo
      summary: Registra un reclamo del estudiante
      description: |
        Crea un reclamo a nombre del estudiante de la sesión, con el número
        `REC-AAAA-NNNN`, que sale de la secuencia de PostgreSQL (ADR-0003) y no
        se repite. El correo sale siempre del token, nunca del cuerpo.
        [… se omiten el orden de las comprobaciones, cursos, reenvío, evento y avisos;
        el texto completo está en docs/api/openapi.yaml …]
      security:
        - sesionEstudiante: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/NuevoReclamo'
            examples:
              reclamoMinimo:
                summary: Solo los campos obligatorios
                value:
                  categoria: Matrícula
                  descripcion: Mi boleta no muestra Física I, sección B, aunque me matriculé.
      responses:
        '201':
          description: Reclamo creado. Se publica `ReclamoRegistrado`.
          headers:
            Location:
              $ref: '#/components/headers/Location'
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ReclamoCreado'
              examples:
                conUnCursoDescartado:
                  summary: Una sección no pertenecía al curso (pedido sin avisos)
                  value:
                    id: REC-2026-0413
                    estado: PENDIENTE
                    creado_en: '2026-11-21T15:44:02Z'
                    cursos_descartados:
                      - lista: matricular
                        codigo: BFI01
                        seccion: Q
                        motivo: SECCION_NO_PERTENECE
        '200':
          description: Reenvío dentro de los 10 minutos. Se devuelve el reclamo que ya existía; no se crea otro, no se guarda nada del segundo envío y no se publica el evento.
          headers:
            Location:
              $ref: '#/components/headers/Location'
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ReclamoExistente'
              example:
                id: REC-2026-0412
                creado_en: '2026-11-21T15:42:10Z'
        '400':
          description: El cuerpo no se puede procesar o le faltan datos.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
              examples:
                cuerpoInvalido:
                  value:
                    codigo: CUERPO_INVALIDO
                    error: El cuerpo de la petición no es JSON válido o pasa de 1 MB.
                datosIncompletos:
                  value:
                    codigo: DATOS_INCOMPLETOS
                    error: Categoría y descripción son requeridas.
                [… se omiten DESCRIPCION_DEMASIADO_LARGA, CODIGO_UNI_INVALIDO y DEMASIADAS_PRUEBAS …]
        '401':
          description: Falta el token de sesión o ya no es válido. El estudiante tiene que volver a verificar su correo.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
              examples:
                sinSesion:
                  value:
                    codigo: SESION_REQUERIDA
                    error: Sesión requerida. Verifica tu correo primero.
        '403':
          description: Una prueba o un documento no está en la carpeta del estudiante de la sesión.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
              examples:
                pruebaAjena:
                  value:
                    codigo: PRUEBA_AJENA
                    error: Alguno de los archivos adjuntos no te pertenece.
        '409':
          description: El estado del proceso no permite recibir reclamos. No sirve reintentar hasta que el Tercio vuelva a abrir.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
              examples:
                ventanaCerrada:
                  value:
                    codigo: VENTANA_CERRADA
                    error: La ventana de reclamos está cerrada en este momento. Vuelve a intentarlo cuando El Tercio la habilite.
        '500':
          description: Falla no prevista del servidor.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
        '503':
          description: |
            La plataforma no puede atender por ahora. Con `SIN_NUMERO_DISPONIBLE`
            se puede reintentar después de los segundos que indica `Retry-After`.
            Con `SISTEMA_EN_PAUSA`, la pausa dura hasta que el Tercio la desactive.
          headers:
            Retry-After:
              $ref: '#/components/headers/RetryAfter'
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorDeReclamo'
```

El contrato distingue alta, reenvío y error. El cliente compara codigo, y el texto de error queda para mostrarlo a la persona. npm run api:generar genera las interfaces TypeScript y npm run api:verificar comprueba que coincidan con el YAML. La bandeja sigue devolviendo un arreglo en 2.0.2; la paginación se aplica a la consulta interna. El uso del cliente generado en el registro sigue en el backlog.

Evidencia. [Contrato OpenAPI 2.0.2](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/api/openapi.yaml)

Evidencia. [Evidencia de las interfaces generadas](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/evidencias/lab10-interfaces-generadas.txt)

### 10.2 Acta de ambigüedades y correcciones

Benjamín, del Equipo 4, revisó el registro como consumidor los días 20 y 21 de noviembre. El cuadro resume lo que señaló y cómo quedó el contrato; el acta completa está en el Anexo B [3].

Tabla 10.1. Ambigüedades y correcciones

| Ambigüedad señalada | Corrección aplicada | Commit |
| --- | --- | --- |
| Los errores traían solo un mensaje libre, que puede cambiar. | Cada error trae un codigo estable de una lista cerrada. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) · [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) |
| Crear respondía 200 sin Location. | Crear responde 201 con Location; el 200 queda para el reenvío. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) · [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) |
| Un JSON inválido respondía 500. | 400 CUERPO_INVALIDO. | [2a40337](https://github.com/ricco-drs/sistema-reclamos/commit/2a40337) |
| La ventana o el ciclo cerrados respondían 503, que invita a reintentar. | 409 VENTANA_CERRADA y CICLO_CERRADO; Retry-After solo con SIN_NUMERO_DISPONIBLE. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) · [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) |
| H1. En un reenvío, los cursos del segundo envío se descartaban sin avisar. | El contrato aclara que un reenvío devuelve el reclamo existente y no guarda nada del segundo envío. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) |
| H2. El reenvío se reconoce solo por la descripción. | Se mantiene y se explica en el contrato, con el riesgo conocido de E1. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) |
| H3. No estaba definido el orden entre 401 y las comprobaciones de pausa, ciclo y ventana. | El contrato define el orden: 400, 401, 503, 409, 400 y 403. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) |
| H4. descripcion no tenía largo máximo. | maxLength de 5 000 y 400 DESCRIPCION_DEMASIADO_LARGA. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) · [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) |
| H5. El 200 del reenvío no llevaba Location. | El 200 también lleva Location. | [082cc2a](https://github.com/ricco-drs/sistema-reclamos/commit/082cc2a) · [8e5eef2](https://github.com/ricco-drs/sistema-reclamos/commit/8e5eef2) |
| Las respuestas de los interruptores no tenían nombre (salían como InlineObject). | Contrato 2.0.1 con InterruptorActivoGuardado e InterruptorEnabledGuardado. | [7277a68](https://github.com/ricco-drs/sistema-reclamos/commit/7277a68) |

### 10.3 Flujo por eventos

El portal pide los avisos con avisos: "api". Al guardar un reclamo nuevo, el caso de uso publica ReclamoRegistrado en el bus en proceso y responde 201 con Location. El correo y el expediente M2 lo consumen en notificaciones. El reenvío reconocido devuelve 200 y no publica un segundo evento.

![secuencia eventos](informe-img/p4-secuencia-eventos.png)

Figura 10.1. Secuencia del registro y el envío de avisos

server.js conecta el bus con los consumidores. El de M2 consulta la descripción por FuenteDeExpedientes para conservar el evento v1. El portal conserva llamadas directas cuando la respuesta no confirma los avisos. El bus es local al proceso; aislar al consumidor mejora el tiempo de respuesta del registro, pero no acredita entrega durable si la API cae.

Evidencia. [Secuencia, contrato y verificación del evento](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/api/eventos.md)

### 10.4 Evidencia de que funciona

Las pruebas de la transición y la prueba de extremo a extremo con server.js real, PostgREST y proveedores falsos muestran que un registro publica un solo evento, que el correo y el expediente llegan a sus consumidores y que un reenvío no vuelve a notificar. En Compose, docker/probar-eventos-compose.mjs comprueba además el 201 con Location del contrato vigente (sección 11.3).

**docs/evidencias/lab10-bus-conectado.txt · fragmento**

```
# Evidencia: bus de ReclamoRegistrado, correo con timeout y M2 conectados en server.js (#51)
# Comandos, desde sistema-reclamos/: npm test; npm run arch:check; node pruebas/probar-registro-con-bus.mjs

$ node --test backend/tests/transicionAvisos.test.js
ok 1 - front anterior (sin avisos): registra el reclamo, no publica el evento y no confirma
ok 2 - front nuevo (avisos: "api"): publica un solo evento y lo confirma en la respuesta
ok 3 - el campo avisos no se guarda en el reclamo
ok 4 - reintento del front nuevo: devuelve el mismo reclamo, lo confirma y no publica otra vez
ok 5 - un error no confirma avisos, aunque el front los haya pedido
ok 6 - otro valor en avisos se trata como el front anterior
ok 7 - sin transición (cuando ya no quede el front anterior): todo publica y solo se confirma si se pidió

$ node pruebas/probar-registro-con-bus.mjs
# server.js real contra PostgREST, Brevo y M2 falsos en localhost, sin .env (no toca servicios reales).
=== Resultados ===
OK  Sin sesión: esperado 401 | obtenido 401
OK  Sin categoría: esperado 400, sin avisos en la respuesta | obtenido 400
OK  Prueba de otro estudiante: esperado 403 | obtenido 403
OK  Front nuevo: registro: esperado 200 con número y avisos: "api" | obtenido 200 {"success":true,"id":"REC-2026-0042","avisos":"api"}
OK    un correo de la API: Reclamo registrado: REC-2026-0042 — TEFIIS → estudiante-001@prueba.test | correos=1, expedientes=1
OK    un expediente en M2, con la descripción: esperado 1 | obtenido 1
OK    actividad registrada: esperado reclamo_creado | obtenido reclamo_creado
OK  Front nuevo: reintento del mismo texto: esperado duplicado, sin envío
[…]
# Nota: esta corrida es de la rama del #51, antes del contrato 2.0.0 (#62), que cambió el alta a 201.
```

Evidencia. [Evidencia funcional con el bus conectado](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/evidencias/lab10-bus-conectado.txt)

## 11. Despliegue con Docker y experimento de resiliencia

### 11.1 Dockerfile y archivo de Compose

El Dockerfile genera la aplicación de estudiantes y empaqueta la API. compose.yaml levanta el portal y la API, PostgreSQL con el esquema de laboratorio, PostgREST y el proxy que conserva la ruta que usa el adaptador. Los healthchecks controlan el orden de arranque. Se ejecuta desde la raíz del clon [4].

Los comentarios que empiezan con # explican cada bloque; el resto se transcribe tal como está en el commit revisado.

**Dockerfile**

```
# Etapa 1 (build): instala las dependencias con npm ci, genera la aplicación
# de estudiantes con Vite y quita las dependencias de desarrollo.
FROM docker.io/library/node:22-bookworm-slim AS build

WORKDIR /app
COPY sistema-reclamos/ ./
RUN npm ci && npm run build && npm prune --omit=dev

# Etapa 2 (ejecución): imagen limpia, solo con lo necesario para correr la API
# y servir el portal ya generado.
FROM docker.io/library/node:22-bookworm-slim

ENV NODE_ENV=production
WORKDIR /app
# Dependencias de producción, el backend con sus módulos (workspaces), el
# catálogo de cursos que lee server.js y el portal generado en la etapa 1.
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/backend ./backend
COPY --from=build --chown=node:node /app/src/data/cursos_secciones.json ./src/data/cursos_secciones.json
COPY --from=build --chown=node:node /app/dist ./dist
# Script de arranque del contenedor.
COPY --chown=node:node docker/iniciar.mjs ./iniciar.mjs
RUN mkdir scripts uploads && chown node:node scripts uploads

# Corre sin privilegios de root. 3005: API; 4173: portal.
USER node
EXPOSE 3005 4173
CMD ["node", "iniciar.mjs"]
```

**compose.yaml**

```yaml
services:
  # API y portal, construidos con el Dockerfile de la raíz. Las variables traen
  # valores solo de laboratorio; las reales se pasan por el entorno.
  api:
    build: .
    environment:
      PORT: "3005"
      ALLOWED_ORIGINS: http://localhost:4173,http://localhost:5173,http://localhost:5174
      JWT_SECRET: ${JWT_SECRET:-tefiis-jwt-solo-laboratorio}
      VITE_API_KEY: ${VITE_API_KEY:-clave-simulada-lab11}
      FIREBASE_SERVICE_ACCOUNT: "${FIREBASE_SERVICE_ACCOUNT:-}"
      ADMIN_EMAILS: "${ADMIN_EMAILS:-}"
      # El adaptador de Supabase habla con PostgREST a través del proxy "rest".
      SUPABASE_URL: http://rest:8080
      SUPABASE_SERVICE_KEY: solo-laboratorio
    ports:                       # solo en la máquina local
      - "127.0.0.1:3005:3005"
      - "127.0.0.1:4173:4173"
    depends_on:                  # arranca cuando el proxy responde
      rest:
        condition: service_healthy
    healthcheck:                 # sano cuando /health y el portal responden
      test: ["CMD", "node", "-e", "Promise.all([3005, 4173].map((port) => fetch('http://127.0.0.1:' + port + (port === 3005 ? '/health' : '/')).then((response) => { if (!response.ok) throw Error(response.status); }))).catch(() => process.exit(1))"]
      interval: 5s
      timeout: 3s
      retries: 12

  # Proxy nginx: conserva la ruta /rest/v1 que usa el adaptador, como en Supabase.
  rest:
    image: docker.io/library/nginx:1.28-alpine
    volumes:
      - ./docker/rest.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      postgrest:
        condition: service_started
    healthcheck:
      test: ["CMD", "wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/rest/v1/reclamos?limit=0"]
      interval: 5s
      timeout: 3s
      retries: 12

  # PostgREST con el mismo tope de 1 000 filas que Supabase (lo que midió E2).
  postgrest:
    image: public.ecr.aws/supabase/postgrest:v16.5
    environment:
      PGRST_DB_URI: postgres://tefiis:tefiis-db-solo-laboratorio@db:5432/tefiis
      PGRST_DB_SCHEMAS: public
      PGRST_DB_ANON_ROLE: tefiis_lab
      PGRST_DB_MAX_ROWS: "1000"
    depends_on:
      db:
        condition: service_healthy

  # PostgreSQL 16. Al crearse ejecuta el esquema de laboratorio, las tablas de
  # cursos resueltos y respuestas, y los permisos del rol de PostgREST.
  db:
    image: docker.io/library/postgres:16-alpine
    environment:
      POSTGRES_USER: tefiis
      POSTGRES_PASSWORD: tefiis-db-solo-laboratorio
      POSTGRES_DB: tefiis
    volumes:
      - datos:/var/lib/postgresql/data
      - ./docker/esquema.sql:/docker-entrypoint-initdb.d/10-esquema.sql:ro
      - ./sistema-reclamos/sql/cursos_resueltos.sql:/docker-entrypoint-initdb.d/20-cursos-resueltos.sql:ro
      - ./sistema-reclamos/sql/respuestas_reclamo.sql:/docker-entrypoint-initdb.d/30-respuestas-reclamo.sql:ro
      - ./docker/permisos.sql:/docker-entrypoint-initdb.d/40-permisos.sql:ro
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "tefiis", "-d", "tefiis"]
      interval: 5s
      timeout: 3s
      retries: 12

volumes:
  datos:
```

### 11.2 Comando único desde un clon limpio

**Terminal · clon limpio**

```
git clone https://github.com/ricco-drs/sistema-reclamos.git
cd sistema-reclamos
git checkout b4774f8
docker compose up --build --detach --wait
docker compose ps
```

El portal queda en http://localhost:4173 y la salud de la API en http://localhost:3005/health. El entorno cubre registrar y consultar reclamos con sesiones sintéticas. El panel necesita un proyecto Firebase de prueba; Tefi y los documentos requieren sus servicios de consulta y Storage. Para comprobar correo y M2 se añade compose.eventos.yaml y se usan proveedores simulados.

Evidencia. [Comando, servicios y configuración](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/README.md)

### 11.3 Experimento de resiliencia

Tabla 11.1. Experimento de resiliencia

| | |
| --- | --- |
| Falla inyectada | Simulador de Brevo en modo lento (2 000 ms por envío) y M2 respondiendo 502, en Docker Compose con compose.eventos.yaml. Se enviaron 10 reclamos reales a POST /api/reclamos, uno cada 600 ms. |
| Qué esperábamos | Sin timeout ni circuito, cada envío iba a esperar toda la demora de Brevo sin pasar a Resend. Con timeout, iba a conmutar a Resend pero seguiría intentando Brevo en cada envío. Con timeout y circuit breaker, después de 3 intentos fallidos el circuito de Brevo se abriría y el resto saldría directo por Resend, siempre con 201 en el registro. Para las corridas A a D la hipótesis se subió en el mismo commit que los resultados; la de la corrida E se publicó antes, en la issue #33. |
| Comportamiento antes | Corrida A: 10/10 respuestas 201, pero los 10 correos esperaron a Brevo y salieron tarde; la cola de avisos seguía 2 046 ms después del último POST. M2 devolvió 502 en los 10 casos sin afectar el registro. |
| Patrón aplicado | Timeout por proveedor con AbortSignal.timeout (3 000 ms por defecto; 500 ms en el experimento) y un circuit breaker de opossum por proveedor, con respaldo Brevo → Resend → Mailjet. Valores: volumeThreshold 3, errorThresholdPercentage 50 %, rollingCountTimeout 60 000 ms y resetTimeout 30 000 ms (5 000 ms en la corrida E). La ventana se amplió de los 10 s por defecto de opossum a 60 s para que el circuito también se abra con tráfico espaciado; los errores 400 y 422 no cuentan como caída del proveedor. Código: sistema-reclamos/backend/compartido/correo/enviadorCorreo.js (PR #73). |
| Comportamiento después | Corrida B (solo timeout): 10 intentos a Brevo y 10 envíos por Resend; cola de 520 ms. Corrida C (timeout y circuito): 3 intentos a Brevo, 10 envíos por Resend y cola de 6 ms. En la corrida E el circuito volvió a cerrarse cuando Brevo se recuperó: Brevo aceptó los cinco avisos del segundo lote. |
| Evidencia | [docs/resiliencia.md](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/resiliencia.md) (hipótesis, comandos y corridas A–E) y docker/probar-resiliencia-compose.mjs. |

Se simuló Brevo lento, con 2 s de demora, y M2 con 502. Las corridas A, B y C enviaron 10 reclamos a intervalos de 600 ms. Se compararon la cascada original, un timeout de 500 ms y ese mismo timeout con circuit breaker. Los 201 muestran que se guardó el reclamo; las llamadas y la cola muestran el efecto en los consumidores.

Tabla 11.2. Resiliencia con Brevo lento y M2 con 502

| Corrida | Respuestas 201 | Intentos a Brevo | Envíos aceptados | Cola tras el último POST |
| --- | --- | --- | --- | --- |
| A · Sin timeout ni circuito | 10/10 | 10 | 10 por Brevo, tarde | 2 046 ms |
| B · Solo timeout | 10/10 | 10 | 10 por Resend | 520 ms |
| C · Timeout y circuito | 10/10 | 3 | 10 por Resend | 6 ms |

M2 produjo 10 errores 502 aislados en las tres corridas. El timeout permitió cambiar de proveedor; con el circuito abierto, las siguientes solicitudes pasaron al respaldo sin esperar a Brevo. La corrida E hizo dos lotes de cinco reclamos. Al fallar Brevo, Resend aceptó los cinco avisos; al recuperarse Brevo y cumplirse la espera de medio abierto, Brevo aceptó los cinco del segundo lote. Las dos fases devolvieron cinco 201. El experimento se hizo con simuladores y mide el comportamiento de esos lotes.

Evidencia. [Hipótesis, comandos, corridas A–E y resultados](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/resiliencia.md)

## 12. Medición y mejora

### 12.1 Hipótesis del cuello de botella

La hipótesis se escribió el 25 de noviembre, antes del script y de la primera medición, y entró a main con el [PR #80](https://github.com/ricco-drs/sistema-reclamos/pull/80) ([d06db90](https://github.com/ricco-drs/sistema-reclamos/commit/d06db90)). Se transcribe tal como se escribió [5]:

**docs/mediciones/hipotesis.md · Hipótesis del equipo**

```
## Hipótesis del equipo

- Componente que creemos que limita el rendimiento: el componente de bandeja de reclamos es el que más limita el rendimiento. Lo concreto es la consulta: GET /api/admin/reclamos ejecuta sbRest('/reclamos?select=*&order=created_at.desc') sin paginación. Le pide a PostgREST todos los reclamos, con todas sus columnas, en una sola respuesta.
- Por qué lo creemos: creemos que es porque se hace sin paginación.
- Qué esperamos que pase por no paginar: PostgREST devuelve como máximo 1 000 filas y corta el resto sin avisar (PGRST_DB_MAX_ROWS en el compose.yaml de develop). El mismo E2 lo dice, «sin PostgREST nunca aparece el corte de 1 000 filas», y en producción ya nos pasó con la columna «atendido por». Como la bandeja ordena del más nuevo al más antiguo, con 1 500 reclamos va a listar 1 000 y van a faltar los 500 más antiguos. La latencia puede cumplir, pero E2 falla por los faltantes.
- p95 esperado: 200 ms con 10 usuarios virtuales durante 3 minutos. Con los 1 500 reclamos sembrados, calculamos que la respuesta de la bandeja pesa casi 0,9 MB, y pasa por la base, PostgREST, el proxy y la API, con unas decenas de milisegundos en cada uno.
- Dónde creemos que está el costo: no en la consulta, porque ordenar 1 500 filas es nada aunque no haya índice por fecha, sino en el tamaño de lo que se devuelve: la base lo convierte a JSON, PostgREST y el proxy lo pasan, y la API lo decodifica y lo vuelve a codificar.
- Qué más esperamos: unas 9 solicitudes por segundo (con 10 usuarios y la pausa de 1 s no puede pasar de 10) y 0 % de errores HTTP.
- Qué demostraría que nos equivocamos: que la bandeja traiga los 1 500, que el p95 pase de 1,5 s o que el EXPLAIN ANALYZE muestre que la consulta sola se lleva la mayor parte del tiempo.
- Fecha y quiénes la acordaron: 25 de noviembre de 2026, todo el equipo.
```

### 12.2 Script de carga y condiciones

**carga/escenario.js · fragmento**

```
// Escenario E2 de docs/escenarios.md, la bandeja del panel del Tercio (Lab12).
// Medida: latencia p95 menor a 1,5 s y 0 reclamos faltantes, es decir, el total
// listado coincide con count(*) de la tabla.
import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { Trend } from 'k6/metrics';

// Por cada respuesta: cuántos reclamos de la tabla no llegaron a la bandeja.
const faltantes = new Trend('reclamos_faltantes');

export const options = {
  // La carga de E2: 10 usuarios virtuales durante 3 minutos.
  vus: 10,
  duration: '3m',
  thresholds: {
    // Umbral de E2: p95 de la bandeja por debajo de 1,5 s...
    'http_req_duration{escenario:bandeja}': ['p(95)<1500'],
    // ...y ningún reclamo faltante en ninguna respuesta.
    reclamos_faltantes: ['max==0'],
  },
};

export default function ({ token, total }) {
  const r = http.get(`${BASE}/api/admin/reclamos`, {
    headers: { Authorization: `Bearer ${token}` },
    tags: { escenario: 'bandeja' },
  });

  // Se cuentan los id distintos, no los elementos: un reclamo repetido no
  // puede tapar a uno que falta.
  let listados = 0;
  if (r.status === 200) listados = new Set(r.json().map((reclamo) => reclamo.id)).size;
  faltantes.add(total - listados);

  check(r, { 'la bandeja responde 200': (x) => x.status === 200 });
  check(listados, { 'la bandeja trae todos los reclamos': (n) => n === total });

  // Cada miembro del Tercio recarga como máximo una vez por segundo.
  sleep(1);
}
```

Tabla 12.1. Condiciones de la prueba

| | |
| --- | --- |
| Usuarios virtuales | 10 durante 3 minutos, con 1 s de pausa por iteración. Tres corridas por fase; se descartó la primera, en frío. |
| Datos | 1 500 reclamos sembrados con scripts/sembrar-reclamos.js (REC-2026-1001 a REC-2026-2500) sobre una base vacía. |
| Máquina | Intel Core i7-12700H (20 hilos) y 15,6 GB de RAM, Windows 11, Docker Desktop con 20 CPU y 7,6 GB asignados. k6 1.8.2 dentro de la red de Compose. |
| Commits medidos | Antes: [a3a73c2](https://github.com/ricco-drs/sistema-reclamos/commit/a3a73c2). Después: [ae01f19](https://github.com/ricco-drs/sistema-reclamos/commit/ae01f19) (única mejora). En main entró con el [PR #84](https://github.com/ricco-drs/sistema-reclamos/pull/84). |

### 12.3 Resultados antes y después

Tabla 12.2. Resultados antes y después de la mejora

| Medida | Antes (corridas 2 y 3) | Después (corridas 2 y 3) | Cambio |
| --- | --- | --- | --- |
| p95 (ms) | 28,1 y 27,7 | 38,3 y 41,5 | Sube entre 10 y 14 ms; sigue muy por debajo de 1 500 ms. |
| Throughput (peticiones por segundo) | 9,68 y 9,69 | 9,56 y 9,54 | −1,3 %; lo fija la pausa de 1 s de los 10 usuarios. |
| Tasa de error (%) | 0 | 0 | Sin cambio. |
| Reclamos faltantes por respuesta | 500 de 1 500 | 0 de 1 500 | E2 pasa a cumplirse. |
| Carga aplicada | 10 VU, 3 min, 1 500 reclamos | 10 VU, 3 min, 1 500 reclamos | La misma. |

![e2 medicion](informe-img/p4-e2-medicion.png)

Figura 12.1. Latencia y completitud antes y después de paginar

### 12.4 La mejora

Dónde estaba el cuello de botella. Con la carga de E2 ningún contenedor estaba saturado: en docker stats la API usó 15 % de CPU de media y 38 % de máximo, y la base 8,5 % y 19 %. Lo que hacía fallar a E2 era la consulta sin paginar: nginx mostraba siempre respuestas de PostgREST de 929 502 bytes, el tamaño de 1 000 filas, porque PGRST_DB_MAX_ROWS corta en 1 000. El EXPLAIN ANALYZE de la consulta que arma PostgREST mostró que leer y ordenar las filas tarda 1,3 ms y que convertirlas a JSON lleva el total a 6,7 ms: el costo está en el tamaño de la respuesta, no en la consulta.

La mejora. En [ae01f19](https://github.com/ricco-drs/sistema-reclamos/commit/ae01f19) GET /api/admin/reclamos pasó de sbRest a sbRestTodo, que recorre PostgREST por páginas de 1 000 filas con Range y ordena por created_at e id para desempatar. Entró a main con el [PR #84](https://github.com/ricco-drs/sistema-reclamos/pull/84) ([4c7c4fb](https://github.com/ricco-drs/sistema-reclamos/commit/4c7c4fb)).

La predicción de los 500 faltantes se confirmó; la estimación de 200 ms fue demasiado alta. Con la mejora se recuperaron las 1 500 filas, subió el p95 entre 10 y 14 ms y el throughput se mantuvo cerca de 9,6 solicitudes por segundo. Conservamos la paginación porque E2 alcanzó el umbral y corrigió la pérdida de resultados. El throughput corresponde a esa carga y esa pausa, y no estima la capacidad máxima de producción.

Evidencia. [Hipótesis registrada antes de medir](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/mediciones/hipotesis.md)

Evidencia. [Comandos, datos y discusión de la medición](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/mediciones/informe.md)

## 13. Deuda técnica y refactorización

### 13.1 Backlog de deuda

El Lab13 combinó ESLint, acoplamiento y un inventario de puntos calientes. El equipo estimó interés en horas extra por mes, costo en horas de trabajo y riesgo. Ordenó por mayor interés y, en empate, menor costo. Las cifras representan estimaciones del equipo [6].

Tabla 13.1. Backlog de deuda técnica

| Ítem | Métrica que lo sustenta | Interés | Costo | Riesgo | Prioridad |
| --- | --- | --- | --- | --- | --- |
| A · La regla no detecta subpaquetes de npm | Dependency Cruiser: import de firebase-admin/app en el dominio con 0 violaciones; el de express da 1 (.dependency-cruiser.cjs:93). | 0,5 h/mes | 1 h | Bajo | 1 · atendido en el PR #102 |
| E · El registro no usa el cliente generado | useReclamos.ts:867 llama con fetch propio; cuarto punto caliente (4 cambios). | 0,5 h/mes | 2 h | Bajo | 2 |
| F · El lint no cubre TypeScript ni corre en la CI | ESLint solo revisa .js y .jsx: 15 archivos TypeScript fuera; 3 errores actuales en el panel. | 0,5 h/mes | 3 h | Bajo | 3 |
| C · Las reglas solo revisan el backend | arch:check solo recorre backend/; los puntos calientes 1, 2 y 4 están en el front. | 0,5 h/mes | 4 h | Bajo | 4 |
| D · Ciclo entre carpetas del panel | Acoplamiento: ciclo entre src/ y sus carpetas por dos JSON; 4 imports afectados. | 0,25 h/mes | 1 h | Bajo | 5 |
| B · El backend importa un JSON del front | server.js:24 importa ../src/data/cursos_secciones.json; octavo punto caliente. | 0,25 h/mes | 2 h | Bajo | 6 |
| G · Hooks con dependencias incompletas | ESLint: 5 avisos de react-hooks/exhaustive-deps en App.jsx, primer punto caliente. | 0,25 h/mes | 2 h | Bajo | 7 |

Evidencia. [Backlog y métricas de deuda](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/deuda.md)

### 13.2 Pruebas de caracterización

El ítem elegido fue A, el de mayor interés y menor costo. Antes de cambiar la configuración, cuatro pruebas base ([0e1fb8b](https://github.com/ricco-drs/sistema-reclamos/commit/0e1fb8b), #98) y siete casos borde ([ad8a81b](https://github.com/ricco-drs/sistema-reclamos/commit/ad8a81b), #99) fijaron lo que hacía Dependency Cruiser, cada una en su propio commit. Arman un proyecto temporal con la configuración real y ejecutan la herramienta sobre él.

**sistema-reclamos/backend/caracterizacion/arquitectura-base.test.js · fragmento**

```
// Pruebas de caracterización de las reglas de dependencias (Lab14, #98). Fijan lo que hace hoy
// Dependency Cruiser con .dependency-cruiser.cjs, antes de corregir el ítem A de docs/deuda.md.
//
// Cada caso arma un proyecto temporal con un módulo y paquetes de npm de mentira, copia la
// configuración real y ejecuta la herramienta sobre él. No usa el código del backend ni levanta la API.
import test from 'node:test';
import assert from 'node:assert/strict';
[…]
const MODULO = 'backend/modulos/muestra';

// El módulo declara express en su package.json; cors está instalado pero no declarado.
function revisar(t, archivos) {
  […]  // crea el proyecto temporal y ejecuta depcruise con la configuración del repositorio
  return {
    // El mismo formato que usa `npm run arch:check`: sale con error si alguna regla se incumple.
    codigoDeSalida: ejecutar('err').status,
    violaciones: summary.violations
      .map((v) => ({ regla: v.rule.name, desde: v.from, hacia: v.to }))
      .sort((a, b) => a.regla.localeCompare(b.regla)),
    importsDe: (archivo) => modules.find((m) => m.source === archivo)?.dependencies.map((d) => d.module),
  };
}

test('permite que el dominio importe otro archivo del mismo dominio', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/dominio/regla.js`]: "import { limite } from './limite.js';\nexport default limite;\n",
    [`${MODULO}/dominio/limite.js`]: 'export const limite = 3;\n',
  });

  assert.deepEqual(resultado.importsDe(`${MODULO}/dominio/regla.js`), ['./limite.js']);
  assert.deepEqual(resultado.violaciones, []);
  assert.equal(resultado.codigoDeSalida, 0);
});

test('rechaza un paquete raíz de npm dentro del dominio', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/dominio/regla.js`]: "import express from 'express';\nexport default express;\n",
  });

  assert.deepEqual(resultado.violaciones, [{
    regla: 'dominio-sin-paquetes',
    desde: `${MODULO}/dominio/regla.js`,
    hacia: 'node_modules/express/index.js',
  }]);
  assert.notEqual(resultado.codigoDeSalida, 0);
});
// […] Además: 'permite que la presentación importe un paquete que su módulo declara' y
//     'rechaza un paquete raíz que el módulo no declara'. Los siete casos borde están en
//     backend/caracterizacion/arquitectura-bordes.test.js (#99).
```

### 13.3 La refactorización

Antes de cambiar la configuración se fijó el comportamiento con cuatro pruebas base y siete casos borde. Después se habilitó la resolución de exports para que el analizador verificara subpaquetes npm. Durante la revisión se detectó que al respetar exports algunas rutas privadas quedaban sin resolver. En un segundo commit se añadió sin-resolver y dos pruebas de regresión, sin cambiar las expectativas de la caracterización [7].

Tabla 13.2. Evidencia de la refactorización

| | |
| --- | --- |
| Commit de las pruebas | [0e1fb8b](https://github.com/ricco-drs/sistema-reclamos/commit/0e1fb8b) (pruebas base) y [ad8a81b](https://github.com/ricco-drs/sistema-reclamos/commit/ad8a81b) (casos borde), anteriores al cambio. |
| Commit antes | [ad8a81b](https://github.com/ricco-drs/sistema-reclamos/commit/ad8a81b): caracterización en verde con 113 pruebas y la configuración sin cambios. |
| Commit después | [8d96324](https://github.com/ricco-drs/sistema-reclamos/commit/8d96324) (Dependency Cruiser lee exports) y [305ad7e](https://github.com/ricco-drs/sistema-reclamos/commit/305ad7e) (regla sin-resolver y dos pruebas de regresión): 115 pruebas y arch:check en verde. |
| Pull request | [PR #102](https://github.com/ricco-drs/sistema-reclamos/pull/102), integrado con squash en [ea7f374](https://github.com/ricco-drs/sistema-reclamos/commit/ea7f374). |
| Build | En verde: [corrida 48446642314 de GitHub Actions](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48446642314). |

Tabla 13.3. Secuencia de commits del Lab14

| Momento | Commits del PR #102 | Evidencia |
| --- | --- | --- |
| Antes | 0e1fb8b y ad8a81b | Caracterización en verde con 113 pruebas de la suite. |
| Cambio inicial | 8d96324 | Dependency Cruiser lee exports. firebase-admin/app en dominio vuelve a ser detectado. |
| Regresión corregida | 305ad7e | Las dos rutas internas se rechazan. 115 pruebas y arch:check en verde. |
| Cierre | 34158ee y 24ef4bf | Backlog marcado como atendido y bitácora de IA. |
| Integración | ea7f374 en main | Squash del PR #102 y nueva corrida de CI en verde. |

Los cambios ajustan el build; el comportamiento de las rutas de producción se conserva. El reporte JSON mostró violaciones con salida 0. Para verificar que realmente se bloqueaba el build se usó la salida normal de arch:check. La entrada del Lab14 en la bitácora registra la herramienta, lo aceptado y las correcciones.

Evidencia. [PR de caracterización, corrección e integración](https://github.com/ricco-drs/sistema-reclamos/pull/102)

Evidencia. [CI del commit integrado](https://github.com/ricco-drs/sistema-reclamos/actions/runs/48910724304)

### 13.4 Lo que se aceptó y lo que se rechazó de la IA

Según la bitácora del Lab14, la IA se usó en las cuatro tareas del ítem A. Lo que se aceptó y lo que se rechazó en cada una:

| Tarea | Herramienta | Qué se aceptó | Qué se rechazó o corrigió y por qué |
| --- | --- | --- | --- |
| Pruebas de caracterización (#98) | Claude Code | Las cuatro pruebas, con dos imports permitidos y dos rechazos vigentes, comprobadas en la CI. | Fijar el hueco de firebase-admin/app como expectativa: su resultado tenía que cambiar al corregirlo, así que se reprodujo aparte. |
| Casos borde (#99) | Claude Code | Siete pruebas, con los valores esperados tomados de ejecutar cada caso con la configuración anterior y no de la IA. | Los casos que repetían otros, un tipo en JSDoc que no pasa por estas reglas y los que cambiaban con la corrección o la habrían condicionado. |
| Corrección (#97) | Codex | La configuración enhancedResolveOptions para que Dependency Cruiser lea exports: firebase-admin/app en el dominio pasa a fallar. | Usar el código de salida del reporte JSON como prueba del fallo, porque salía 0 aunque listaba violaciones; se repitió con arch:check, que salió con 2. |
| Bitácora y revisión del PR (#101) | Claude Code | La comprobación del PR en 305ad7e: 115 pruebas y arch:check en verde. | Las 102 pruebas medidas antes de juntar #98 y #99; se usaron las cifras del PR (113 y 115). |

## Conclusiones

La partición por módulos permitió ubicar el trabajo de registro y cursos resueltos dentro de reclamos. Los puertos y las reglas del build hacen visible cuándo se cruza una frontera. La unidad de despliegue sigue siendo la API, con las ventajas operativas y el riesgo de una base compartida.

La medición cambió la decisión sobre la bandeja. El dato que importaba era recuperar todos los reclamos: una respuesta rápida podía omitir 500. El segundo cambio que sostendríamos es aislar los avisos del registro. El timeout y el circuito redujeron la cola de correo en el entorno de prueba y el 502 de M2 no impidió registrar los reclamos.

Si empezáramos otra vez, correríamos antes las campañas de E1, E3, E4 y E6: las hicimos al final y la de E1 reveló un duplicado en reenvíos simultáneos que pudimos haber corregido antes. También separaríamos desde el inicio las pruebas de caracterización de las de regresión. Así se habría detectado antes el efecto de respetar exports sobre las rutas internas.

La decisión que cambiaríamos hoy es dejar el bus de eventos solo en memoria. Aislar los avisos mejoró el registro, pero si la API se reinicia entre el guardado y el envío, el correo y el expediente de M2 se pierden. Con lo que sabemos ahora, guardaríamos el evento junto al reclamo, en la misma transacción, y lo publicaríamos desde ahí.

## Bibliografía

[[1] E. Navarrete, «Enunciado del proyecto integrador y rúbricas de SW708», Universidad Nacional de Ingeniería, semestre 2026-2.](https://univirtual.uni.pe/mod/resource/view.php?id=531226)

[[2] Equipo TEFIIS, «Particiones del backend», documentación de Lab09, 2026.](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/particiones.md)

[[3] Equipo TEFIIS, «Acta de ambigüedades del contrato», Lab10, 2026.](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/api/acta-ambiguedades.md)

[[4] Equipo TEFIIS, «Despliegue y experimento de resiliencia», Lab11, 2026.](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/resiliencia.md)

[[5] Equipo TEFIIS, «Informe de medición E2», Lab12, 2026.](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/mediciones/informe.md)

[[6] Equipo TEFIIS, «Backlog de deuda técnica», Lab13, 2026.](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/deuda.md)

[[7] Equipo TEFIIS, «Lab14 — corregir la detección de subpaquetes npm», PR #102, 2026.](https://github.com/ricco-drs/sistema-reclamos/pull/102)

[[8] E. Navarrete, «Entrega final del proyecto (P4)», UniVirtual, semestre 2026-2.](https://univirtual.uni.pe/mod/assign/view.php?id=553804)

## Anexo A. Rúbrica de P4

Se mantienen los pesos de la rúbrica de P4 [1]. La consigna vigente de UniVirtual [8] dispone que la evaluación cruzada ATAM no se considera en este ciclo; los 4 puntos de ese criterio corresponden a la exposición.

Tabla A.1. Ubicación de la evidencia por criterio

| Criterio | Puntos | Dónde está la evidencia |
| --- | --- | --- |
| Sistema funcionando y levantado con un comando | 3 | Sección 11 y README. |
| Arquitectura implementada coherente con las decisiones | 5 | Secciones 3, 4, 6, 9 y 10. |
| Medición y mejora | 3 | Experimento de correo, sección 11; carga E2, sección 12. |
| Evolución: deuda y refactorización | 3 | Sección 13 y PR #102. |
| Informe final y bitácora de IA | 2 | Sección 7 y archivos del repositorio. |
| Exposición | 4 | Demostración y respuestas durante la sesión de P4. |
| Total | 20 |  |

## Anexo B. Acta de ambigüedades

Acta completa de [docs/api/acta-ambiguedades.md](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/api/acta-ambiguedades.md) en el commit revisado. El equipo consumidor fue el Equipo N.º 4.

Revisión del contrato de POST /api/reclamos por el equipo consumidor, y cómo se resolvió cada punto. El contrato resultante es la versión 2.0.0 de openapi.yaml.

| | |
| --- | --- |
| Qué se revisó | POST /api/reclamos: petición, respuestas, errores y el evento ReclamoRegistrado que dispara. |
| Quién lo revisó | Benjamín, del Equipo 4, que actuó como equipo consumidor. |
| Con quién se acordó | Ricco, por el equipo de TEFIIS. Christopher registró la revisión y resolvió los huecos. |
| Fecha | 20 y 21 de noviembre de 2026. |
| Seguimiento | Issue #31 (contrato y acta), #61 (implementación) y #40 (cuerpo inválido, ya implementado). |

**1. Lo que cambió del primer contrato a la versión acordada**

El primer contrato (#35) describía el endpoint tal como se comportaba. La versión acordada con el consumidor cambia esto, y Benjamín confirmó que coincide con lo que acordaron:

| # | Antes | Versión acordada | Dónde se implementa |
| --- | --- | --- | --- |
| 1 | Los errores traían solo error, un mensaje que puede cambiar. | Cada error trae además un codigo estable, de una lista cerrada, que es lo que compara el cliente. | #61 |
| 2 | Crear respondía 200 { success, id }, sin Location. | Crear responde 201 con Location. El 200 queda solo para el reenvío. | #61 |
| 3 | Los cursos fuera del catálogo o que pasaban de 30 se descartaban sin avisar. | Se informan en cursos_descartados, con lista, codigo, seccion y motivo. | #61 |
| 4 | El servidor no validaba el código UNI ni de quién eran los documentos. | 400 CODIGO_UNI_INVALIDO y 403 DOCUMENTO_AJENO, además del 403 PRUEBA_AJENA que ya existía. | #61 |
| 5 | Un JSON inválido respondía 500. | 400 CUERPO_INVALIDO. | #40 |
| 6 | La ventana o el ciclo cerrado respondían 503, que invita a reintentar. | 409 VENTANA_CERRADA y CICLO_CERRADO, sin reintento. El 503 queda para SISTEMA_EN_PAUSA y SIN_NUMERO_DISPONIBLE, y Retry-After solo acompaña al segundo. | #61 |

**2. Lo que levantó el consumidor sobre la versión acordada**

Benjamín encontró cinco huecos posibles. Cada uno quedó resuelto así:

| # | Lo que levantó | Cómo se resolvió | Por qué |
| --- | --- | --- | --- |
| H1 | En un reenvío (200), los cursos del segundo envío se descartan sin avisar y la respuesta no trae cursos_descartados, cuando la idea es no quitar nada en silencio. | Se aclara en el contrato. Un reenvío devuelve el reclamo que ya existía y no guarda nada del segundo envío, ni cursos ni pruebas. Como no se evaluó nada, no corresponde cursos_descartados. | El reenvío existe para que un doble clic o un fallo de red no creen dos reclamos; no es una forma de editar el que ya se envió. |
| H2 | El reenvío se reconoce solo por la descripción, no por el pedido completo. | Se mantiene y se explica en el contrato. | Un estudiante puede mandar dos reclamos distintos seguidos, y esos sí tienen que crearse. Comparar el pedido completo haría que un reintento con un curso cambiado creara otro reclamo. La protección tampoco está garantizada si los dos envíos llegan al mismo tiempo: es un riesgo conocido del escenario E1. |
| H3 | No se define el orden entre la autenticación (401) y las comprobaciones de pausa, ciclo y ventana. | Se define en el contrato, como funciona el servidor: cuerpo inválido (400), sesión (401), pausa (503), ciclo y ventana (409), datos (400) y adjuntos (400 y 403). | El cuerpo se rechaza antes que la sesión porque Express lee el cuerpo antes de llegar a la ruta. Después, cada comprobación evita trabajo de las siguientes. |
| H4 | descripcion no tiene largo máximo, solo el límite de 1 MB del cuerpo. | Se acepta: maxLength de 5 000 caracteres y un error nuevo, 400 DESCRIPCION_DEMASIADO_LARGA. | 1 MB de texto no es un reclamo, y la descripción va en el correo y en la bandeja del Tercio. |
| H5 | El 200 no lleva Location. | Se acepta: el 200 del reenvío también lleva Location. | El cliente consulta el reclamo igual, sea nuevo o el que ya existía. |

**3. Aclaraciones a nuestro resumen**

Al resumirle la versión acordada, el equipo escribió dos cosas mal, y Benjamín las corrigió:

• VENTANA_CERRADA y CICLO_CERRADO son 409, y el contrato dice que **no** sirve reintentar. Retry-After solo acompaña a SIN_NUMERO_DISPONIBLE (503), y SISTEMA_EN_PAUSA sigue siendo 503.

• El 200 no desapareció: ahora significa reenvío dentro de los 10 minutos.

**4. Lo que el consumidor confirmó sin cambios**

• El evento ReclamoRegistrado se publica solo con 201; un reenvío no lo publica.

• Se admite una prueba como máximo (DEMASIADAS_PRUEBAS) y 30 cursos por lista (EXCEDE_LIMITE en cursos_descartados).

• El nombre del curso lo toma el servidor del catálogo, y el correo, del token.

• Las reglas de versionado distinguen cambios mayores, menores y de parche. Por eso la versión acordada es la 2.0.0: crear pasa de 200 a 201, y la ventana y el ciclo cerrados pasan de 503 a 409.

**5. Lo que se agregó después de la revisión**

El campo avisos (#58) llegó después de la revisión, para la transición entre el front anterior y el nuevo: con avisos: "api", la API publica el evento y lo confirma en la respuesta. Es opcional, el front anterior no lo manda, y se quita cuando ya no quede ese front. Por las reglas de versionado es un cambio menor, y no cambia nada de lo acordado.

**6. Lo que salió al implementarlo (#61)**

| Qué | Cómo quedó |
| --- | --- |
| Una prueba podía colarse por `documentos`. Si el cliente ponía evidencias dentro de documentos, se guardaba sin revisar y podía apuntar al archivo de otro estudiante. No estaba en el contrato. | Se ignora: las pruebas solo valen por el campo evidencias, que se revalida. El contrato lo dice en documentos. |
| `Retry-After` no tenía valor acordado. | Hoy siempre es 5 segundos, y el contrato lo dice. |
| Los mensajes de tres errores se escribieron distinto en el código que en el contrato (CODIGO_UNI_INVALIDO, DOCUMENTO_AJENO y DESCRIPCION_DEMASIADO_LARGA). | El contrato usa los del código. Lo estable es el codigo, y el mensaje puede cambiar. |
| El código UNI se valida solo si viene, y se aceptan espacios en los bordes y la letra en minúscula: se guarda normalizado. El contrato pedía la letra en mayúscula. | El contrato se ajusta a lo implementado, en vez de volver estricto el servidor: el front ya lo manda en mayúsculas, y aceptarlo normalizado no perjudica a ningún cliente. Un consumidor que mande 20240001a recibe 201, no 400. |
| `lista` en `cursos_descartados`: la primera implementación devolvía cursos_retirar y cursos_matricular. | Se mantiene lo acordado con el consumidor, retirar y matricular, y se ajusta el código. Cambiar el valor ahora obligaría a avisarle al consumidor un cambio de contrato. |

**7. Interfaces generadas desde el contrato (paso 4)**

Se generaron con openapi-generator las interfaces TypeScript de la API, a partir de openapi.yaml.

| | |
| --- | --- |
| Herramienta | openapi-generator 7.14.0 (envoltorio de npm 2.21.0), generador typescript-fetch, con una interfaz por grupo de operaciones. |
| Qué se generó | sistema-reclamos/src/api/generado/: 6 interfaces …ApiInterface con su clase …Api y 42 modelos, que cubren las 19 operaciones del contrato. |
| Cómo | npm run api:generar. npm run api:verificar regenera en una carpeta temporal y falla si lo que está en el repositorio no corresponde al contrato (probado: con un cambio en un valor del contrato falla y nombra el archivo, y sin él pasa). |
| Prueba | pruebas/probar-cliente-generado.ts usa el cliente contra la API de Docker Compose: 9 de 9 casos (201, reenvío 200, y los códigos 400, 401 y 403 del contrato). tsc --noEmit compila el cliente, incluso con --strict. |
| Detalle y uso | sistema-reclamos/src/api/README.md |

**Por qué cliente y no servidor.** Quienes consumen la API, el front y el equipo consumidor, necesitan los tipos; el servidor ya existe, es Express escrito a mano y está partido en módulos. Un generador de servidor (nodejs-express-server) crearía su propia estructura de rutas, que duplicaría los módulos y chocaría con la partición B. Del lado del servidor, el contrato se hace cumplir al revés: validar-openapi.cjs lo compara con el código.

**Lo que encontró el generador** (el detalle está en el README de src/api/):

| # | Hallazgo | Qué se hizo |
| --- | --- | --- |
| G1 | POST /api/reclamos tiene dos respuestas exitosas con cuerpos distintos (201 y 200). El generador escribe un solo tipo de retorno, el de la última, que es el del reenvío, y con él un 201 pierde estado y cursosDescartados. | Se escribió src/api/reclamos.ts, que separa los dos casos por el código HTTP. El contrato no cambia: las dos respuestas son las acordadas con el consumidor. |
| G2 | Los errores no se modelan como retorno: el cliente lanza un ResponseError genérico. | reclamos.ts lo convierte en ErrorDeApi, con el codigo estable de ErrorDeReclamo. |
| G3 | Las respuestas de los cinco interruptores no tienen nombre en el contrato, y salieron como InlineObject e InlineObject1. | Se les dio nombre en el contrato 2.0.1 (#81): InterruptorActivoGuardado para los que usan activo y InterruptorEnabledGuardado para los que usan enabled. No cambia lo que viaja. |
| G4 | El esquema Error se renombró a ModelError, porque Error es un tipo de JavaScript, y las propiedades pasan a camelCase (creado_en llega como creadoEn, de tipo Date). | Se acepta y se documenta. |

**Qué no se hizo.** El generador necesita Java y red la primera vez, así que api:verificar no se agregó al CI para no volverlo rojo por una dependencia externa. Si se quiere, es el comando a agregar. Y el front todavía no usa las interfaces: useReclamos.ts sigue con sus propias llamadas.

**Estado**

• **Contrato:** actualizado en openapi.yaml 2.0.0. Ya no queda ningún ejemplo con x-pendiente: el #40 implementó CUERPO_INVALIDO y el #62, los tres mensajes que faltaban.

• **Implementación:** el #62 (feat/61-contrato-reclamos) implementó el #61: estado y creado_en en el 201, creado_en en el 200 y el codigo del 401, además de los códigos, el 409 y el 503 acordados. El validador comprueba contra el código los 38 mensajes de error del contrato.

## Anexo C. Salidas largas

Las salidas completas no caben en el cuerpo del informe. Están versionadas en el repositorio, en el commit revisado:

[Fuentes del modelo C4](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/c4/workspace.dsl)

[Acta del Equipo 4 sobre el contrato](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/api/acta-ambiguedades.md)

[Corridas de k6 y entorno del Lab12](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/mediciones/corridas/antes-resumen.md)

[Corridas después de paginar](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/mediciones/corridas/despues-resumen.md)

[Análisis estático y puntos calientes](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/deuda/analisis/README.md)

[Reglas de negocio y ubicación en el código](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/reglas-de-negocio.md)

[Revisión docente de la Entrega 1](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/revision/entrega-1-observaciones.md)

[Bitácora completa](https://github.com/ricco-drs/sistema-reclamos/blob/b4774f89bab9eea10d89c5f1f122bf7ab93f7713/docs/bitacora-ia.md)

[Campañas de verificación de E1, E3, E4, E5 y E6](https://github.com/ricco-drs/sistema-reclamos/blob/main/docs/mediciones/campanas.md)
