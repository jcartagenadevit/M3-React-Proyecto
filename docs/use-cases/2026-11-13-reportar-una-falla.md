---
slug: "reportar-una-falla"
title: "CU-01 Reportar una falla"
description: "El empleado reporta una falla técnica, sin iniciar sesión, y recibe un código para dar seguimiento a su ticket."
spec_kind: use-case
status: approved
created_at: "2026-11-13T03:49:41.241Z"
last_updated: "2026-11-13T05:10:42.542Z"
---
## Actor, goal, and trigger

- **Actor principal:** Empleado de la empresa u oficina.
- **Objetivo:** Registrar una falla técnica (computador, software, red o accesos) para que el equipo de Nivel 2 la atienda, y obtener un código para seguir su estado.
- **Situación que lo inicia:** El empleado tiene una falla que no se resolvió en Nivel 1 y quiere reportarla.

## Preconditions and main flow

**Condiciones previas**
- El empleado tiene acceso a TechFix Agenda. No necesita cuenta ni inicio de sesión (decisión del estudiante).

**Recorrido principal**
1. El empleado elige la opción "Reportar una falla".
2. El producto muestra el formulario con estos campos, todos obligatorios: nombre del solicitante, **correo electrónico corporativo**, título de la falla, descripción detallada, prioridad (Baja, Media, Alta, Crítica) y categoría (Hardware, Software, Red, Accesos).
3. El empleado completa los campos, elige la prioridad y la categoría, y envía el reporte.
4. El producto comprueba que todos los campos estén completos y que el correo tenga formato de correo electrónico.
5. El producto registra el ticket con el estado **Abierto** y lo dirige al grupo que corresponde a su categoría (CU-03).
6. El producto muestra una confirmación con el **código del ticket** (por ejemplo, TF-0001) y le indica al empleado que lo guarde para consultar el estado.

## Alternatives, failures, and rules

- **A1. Campo vacío:** si algún campo obligatorio está vacío o solo tiene espacios, el producto no envía el reporte, señala el campo que falta y conserva lo ya escrito (propuesta del agente, aprobada en la fase 1).
- **A2. El empleado abandona el formulario:** no se crea ningún ticket.
- **A3. Correo con formato inválido:** el producto no envía el reporte y señala el campo de correo (revisión de la fase 2).
- **Regla R1:** la prioridad la elige el empleado al reportar (decisión del estudiante).
- **Regla R2:** todo ticket nuevo nace en estado Abierto. Los estados posibles son Abierto → En progreso → Resuelto (decisión del estudiante).
- **Regla R3:** cada ticket recibe un código único que el empleado usa para consultarlo sin iniciar sesión (decisión del estudiante). El formato TF-0001 es un ejemplo (propuesta del agente, aprobada en la fase 1).
- **Regla R4:** el correo electrónico corporativo es obligatorio y es el dato de contacto del empleado para el técnico, por ejemplo para agendar una visita (CU-05) (decisión del estudiante, fase 2).

## Observable outcome and acceptance criteria

**Resultado observable:** el empleado ve una confirmación con el código de su ticket, y el ticket queda Abierto en la cola del grupo que corresponde a su categoría.

**Criterios de aceptación**
- CA1. Con los seis campos completos y un correo válido, el reporte se envía y se muestra un código de ticket.
- CA2. Con cualquier campo vacío, el reporte no se envía y se indica qué campo falta.
- CA3. La prioridad solo admite Baja, Media, Alta o Crítica; la categoría, solo Hardware, Software, Red o Accesos; el correo debe tener formato de correo electrónico.
- CA4. El ticket creado aparece con estado Abierto, en la cola del grupo de su categoría.
- CA5. Dos reportes distintos reciben códigos distintos.

## Decisions and open questions

**Decisiones confirmadas por el estudiante**
- Actores del producto: empleado y técnico de Nivel 2. El Nivel 1 no es actor.
- El empleado no inicia sesión y se identifica con el código del ticket.
- La prioridad la elige el empleado.
- Estados: Abierto → En progreso → Resuelto.
- (Fase 2) El correo electrónico corporativo es un dato de contacto obligatorio.

**Supuestos por validar**
- Los empleados no exagerarán la prioridad al elegirla.

**Preguntas abiertas**
- ¿Se debe comprobar que el correo pertenezca al dominio de la empresa, o basta con que tenga formato de correo?