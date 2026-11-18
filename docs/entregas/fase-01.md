# TechFix Agenda — Fase 1 · Definición funcional

## 1. Identificación del proyecto

- **Producto:** TechFix Agenda
- **Autor:** Julio Cartagena Izquierdo
- **Cohorte:** [COMPLETAR POR EL ESTUDIANTE]
- **Fecha:** 12 de noviembre de 2026
- **Versión del documento:** 1.0
- **Entrega:** Fase 1 · Definición funcional

## 2. Problema y contexto

- **Situación:** empleados de una empresa u oficina tienen fallas técnicas (computador, software, red o accesos).
- **Cómo se resuelve hoy:** ya existe una herramienta de tickets, pero el Nivel 1 no resuelve y los casos se pierden al escalar a Nivel 2.
- **Observación real (declarada por el estudiante):** "Siempre reportan a nivel uno y no hay ni seguimiento ni ver estados de resolución."
- **Dificultad que persiste:** falta de seguimiento y de visibilidad del estado del caso una vez escalado.
- **Supuestos (no comprobados):** que la falta de visibilidad provoca reportes repetidos y demoras. *Supuesto del agente por validar.*

No se realizaron entrevistas, encuestas ni estudios; la única evidencia es la observación anterior.

## 3. Usuarios y objetivos

| Usuario | Objetivo |
|---|---|
| Empleado | Reportar una falla y conocer su estado sin depender del Nivel 1. |
| Técnico de Nivel 2 | Atender, resolver y agendar la atención de los tickets. |

El Nivel 1 no participa como actor en esta versión. No se incluyen administradores ni inicio de sesión (decisión del estudiante: el empleado se identifica con el código del ticket).

## 4. Descripción general de la solución

TechFix Agenda centraliza los reportes que escalan a Nivel 2 y le da al empleado visibilidad del estado de su caso mediante un código de ticket.

**Recorrido breve de principio a fin:**

1. El empleado reporta la falla y recibe un código (CU-01).
2. El técnico toma el ticket desde la cola y este pasa a En progreso (CU-03).
3. El técnico agenda una visita, si hace falta (CU-05).
4. El técnico resuelve el ticket con una nota (CU-04).
5. El empleado consulta el estado con el código (CU-02).

## 5. Alcance inicial y exclusiones

**Incluido:** CU-01 Reportar una falla, CU-02 Dar seguimiento a mis tickets, CU-03 Atender la cola de tickets, CU-04 Resolver un ticket y CU-05 Agendar una visita.

**Excluido:**

| Exclusión | Justificación | Origen |
|---|---|---|
| Inicio de sesión / cuentas | El empleado se identifica con el código del ticket. | Decisión del estudiante |
| Nivel 1 como actor | Los actores del producto son el empleado y el técnico de Nivel 2; el Nivel 1 no es actor. | Decisión del estudiante |
| Notificaciones por correo | El empleado se entera del estado y de la visita al consultar su ticket (CU-02, CU-05). | Propuesta del agente |
| Reabrir tickets | En esta versión un ticket Resuelto no se reabre (CU-04, R2). | Propuesta del agente |
| Recuperación de código perdido | No se ofrece en esta versión (CU-02, A2). | Propuesta del agente |
| Reportes / estadísticas | No forman parte de ninguno de los cinco casos. | Propuesta del agente |

**Mejoras futuras:** notificaciones, recuperación de código, reapertura de tickets.

## 6. Secciones o pantallas previstas

*Propuesta del agente derivada de los casos de uso; requiere revisión del estudiante.*

| Pantalla | Propósito | Quién la usa | Información | Acciones | Casos |
|---|---|---|---|---|---|
| Inicio | Presenta el servicio y da acceso a reportar una falla o consultar un ticket. | Empleado | Presentación del servicio. | Ir a "Reportar una falla"; ir a "Consultar mi ticket". | CU-01, CU-02 |
| Reportar una falla (formulario) | Registrar una falla técnica y entregar el código del ticket. | Empleado | Nombre del solicitante, título, descripción, prioridad, categoría; confirmación con el código. | Completar y enviar el reporte. | CU-01 |
| Consultar mi ticket | Ver el estado del ticket con su código y aportar información. | Empleado | Título, categoría, prioridad, estado, técnico asignado, nota de resolución, visita agendada y comentarios. | Escribir el código; agregar un comentario si el ticket no está Resuelto. | CU-02 |
| Cola de tickets | Ver los tickets pendientes y tomar uno. | Técnico de Nivel 2 | Código, título, categoría, prioridad, estado, técnico asignado y fecha de creación. | Filtrar por prioridad o categoría; asignarse un ticket Abierto. | CU-03 |
| Detalle del ticket (técnico) | Resolver el ticket y agendar una visita. | Técnico de Nivel 2 | Datos del reporte, comentarios del empleado, estado actual y visita. | Escribir la nota y marcar como Resuelto; agendar o modificar la visita. | CU-04, CU-05 |

