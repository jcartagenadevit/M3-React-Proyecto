---
slug: "atender-la-cola-de-tickets"
title: "CU-03 Atender la cola de tickets"
description: "El técnico de Nivel 2 ve los tickets pendientes, los filtra por prioridad o categoría y se asigna uno."
spec_kind: use-case
status: approved
created_at: "2026-11-13T04:00:07.314Z"
last_updated: "2026-11-14T10:39:02.287Z"
---
## Actor, goal, and trigger

- **Actor principal:** Técnico de Nivel 2, que pertenece a un grupo.
- **Objetivo:** Saber qué tickets están pendientes, sobre todo los de su grupo, y tomar uno para atenderlo, para que ningún caso quede sin responsable.
- **Situación que lo inicia:** El técnico empieza su jornada o termina un caso y busca el siguiente.

## Preconditions and main flow

**Condiciones previas**
- El técnico inició sesión (CU-06) y pertenece a un grupo (decisión del estudiante).
- Existen tickets creados con CU-01.

**Grupos de Nivel 2 (decisión del estudiante)**
| Grupo | Categorías que atiende |
|---|---|
| Soporte de equipos | Hardware, Software |
| Infraestructura | Red, Accesos |

**Recorrido principal**
1. El técnico abre la "Cola de tickets".
2. El producto muestra por defecto los tickets Abiertos y En progreso **de su grupo**, con código, título, categoría, prioridad, estado, técnico asignado y fecha de creación.
3. El técnico filtra por prioridad, por categoría o por ambas.
4. El producto muestra solo los tickets que cumplen el filtro.
5. El técnico elige un ticket Abierto sin asignar y se lo asigna.
6. El producto registra al técnico como responsable y cambia el estado a **En progreso**.

## Alternatives, failures, and rules

- **A1. Sin tickets pendientes:** el producto muestra un mensaje de cola vacía.
- **A2. Filtro sin resultados:** el producto indica que no hay tickets con ese filtro y permite quitarlo.
- **A3. Ticket ya asignado a otro técnico:** no puede tomarse desde la cola (propuesta del agente, aprobada en la fase 1).
- **A4. Ver la cola del otro grupo:** el técnico puede ver la cola del otro grupo y asignarse esos tickets. El ticket conserva su categoría y su grupo (decisión del estudiante).
- **A5. Ticket mal clasificado:** el técnico puede cambiar la categoría del ticket. Si la nueva categoría pertenece al otro grupo, el ticket pasa a la cola de ese grupo, sin asignar y en estado Abierto (decisión del estudiante). El empleado ve la nueva categoría al consultar su ticket (CU-02), sin aviso aparte (decisión del estudiante, D15).
- **A6. Pasar el ticket a otro técnico (decisión del estudiante, fase 2):** el técnico responsable puede pasar su ticket a otro técnico concreto, de **cualquier grupo**. El nuevo técnico queda como responsable, el ticket sigue **En progreso** y conserva su categoría y su grupo (que siga En progreso lo propuso el agente y el estudiante lo aprobó en la fase 3).
- **Regla R1:** el grupo de un ticket se determina por su categoría, según la tabla de grupos (decisión del estudiante).
- **Regla R2:** al asignarse un ticket, este pasa de Abierto a En progreso (propuesta del agente, aprobada en la fase 1).
- **Regla R3:** el orden por defecto es de mayor a menor prioridad y, dentro de cada prioridad, el más antiguo primero (propuesta del agente, aprobada en la fase 1).
- **Regla R4:** solo el técnico responsable de un ticket puede pasarlo a otro técnico (propuesta del agente, aprobada en la fase 3).

## Observable outcome and acceptance criteria

**Resultado observable:** el ticket tomado muestra al técnico como responsable y el estado En progreso, también en la consulta del empleado (CU-02).

**Criterios de aceptación**
- CA1. Por defecto, la cola muestra solo los tickets Abiertos y En progreso del grupo del técnico.
- CA2. El técnico puede ver la cola del otro grupo y asignarse un ticket de ella.
- CA3. Al filtrar por prioridad o categoría, solo aparecen los tickets que coinciden.
- CA4. Al asignarse un ticket Abierto, este pasa a En progreso con el técnico como responsable.
- CA5. Un ticket ya asignado no puede ser tomado desde la cola por otro técnico.
- CA6. Al cambiar la categoría a una del otro grupo, el ticket aparece en la cola de ese grupo, sin asignar y Abierto.
- CA7. Al pasar un ticket a otro técnico, este queda como responsable y el ticket sigue En progreso.
- CA8. Un técnico que no es responsable del ticket no puede pasarlo a otro.

## Decisions and open questions

**Decisiones del estudiante:** grupos por categoría (Soporte de equipos e Infraestructura); corrección de categoría; cola propia por defecto con opción de ver y tomar los tickets del otro grupo; inicio de sesión (CU-06); (fase 2) el técnico puede pasar un ticket a otro técnico concreto de cualquier grupo; (fase 2, D15) el cambio de categoría se ve al consultar, sin aviso aparte; (fase 3) se aprueban R4 y que el ticket siga En progreso al pasarlo.
**Propuestas del agente:** A3, R2 y R3, aprobadas en la fase 1; R4 y que el ticket siga En progreso al pasarlo, aprobadas en la fase 3.
**Preguntas abiertas:** ninguna (la pregunta sobre avisar el cambio de categoría se resolvió con D15).