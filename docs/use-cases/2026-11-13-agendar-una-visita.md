---
slug: "agendar-una-visita"
title: "CU-05 Agendar una visita"
description: "El técnico de Nivel 2 agenda una visita o cita para atender en persona la falla de un ticket asignado."
spec_kind: use-case
status: approved
created_at: "2026-11-13T04:00:07.410Z"
last_updated: "2026-11-14T10:41:29.292Z"
---
## Actor, goal, and trigger

- **Actor principal:** Técnico de Nivel 2.
- **Objetivo:** Acordar fecha y hora para revisar la falla en persona y que el empleado lo sepa.
- **Situación que lo inicia:** El técnico determina que el ticket necesita atención presencial.

## Preconditions and main flow

**Condiciones previas**
- El técnico inició sesión (CU-06) (revisión de la fase 2, decisión del estudiante).
- El ticket está En progreso y asignado al técnico (CU-03).

**Recorrido principal**
1. El técnico abre el ticket y elige "Agendar visita".
2. El técnico indica fecha, hora y lugar, o una nota de ubicación.
3. El producto comprueba que la fecha y la hora sean futuras.
4. El producto guarda la visita en el ticket.
5. El empleado ve la visita agendada al consultar su ticket con su código o por correo (CU-02).

## Alternatives, failures, and rules

- **A1. Fecha u hora pasada o vacía:** el producto no guarda la visita y lo indica.
- **A2. Cambio de visita:** el técnico puede modificar la fecha y la hora; se muestra la más reciente (propuesta del agente, aprobada en la fase 1).
- **A3. La visita no le conviene al empleado:** el empleado no acepta ni rechaza la visita; si no le conviene, lo indica en un comentario (CU-02) y el técnico la modifica (A2) (decisión del estudiante, D17).
- **Regla R1:** un ticket tiene como máximo una visita vigente (propuesta del agente, aprobada en la fase 1).
- **Restricción:** el producto no envía notificaciones; el empleado se entera de la visita al consultar su ticket (propuesta del agente, aprobada en la fase 1).

## Observable outcome and acceptance criteria

**Resultado observable:** el ticket muestra la visita con fecha, hora y lugar, tanto para el técnico como para el empleado.

**Criterios de aceptación**
- CA1. Con una fecha y hora futuras, la visita queda guardada y visible en el ticket.
- CA2. Con una fecha pasada o vacía, la visita no se guarda.
- CA3. La consulta del empleado (CU-02) muestra la visita agendada.
- CA4. Sin sesión iniciada no se puede agendar una visita.

## Decisions and open questions

**Decisiones del estudiante:** el técnico puede agendar una visita o cita con el empleado; en la fase 2, el técnico debe haber iniciado sesión; (fase 2, D9–D10) el correo corporativo es obligatorio en CU-01 y es el dato de contacto del empleado; (fase 2, D17) el empleado no acepta ni rechaza la visita, la objeta por comentario.
**Propuestas del agente:** A2, R1 y que no haya notificaciones, aprobadas en la fase 1.
**Preguntas abiertas:** ninguna (el dato de contacto se resolvió con D9–D10 y la aceptación de la visita con D17).