## 7. Casos de uso de la versión inicial

> **Estado:** los cinco casos fueron revisados y aprobados explícitamente por el estudiante el 12 de noviembre de 2026 y su estado en AHK es `approved`. Las reglas marcadas como 'propuesta del agente' fueron redactadas por el agente y quedaron aprobadas por el estudiante junto con cada caso.

### Catálogo

| Identificador AHK | Nombre | Actor | Objetivo | Archivo fuente | Estado |
|---|---|---|---|---|---|
| `reportar-una-falla` | CU-01 Reportar una falla | Empleado | Registrar una falla técnica y obtener un código para seguir su estado. | `docs/use-cases/2026-11-13-reportar-una-falla.md` | aprobado |
| `dar-seguimiento-a-mis-tickets` | CU-02 Dar seguimiento a mis tickets | Empleado | Conocer el estado de su ticket y aportar información sin depender del Nivel 1. | `docs/use-cases/2026-11-13-dar-seguimiento-a-mis-tickets.md` | aprobado |
| `atender-la-cola-de-tickets` | CU-03 Atender la cola de tickets | Técnico de Nivel 2 | Saber qué tickets están pendientes y tomar uno para atenderlo. | `docs/use-cases/2026-11-13-atender-la-cola-de-tickets.md` | aprobado |
| `resolver-un-ticket` | CU-04 Resolver un ticket | Técnico de Nivel 2 | Dejar constancia de la solución y comunicar al empleado que su falla fue resuelta. | `docs/use-cases/2026-11-13-resolver-un-ticket.md` | aprobado |
| `agendar-una-visita` | CU-05 Agendar una visita | Técnico de Nivel 2 | Acordar fecha y hora para revisar la falla en persona y que el empleado lo sepa. | `docs/use-cases/2026-11-13-agendar-una-visita.md` | aprobado |

### CU-01 Reportar una falla

**1. Identificador y nombre:** `reportar-una-falla` — CU-01 Reportar una falla.

**2. Actor principal y objetivo:** Empleado de la empresa u oficina. Registrar una falla técnica (computador, software, red o accesos) para que el equipo de Nivel 2 la atienda, y obtener un código para seguir su estado.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el empleado tiene una falla que no se resolvió en Nivel 1 y quiere reportarla.
- Condición previa: el empleado tiene acceso a TechFix Agenda. No necesita cuenta ni inicio de sesión (decisión del estudiante).

**4. Pasos del recorrido principal:**

1. El empleado elige la opción "Reportar una falla".
2. El producto muestra el formulario con estos campos, todos obligatorios: nombre del solicitante, título de la falla, descripción detallada, prioridad (Baja, Media, Alta, Crítica) y categoría (Hardware, Software, Red, Accesos).
3. El empleado completa los campos, elige la prioridad y la categoría, y envía el reporte.
4. El producto comprueba que todos los campos estén completos.
5. El producto registra el ticket con el estado **Abierto**.
6. El producto muestra una confirmación con el **código del ticket** (por ejemplo, TF-0001) y le indica al empleado que lo guarde para consultar el estado.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Campo vacío:** si algún campo obligatorio está vacío o solo tiene espacios, el producto no envía el reporte, señala el campo que falta y conserva lo ya escrito.
- **A2. El empleado abandona el formulario:** no se crea ningún ticket.
- **Regla R1:** la prioridad la elige el empleado al reportar (decisión del estudiante).
- **Regla R2:** todo ticket nuevo nace en estado Abierto. Los estados posibles son Abierto → En progreso → Resuelto (decisión del estudiante).
- **Regla R3:** cada ticket recibe un código único que el empleado usa para consultarlo, sin iniciar sesión (decisión del estudiante).
- Propuestas del agente (aprobadas por el estudiante con el caso): el formato del código, TF-0001, es solo un ejemplo; en A1 se conserva lo ya escrito.

**6. Resultado observable:** el empleado ve una confirmación con el código de su ticket, y el ticket queda Abierto y disponible en la cola del técnico de Nivel 2.

**7. Criterios de aceptación:**

