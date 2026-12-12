# ADR-0008. Timeout y circuit breaker por proveedor de correo

## Estado

Aceptado. Integrado el 24 de noviembre de 2026, hora de Lima. Registrado a posteriori el 11 de diciembre de 2026. Responsable de la implementación y el experimento: Franz Nuñez.

## Contexto

En E5, Brevo podía responder lentamente y demorar el paso al proveedor de respaldo. El Lab11 comparó la cascada original, una versión con solo timeout y una versión con circuito, ante fallas simuladas de Brevo y M2.

## Decisión

Aplicar `AbortSignal.timeout` y un circuito de `opossum` por proveedor en la cascada Brevo → Resend → Mailjet. Los valores por defecto para abrir el circuito son un volumen mínimo de 3 intentos, umbral de errores de 50 % y ventana de 60 s. Se espera 30 s antes del intento de recuperación. La corrida de recuperación usa 5 s, y las corridas de comparación en Compose usan timeout de 500 ms para hacer visible el efecto. El registro del reclamo conserva el flujo del [ADR-0007](0007-avisos-del-registro-por-eventos.md).

## Alternativas consideradas

- **Solo timeout.** Acota cuánto tarda cada proveedor y permite pasar al siguiente. Cada envío vuelve a esperar el timeout del proveedor que sigue fallando.
- **Reintentos sin circuito.** Pueden recuperar una falla breve del proveedor. Ante una falla sostenida acumulan intentos sobre el mismo servicio y demoran el respaldo.
- **Timeout más circuito por proveedor.** Limita la espera y permite saltar un proveedor con fallas repetidas. Añade parámetros y estado en memoria por instancia.

## Consecuencias

De [Riesgos y trade-offs del Lab11](../resiliencia.md#33-riesgos-y-trade-offs-conocidos):

- Abortar un `fetch` por timeout no garantiza que `Brevo` no haya recibido la solicitud antes de cortar la conexión, por lo que podría haber un correo duplicado si `Brevo` responde tarde y `Resend` también entrega. Para confirmaciones de reclamo esto es preferible a bloquear o perder la confirmación.
- Mientras el circuito de `Brevo` permanece abierto (`30 s` por defecto), el tráfico va por `Resend` aunque `Brevo` se haya recuperado segundos antes, consumiendo cuota de `Resend` hasta el intento de prueba en `halfOpen`.

## Evidencia

- [Hipótesis, parámetros y corridas del experimento](../resiliencia.md)
- [Implementación, PR #73](https://github.com/ricco-drs/sistema-reclamos/pull/73)
- [Configuración con simuladores](../../compose.eventos.yaml)
