---
slug: "resolver-un-ticket"
title: "CU-04 Resolver un ticket"
description: "El técnico de Nivel 2 actualiza el estado de un ticket asignado y registra una nota de resolución."
spec_kind: use-case
status: approved
created_at: "2026-11-13T04:00:07.362Z"
last_updated: "2026-11-14T10:40:00.448Z"
---
## Actor, goal, and trigger

- **Actor principal:** Técnico de Nivel 2.
- **Objetivo:** Dejar constancia de la solución y comunicar al empleado que su falla fue resuelta.
- **Situación que lo inicia:** El técnico terminó de atender un ticket que tiene asignado.

## Preconditions and main flow

**Condiciones previas**
- El técnico inició sesión (CU-06) (revisión de la fase 2, decisión del estudiante).
- El ticket está En progreso y asignado al técnico (CU-03).

**Recorrido principal**
1. El técnico abre el ticket desde la cola.
2. El producto muestra el detalle: datos del reporte, comentarios del empleado y estado actual.
3. El técnico escribe la nota de resolución y elige "Marcar como Resuelto".
4. El producto comprueba que la nota no esté vacía.
5. El producto cambia el estado a **Resuelto** y guarda la nota y la fecha de resolución.

## Alternatives, failures, and rules

- **A1. Nota vacía:** el producto no permite marcar el ticket como Resuelto y pide la nota.
- **A2. Ticket no asignado al técnico:** el técnico no puede resolverlo (propuesta del agente, aprobada en la fase 1).
- **A3. La falla persiste después de resuelta:** el ticket no se reabre; el empleado reporta una falla nueva con CU-01 (decisión del estudiante, D16).
- **Regla R1:** solo se avanza de En progreso a Resuelto; no se puede saltar desde Abierto (propuesta del agente, aprobada en la fase 1).
- **Regla R2:** en esta versión un ticket Resuelto no se reabre (propuesta del agente, aprobada en la fase 1; confirmada por el estudiante en D16).

## Observable outcome and acceptance criteria

**Resultado observable:** el ticket aparece como Resuelto con su nota, y el empleado lo ve así al consultarlo con su código o por correo (CU-02).

**Criterios de aceptación**
- CA1. Con nota escrita, el ticket pasa a Resuelto y la nota queda guardada.
- CA2. Sin nota, el ticket no cambia de estado.
- CA3. La consulta del empleado muestra el estado Resuelto y la nota.
- CA4. Un ticket Abierto no puede marcarse directamente como Resuelto.
- CA5. Sin sesión iniciada no se puede resolver un ticket.

## Decisions and open questions

**Decisiones del estudiante:** el técnico cambia el estado y escribe una nota de resolución; estados Abierto → En progreso → Resuelto; en la fase 2, el técnico debe haber iniciado sesión; (fase 2, D16) sin reapertura: si la falla persiste, se reporta una falla nueva.
**Propuestas del agente:** nota obligatoria, R1, R2 y A2, aprobadas en la fase 1.
**Preguntas abiertas:** ninguna (la pregunta sobre una falla que persiste después de resuelta se resolvió con D16).