- CA1. Con los cinco campos completos, el reporte se envía y se muestra un código de ticket.
- CA2. Con cualquier campo vacío, el reporte no se envía y se indica qué campo falta.
- CA3. La prioridad solo admite Baja, Media, Alta o Crítica; la categoría, solo Hardware, Software, Red o Accesos.
- CA4. El ticket creado aparece con estado Abierto.
- CA5. Dos reportes distintos reciben códigos distintos.

### CU-02 Dar seguimiento a mis tickets

**1. Identificador y nombre:** `dar-seguimiento-a-mis-tickets` — CU-02 Dar seguimiento a mis tickets.

**2. Actor principal y objetivo:** Empleado. Conocer el estado de su ticket y aportar información adicional sin depender del Nivel 1.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el empleado reportó una falla (CU-01) y quiere saber en qué va o necesita agregar un dato.
- Condición previa: existe un ticket creado con CU-01 y el empleado tiene su código.

**4. Pasos del recorrido principal:**

1. El empleado elige "Consultar mi ticket".
2. El empleado escribe el código del ticket y lo envía.
3. El producto muestra el ticket: título, categoría, prioridad, estado actual (Abierto, En progreso o Resuelto), técnico asignado (si existe), nota de resolución (si existe) y comentarios.
4. Si el ticket no está Resuelto, el empleado puede escribir un comentario y enviarlo.
5. El producto agrega el comentario al ticket, con su fecha, y lo deja visible para el técnico.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Código inexistente o mal escrito:** el producto informa que no encontró ningún ticket con ese código y permite intentarlo de nuevo, sin revelar otros tickets.
- **A2. Código perdido:** el producto no ofrece recuperación en esta versión. El empleado debe reportar de nuevo o contactar a TI por fuera del producto (propuesta del agente).
- **A3. Comentario vacío:** no se envía.
- **A4. Ticket Resuelto:** el ticket se muestra en solo lectura y no admite comentarios (propuesta del agente).
- **Regla R1:** solo quien tiene el código puede ver el ticket (decisión del estudiante: identificación por código).

**6. Resultado observable:** el empleado ve el estado actual de su ticket y, si comenta, su comentario aparece en el ticket.

**7. Criterios de aceptación:**

- CA1. Con un código válido se muestran el estado y los datos del ticket.
- CA2. Con un código inexistente aparece un aviso y no se muestra ningún ticket.
- CA3. Un comentario enviado sobre un ticket no resuelto aparece en el ticket.
- CA4. Un ticket Resuelto no permite agregar comentarios.

### CU-03 Atender la cola de tickets

**1. Identificador y nombre:** `atender-la-cola-de-tickets` — CU-03 Atender la cola de tickets.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Saber qué tickets están pendientes y tomar uno para atenderlo, para que ningún caso quede sin responsable.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico empieza su jornada o termina un caso y busca el siguiente.
- Condición previa: existen tickets creados con CU-01.

**4. Pasos del recorrido principal:**

1. El técnico abre la "Cola de tickets".
2. El producto lista los tickets Abiertos y En progreso, con código, título, categoría, prioridad, estado, técnico asignado y fecha de creación.
3. El técnico filtra por prioridad, por categoría o por ambas.
4. El producto muestra solo los tickets que cumplen el filtro.
5. El técnico elige un ticket Abierto sin asignar y se lo asigna.
6. El producto registra al técnico como responsable y cambia el estado a **En progreso**.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Sin tickets pendientes:** el producto muestra un mensaje de cola vacía.
- **A2. Filtro sin resultados:** el producto indica que no hay tickets con ese filtro y permite quitarlo.
- **A3. Ticket ya asignado a otro técnico:** no puede tomarse de nuevo (propuesta del agente).
- **Regla R1:** al asignarse un ticket, este pasa de Abierto a En progreso (propuesta del agente, basada en los estados decididos).
- **Regla R2:** el orden por defecto es de mayor a menor prioridad, y dentro de cada prioridad, el más antiguo primero (propuesta del agente).

**6. Resultado observable:** el ticket tomado muestra al técnico como responsable y el estado En progreso, también en la consulta del empleado (CU-02).

**7. Criterios de aceptación:**

- CA1. La cola muestra todos los tickets Abiertos y En progreso.
- CA2. Al filtrar por prioridad o categoría solo aparecen los tickets que coinciden.
- CA3. Al asignarse un ticket Abierto, este pasa a En progreso con el técnico como responsable.
- CA4. Un ticket ya asignado no puede ser tomado por otro técnico.

### CU-04 Resolver un ticket

**1. Identificador y nombre:** `resolver-un-ticket` — CU-04 Resolver un ticket.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Dejar constancia de la solución y comunicar al empleado que su falla fue resuelta.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico terminó de atender un ticket que tiene asignado.
- Condición previa: el ticket está En progreso y asignado al técnico (CU-03).

