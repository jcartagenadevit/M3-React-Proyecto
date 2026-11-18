---
slug: "reporte-y-seguimiento-del-empleado"
title: "ES-01 Reporte y seguimiento del empleado"
description: "Especificación funcional del proceso con el que el empleado, sin cuenta, reporta una falla y sigue su ticket por código o por correo."
spec_kind: spec
status: approved
created_at: "2026-11-13T05:12:06.628Z"
last_updated: "2026-11-14T10:46:50.382Z"
source_use_cases:
  - reportar-una-falla
  - dar-seguimiento-a-mis-tickets
---
## Upstream use cases and scope

**Casos fuente (aprobados):** CU-01 Reportar una falla (`reportar-una-falla`) y CU-02 Dar seguimiento a mis tickets (`dar-seguimiento-a-mis-tickets`).

**Actor:** Empleado de la empresa u oficina, sin cuenta en el producto.

**Proceso que cubre:** desde que el empleado reporta una falla hasta que consulta su ticket, con código o con correo, y aporta comentarios mientras el ticket no está resuelto.

**Alcance**
- Reporte de una falla con seis datos obligatorios.
- Asignación de un código único y dirección del ticket al grupo de su categoría.
- Consulta del ticket por código, o por correo si se perdió el código.
- Comentarios del empleado sobre tickets no resueltos.

## Rules, exclusions, and acceptance criteria

**Datos del reporte (RF-01)**
| Dato | Obligatorio | Valores o condición |
|---|---|---|
| Nombre del solicitante | Sí | Texto no vacío |
| Correo electrónico corporativo | Sí | Formato de correo electrónico |
| Título de la falla | Sí | Texto no vacío |
| Descripción detallada | Sí | Texto no vacío |
| Prioridad | Sí | Baja, Media, Alta o Crítica; la elige el empleado |
| Categoría | Sí | Hardware, Software, Red o Accesos |

Un campo que solo contiene espacios cuenta como vacío. (Fuente: CU-01.)

**Reglas del proceso**
- **RN-01 Creación:** un reporte válido crea un ticket en estado **Abierto**. (CU-01)
- **RN-02 Código:** cada ticket recibe un código único, distinto del de cualquier otro ticket. El formato TF-0001 es un ejemplo, no una decisión cerrada. (CU-01)
- **RN-03 Dirección por categoría:** el ticket entra en la cola del grupo que atiende su categoría. Hardware y Software van a Soporte de equipos; Red y Accesos, a Infraestructura. (CU-01, CU-03)
- **RN-04 Consulta:** un ticket se consulta con su código, o con el correo corporativo con el que se reportó. Con el correo se listan solo los tickets reportados con ese correo. (CU-02)
- **RN-05 Información visible al empleado:** título, categoría, prioridad, estado, técnico asignado, visita agendada, nota de resolución y comentarios, cada uno solo si existe. (CU-02)
- **RN-06 Comentarios:** el empleado puede comentar mientras el ticket no está Resuelto. No se admiten comentarios vacíos. Un ticket Resuelto es de solo lectura. (CU-02)
- **RN-07 Sin cuenta:** el empleado nunca inicia sesión. (CU-01, CU-02, CU-06)
- **RN-08 Ticket enviado no modificable por el empleado:** una vez enviado, el empleado no puede editar ni cancelar su ticket; solo puede agregar comentarios (RN-06). (Decisión del estudiante D12)

**Exclusiones**
- Inicio de sesión para empleados.
- Envío de correos o notificaciones al empleado. El correo solo sirve como dato de contacto y para buscar tickets.
- Edición o cancelación de un ticket por el empleado después de enviarlo (decisión del estudiante D12).
- Reapertura de tickets resueltos.

**Criterios de aceptación**
- CA-01. Con los seis datos válidos se crea un ticket Abierto y se muestra su código.
- CA-02. Con cualquier dato vacío o un correo con formato inválido no se crea el ticket y se señala el campo.
- CA-03. Dos tickets nunca comparten código.
- CA-04. Un ticket de categoría Red aparece en la cola de Infraestructura, y uno de Software, en la de Soporte de equipos.
- CA-05. Con un código válido se muestra el ticket; con uno inexistente aparece un aviso y no se muestra ningún ticket.
- CA-06. Con un correo se listan solo los tickets reportados con ese correo; si no tiene tickets, aparece un aviso.
- CA-07. Un comentario sobre un ticket no resuelto queda visible para el técnico. Sobre un ticket Resuelto no se puede comentar.
- CA-08. Al consultar su ticket, el empleado no tiene opción de editarlo ni cancelarlo.

## Decisions and open questions

**Decisiones del estudiante:** empleado sin cuenta; prioridad elegida por el empleado; estados Abierto → En progreso → Resuelto; correo corporativo obligatorio (D9, D10); búsqueda por correo si se pierde el código, aceptando el riesgo de privacidad (D11); dos grupos por categoría (D1, D2); el empleado no edita ni cancela tickets enviados (D12).

**Riesgo aceptado:** quien conozca el correo corporativo de otra persona puede ver sus tickets.

**Supuestos por validar:** los empleados no exagerarán la prioridad.

**Preguntas abiertas**
- ¿Hay que comprobar que el correo pertenezca al dominio de la empresa, o basta con el formato? Afecta a RF-01 y RN-04. No bloquea.