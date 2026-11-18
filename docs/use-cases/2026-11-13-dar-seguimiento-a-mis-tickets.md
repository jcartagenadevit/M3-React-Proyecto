---
slug: "dar-seguimiento-a-mis-tickets"
title: "CU-02 Dar seguimiento a mis tickets"
description: "El empleado consulta el estado de su ticket con el código recibido y puede agregar un comentario mientras el ticket no esté resuelto."
spec_kind: use-case
status: approved
created_at: "2026-11-13T04:00:07.182Z"
last_updated: "2026-11-14T10:36:58.517Z"
---
## Actor, goal, and trigger

- **Actor principal:** Empleado.
- **Objetivo:** Conocer el estado de su ticket y aportar información adicional sin depender del Nivel 1.
- **Situación que lo inicia:** El empleado reportó una falla (CU-01) y quiere saber en qué va o necesita agregar un dato.

## Preconditions and main flow

**Condiciones previas**
- Existe un ticket creado con CU-01. El empleado tiene su código o recuerda el correo corporativo con el que reportó.

**Recorrido principal (con código)**
1. El empleado elige "Consultar mi ticket".
2. El empleado escribe el código del ticket y lo envía.
3. El producto muestra el ticket: título, categoría, prioridad, estado actual (Abierto, En progreso o Resuelto), técnico asignado (si existe), visita agendada (si existe), nota de resolución (si existe) y comentarios.
4. Si el ticket no está Resuelto, el empleado puede escribir un comentario y enviarlo.
5. El producto agrega el comentario al ticket, con su fecha, y lo deja visible para el técnico.

## Alternatives, failures, and rules

- **A1. Código inexistente o mal escrito:** el producto informa que no encontró ningún ticket con ese código y permite intentarlo de nuevo, sin revelar otros tickets.
- **A2. Código perdido, búsqueda por correo (decisión del estudiante, fase 2):** el empleado escribe su correo corporativo; el producto lista los tickets reportados con ese correo (código, título, estado y fecha) y el empleado elige uno para ver su detalle (paso 3). El contenido de la lista lo propuso el agente y el estudiante lo aprobó en la fase 3.
- **A3. Correo sin tickets:** el producto informa que no hay tickets asociados a ese correo.
- **A4. Comentario vacío:** no se envía.
- **A5. Ticket Resuelto:** el ticket se muestra en solo lectura y no admite comentarios (propuesta del agente, aprobada en la fase 1).
- **Regla R1:** un ticket se puede consultar con su código o con el correo corporativo con el que se reportó (decisión del estudiante).
- **Riesgo aceptado (decisión del estudiante, fase 2):** quien conozca el correo corporativo de otra persona podría ver sus tickets. El estudiante lo aceptó frente a enviar correos (excluido en la fase 1) o no ofrecer recuperación.

## Observable outcome and acceptance criteria

**Resultado observable:** el empleado ve el estado actual de su ticket, encontrado por código o por correo, y si comenta, su comentario aparece en el ticket.

**Criterios de aceptación**
- CA1. Con un código válido se muestran el estado y los datos del ticket.
- CA2. Con un código inexistente aparece un aviso y no se muestra ningún ticket.
- CA3. Con un correo que tiene tickets, se listan solo los tickets reportados con ese correo.
- CA4. Con un correo sin tickets, aparece un aviso y no se lista ninguno.
- CA5. Un comentario enviado sobre un ticket no resuelto aparece en el ticket.
- CA6. Un ticket Resuelto no permite agregar comentarios.

## Decisions and open questions

**Decisiones del estudiante:** identificación por código, sin inicio de sesión; consultar estado y agregar comentario; estados Abierto → En progreso → Resuelto; (fase 2) si se pierde el código, se buscan los tickets por correo, aceptando el riesgo descrito; (fase 3) la lista de A2 muestra código, título, estado y fecha.
**Propuestas del agente:** A5, aprobada en la fase 1; contenido de la lista de A2, aprobado en la fase 3.
**Preguntas abiertas:** ninguna.