**4. Pasos del recorrido principal:**

1. El técnico abre el ticket desde la cola.
2. El producto muestra el detalle: datos del reporte, comentarios del empleado y estado actual.
3. El técnico escribe la nota de resolución y elige "Marcar como Resuelto".
4. El producto comprueba que la nota no esté vacía.
5. El producto cambia el estado a **Resuelto** y guarda la nota y la fecha de resolución.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Nota vacía:** el producto no permite marcar el ticket como Resuelto y pide la nota.
- **A2. Ticket no asignado al técnico:** el técnico no puede resolverlo (propuesta del agente).
- **Regla R1:** solo se avanza de En progreso a Resuelto; no se puede saltar desde Abierto (propuesta del agente, basada en los estados decididos).
- **Regla R2:** en esta versión un ticket Resuelto no se reabre (propuesta del agente).
- La nota de resolución obligatoria también es una propuesta del agente, aprobada por el estudiante con el caso.

**6. Resultado observable:** el ticket aparece como Resuelto con su nota, y el empleado lo ve así al consultarlo con su código (CU-02).

**7. Criterios de aceptación:**

- CA1. Con nota escrita, el ticket pasa a Resuelto y la nota queda guardada.
- CA2. Sin nota, el ticket no cambia de estado.
- CA3. La consulta del empleado muestra el estado Resuelto y la nota.
- CA4. Un ticket Abierto no puede marcarse directamente como Resuelto.

### CU-05 Agendar una visita

**1. Identificador y nombre:** `agendar-una-visita` — CU-05 Agendar una visita.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Acordar fecha y hora para revisar la falla en persona y que el empleado lo sepa.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico determina que el ticket necesita atención presencial.
- Condición previa: el ticket está En progreso y asignado al técnico (CU-03).

**4. Pasos del recorrido principal:**

1. El técnico abre el ticket y elige "Agendar visita".
2. El técnico indica fecha, hora y lugar, o una nota de ubicación.
3. El producto comprueba que la fecha y la hora sean futuras.
4. El producto guarda la visita en el ticket.
5. El empleado ve la visita agendada al consultar su ticket con el código (CU-02).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Fecha u hora pasada o vacía:** el producto no guarda la visita y lo indica.
- **A2. Cambio de visita:** el técnico puede modificar la fecha y la hora; se muestra la más reciente (propuesta del agente).
- **Regla R1:** un ticket tiene como máximo una visita vigente (propuesta del agente).
- **Restricción:** el producto no envía notificaciones. El empleado se entera de la visita al consultar su ticket (propuesta del agente).

**6. Resultado observable:** el ticket muestra la visita con fecha, hora y lugar, tanto para el técnico como para el empleado.

**7. Criterios de aceptación:**

- CA1. Con una fecha y hora futuras, la visita queda guardada y visible en el ticket.
- CA2. Con una fecha pasada o vacía, la visita no se guarda.
- CA3. La consulta del empleado (CU-02) muestra la visita agendada.

## 8. Decisiones y preguntas pendientes

**Decisiones confirmadas por el estudiante:**

- Usuarios: empleados de una empresa u oficina.
- Situación actual: existe una herramienta de tickets con un escalamiento deficiente a Nivel 2.
- Observación real: "Siempre reportan a nivel uno y no hay ni seguimiento ni ver estados de resolución."
- Actores: empleado y técnico de Nivel 2.
- Se incluyen las 7 acciones identificadas.
- Las acciones se agrupan en 5 casos de uso (CU-01 a CU-05).
- Identificación por código de ticket, sin inicio de sesión.
- La prioridad la elige el empleado.
- Estados: Abierto → En progreso → Resuelto.

**Supuestos por validar:**

| Supuesto | Afecta a |
|---|---|
| Los empleados no exagerarán la prioridad al elegirla. | CU-01, CU-03 |
| La falta de visibilidad provoca reportes repetidos y demoras. | Sección 2 |

**Preguntas abiertas:**

| Pregunta | Casos afectados | ¿Bloquea el cierre del alcance? |
|---|---|---|
| ¿Se pide algún dato de contacto (correo o extensión) al reportar la falla? | CU-01, CU-05 | No bloquea |
| ¿Cómo recupera el empleado un código perdido? | CU-02 | No bloquea |
| ¿Cómo se identifica al técnico si el producto no tiene inicio de sesión? | CU-03, CU-04, CU-05 | **Requiere resolución** antes de la fase 2 |
| ¿Puede reasignarse un ticket? | CU-03 | No bloquea |
| ¿Qué ocurre si el empleado indica que la falla persiste después de resuelta? | CU-04 | No bloquea |
| ¿El empleado puede aceptar o rechazar la visita? | CU-05 | No bloquea |

