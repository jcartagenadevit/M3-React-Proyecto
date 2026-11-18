---
slug: "atencion-tecnica-por-grupos"
title: "ES-02 Atención técnica por grupos"
description: "Especificación funcional del proceso con el que los técnicos de Nivel 2, organizados en grupos por categoría, toman, traspasan, agendan y resuelven tickets."
spec_kind: spec
status: approved
created_at: "2026-11-13T05:29:54.632Z"
last_updated: "2026-11-14T10:49:18.550Z"
source_use_cases:
  - atender-la-cola-de-tickets
  - resolver-un-ticket
  - agendar-una-visita
  - ingresar-como-tecnico
---
## Upstream use cases and scope

**Casos fuente (aprobados):** CU-03 Atender la cola de tickets (`atender-la-cola-de-tickets`), CU-04 Resolver un ticket (`resolver-un-ticket`), CU-05 Agendar una visita (`agendar-una-visita`) y CU-06 Ingresar como técnico (`ingresar-como-tecnico`).

**Actor:** Técnico de Nivel 2, con cuenta y grupo asignados por el área de TI fuera del producto.

**Proceso que cubre:** desde que el técnico inicia sesión hasta que resuelve un ticket, pasando por tomarlo de la cola, corregir su categoría, traspasarlo y agendar una visita.

**Alcance**
- Inicio y cierre de sesión del técnico.
- Cola por grupo, con filtros y acceso a la cola del otro grupo.
- Toma, corrección de categoría y traspaso de tickets.
- Agenda de una visita por ticket.
- Resolución con nota obligatoria.

## Rules, exclusions, and acceptance criteria

**Grupos (RF-02)**
| Grupo | Categorías |
|---|---|
| Soporte de equipos | Hardware, Software |
| Infraestructura | Red, Accesos |

**Ciclo de estados del ticket (RF-03)**
| Desde | Hacia | Quién / cuándo |
|---|---|---|
| — | Abierto | Al crear el ticket (ES-01) |
| Abierto | En progreso | El técnico se lo asigna desde la cola (CU-03) |
| En progreso | Abierto | El técnico cambia la categoría a una del otro grupo: el ticket queda sin asignar (CU-03) |
| En progreso | En progreso | El técnico lo traspasa a otro técnico (CU-03) |
| En progreso | Resuelto | El técnico responsable lo resuelve con una nota (CU-04) |
| Resuelto | — | Estado final; no se reabre (CU-04) |

**Reglas del proceso**
- **RN-10 Sesión:** las acciones del técnico requieren sesión iniciada. Credenciales incorrectas → aviso genérico, sin indicar qué dato falló. Una cuenta sin grupo no accede. (CU-06)
- **RN-11 Cola por defecto:** el técnico ve primero los tickets Abiertos y En progreso de su grupo, ordenados de mayor a menor prioridad y, dentro de cada prioridad, del más antiguo al más reciente. (CU-03)
- **RN-12 Otro grupo:** puede ver la cola del otro grupo y asignarse tickets de ella. El ticket conserva su categoría y su grupo. (CU-03)
- **RN-13 Toma:** solo se puede tomar un ticket Abierto y sin asignar. (CU-03)
- **RN-14 Corrección de categoría:** el técnico puede cambiar la categoría de un ticket. Si la nueva categoría es del otro grupo, el ticket pasa a esa cola, Abierto y sin asignar. El empleado ve la nueva categoría al consultar; no se le avisa de otra forma (D15). (CU-03)
- **RN-15 Traspaso:** solo el técnico responsable puede pasar su ticket a otro técnico concreto, de cualquier grupo. El ticket sigue En progreso. (CU-03)
- **RN-16 Visita:** solo en tickets En progreso asignados al técnico. Fecha y hora futuras. Como máximo una visita vigente, que se puede modificar. El empleado la ve al consultar; no acepta ni rechaza, y si no le conviene lo dice en un comentario (D17). (CU-05)
- **RN-17 Resolución:** solo el técnico responsable, desde En progreso y con una nota no vacía. (CU-04)
- **RN-18 Sin reapertura:** si la falla persiste, el empleado reporta una falla nueva (D16). (CU-04)
- **RN-19 Cambio de grupo del técnico:** si el área de TI cambia a un técnico de grupo, sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase (D18). (CU-06)

**Exclusiones**
- Creación de cuentas, recuperación de contraseñas y gestión de grupos dentro del producto (las hace el área de TI).
- Notificaciones o correos al empleado.
- Confirmación o rechazo de visitas por el empleado.
- Reapertura de tickets resueltos.
- Coordinador o reparto automático de tickets.

**Criterios de aceptación**
- CA-10. Sin sesión, no se accede a la cola ni se actúa sobre tickets; con credenciales incorrectas aparece un aviso genérico.
- CA-11. La cola muestra por defecto los tickets del grupo del técnico, en el orden de RN-11.
- CA-12. Un técnico puede asignarse un ticket del otro grupo, que conserva su categoría.
- CA-13. Al tomar un ticket Abierto, pasa a En progreso con el técnico como responsable; un ticket ya asignado no se puede tomar.
- CA-14. Al cambiar la categoría a una del otro grupo, el ticket aparece en esa cola, Abierto y sin asignar, y el empleado ve la nueva categoría.
- CA-15. Solo el responsable puede traspasar; tras el traspaso, el nuevo técnico es responsable y el ticket sigue En progreso.
- CA-16. Una visita con fecha pasada o vacía no se guarda; una válida se ve en la consulta del empleado.
- CA-17. Sin nota, el ticket no pasa a Resuelto; un ticket Abierto no puede pasar directamente a Resuelto.
- CA-18. Un ticket Resuelto no se puede reabrir ni comentar.
- CA-19. Tras un cambio de grupo del técnico, sus tickets asignados siguen a su cargo.

**Nota de numeración:** las reglas y criterios de ES-02 empiezan en RN-10 y CA-10 para separarlos de los de ES-01 (RN-01…RN-08, CA-01…CA-08). RN-09 y CA-09 no existen; se mantiene así para no desfasar las referencias de la entrega de la fase 2 (decisión del estudiante, fase 3).

## Decisions and open questions

**Decisiones del estudiante:** D1–D7 (grupos, corrección de categoría, colas, inicio de sesión de técnicos, cuentas fuera del producto); D13–D14 (traspaso a cualquier técnico); D15 (el empleado ve el cambio de categoría al consultar); D16 (sin reapertura: falla nueva); D17 (la visita no se acepta ni rechaza; objeciones por comentario); D18 (tickets siguen con el técnico al cambiar de grupo); (fase 3) mantener la numeración desde RN-10/CA-10 con la nota anterior.

**Propuestas del agente aprobadas con sus casos:** orden de la cola, aviso genérico de credenciales, cuenta sin grupo sin acceso, cierre de sesión, una visita vigente, nota obligatoria, el traspaso mantiene En progreso, solo el responsable traspasa.

**Dependencias externas:** el área de TI crea las cuentas, asigna los grupos y gestiona sus cambios.

**Preguntas abiertas:** ninguna que bloquee. La exclusión "coordinador o reparto automático" proviene de D1 (opción descartada).