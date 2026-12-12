# ADR-0007. Avisos del registro por evento en un bus en proceso

## Estado

Aceptado. Integrado el 21 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsables de la integración: Ricco Rashuaman y Roy Puris.

## Contexto

El portal tenía pasos separados para confirmar por correo y enviar el expediente a M2. El reclamo ya podía existir cuando alguno de esos pasos fallaba. E1 requiere que el alta siga disponible al cierre de matrícula. E5 exige evaluar el efecto de una falla del proveedor de correo. Durante el cambio convivieron clientes antiguos y nuevos.

## Decisión

Publicar `ReclamoRegistrado` v1 en un bus en proceso después de guardar el alta cuando el portal solicita `avisos: "api"`. Dos consumidores separados envían el correo y el expediente a M2. El reenvío reconocido devuelve el reclamo existente sin emitir otro evento. El portal conserva la ruta anterior para respuestas que aún no confirman el modo de avisos. `server.js` conecta publicador y consumidores.

## Alternativas consideradas

- **Llamadas directas desde el portal.** Conservaban el flujo anterior y facilitaban la compatibilidad durante el despliegue. Dejaban los pasos de aviso repartidos entre el cliente y el servidor.
- **Llamadas directas desde la API durante el registro.** La API concentraría el flujo y podría conocer el resultado de cada llamada. Si espera a correo y M2, su latencia y sus fallas pasan al camino de alta.
- **Bus en proceso.** Separa los dos consumidores dentro del mismo despliegue. Al reiniciar se pierde el trabajo de avisos que aún no terminó.
- **Cola durable o tabla de eventos pendientes.** Permitiría recuperar trabajo tras un reinicio. Exige persistencia de eventos y decisiones de reintento e idempotencia. Quedó fuera del alcance del Lab10.

## Consecuencias

De [Limitaciones conocidas del flujo](../api/eventos.md#limitaciones-conocidas):

- **Sin reintentos.** Si un consumidor falla, el error se registra y no se vuelve a intentar. El estudiante no recibe el correo o M2 no recibe el expediente hasta que alguien lo detecte en los registros.
- **Se pierde lo que está en curso al reiniciar.** El bus vive en el proceso: si Railway reinicia el servicio (un despliegue, por ejemplo) mientras un consumidor trabaja, ese evento no se retoma.

## Evidencia

- [Flujo, contrato y pruebas](../api/eventos.md)
- [Integración de consumidores, PR #58](https://github.com/ricco-drs/sistema-reclamos/pull/58)
- [Transición del portal, PR #46](https://github.com/ricco-drs/sistema-reclamos/pull/46)