**Propuestas redactadas por el agente y aprobadas por el estudiante con cada caso (recogidas de los casos):**

| Caso | Propuestas |
|---|---|
| CU-01 | Formato del código TF-0001 (solo un ejemplo); en A1 se conserva lo ya escrito. |
| CU-02 | A2 sin recuperación de código; A4 tickets resueltos en solo lectura. |
| CU-03 | R1 (Abierto pasa a En progreso al asignarse), R2 (orden por prioridad y antigüedad) y A3 (un ticket asignado no puede tomarse de nuevo). |
| CU-04 | Nota de resolución obligatoria, R1 (no saltar de Abierto a Resuelto), R2 (sin reapertura) y A2 (solo el técnico asignado resuelve). |
| CU-05 | A2 (modificar la visita, se muestra la más reciente), R1 (máximo una visita vigente) y que no haya notificaciones. |

## 9. Decisiones propias y uso de IA

> **Sección a redactar por el estudiante con sus propias palabras.** El agente no redacta esta sección.

### Texto del estudiante

Se usó Claude con sus diferentes modelos. El AHK 3.0 me dio error por lo que tuve que hacer el upgrade.

Se tomaron varias decisiones con respecto a los diferentes casos de uso para los tickets. El agente propuso diferentes rutas se las cambió por las que se vieron con mis años de experiencia.

Elegí identificar al empleado con un código de ticket y no con inicio de sesión, porque en mi experiencia los usuarios demoran mucho en iniciar sesión o simplemente prefieren no ingresar.

Guía para redactarla:

- Qué agente usaste y cómo comprobaste AHK (nota: la comprobación devolvió 3.7.0, no 3.0.0; explica por qué decidiste mantener 3.7.0).
- Qué decisiones tomaste y por qué, incluida al menos una exclusión.
- Una propuesta del agente que modificaste o rechazaste (o indica que no ocurrió).
- Un recorrido principal y una alternativa, con tus palabras.
- Qué sigue sin validar y qué ayuda recibiste de la IA.

## 10. Fuentes y comprobaciones de esta fase

**Fuentes:**

| Fuente | Identificador | Ubicación |
|---|---|---|
| CU-01 Reportar una falla | `reportar-una-falla` | `docs/use-cases/2026-11-13-reportar-una-falla.md` |
| CU-02 Dar seguimiento a mis tickets | `dar-seguimiento-a-mis-tickets` | `docs/use-cases/2026-11-13-dar-seguimiento-a-mis-tickets.md` |
| CU-03 Atender la cola de tickets | `atender-la-cola-de-tickets` | `docs/use-cases/2026-11-13-atender-la-cola-de-tickets.md` |
| CU-04 Resolver un ticket | `resolver-un-ticket` | `docs/use-cases/2026-11-13-resolver-un-ticket.md` |
| CU-05 Agendar una visita | `agendar-una-visita` | `docs/use-cases/2026-11-13-agendar-una-visita.md` |
| Proyecto base original (proyecto final M1) | — | En el computador del estudiante |
| Este documento | — | `docs/entregas/fase-01.md` |

**Comprobaciones:**

| Comprobación | Resultado | Límite |
|---|---|---|
| `ahk --version` | 3.7.0 | El enunciado pide 3.0.0. La comprobación de salud de 3.0.0 falló en Windows (un error de comillas al llamar a `health.bat`), por lo que el estudiante decidió actualizar a 3.7.0. |
| Apertura de la aplicación en el navegador en `http://localhost:5173` (12/11/2026) | Cargó. | Ya no era la plantilla original: incluía funcionalidades implementadas (autorizadas por el docente, según el estudiante). |
| `ahk doctor` | lib 3.7.0 al día; 5 agentes correctos; skills correctas después de `ahk build`. | — |
| `specs.list` (llamada MCP real) | Devolvió una lista vacía antes de crear los casos. | — |
| `specs.validate` | Válido, sin errores, después de crear los 5 casos. | Comprueba formato y relaciones, no si los casos son adecuados. |
| `ahk health` con `pnpm build` | 3.0.0 falló (error de comillas); 3.7.0 pasó. | Comprueba la compilación, no funcionalidades futuras. |
| `specs.transition` a `approved` + `specs.validate` tras la aprobación | 5 casos en estado approved; validación sin errores | AHK comprueba formato y relaciones, no la conveniencia de los casos |
| Lectura final del documento | [PENDIENTE: la realiza el estudiante] | — |
