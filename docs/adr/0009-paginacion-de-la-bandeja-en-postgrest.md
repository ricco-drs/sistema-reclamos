# ADR-0009. Bandeja leída por páginas de PostgREST

## Estado

Aceptado. Verificado e integrado el 26 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsable de la mejora: Ricco Rashuaman. Responsable del informe comparativo: Franz Nuñez.

## Contexto

E2 exige traer todos los reclamos con p95 menor de 1,5 s. Con 1 500 filas, la lectura única de la bandeja devolvía 1 000 por el límite de PostgREST. La solicitud respondía con éxito y aun así omitía los 500 más antiguos. Se publicó la hipótesis antes de medir en el [PR #80](https://github.com/ricco-drs/sistema-reclamos/pull/80).

## Decisión

Leer la bandeja con `sbRestTodo` en páginas de 1 000 mediante `Range`. Ordenar por `created_at.desc,id.desc` para desempatar. La API reúne los resultados y el panel conserva su contrato de un solo arreglo. Se compararon `a3a73c2` y `ae01f19` con el mismo script, los mismos datos y la misma carga. Con la mejora, se devuelven las 1 500 filas y el p95 se mantiene por debajo del umbral.

## Alternativas consideradas

- **Subir `PGRST_DB_MAX_ROWS`.** Permitiría devolver las 1 500 filas actuales en una petición. Mantendría un corte para tablas mayores y cambiaría un límite del servicio que afecta a otras consultas.
- **Paginar y filtrar desde el panel.** Reduciría los datos enviados por consulta y ayudaría si crece el historial. Exige cambiar el contrato, los filtros y la navegación del panel. Se registró como evolución posterior.
- **Paginar dentro de la API.** Recupera el conjunto completo sin modificar el contrato del panel. Requiere más consultas a PostgREST y una respuesta agregada mayor.

## Consecuencias

De [Antes y después y decisión del Lab12](../mediciones/informe.md#antes-y-después):

- La API hace dos consultas y recibe 1 394 KB en vez de 930 KB. El p95 se mantiene por debajo de 1 500 ms.
- Se conserva la mejora de `ae01f19` porque la bandeja recupera los 1 500 reclamos, cumple el umbral de latencia y mantiene el 0 % de errores HTTP.
- La API ya pagina al consultar PostgREST, pero el panel sigue recibiendo la lista completa y la filtra en memoria.

## Evidencia

- [Medición y decisión](../mediciones/informe.md)
- [Implementación y comparación, PR #84](https://github.com/ricco-drs/sistema-reclamos/pull/84)
- [Commit medido con paginación](https://github.com/ricco-drs/sistema-reclamos/commit/ae01f19)
