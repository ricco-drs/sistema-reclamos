# ADR-0006. Backend partido en módulos de negocio

## Estado

Aceptado. Implementado entre el 22 y el 23 de noviembre de 2026. Registrado a posteriori el 11 de diciembre de 2026. Responsables de la implementación: Ricco Rashuaman y Lenin Castro.

## Contexto

La API Express reunía 41 rutas de distintas capacidades en un servidor compartido. En E1, cambiar el registro al cierre de matrícula obligaba a recorrer varias capas técnicas y dejaba implícita su dependencia de la ventana de reclamos. En E4, el equipo necesitaba poder cambiar y probar la regla de cursos resueltos en un límite verificable. El [Lab09](../particiones.md) comparó dos particiones antes de mover el código.

## Decisión

Adoptar la partición B. Mantener una API y una base compartida. Declarar seis módulos de negocio y el paquete técnico compartido como workspaces de npm. Cada módulo expone su entrada pública y conserva las capas que necesita. `server.js` inyecta los puertos y monta las rutas. Dependency Cruiser vigila los cruces entre módulos, el acceso a sus rutas internas y las dependencias de las capas. Esta decisión amplía el alcance del [ADR-0001](0001-separacion-por-capas-api.md), que sigue vigente para la separación por capas dentro de la API.

## Alternativas consideradas

- **Partición A, paquetes por capas técnicas.** Aprovechaba las carpetas existentes y reducía el movimiento inicial. Una capacidad como reclamos seguía repartida entre paquetes, con una frontera de negocio difícil de controlar en el build.
- **Partición B, módulos de negocio.** Reúne el registro y la resolución en reclamos. La política de recepción entra por un puerto y la rodaja se puede probar de forma aislada. Requiere mover rutas y añadir reglas de límites.
- **Extraer reclamos a un microservicio.** Permitiría escalar su carga por separado. Requeriría resolver propiedad de datos, comunicación y operación de otro despliegue. El Lab09 deja esta opción como evolución si E1 demuestra la necesidad de escalar de forma independiente.

## Consecuencias

De [Qué gana y qué pierde, Lab09](../particiones.md#qué-gana-qué-pierde-y-qué-nos-haría-cambiar-de-idea):

> E1, E4 y E6 quedan dentro de un módulo; las dependencias entre módulos son puertos explícitos que inyecta `server.js`; el build impide cruzar las fronteras; y `reclamos` queda aislado si algún día el cierre del plazo pide escalarlo aparte.

- Hay más reglas: las de capa dentro de cada módulo, más las de independencia entre módulos.
- `compartido` puede volverse un cajón de sastre si no se vigila.

## Evidencia

- [Comparación y criterio de elección](../particiones.md)
- [Workspaces y primeras reglas, PR #67](https://github.com/ricco-drs/sistema-reclamos/pull/67)
- [Migración de las rutas restantes, PR #68](https://github.com/ricco-drs/sistema-reclamos/pull/68)
