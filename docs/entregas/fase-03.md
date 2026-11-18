# TechFix Agenda — Fase 3 · Diseño técnico

## 1. Identificación del proyecto

- **Producto:** TechFix Agenda
- **Autor:** Julio Cartagena Izquierdo
- **Cohorte:** IV
- **Fecha:** 14 de noviembre de 2026
- **Versión del documento:** 3.0
- **Entrega:** Fase 3 · Diseño técnico

> Las versiones anteriores se conservan sin cambios: fase 1 (versión 1.0) en `docs/entregas/fase-01.md` y fase 2 (versión 2.0) en `docs/entregas/fase-02.md`. Este documento es acumulativo: integra la definición funcional y las reglas de las fases 1 y 2, con las correcciones aprobadas el 14/11/2026 (secciones 1 a 20), y agrega el diseño técnico y el plan de construcción (secciones 21 a 30). **Es un documento de diseño: nada de lo descrito en las secciones 21 a 30 está implementado.**

## 2. Problema y contexto

- **Situación:** empleados de una empresa u oficina tienen fallas técnicas (computador, software, red o accesos).
- **Cómo se resuelve hoy:** ya existe una herramienta de tickets, pero el Nivel 1 no resuelve y los casos se pierden al escalar a Nivel 2.
- **Observación real (declarada por el estudiante):** "Siempre reportan a nivel uno y no hay ni seguimiento ni ver estados de resolución."
- **Dificultad que persiste:** falta de seguimiento y de visibilidad del estado del caso una vez escalado.
- **Supuestos (no comprobados):** que la falta de visibilidad provoca reportes repetidos y demoras. *Supuesto del agente por validar.*

No se realizaron entrevistas, encuestas ni estudios; la única evidencia es la observación anterior.

**Corrección de la fase 2:** en la fase 1 los tickets llegaban a una única cola de Nivel 2. Ahora cada ticket se dirige al **grupo** de Nivel 2 que atiende su categoría y, dentro del grupo, un técnico se lo asigna (D1, D2). Explicación del estudiante, con sus palabras (docs/proceso.md): "El empleado ve una página que no le pide inicio de sesión y puede reportar su problema clasificándolo dependiendo del problema y criticidad. El ticket queda ingresado con un número de referencia o ticket a la espera de ser asignado al departamento correspondiente."

## 3. Usuarios y objetivos

| Usuario | Cuenta | Objetivo |
|---|---|---|
| Empleado | Sin cuenta; nunca inicia sesión (RN-07). | Reportar una falla y conocer su estado sin depender del Nivel 1. |
| Técnico de Nivel 2 | Con cuenta; pertenece a un grupo (Soporte de equipos o Infraestructura). | Atender, traspasar, agendar y resolver los tickets, sobre todo los de su grupo. |

**Dependencia externa (no es actor):** el **área de TI** crea las cuentas de los técnicos, les asigna su grupo y gestiona los cambios de grupo **fuera del producto** (D7). TechFix Agenda solo usa esas cuentas y grupos.

El Nivel 1 no participa como actor en esta versión. No hay administradores ni coordinador.

**Cambio respecto de la fase 1:** en la fase 1 no había inicio de sesión para nadie. En la fase 2 el estudiante decidió que **los técnicos inician sesión** y los empleados siguen sin cuenta (D6). Efecto en el alcance: se agregó el caso CU-06 Ingresar como técnico; las acciones de CU-03, CU-04 y CU-05 ahora requieren sesión iniciada; y la exclusión "inicio de sesión" pasó a ser "inicio de sesión para empleados".

## 4. Descripción general de la solución

TechFix Agenda centraliza los reportes que escalan a Nivel 2, los dirige al grupo técnico que corresponde a su categoría y le da al empleado visibilidad del estado de su caso mediante un código de ticket o su correo corporativo.

**Recorrido de principio a fin (coherente con ES-01 y ES-02):**

1. El empleado, sin iniciar sesión, reporta la falla con seis datos obligatorios, entre ellos su correo corporativo (CU-01).
2. El producto crea el ticket en estado Abierto, le asigna un código único y lo muestra al empleado (RN-01, RN-02).
3. El ticket entra en la cola del grupo que atiende su categoría: Hardware y Software → Soporte de equipos; Red y Accesos → Infraestructura (RN-03).
4. El técnico inicia sesión y ve la cola de su grupo; también puede ver la del otro grupo (CU-06, CU-03).
5. El técnico toma un ticket Abierto sin asignar y este pasa a En progreso con él como responsable (RN-13). Si está mal clasificado, puede corregir la categoría (RN-14); si conviene, el responsable lo traspasa a otro técnico (RN-15).
6. Si hace falta atención presencial, el técnico agenda una visita con fecha y hora futuras (CU-05, RN-16).
7. El técnico responsable resuelve el ticket con una nota de resolución (CU-04, RN-17).
8. En cualquier momento, el empleado consulta su ticket por código o, si lo perdió, por correo; ve estado, técnico, visita y nota, y puede comentar mientras el ticket no esté Resuelto (CU-02, RN-04 a RN-06).

## 5. Alcance inicial y exclusiones

**Incluido:** CU-01 Reportar una falla, CU-02 Dar seguimiento a mis tickets, CU-03 Atender la cola de tickets, CU-04 Resolver un ticket, CU-05 Agendar una visita y CU-06 Ingresar como técnico.

**Excluido:**

| Exclusión | Justificación | Origen |
|---|---|---|
| Inicio de sesión para empleados | El empleado se identifica con el código del ticket o su correo (RN-07). Reemplaza la exclusión "inicio de sesión" de la fase 1. | Decisión del estudiante (fase 1; D6) |
| Nivel 1 como actor | Los actores son el empleado y el técnico de Nivel 2. | Decisión del estudiante |
| Envío de correos o notificaciones al empleado | El correo solo sirve como dato de contacto y para buscar tickets; el empleado se entera al consultar. | ES-01, ES-02 (propuesta del agente aprobada en la fase 1) |
| Edición o cancelación del ticket por el empleado después de enviarlo | Solo puede agregar comentarios (RN-08). | Decisión del estudiante D12 |
| Reapertura de tickets resueltos | Si la falla persiste, se reporta una falla nueva (RN-18). | ES-01, ES-02; D16 |
| Creación de cuentas, recuperación de contraseñas y gestión de grupos dentro del producto | Lo hace el área de TI fuera del producto. | Decisión del estudiante D7 |
| Confirmación o rechazo de visitas por el empleado | Si la visita no le conviene, lo dice en un comentario (RN-16). | Decisión del estudiante D17 |
| Coordinador o reparto automático de tickets | Opción descartada en D1. | ES-02 (D1) |
| Reportes / estadísticas | No forman parte de ninguno de los casos. | Propuesta del agente (fase 1) |

**Mejoras futuras:** notificaciones. *(De la lista de la fase 1 se quitaron "recuperación de código", ya decidida como búsqueda por correo en D11, y "reapertura de tickets", descartada en D16.)*

**Fase 3:** el alcance funcional no cambia. Las decisiones técnicas D19–D48 no agregan capacidades ni exclusiones, y las correcciones de D26 incorporan a los casos decisiones ya tomadas en la fase 2 (sección 20).

## 6. Secciones o pantallas previstas

*Propuesta del agente derivada de los casos de uso aprobados; no fue aprobada por separado por el estudiante.*

| Pantalla | Propósito | Quién la usa | Información | Acciones | Casos |
|---|---|---|---|---|---|
| Inicio | Presenta el servicio y da acceso a reportar, consultar o ingresar como técnico. | Empleado, técnico | Presentación del servicio. | Ir a "Reportar una falla"; ir a "Consultar mi ticket"; ir a "Ingreso de técnicos". | CU-01, CU-02, CU-06 |
| Reportar una falla (formulario) | Registrar una falla y entregar el código. | Empleado | Nombre, correo corporativo, título, descripción, prioridad, categoría; confirmación con el código. | Completar y enviar el reporte. | CU-01 |
| Consultar mi ticket | Encontrar el ticket por código o por correo, ver su estado y comentar. | Empleado | Por correo: lista con código, título, estado y fecha. Detalle: título, categoría, prioridad, estado, técnico asignado, visita, nota de resolución y comentarios. | Escribir el código o el correo; elegir un ticket de la lista; comentar si no está Resuelto. | CU-02 |
| Ingreso de técnicos | Iniciar sesión. | Técnico de Nivel 2 | Usuario y contraseña. | Ingresar; cerrar sesión. | CU-06 |
| Cola de tickets | Ver los tickets de su grupo y del otro grupo y tomar uno. | Técnico de Nivel 2 | Código, título, categoría, prioridad, estado, técnico asignado y fecha de creación. | Filtrar por prioridad o categoría; cambiar a la cola del otro grupo; asignarse un ticket Abierto sin asignar. | CU-03 |
| Detalle del ticket (técnico) | Atender el ticket. | Técnico de Nivel 2 | Datos del reporte (incluido el correo), comentarios, estado, responsable y visita. | Cambiar la categoría; traspasar a otro técnico; agendar o modificar la visita; escribir la nota y marcar como Resuelto. | CU-03, CU-04, CU-05 |

**Vínculo con el diseño técnico (fase 3):** estas pantallas se agrupan en tres secciones con ruta propia (D20): Inicio en `/`; "Reportar una falla" y "Consultar mi ticket" en `/empleado`; "Ingreso de técnicos", "Cola de tickets" y "Detalle del ticket (técnico)" en `/tecnico`. Dentro de cada sección las vistas cambian con estado local, no con la URL. La interfaz se mantiene en inglés (D29); las equivalencias de nombres están en la sección 21. Rutas y componentes: secciones 22 y 23.

## 7. Casos de uso de la versión inicial

> **Estado:** los seis casos están aprobados explícitamente por el estudiante y su estado en AHK es `approved` (comprobado con `specs.list` el 14/11/2026). CU-01 no cambió desde la fase 2. CU-02, CU-03, CU-04, CU-05 y CU-06 se corrigieron el 14/11/2026 (decisión D26: incorporar decisiones ya tomadas y aprobar propuestas que estaban pendientes) y volvieron a aprobarse. Las fichas siguientes reproducen el contenido vigente de cada caso, con las marcas "decisión del estudiante" y "propuesta del agente" tal como figuran en ellos.

### Catálogo

| Identificador AHK | Nombre | Actor | Objetivo | Archivo fuente | Estado |
|---|---|---|---|---|---|
| `reportar-una-falla` | CU-01 Reportar una falla | Empleado | Registrar una falla y obtener un código para seguir su estado. | `docs/use-cases/2026-11-13-reportar-una-falla.md` | aprobado |
| `dar-seguimiento-a-mis-tickets` | CU-02 Dar seguimiento a mis tickets | Empleado | Conocer el estado de su ticket y aportar información sin depender del Nivel 1. | `docs/use-cases/2026-11-13-dar-seguimiento-a-mis-tickets.md` | aprobado |
| `atender-la-cola-de-tickets` | CU-03 Atender la cola de tickets | Técnico de Nivel 2 | Saber qué tickets están pendientes, sobre todo los de su grupo, y tomar uno. | `docs/use-cases/2026-11-13-atender-la-cola-de-tickets.md` | aprobado |
| `resolver-un-ticket` | CU-04 Resolver un ticket | Técnico de Nivel 2 | Dejar constancia de la solución y comunicarla al empleado. | `docs/use-cases/2026-11-13-resolver-un-ticket.md` | aprobado |
| `agendar-una-visita` | CU-05 Agendar una visita | Técnico de Nivel 2 | Acordar fecha y hora para revisar la falla en persona y que el empleado lo sepa. | `docs/use-cases/2026-11-13-agendar-una-visita.md` | aprobado |
| `ingresar-como-tecnico` | CU-06 Ingresar como técnico | Técnico de Nivel 2 | Identificarse para que el producto sepa quién es y a qué grupo pertenece. | `docs/use-cases/2026-11-13-ingresar-como-tecnico.md` | aprobado |

### CU-01 Reportar una falla

**1. Identificador y nombre:** `reportar-una-falla` — CU-01 Reportar una falla.

**2. Actor principal y objetivo:** Empleado de la empresa u oficina. Registrar una falla técnica (computador, software, red o accesos) para que el equipo de Nivel 2 la atienda, y obtener un código para seguir su estado.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el empleado tiene una falla que no se resolvió en Nivel 1 y quiere reportarla.
- Condición previa: el empleado tiene acceso a TechFix Agenda. No necesita cuenta ni inicio de sesión (decisión del estudiante).

**4. Pasos del recorrido principal:**

1. El empleado elige la opción "Reportar una falla".
2. El producto muestra el formulario con estos campos, todos obligatorios: nombre del solicitante, **correo electrónico corporativo**, título de la falla, descripción detallada, prioridad (Baja, Media, Alta, Crítica) y categoría (Hardware, Software, Red, Accesos).
3. El empleado completa los campos, elige la prioridad y la categoría, y envía el reporte.
4. El producto comprueba que todos los campos estén completos y que el correo tenga formato de correo electrónico.
5. El producto registra el ticket con el estado **Abierto** y lo dirige al grupo que corresponde a su categoría (CU-03).
6. El producto muestra una confirmación con el **código del ticket** (por ejemplo, TF-0001) y le indica al empleado que lo guarde para consultar el estado.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Campo vacío:** si algún campo obligatorio está vacío o solo tiene espacios, el producto no envía el reporte, señala el campo que falta y conserva lo ya escrito (propuesta del agente, aprobada en la fase 1).
- **A2. El empleado abandona el formulario:** no se crea ningún ticket.
- **A3. Correo con formato inválido:** el producto no envía el reporte y señala el campo de correo (revisión de la fase 2).
- **R1:** la prioridad la elige el empleado al reportar (decisión del estudiante).
- **R2:** todo ticket nuevo nace en estado Abierto. Los estados posibles son Abierto → En progreso → Resuelto (decisión del estudiante).
- **R3:** cada ticket recibe un código único que el empleado usa para consultarlo sin iniciar sesión (decisión del estudiante). El formato TF-0001 es un ejemplo (propuesta del agente, aprobada en la fase 1).
- **R4:** el correo electrónico corporativo es obligatorio y es el dato de contacto del empleado para el técnico, por ejemplo para agendar una visita (CU-05) (decisión del estudiante, fase 2).

**6. Resultado observable:** el empleado ve una confirmación con el código de su ticket, y el ticket queda Abierto en la cola del grupo que corresponde a su categoría.

**7. Criterios de aceptación:** CA1. Con los seis campos completos y un correo válido, el reporte se envía y se muestra un código de ticket. CA2. Con cualquier campo vacío, el reporte no se envía y se indica qué campo falta. CA3. La prioridad solo admite Baja, Media, Alta o Crítica; la categoría, solo Hardware, Software, Red o Accesos; el correo debe tener formato de correo electrónico. CA4. El ticket creado aparece con estado Abierto, en la cola del grupo de su categoría. CA5. Dos reportes distintos reciben códigos distintos.

**Supuesto por validar:** los empleados no exagerarán la prioridad al elegirla. **Pregunta abierta:** ¿se debe comprobar que el correo pertenezca al dominio de la empresa, o basta con que tenga formato de correo? (no bloquea; ver sección 8).

### CU-02 Dar seguimiento a mis tickets

**1. Identificador y nombre:** `dar-seguimiento-a-mis-tickets` — CU-02 Dar seguimiento a mis tickets.

**2. Actor principal y objetivo:** Empleado. Conocer el estado de su ticket y aportar información adicional sin depender del Nivel 1.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el empleado reportó una falla (CU-01) y quiere saber en qué va o necesita agregar un dato.
- Condición previa: existe un ticket creado con CU-01. El empleado tiene su código o recuerda el correo corporativo con el que reportó.

**4. Pasos del recorrido principal (con código):**

1. El empleado elige "Consultar mi ticket".
2. El empleado escribe el código del ticket y lo envía.
3. El producto muestra el ticket: título, categoría, prioridad, estado actual (Abierto, En progreso o Resuelto), técnico asignado (si existe), visita agendada (si existe), nota de resolución (si existe) y comentarios.
4. Si el ticket no está Resuelto, el empleado puede escribir un comentario y enviarlo.
5. El producto agrega el comentario al ticket, con su fecha, y lo deja visible para el técnico.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Código inexistente o mal escrito:** el producto informa que no encontró ningún ticket con ese código y permite intentarlo de nuevo, sin revelar otros tickets.
- **A2. Código perdido, búsqueda por correo (decisión del estudiante, fase 2):** el empleado escribe su correo corporativo; el producto lista los tickets reportados con ese correo (código, título, estado y fecha) y el empleado elige uno para ver su detalle (paso 3). El contenido de la lista lo propuso el agente y el estudiante lo aprobó en la fase 3.
- **A3. Correo sin tickets:** el producto informa que no hay tickets asociados a ese correo.
- **A4. Comentario vacío:** no se envía.
- **A5. Ticket Resuelto:** el ticket se muestra en solo lectura y no admite comentarios (propuesta del agente, aprobada en la fase 1).
- **R1:** un ticket se puede consultar con su código o con el correo corporativo con el que se reportó (decisión del estudiante).
- **Riesgo aceptado (decisión del estudiante, fase 2):** quien conozca el correo corporativo de otra persona podría ver sus tickets. El estudiante lo aceptó frente a enviar correos (excluido en la fase 1) o no ofrecer recuperación.

**6. Resultado observable:** el empleado ve el estado actual de su ticket, encontrado por código o por correo, y si comenta, su comentario aparece en el ticket.

**7. Criterios de aceptación:** CA1. Con un código válido se muestran el estado y los datos del ticket. CA2. Con un código inexistente aparece un aviso y no se muestra ningún ticket. CA3. Con un correo que tiene tickets, se listan solo los tickets reportados con ese correo. CA4. Con un correo sin tickets, aparece un aviso y no se lista ninguno. CA5. Un comentario enviado sobre un ticket no resuelto aparece en el ticket. CA6. Un ticket Resuelto no permite agregar comentarios.

**Preguntas abiertas:** ninguna.

### CU-03 Atender la cola de tickets

**1. Identificador y nombre:** `atender-la-cola-de-tickets` — CU-03 Atender la cola de tickets.

**2. Actor principal y objetivo:** Técnico de Nivel 2, que pertenece a un grupo. Saber qué tickets están pendientes, sobre todo los de su grupo, y tomar uno para atenderlo, para que ningún caso quede sin responsable.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico empieza su jornada o termina un caso y busca el siguiente.
- Condiciones previas: el técnico inició sesión (CU-06) y pertenece a un grupo (decisión del estudiante); existen tickets creados con CU-01.
- Grupos de Nivel 2 (decisión del estudiante): Soporte de equipos (Hardware, Software); Infraestructura (Red, Accesos).

**4. Pasos del recorrido principal:**

1. El técnico abre la "Cola de tickets".
2. El producto muestra por defecto los tickets Abiertos y En progreso **de su grupo**, con código, título, categoría, prioridad, estado, técnico asignado y fecha de creación.
3. El técnico filtra por prioridad, por categoría o por ambas.
4. El producto muestra solo los tickets que cumplen el filtro.
5. El técnico elige un ticket Abierto sin asignar y se lo asigna.
6. El producto registra al técnico como responsable y cambia el estado a **En progreso**.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Sin tickets pendientes:** el producto muestra un mensaje de cola vacía.
- **A2. Filtro sin resultados:** el producto indica que no hay tickets con ese filtro y permite quitarlo.
- **A3. Ticket ya asignado a otro técnico:** no puede tomarse desde la cola (propuesta del agente, aprobada en la fase 1).
- **A4. Ver la cola del otro grupo:** el técnico puede ver la cola del otro grupo y asignarse esos tickets. El ticket conserva su categoría y su grupo (decisión del estudiante).
- **A5. Ticket mal clasificado:** el técnico puede cambiar la categoría del ticket. Si la nueva categoría pertenece al otro grupo, el ticket pasa a la cola de ese grupo, sin asignar y en estado Abierto (decisión del estudiante). El empleado ve la nueva categoría al consultar su ticket (CU-02), sin aviso aparte (decisión del estudiante, D15).
- **A6. Pasar el ticket a otro técnico (decisión del estudiante, fase 2):** el técnico responsable puede pasar su ticket a otro técnico concreto, de **cualquier grupo**. El nuevo técnico queda como responsable, el ticket sigue **En progreso** y conserva su categoría y su grupo (que siga En progreso lo propuso el agente y el estudiante lo aprobó en la fase 3).
- **R1:** el grupo de un ticket se determina por su categoría, según la tabla de grupos (decisión del estudiante).
- **R2:** al asignarse un ticket, este pasa de Abierto a En progreso (propuesta del agente, aprobada en la fase 1).
- **R3:** el orden por defecto es de mayor a menor prioridad y, dentro de cada prioridad, el más antiguo primero (propuesta del agente, aprobada en la fase 1).
- **R4:** solo el técnico responsable de un ticket puede pasarlo a otro técnico (propuesta del agente, aprobada en la fase 3).

**6. Resultado observable:** el ticket tomado muestra al técnico como responsable y el estado En progreso, también en la consulta del empleado (CU-02).

**7. Criterios de aceptación:** CA1. Por defecto, la cola muestra solo los tickets Abiertos y En progreso del grupo del técnico. CA2. El técnico puede ver la cola del otro grupo y asignarse un ticket de ella. CA3. Al filtrar por prioridad o categoría, solo aparecen los tickets que coinciden. CA4. Al asignarse un ticket Abierto, este pasa a En progreso con el técnico como responsable. CA5. Un ticket ya asignado no puede ser tomado desde la cola por otro técnico. CA6. Al cambiar la categoría a una del otro grupo, el ticket aparece en la cola de ese grupo, sin asignar y Abierto. CA7. Al pasar un ticket a otro técnico, este queda como responsable y el ticket sigue En progreso. CA8. Un técnico que no es responsable del ticket no puede pasarlo a otro.

**Preguntas abiertas:** ninguna (la pregunta sobre avisar el cambio de categoría se resolvió con D15).

### CU-04 Resolver un ticket

**1. Identificador y nombre:** `resolver-un-ticket` — CU-04 Resolver un ticket.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Dejar constancia de la solución y comunicar al empleado que su falla fue resuelta.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico terminó de atender un ticket que tiene asignado.
- Condiciones previas: el técnico inició sesión (CU-06) (revisión de la fase 2, decisión del estudiante); el ticket está En progreso y asignado al técnico (CU-03).

**4. Pasos del recorrido principal:**

1. El técnico abre el ticket desde la cola.
2. El producto muestra el detalle: datos del reporte, comentarios del empleado y estado actual.
3. El técnico escribe la nota de resolución y elige "Marcar como Resuelto".
4. El producto comprueba que la nota no esté vacía.
5. El producto cambia el estado a **Resuelto** y guarda la nota y la fecha de resolución.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Nota vacía:** el producto no permite marcar el ticket como Resuelto y pide la nota.
- **A2. Ticket no asignado al técnico:** el técnico no puede resolverlo (propuesta del agente, aprobada en la fase 1).
- **A3. La falla persiste después de resuelta:** el ticket no se reabre; el empleado reporta una falla nueva con CU-01 (decisión del estudiante, D16).
- **R1:** solo se avanza de En progreso a Resuelto; no se puede saltar desde Abierto (propuesta del agente, aprobada en la fase 1).
- **R2:** en esta versión un ticket Resuelto no se reabre (propuesta del agente, aprobada en la fase 1; confirmada por el estudiante en D16).

**6. Resultado observable:** el ticket aparece como Resuelto con su nota, y el empleado lo ve así al consultarlo con su código o por correo (CU-02).

**7. Criterios de aceptación:** CA1. Con nota escrita, el ticket pasa a Resuelto y la nota queda guardada. CA2. Sin nota, el ticket no cambia de estado. CA3. La consulta del empleado muestra el estado Resuelto y la nota. CA4. Un ticket Abierto no puede marcarse directamente como Resuelto. CA5. Sin sesión iniciada no se puede resolver un ticket.

**Preguntas abiertas:** ninguna (la pregunta sobre una falla que persiste después de resuelta se resolvió con D16).

### CU-05 Agendar una visita

**1. Identificador y nombre:** `agendar-una-visita` — CU-05 Agendar una visita.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Acordar fecha y hora para revisar la falla en persona y que el empleado lo sepa.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico determina que el ticket necesita atención presencial.
- Condiciones previas: el técnico inició sesión (CU-06) (revisión de la fase 2, decisión del estudiante); el ticket está En progreso y asignado al técnico (CU-03).

**4. Pasos del recorrido principal:**

1. El técnico abre el ticket y elige "Agendar visita".
2. El técnico indica fecha, hora y lugar, o una nota de ubicación.
3. El producto comprueba que la fecha y la hora sean futuras.
4. El producto guarda la visita en el ticket.
5. El empleado ve la visita agendada al consultar su ticket con su código o por correo (CU-02).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Fecha u hora pasada o vacía:** el producto no guarda la visita y lo indica.
- **A2. Cambio de visita:** el técnico puede modificar la fecha y la hora; se muestra la más reciente (propuesta del agente, aprobada en la fase 1).
- **A3. La visita no le conviene al empleado:** el empleado no acepta ni rechaza la visita; si no le conviene, lo indica en un comentario (CU-02) y el técnico la modifica (A2) (decisión del estudiante, D17).
- **R1:** un ticket tiene como máximo una visita vigente (propuesta del agente, aprobada en la fase 1).
- **Restricción:** el producto no envía notificaciones; el empleado se entera de la visita al consultar su ticket (propuesta del agente, aprobada en la fase 1).

**6. Resultado observable:** el ticket muestra la visita con fecha, hora y lugar, tanto para el técnico como para el empleado.

**7. Criterios de aceptación:** CA1. Con una fecha y hora futuras, la visita queda guardada y visible en el ticket. CA2. Con una fecha pasada o vacía, la visita no se guarda. CA3. La consulta del empleado (CU-02) muestra la visita agendada. CA4. Sin sesión iniciada no se puede agendar una visita.

**Preguntas abiertas:** ninguna (el dato de contacto se resolvió con D9–D10: el correo corporativo obligatorio de CU-01; la aceptación de la visita, con D17).

### CU-06 Ingresar como técnico

**1. Identificador y nombre:** `ingresar-como-tecnico` — CU-06 Ingresar como técnico.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Identificarse en el producto para que este sepa quién es y a qué grupo pertenece, y pueda atender tickets.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico quiere acceder a la cola de tickets.
- Condición previa: el técnico tiene una cuenta y un grupo asignado. El área de TI los crea y asigna **fuera del producto**; TechFix Agenda solo los usa (decisión del estudiante).

**4. Pasos del recorrido principal:**

1. El técnico elige "Ingreso de técnicos".
2. El producto pide su usuario y su contraseña.
3. El técnico los escribe y los envía.
4. El producto comprueba las credenciales.
5. El producto muestra la cola de tickets de su grupo (CU-03).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Credenciales incorrectas:** el producto no da acceso y muestra un aviso genérico, sin indicar cuál de los dos datos falló (propuesta del agente, aprobada en la fase 3).
- **A2. Campos vacíos:** el producto no envía el formulario.
- **A3. Cuenta sin grupo asignado:** el producto no da acceso e indica que debe contactar al área de TI (propuesta del agente, aprobada en la fase 3).
- **A4. Cerrar sesión:** el técnico puede salir, y el producto vuelve a la página pública (propuesta del agente, aprobada en la fase 3).
- **A5. Cambio de grupo con tickets asignados:** si el área de TI cambia a un técnico de grupo, sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase (CU-03) (decisión del estudiante, D18).
- **R1:** solo los técnicos inician sesión; los empleados no tienen cuenta (decisión del estudiante).
- **R2:** las acciones de CU-03, CU-04 y CU-05 requieren sesión iniciada (decisión del estudiante).
- **Exclusión:** el producto no crea cuentas, no recupera contraseñas y no gestiona grupos. Todo eso lo hace el área de TI fuera del producto (decisión del estudiante).

**6. Resultado observable:** el técnico accede a la cola de su grupo y el producto lo identifica en las acciones que realiza.

**7. Criterios de aceptación:** CA1. Con credenciales válidas y grupo asignado, el técnico ve la cola de su grupo. CA2. Con credenciales incorrectas, no se da acceso y se muestra un aviso genérico. CA3. Sin sesión iniciada, no se puede acceder a la cola ni actuar sobre los tickets. CA4. Un empleado puede reportar y consultar sin iniciar sesión.

**Dependencia externa:** el área de TI debe crear las cuentas y asignar los grupos. **Preguntas abiertas:** ninguna (el cambio de grupo con tickets asignados se resolvió con D18).

## 8. Decisiones y preguntas pendientes

### 8.1 Decisiones funcionales

**Decisiones confirmadas por el estudiante (fase 1):**

- Usuarios: empleados de una empresa u oficina. Actores: empleado y técnico de Nivel 2; el Nivel 1 no es actor.
- Situación actual: herramienta de tickets con escalamiento deficiente a Nivel 2.
- Empleado identificado por código de ticket, sin inicio de sesión.
- La prioridad la elige el empleado.
- Estados: Abierto → En progreso → Resuelto.

**Decisiones confirmadas por el estudiante (fase 2, docs/proceso.md):**

| # | Decisión (resumen) | Opciones comparadas |
|---|---|---|
| D1 | El ticket se dirige a un grupo según su categoría; dentro del grupo, un técnico se lo asigna. | Cola única / grupo por categoría / coordinador que reparte |
| D2 | Dos grupos: Soporte de equipos (Hardware, Software) e Infraestructura (Red, Accesos). | Un grupo por categoría / menos grupos que categorías / otra agrupación |
| D3 | Ticket mal clasificado: el técnico cambia la categoría y el ticket pasa al otro grupo, sin asignar y Abierto. | Cambiar categoría / devolver al empleado / atenderlo igual |
| D4 | Cada técnico ve por defecto la cola de su grupo, con opción de ver la del otro. | Solo su grupo / su grupo con opción / todos |
| D5 | Un técnico puede asignarse tickets del otro grupo; el ticket conserva categoría y grupo. | Puede tomarlos / solo verlos |
| D6 | Los técnicos inician sesión; los empleados siguen sin cuenta. | Inicio de sesión / elegir nombre de una lista / escribir nombre y grupo |
| D7 | Cuentas y grupos los crea el área de TI fuera del producto. | Fuera del producto / coordinador en el producto / auto-registro |
| D8 | Dos especificaciones, por actor (ES-01 y ES-02). | Por actor / por proceso / una sola |
| D9 | Dato de contacto obligatorio al reportar. | Solo nombre / obligatorio / opcional |
| D10 | Ese dato es el correo corporativo. | Correo / extensión / cualquiera |
| D11 | Código perdido: búsqueda por correo, aceptando el riesgo de privacidad. | Sin recuperación / reenvío por correo / búsqueda por correo |
| D12 | El empleado no edita ni cancela un ticket enviado; solo comenta. | Mantener exclusión / cancelar mientras esté Abierto |
| D13 | El técnico puede pasar un ticket tomado a otro técnico concreto. | No reasignar / liberarlo a la cola / técnico concreto |
| D14 | A un técnico de cualquier grupo. | Solo su grupo / cualquier grupo |
| D15 | El empleado ve el cambio de categoría al consultar; sin aviso aparte. | Al consultar / comentario automático / correo |
| D16 | Falla persistente: se reporta una falla nueva; sin reapertura. | Falla nueva / nueva citando el código / reabrir en X días |
| D17 | El empleado no acepta ni rechaza visitas; objeciones por comentario. | No / botones / coordinación por correo |
| D18 | Si TI cambia a un técnico de grupo, sus tickets siguen a su cargo. | Siguen asignados / vuelven a la cola / fuera del producto |

### 8.2 Decisiones técnicas de la fase 3

Todas fueron elegidas por el estudiante el 14/11/2026 y están registradas en `docs/proceso.md` (resumen; la columna "Consecuencia" solo recoge las consecuencias que el registro declara).

| # | Decisión (resumen) | Opciones comparadas | Consecuencia declarada |
|---|---|---|---|
| D19 | Tickets simulados con datos fijos en el código (ficticios, sin datos personales), devueltos por una función asíncrona que consume TanStack Query. **Provisional (D34).** | A. Datos fijos / B. JSON servido con `fetch` / C. Servicio que indique el docente | Los datos fijos no hacen ninguna petición de red; la consigna no los acepta como estado remoto (bloqueo, ver 8.4). Se pierden al recargar. |
| D20 | Rutas de React Router (modo declarativo) solo para las secciones: inicio, empleado y técnico. Las vistas internas cambian con estado. | A. Una ruta por pantalla / B. Rutas solo para secciones | Recargar o compartir enlace no conserva la vista interna; puede leerse como uso parcial de React Router. |
| D21 | Sin sesión, el ingreso del técnico se muestra dentro de `/tecnico`; al ingresar aparece su cola. Sesión simulada. | A. Ingreso dentro de la sección / B. Ruta de ingreso aparte | La protección vive dentro de la sección y es menos visible en la matriz de rutas. |
| D22 | Zustand guarda solo la sesión simulada del técnico. Filtros de la cola: estado local. Tickets nunca en Zustand. | A. Solo la sesión / B. Sesión y preferencias de la cola | Al cambiar de vista y volver, los filtros vuelven a su valor inicial. |
| D23 | El Modal de Mantine confirma el reporte del empleado (CU-01) y muestra el código. | A. Confirmación del reporte / B. Acciones del técnico / Ambas | El Modal es informativo; los formularios con Zod están en otras pantallas. |
| D24 | Zod 4 + Mantine Form en el reporte (CU-01) y en la búsqueda por correo (CU-02), con la regla del correo compartida. El ingreso del técnico no usa Zod. | A. Solo reporte / B. Reporte y búsqueda / C. Reporte, búsqueda e ingreso | Un esquema más que diseñar y probar; el ingreso queda fuera de Zod y debe justificarse. |
| D25 | Se mantiene Node v26.7.0 en lugar de Node 22 (≥ 22.22.0); pnpm 11.17.0 cumple. | A. Instalar Node 22 / B. Seguir con Node 26 y declararlo | Se incumple una versión obligatoria; puede afectar la evaluación (ver 8.4). |
| D26 | Las inconsistencias de los casos aprobados se corrigen antes de las especificaciones técnicas, con revisión `ahk-use-case` y reaprobación. | A. Corregir ahora / B. Después / C. Declararlas sin corregir | ES-01 y ES-02 pasaron a `needs-decision` y se reaprobaron (sección 20). |
| D27 | Dos especificaciones técnicas: ET-01 (`sourceSpec` ES-01) y ET-02 (`sourceSpec` ES-02); lo común se escribe en ET-01. | A. Dos / B. Una | — |
| D28 | El Modal se abre y cierra con `useState`, sin `useDisclosure`. **Motivo corregido por D37:** el motivo original ("no añadir `@mantine/hooks`") no era válido. | A. `useState` / B. `useDisclosure` | — |
| D29 | Interfaz en inglés; reglas y criterios en español, con tabla de equivalencias en ET-01. | A. Interfaz en español / B. Inglés con equivalencias | La trazabilidad depende de la tabla de equivalencias. |
| D30 | Se aprueban las propuestas del agente en ET-01 (nombres en inglés de estados y grupos, ruta `*`, orden de proveedores, árbol, retraso simulado, código `TF-0000`, activación de queries por valor enviado, plan de 6 pasos). | A. Aprobar todas / B. Cambiar alguna | — |
| D31 | Ingreso simulado contra técnicos ficticios con contraseñas de prueba; aviso genérico si fallan; Zustand nunca guarda la contraseña. No es seguridad real. | A. Usuario y contraseña de prueba / B. Elegir técnico de una lista | Las contraseñas de prueba están en el código y se pueden leer en el navegador. |
| D32 | La sesión vive solo en memoria (Zustand sin `persist`): al recargar vuelve el formulario de ingreso. | A. Solo en memoria / B. `persist` en `sessionStorage` | Al recargar se pierde la sesión. |
| D33 | Se aprueban las propuestas del agente en ET-02 (almacén con selectores, técnicos semilla con uno sin grupo, ingreso con `useMutation` y Mantine Form sin Zod, reglas puras en `domain/ticket-rules.ts`, grupo en la query key, formularios de acciones sin Zod ni Modal, árbol, plan 7–11). | A. Aprobar todas / B. Cambiar alguna | — |
| D34 | D19 se mantiene como diseño provisional y la consulta remota real se declara bloqueada hasta la respuesta del docente. | A. Mantener D19 y declarar bloqueo / B. Detener la síntesis | Ver bloqueo 8.4 (a). |
| D35 | Si falla el envío del reporte, el Modal no se abre y se conservan los datos. El Modal no tiene "cancelar". **Modificada por D38:** el aviso de error sobre el formulario se reemplaza por un toast de error. | A. Modal no se abre / B. Modal con el error | Requirió reaprobar ET-01. |
| D36 | Al cerrar el Modal tras un envío exitoso, el formulario queda vacío (`form.reset()`). Propuesta del agente aprobada por el estudiante. | Sí, queda vacío / No, conservar datos | Requirió reaprobar ET-01. |
| D37 | Corrige el motivo de D28: Mantine 9.0.0 indica instalar `@mantine/core` junto con `@mantine/hooks`, así que `@mantine/hooks` se instala igualmente. Se mantiene `useState` con un nuevo motivo: el Modal está abierto mientras exista un código creado, un estado que ya existe, sin un segundo estado. `@mantine/hooks` 9.4.1 se declara dependencia necesaria. | A. Mantener `useState` con nuevo motivo / B. Cambiar a `useDisclosure` | `@mantine/hooks` 9.4.1 se añade a las dependencias (sección 21). |
| D38 | Modifica D35: si falla el envío del reporte, se muestra un toast de error con `@mantine/notifications` 9.4.1 (`notifications.show`, `<Notifications />` dentro de `MantineProvider`, estilos después de los de core). El Modal no se abre y el formulario conserva los datos. El Modal de éxito no cambia. | A. Toast solo para el error / B. Toast de éxito además del Modal / C. No usar toast | Riesgo declarado: la consigna dice "No añadas una librería de notificaciones para cumplir esta consigna"; se añade por decisión de experiencia del estudiante y se justifica en la sección 21. Requirió reaprobar ET-01. |
| D39 | Al cerrar sesión, el manejador del botón llama a `signOut()` y luego a `navigate('/')` (`useNavigate` de React Router), para cumplir CU-06 A4 ("vuelve a la página pública"). Resuelve la contradicción entre CU-06 A4 y ET-02, que solo reiniciaba la sesión. | A. Navegar a `/` / B. Quedarse en `/tecnico` y cambiar CU-06 A4 | CU-06 no cambia; ET-02 se actualizó y fue reaprobada el 14/11/2026. |
| D40 | ET-02 declara el mismo bloqueo que ET-01 (D34): la cola y las acciones del técnico usan el mismo servicio simulado provisional y la consulta remota real queda bloqueada hasta la respuesta del docente. No cambia el diseño. | A. Añadir el bloqueo a ET-02 / B. Dejar ET-02 como está | Resuelve la inconsistencia entre ET-01 y ET-02 respecto de D34 (y precisa la frase "ET-01 y ET-02 no cambian" de D34). ET-02 se reaprobó el 14/11/2026. |
| D41 | `ReportForm` administra el formulario de reporte (`useForm`), la mutación `createTicket`, el código creado (`useState`) y el `ReportConfirmationModal`; al cerrar el Modal limpia el código y llama a `form.reset()` en el mismo componente. `EmployeePage` solo elige la vista interna de `/empleado`. | A. `ReportForm` administra formulario, código y Modal / B. `EmployeePage` administra el formulario y lo pasa a `ReportForm` | Resuelve el vacío de ET-01 sobre quién llama a `form.reset()`. ET-01 se reaprobó el 14/11/2026. |
| D42 | El comentario vacío o con solo espacios (RN-06, CU-02 A4) lo rechaza solo el servicio `addComment`; `CommentForm` no valida en el cliente y el error del servicio se muestra junto al formulario de comentario (`onError` de la mutación). | A. Formulario y servicio / B. Solo el servicio | El error aparece después del retraso simulado del servicio, no al instante. Resuelve el vacío de ET-01 sobre qué pieza impide enviar un comentario vacío. ET-01 se reaprobó el 14/11/2026. |
| D43 | `/empleado` abre en la vista "Reportar falla", también al abrir o recargar la URL directamente; un control de `EmployeePage` cambia a "Consultar ticket". | A. Abrir en "Reportar falla" / B. Portada con dos botones | Resuelve qué vista interna abre `/empleado` por defecto y cuál se muestra al recargar. ET-01 se reaprobó el 14/11/2026. |
| D44 | Las vistas de detalle tienen un botón "Volver" que cambia el estado local a la vista anterior: "Consultar ticket" en `/empleado` (`TicketDetail`) y la cola en `/tecnico` (`TechnicianTicketDetail`). | A. Botón "Volver" en cada vista interna / B. Sin botón, cambiar con los controles de la sección | Como las vistas internas no tienen URL propia (D20), el "Atrás" del navegador sale de la sección; se declara como consecuencia. ET-01 y ET-02 se reaprobaron el 14/11/2026. |
| D45 | El menú (`Header`) pasa de seis entradas por estado a tres `NavLink` de React Router: Home (`/`, con `end`), Report or Track (`/empleado`) y Technicians (`/tecnico`), con el enlace activo resaltado mediante `className` según `isActive`. Está en todas las secciones como vuelta a `/`. Services, Industries y Certifications salen del menú y se abren desde la página de inicio como vistas internas de `/`; el contador de tickets desaparece del menú. Nombres de los enlaces propuestos por el agente y aprobados con D45. | A. Menú con las tres secciones / B. Mantener el menú actual adaptado | Services, Industries y Certifications dependen de los enlaces de la página de inicio. ET-01 se reaprobó el 14/11/2026. |
| D46 | En el formulario de reporte, prioridad y categoría empiezan sin selección (también tras `form.reset()`); el empleado debe elegirlas y, si envía sin elegir, `z.enum` rechaza el valor con el error junto al campo (CA-02). No se añade un valor por defecto, que sería una regla nueva fuera de ES-01. | A. Sin selección / B. Con valor por defecto | Resuelve el valor inicial de prioridad y categoría (sección 26.1). ET-01 se reaprobó el 14/11/2026. |
| D47 | Mientras la mutación `createTicket` está pendiente, el botón de envío del reporte sigue activo y no muestra indicador propio. | A. Desactivar el botón con indicador / B. Dejar el botón activo | Riesgo declarado: un doble clic puede crear dos tickets con códigos distintos y la interfaz no indica que el envío está en curso. Resuelve si el botón de envío se deshabilita mientras la mutación está pendiente (sección 26.1). ET-01 se reaprobó el 14/11/2026. |
| D48 | Las pantallas nuevas usan componentes de Mantine Core: empleado con `TextInput`, `Textarea`, `Select`, `Button` y `Modal`; técnico con `TextInput`, `PasswordInput`, `Select`, `Textarea`, `Button` y `Table` (cola). Los campos reciben `form.getInputProps`, así el error de Zod aparece debajo del campo. Las páginas existentes conservan su CSS. No se añade `@mantine/dates`. Lista de componentes propuesta por el agente, aprobada al elegir A. | A. Mantine en las pantallas nuevas / B. Solo Modal y notificaciones | Riesgo declarado: las pantallas nuevas pueden verse distintas de las páginas existentes; se reduce con el tema de Mantine. El componente de fecha y hora de la visita queda como pregunta abierta en ET-02 (8.4 d). ET-01 y ET-02 se reaprobaron el 14/11/2026. |

### 8.3 Supuestos y riesgos aceptados

| Supuesto | Afecta a |
|---|---|
| Los empleados no exagerarán la prioridad al elegirla. | CU-01, CU-03, ES-01 |
| La falta de visibilidad provoca reportes repetidos y demoras (supuesto del agente). | Sección 2 |

**Riesgo aceptado (D11):** quien conozca el correo corporativo de otra persona puede ver sus tickets. El estudiante lo aceptó frente a enviar correos (excluido) o no ofrecer recuperación.

**Riesgo técnico declarado (D31):** el ingreso del técnico es simulado y sus contraseñas de prueba son visibles en el código del navegador; no es seguridad real.

**Riesgo técnico declarado (D38):** la consigna dice "Toast Notification no es obligatorio. No añadas una librería de notificaciones para cumplir esta consigna". `@mantine/notifications` se añade por decisión del estudiante sobre la experiencia de error, no para cumplir un requisito (justificación en la sección 21).

**Riesgo técnico declarado (D48):** las pantallas nuevas, hechas con componentes de Mantine Core, pueden verse distintas de las páginas existentes (Landing, Services, Industries, Certifications), que conservan su CSS; se reduce adaptando colores con el tema de `MantineProvider`.

### 8.4 Bloqueos y preguntas abiertas

| # | Asunto | Documentos afectados | ¿Bloquea? | Estado |
|---|---|---|---|---|
| (a) | **BLOQUEO: no hay un servicio remoto real viable para TanStack Query.** La consigna exige al menos una consulta remota real y dice que "una lista local fija no se convierte en estado remoto por envolverla en una consulta". El diseño actual (D19) usa datos fijos y es **provisional** (D34). El bloqueo cubre el flujo del empleado (ET-01) y el del técnico (ET-02, D40). | ET-01, ET-02; secciones 21, 25, 27, 28, 29 | **Sí**, para el uso de TanStack Query exigido por la consigna | Pendiente de la respuesta del docente. [PENDIENTE: respuesta del docente sobre el servicio remoto] |
| (b) | ¿Hay que comprobar que el correo pertenezca al dominio de la empresa, o basta con el formato? | CU-01, ES-01 (RF-01, RN-04), ET-01 (`corporateEmailSchema`) | No bloquea | Abierta; hoy el esquema solo comprueba formato. |
| (c) | Node v26.7.0 en lugar de la versión obligatoria Node 22 (≥ 22.22.0) (D25). | Entorno; plan de construcción | No bloquea el diseño; es un incumplimiento declarado | Decidido por el estudiante; debe justificarlo ante el docente. |
| (d) | ¿Qué componente se usa para la fecha y hora de la visita sin añadir `@mantine/dates` (D48)? | CU-05, ES-02 (RN-16), ET-02 (`VisitForm`) | No bloquea el resto del diseño (ET-02) | Abierta. |

**Preguntas abiertas de la fase 1 y su estado:**

| Pregunta de la fase 1 | Estado |
|---|---|
| ¿Se pide algún dato de contacto al reportar? | Resuelta: D9, D10 (correo corporativo obligatorio). |
| ¿Cómo recupera el empleado un código perdido? | Resuelta: D11 (búsqueda por correo). |
| ¿Cómo se identifica al técnico sin inicio de sesión? | Resuelta: D6, D7 (inicio de sesión de técnicos, CU-06). |
| ¿Puede reasignarse un ticket? | Resuelta: D13, D14 (traspaso a un técnico concreto de cualquier grupo). |
| ¿Qué ocurre si la falla persiste después de resuelta? | Resuelta: D16 (se reporta una falla nueva). |
| ¿El empleado puede aceptar o rechazar la visita? | Resuelta: D17 (no; objeciones por comentario). |

Las preguntas que aparecieron durante la fase 2 en los casos también quedaron resueltas: aviso al empleado por cambio de categoría (D15) y cambio de grupo de un técnico con tickets asignados (D18). Desde el 14/11/2026 esas resoluciones figuran también dentro de los casos (D26).

## 9. Decisiones propias y uso de IA

**Sección a redactar por el estudiante con sus propias palabras.** El agente no redacta esta sección.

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

### Texto del estudiante (fase 2)

**Regla que precisé y alternativas evaluadas (D11, búsqueda por correo).** Alternativas comparadas: no ofrecer recuperación del código, reenviar los códigos por correo o buscar los tickets por correo. Elegí la búsqueda por correo "porque es muy probable que el usuario pierda el ticket; en cambio, con el correo vemos el historial que tiene".

**Ejemplo válido e inválido.** "Funciona cuando un usuario busca por su correo institucional y no funciona cuando lo escriben mal."

**Qué cambió desde la fase 1.** "La búsqueda por correo y aumento de casos de uso."

**Qué sigo sin validar.** No he comprobado si los empleados exageran la prioridad y falta comprobar si el correo tiene dominio de la empresa.

### Texto del estudiante (fase 3)

[PENDIENTE — lo redacta el estudiante: qué decidió en la fase 3, una alternativa real que descartó y sus consecuencias, qué recomendación necesitó entender antes de confirmarla, y un recorrido técnico explicado con sus palabras (quién administra sus datos y qué evidencia falta).]

## 10. Fuentes y comprobaciones de esta fase

### 10.1 Documentos AHK

Estado comprobado con una llamada real de lectura al MCP de AHK (`specs.list`) el 14/11/2026: diez documentos, todos `approved`, sin diagnósticos. Según `docs/proceso.md`, cada escritura de la fase 3 se validó con `specs.validate` sin errores.

| Documento | Identificador (slug) | Tipo AHK | Fuente funcional | Estado | Ubicación |
|---|---|---|---|---|---|
| CU-01 Reportar una falla | `reportar-una-falla` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-reportar-una-falla.md` |
| CU-02 Dar seguimiento a mis tickets | `dar-seguimiento-a-mis-tickets` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-dar-seguimiento-a-mis-tickets.md` |
| CU-03 Atender la cola de tickets | `atender-la-cola-de-tickets` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-atender-la-cola-de-tickets.md` |
| CU-04 Resolver un ticket | `resolver-un-ticket` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-resolver-un-ticket.md` |
| CU-05 Agendar una visita | `agendar-una-visita` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-agendar-una-visita.md` |
| CU-06 Ingresar como técnico | `ingresar-como-tecnico` | `use-case` | — | `approved` | `docs/use-cases/2026-11-13-ingresar-como-tecnico.md` |
| ES-01 Reporte y seguimiento del empleado | `reporte-y-seguimiento-del-empleado` | `spec` | CU-01, CU-02 (`sourceUseCases`) | `approved` | `docs/specs/2026-11-13-reporte-y-seguimiento-del-empleado.md` |
| ES-02 Atención técnica por grupos | `atencion-tecnica-por-grupos` | `spec` | CU-03, CU-04, CU-05, CU-06 (`sourceUseCases`) | `approved` | `docs/specs/2026-11-13-atencion-tecnica-por-grupos.md` |
| ET-01 Diseño técnico del reporte y seguimiento del empleado | `diseno-tecnico-empleado` | `spec-tech` | ES-01 (`sourceSpec`) | `approved` | `docs/specs/2026-11-14-diseno-tecnico-empleado.md` |
| ET-02 Diseño técnico de la atención técnica por grupos | `diseno-tecnico-tecnico` | `spec-tech` | ES-02 (`sourceSpec`) | `approved` | `docs/specs/2026-11-14-diseno-tecnico-tecnico.md` |

**Otras fuentes:** registro de proceso (D1–D48) en `docs/proceso.md`; entrega de la fase 1 (versión 1.0) en `docs/entregas/fase-01.md`; entrega de la fase 2 (versión 2.0) en `docs/entregas/fase-02.md`; consigna de la fase 3 en `docs/rubricas/03-diseno-tecnico.pdf`.

### 10.2 Comprobaciones del entorno

**Fase 2 (histórico, conservado de la entrega 2.0):**

| Comprobación (fecha) | Resultado | Límite |
|---|---|---|
| `ahk --version` (12/11/2026) | 3.7.0 | El enunciado pide 3.0.0; se actualizó porque la comprobación de salud de 3.0.0 falló en Windows. |
| Harness presente (12/11/2026) | `agent-harness-kit.config.json` y `CLAUDE.md` en la raíz del proyecto. | Solo comprueba que existen. |
| Skill `ahk-spec` (12/11/2026) | `SKILL.md`, `resources/workflow.md` y `resources/template.md` leídos. | — |
| `specs.list` (llamada MCP real, fase 2) | Al inicio: 5 casos `approved`. Al cierre: 6 casos (CU-01 a CU-06) y 2 especificaciones (ES-01, ES-02) `approved`, sin diagnósticos. | — |
| `specs.validate` tras cada escritura (fase 2) | Válido, sin errores. | Comprueba formato y relaciones, no que una regla sea correcta. |
| `pnpm build` (13/11/2026) | Correcto: `tsc -b && vite build` terminó sin errores (código de salida 0). | Comprueba la compilación del código existente, no los procesos ni las reglas. |
| Revisión propia del estudiante (13/11/2026) | El estudiante revisó el PDF completo de la fase 2 y declaró que se lee bien. | Revisión de legibilidad y coherencia; no prueba que las reglas sean correctas ni que el producto funcione. |

**Fase 3 (14/11/2026):**

| Comprobación | Resultado | Límite |
|---|---|---|
| `ahk --version` | 3.7.0 | El enunciado pide 3.0.0; se mantiene 3.7.0 por la misma razón declarada en la fase 2 (la comprobación de salud de 3.0.0 falló en Windows). |
| Harness presente | `agent-harness-kit.config.json`, `CLAUDE.md` y `.harness/` en la raíz del proyecto. | Solo comprueba que existen. |
| Skill `ahk-spec-tech` | Leída en la sesión de trabajo de la fase 3; presente en `.claude/skills/ahk-spec-tech`. | — |
| `specs.list` (llamada MCP real) | 6 casos, 2 especificaciones funcionales y 2 técnicas, todos `approved`, sin diagnósticos. | Comprueba estados, no contenido. |
| `specs.validate` tras cada escritura | Sin errores (registro de proceso). | Comprueba formato y relaciones, no que el diseño sea correcto. |
| Context7 (servidor MCP) | Instalado a nivel de usuario, fuera del repositorio; `claude mcp list`: conectado. | Solo demuestra acceso a la documentación. |
| Versiones del entorno (registradas en D25) | Node v26.7.0 (la consigna exige Node 22, ≥ 22.22.0); pnpm 11.17.0. | Incumplimiento declarado de la versión de Node (D25). |
| Dependencias instaladas (`package.json`) | `react` y `react-dom` 19.2.8; `vite` 8.2.2; `typescript` 6.0.3; `packageManager` pnpm 11.17.0. Ninguna de las herramientas obligatorias nuevas está instalada. | Describe la base existente, no el diseño. |
| Build | **No se ejecutó ningún build en la fase 3.** El último build real es el del 13/11/2026 (tabla anterior). | — |

**Retroalimentación docente de las fases 1 y 2:** la entrega de la fase 2 no registra retroalimentación docente. [PENDIENTE: retroalimentación docente de fases 1 y 2, si existe]

### 10.3 Documentación oficial consultada (Context7, 14/11/2026)

| Librería | Versión exigida | Versión consultada | Concepto | Enlace |
|---|---|---|---|---|
| react-router | 8.3.1 | rama `main` (v8) | Modo declarativo: `BrowserRouter`, `Routes`, `Route` desde `react-router`; v8 elimina `react-router-dom`. `useNavigate` para navegar desde un manejador de evento: `navigate('/')` al cerrar sesión (D39). `NavLink` para el menú: `end` en `/` para que solo se marque en la raíz y `className` según `isActive` para resaltar el enlace activo (D45). | https://github.com/remix-run/react-router/blob/main/docs/start/declarative/routing.md ; https://github.com/remix-run/react-router/blob/main/docs/upgrading/v7.md ; https://github.com/remix-run/react-router/blob/main/docs/api/hooks/useNavigate.md ; https://github.com/remix-run/react-router/blob/main/docs/start/declarative/navigating.md |
| @tanstack/react-query | 5.102.8 | 5.90.3 | `QueryClientProvider`, `useQuery` (`queryKey`, `enabled`), `useMutation` + `invalidateQueries`. | https://github.com/tanstack/query/blob/v5.90.3/docs/framework/react/guides/disabling-queries.md ; https://github.com/tanstack/query/blob/v5.90.3/docs/framework/react/guides/invalidations-from-mutations.md |
| zod | 4.4.3 | 4.3.6 | `import { z } from 'zod/v4'`, `z.object`, `z.email`, `z.enum`, `z.infer`, mensajes con `{ error }`. | https://github.com/colinhacks/zod/blob/v4.3.6/packages/docs/content/basics.mdx |
| @mantine/form | 9.4.1 | 9.0.0 | `useForm` + `schemaResolver(schema, { sync: true })`; `zodResolver` ya no existe en 9.x; `form.reset()` vuelve a `initialValues` y limpia errores; `form.getInputProps(campo)` entrega `value`/`defaultValue`, `onChange`, `onFocus`, `onBlur` y `error` para pasar al campo (D48). | https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/form/schema-validation.mdx ; https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/form/get-input-props.mdx ; https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/guides/8x-to-9x.mdx ; https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/form/values.mdx |
| @mantine/core | 9.4.1 | 9.0.0 | `MantineProvider`, `@mantine/core/styles.css`, `Modal` (`opened`, `onClose`, `title`); `useDisclosure` revisado y descartado (D28, D37); `@mantine/core` se instala junto con `@mantine/hooks` (D37); `Table` (prop `data` con `head` y `body`) para la cola del técnico y campos que reciben `form.getInputProps` (D48). | https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/guides/vite.mdx ; `Table`: https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/core/table.mdx ; instalación de core + hooks: https://github.com/mantinedev/mantine/blob/9.0.0/packages/@mantine/core/README.md ; ejemplo de Modal consultado: https://github.com/mantinedev/mantine/blob/9.0.0/apps/help.mantine.dev/src/pages/q/portals-testing.mdx |
| @mantine/notifications | 9.4.1 (misma versión que Mantine, D38) | 9.0.0 | `<Notifications />` una sola vez dentro de `MantineProvider`; `notifications.show({ title, message, color })`; `@mantine/notifications/styles.css` después de los estilos de core (D38). | https://github.com/mantinedev/mantine/blob/9.0.0/apps/mantine.dev/src/pages/x/notifications.mdx |
| zustand | 5.0.15 | 5.0.14 | `create<T>()((set) => …)`, acciones con `set`, reinicio con `set(store.getInitialState())`; `persist` revisado y descartado (D32). | https://github.com/pmndrs/zustand/blob/v5.0.14/docs/learn/guides/advanced-typescript.md ; https://github.com/pmndrs/zustand/blob/v5.0.14/docs/reference/middlewares/persist.md |

Las versiones consultadas no coinciden exactamente con las exigidas (misma versión mayor); se declara como riesgo (sección 29).

### 10.4 Límites de esta evidencia

- La documentación consultada respalda el contrato de cada librería; **no demuestra que la integración esté implementada**. Ninguna de las herramientas obligatorias nuevas está instalada en el proyecto.
- Las comprobaciones de 10.2 son del entorno y de los documentos. Las pruebas del producto (Vitest, build con las nuevas dependencias, recorridos en el navegador) son **futuras** y se planifican en la sección 28; ninguna se ha ejecutado.

## 11. Procesos detallados

Cada proceso describe una operación. Se distingue **éxito**, **cancelación** (el usuario abandona) y **fallo** (el producto rechaza la operación).

### P-01 Reportar falla

- **Casos:** CU-01. **Actor:** Empleado (sin sesión).
- **Inicio:** el empleado elige "Reportar una falla".
- **Precondiciones:** acceso a TechFix Agenda.
- **Datos de entrada:** nombre, correo corporativo, título, descripción, prioridad, categoría.
- **Pasos:** 1) el producto muestra el formulario; 2) el empleado completa y envía; 3) el producto valida que no haya campos vacíos (los que solo tienen espacios cuentan como vacíos) y el formato del correo; 4) crea el ticket Abierto, le asigna un código único y lo dirige al grupo de su categoría; 5) muestra la confirmación con el código.
- **Decisiones:** ¿todos los datos completos? ¿correo con formato válido? ¿qué grupo corresponde a la categoría?
- **Reglas:** RN-01, RN-02, RN-03, RN-07.
- **Resultado:** *Éxito:* ticket Abierto en la cola del grupo, código visible. *Cancelación:* el empleado abandona; no se crea ticket. *Fallo:* campo vacío o correo inválido; no se crea ticket, se señala el campo y se conserva lo escrito.

### P-02 Consultar ticket por código o correo y comentar

- **Casos:** CU-02. **Actor:** Empleado (sin sesión).
- **Inicio:** el empleado elige "Consultar mi ticket".
- **Precondiciones:** existe al menos un ticket; el empleado tiene el código o recuerda el correo con el que reportó.
- **Datos de entrada:** código, o correo corporativo; texto del comentario (opcional).
- **Pasos:** 1) el empleado escribe el código (o el correo); 2) con código, el producto muestra el detalle; con correo, lista los tickets de ese correo (código, título, estado, fecha) y el empleado elige uno; 3) el producto muestra la información visible; 4) si el ticket no está Resuelto, el empleado puede escribir y enviar un comentario; 5) el producto agrega el comentario con su fecha.
- **Decisiones:** ¿existe el código? ¿el correo tiene tickets? ¿el ticket está Resuelto? ¿el comentario está vacío?
- **Reglas:** RN-04, RN-05, RN-06, RN-07, RN-08.
- **Resultado:** *Éxito:* el empleado ve el ticket y, si comentó, el comentario aparece y queda visible para el técnico. *Cancelación:* sale sin consultar o sin comentar; nada cambia. *Fallo:* código inexistente (aviso, sin mostrar tickets, puede reintentar); correo sin tickets (aviso); comentario vacío (no se envía); ticket Resuelto (solo lectura, sin comentarios).

### P-03 Ingresar como técnico

- **Casos:** CU-06. **Actor:** Técnico de Nivel 2.
- **Inicio:** el técnico elige "Ingreso de técnicos".
- **Precondiciones:** cuenta y grupo creados por el área de TI fuera del producto.
- **Datos de entrada:** usuario, contraseña.
- **Pasos:** 1) el producto pide usuario y contraseña; 2) el técnico los envía; 3) el producto comprueba las credenciales y que la cuenta tenga grupo; 4) muestra la cola de su grupo. El técnico puede cerrar sesión y volver a la página pública.
- **Decisiones:** ¿campos completos? ¿credenciales válidas? ¿la cuenta tiene grupo?
- **Reglas:** RN-10, RN-07, RN-19.
- **Resultado:** *Éxito:* sesión iniciada y cola del grupo visible. *Cancelación:* el técnico no envía; sin acceso. *Fallo:* campos vacíos (no se envía); credenciales incorrectas (aviso genérico); cuenta sin grupo (sin acceso, contactar al área de TI).
- **Fuera del producto (CU-06 A5, D18):** si el área de TI cambia al técnico de grupo, sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase (RN-19).

### P-04 Tomar ticket de la cola

- **Casos:** CU-03. **Actor:** Técnico de Nivel 2 con sesión.
- **Inicio:** el técnico abre la "Cola de tickets".
- **Precondiciones:** sesión iniciada; existen tickets.
- **Datos de entrada:** filtros opcionales (prioridad, categoría); elección de cola (propia u otro grupo); ticket elegido.
- **Pasos:** 1) el producto muestra los tickets Abiertos y En progreso del grupo del técnico, en el orden de RN-11; 2) el técnico puede filtrar o pasar a la cola del otro grupo; 3) elige un ticket Abierto sin asignar y se lo asigna; 4) el producto lo registra como responsable y cambia el estado a En progreso.
- **Decisiones:** ¿hay tickets? ¿el filtro tiene resultados? ¿el ticket está Abierto y sin asignar?
- **Reglas:** RN-10, RN-11, RN-12, RN-13.
- **Resultado:** *Éxito:* ticket En progreso con el técnico como responsable (si es del otro grupo, conserva categoría y grupo). *Cancelación:* el técnico no toma ninguno; nada cambia. *Fallo:* cola vacía (mensaje); filtro sin resultados (aviso y opción de quitarlo); ticket ya asignado (no se puede tomar).

### P-05 Corregir categoría

- **Casos:** CU-03 (A5). **Actor:** Técnico de Nivel 2 con sesión.
- **Inicio:** el técnico detecta un ticket mal clasificado.
- **Precondiciones:** sesión iniciada. [PENDIENTE: las fuentes no precisan si el técnico debe ser el responsable del ticket ni en qué estados se permite el cambio; el ciclo RF-03 solo describe el paso desde En progreso.]
- **Datos de entrada:** nueva categoría (Hardware, Software, Red o Accesos).
- **Pasos:** 1) el técnico cambia la categoría; 2) el producto determina el grupo de la nueva categoría; 3) si es del otro grupo, el ticket pasa a esa cola, Abierto y sin asignar; si es del mismo grupo, [PENDIENTE: las fuentes no describen el efecto sobre estado y responsable].
- **Decisiones:** ¿la nueva categoría pertenece al otro grupo?
- **Reglas:** RN-03, RN-10, RN-14.
- **Resultado:** *Éxito:* la nueva categoría queda registrada y el empleado la ve al consultar (D15). *Cancelación:* no cambia la categoría; nada cambia. *Fallo:* sin sesión, no se puede.

### P-06 Traspasar ticket

- **Casos:** CU-03 (A6). **Actor:** Técnico responsable del ticket, con sesión.
- **Inicio:** el responsable decide pasar el ticket a otro técnico.
- **Precondiciones:** sesión iniciada; ticket En progreso con el técnico como responsable.
- **Datos de entrada:** técnico destino (de cualquier grupo).
- **Pasos:** 1) el responsable elige el técnico destino; 2) el producto comprueba que quien traspasa es el responsable; 3) registra al nuevo técnico como responsable; el ticket sigue En progreso y conserva categoría y grupo.
- **Decisiones:** ¿quien traspasa es el responsable?
- **Reglas:** RN-10, RN-15, RN-19.
- **Resultado:** *Éxito:* nuevo responsable, ticket En progreso. *Cancelación:* no se elige destino; nada cambia. *Fallo:* un técnico no responsable no puede traspasar.

### P-07 Agendar visita

- **Casos:** CU-05. **Actor:** Técnico responsable, con sesión.
- **Inicio:** el técnico elige "Agendar visita" en el ticket.
- **Precondiciones:** sesión iniciada; ticket En progreso asignado al técnico.
- **Datos de entrada:** fecha, hora y lugar o nota de ubicación.
- **Pasos:** 1) el técnico indica los datos; 2) el producto comprueba que fecha y hora sean futuras; 3) guarda la visita (o reemplaza la vigente, si se modifica); 4) el empleado la ve al consultar su ticket con su código o por correo.
- **Decisiones:** ¿fecha y hora presentes y futuras? ¿ya existe una visita vigente?
- **Reglas:** RN-10, RN-16.
- **Resultado:** *Éxito:* visita guardada y visible para técnico y empleado. *Cancelación:* no se guarda; queda la visita anterior, si había. *Fallo:* fecha u hora pasada o vacía; no se guarda y se indica. Si al empleado no le conviene, lo dice en un comentario (P-02) y el técnico modifica la visita (CU-05 A3, D17).

### P-08 Resolver ticket

- **Casos:** CU-04. **Actor:** Técnico responsable, con sesión.
- **Inicio:** el técnico abre el ticket y elige "Marcar como Resuelto".
- **Precondiciones:** sesión iniciada; ticket En progreso asignado al técnico.
- **Datos de entrada:** nota de resolución.
- **Pasos:** 1) el producto muestra el detalle; 2) el técnico escribe la nota y marca como Resuelto; 3) el producto comprueba que la nota no esté vacía y que el ticket esté En progreso con él como responsable; 4) cambia el estado a Resuelto y guarda nota y fecha de resolución.
- **Decisiones:** ¿nota vacía? ¿es el responsable? ¿está En progreso?
- **Reglas:** RN-10, RN-17, RN-18.
- **Resultado:** *Éxito:* ticket Resuelto (estado final) con nota visible para el empleado, que lo consulta con su código o por correo. *Cancelación:* no se marca; el ticket sigue En progreso. *Fallo:* nota vacía, ticket no asignado al técnico o ticket Abierto; el estado no cambia.
- **Después de resolver (CU-04 A3, D16):** si la falla persiste, el ticket no se reabre; el empleado reporta una falla nueva (P-01, RN-18).

## 12. Reglas del negocio

| Id | Condición | Comportamiento exigido (si se cumple / si no se cumple) | Motivo | Procesos |
|---|---|---|---|---|
| RN-01 Creación | Se envía un reporte. | Si es válido, se crea un ticket Abierto. / Si no, no se crea ticket. | Decisión del estudiante (estados, CU-01 R2) | P-01 |
| RN-02 Código | Se crea un ticket. | Recibe un código único, distinto de cualquier otro (TF-0001 es solo un ejemplo). / Nunca dos tickets comparten código. | Decisión del estudiante (CU-01 R3); formato: propuesta del agente aprobada en la fase 1 | P-01, P-02 |
| RN-03 Dirección por categoría | Un ticket tiene categoría. | Hardware y Software → Soporte de equipos; Red y Accesos → Infraestructura. / No aplica: la categoría es obligatoria. | D1, D2 | P-01, P-04, P-05 |
| RN-04 Consulta | El empleado busca por código o por correo. | Con código existente se muestra el ticket; con correo se listan solo los tickets reportados con ese correo (código, título, estado y fecha, CU-02 A2). / Aviso de no encontrado, sin mostrar tickets. | Decisión del estudiante (código, fase 1); D11 (correo); contenido de la lista aprobado en la fase 3 | P-02 |
| RN-05 Información visible al empleado | El empleado ve un ticket. | Muestra título, categoría, prioridad, estado, técnico asignado, visita, nota de resolución y comentarios, cada uno solo si existe. / Lo que no existe no se muestra. | CU-02 [motivo no registrado] | P-02 |
| RN-06 Comentarios | El empleado comenta. | Si el ticket no está Resuelto y el comentario no está vacío, se agrega. / Si está Resuelto (solo lectura) o el comentario está vacío, no se agrega. | Decisión del estudiante (comentar); solo lectura: propuesta del agente aprobada en la fase 1 | P-02 |
| RN-07 Sin cuenta | Un empleado usa el producto. | Reporta y consulta sin iniciar sesión. / No aplica: no existe inicio de sesión para empleados. | Decisión del estudiante (fase 1); D6 | P-01, P-02, P-03 |
| RN-08 Ticket no modificable por el empleado | El ticket ya fue enviado. | El empleado solo puede comentar (RN-06). / No tiene opción de editar ni cancelar. | D12 | P-02 |
| RN-10 Sesión | Un técnico quiere actuar. | Con sesión iniciada y grupo asignado, accede. / Sin sesión no accede; credenciales incorrectas → aviso genérico; cuenta sin grupo → sin acceso. | D6, D7; aviso genérico y cuenta sin grupo: propuestas del agente aprobadas en la fase 3 (CU-06 A1, A3) | P-03 a P-08 |
| RN-11 Cola por defecto | El técnico abre la cola. | Ve primero los tickets Abiertos y En progreso de su grupo, de mayor a menor prioridad y, dentro de cada prioridad, del más antiguo al más reciente. / — | D4; orden: propuesta del agente aprobada en la fase 1 | P-04 |
| RN-12 Otro grupo | El técnico consulta la cola del otro grupo. | Puede verla y asignarse tickets; el ticket conserva categoría y grupo. / — | D4, D5 | P-04 |
| RN-13 Toma | El técnico intenta tomar un ticket. | Si está Abierto y sin asignar, pasa a En progreso con él como responsable. / Si no, no se puede tomar. | Propuesta del agente aprobada en la fase 1 (CU-03 A3, R2) | P-04 |
| RN-14 Corrección de categoría | El técnico cambia la categoría. | Si es del otro grupo, el ticket pasa a esa cola, Abierto y sin asignar; el empleado ve la nueva categoría al consultar, sin otro aviso (CU-03 A5). / Si es del mismo grupo: [PENDIENTE: efecto no descrito en las fuentes]. | D3, D15 | P-05 |
| RN-15 Traspaso | Un técnico intenta pasar un ticket a otro. | Si es el responsable, el técnico destino (de cualquier grupo) queda responsable y el ticket sigue En progreso. / Si no es el responsable, no puede. | D13, D14; responsable y En progreso: propuestas del agente aprobadas en la fase 3 (CU-03 R4, A6) | P-06 |
| RN-16 Visita | El técnico agenda una visita. | Si el ticket está En progreso y asignado a él y la fecha y hora son futuras, se guarda; máximo una vigente, modificable; el empleado la ve al consultar con su código o por correo, no acepta ni rechaza y objeta por comentario (CU-05 A3). / Fecha u hora pasada o vacía: no se guarda. | Decisión del estudiante (agendar); D17; una vigente: propuesta del agente aprobada en la fase 1 | P-07, P-02 |
| RN-17 Resolución | El técnico marca un ticket como Resuelto. | Si es el responsable, el ticket está En progreso y la nota no está vacía, pasa a Resuelto. / Si no, el estado no cambia. | Decisión del estudiante (nota y estado); nota obligatoria: propuesta del agente aprobada en la fase 1 | P-08 |
| RN-18 Sin reapertura | La falla persiste tras resolver. | El empleado reporta una falla nueva (P-01; CU-04 A3). / El ticket Resuelto no se reabre. | D16 | P-08, P-01 |
| RN-19 Cambio de grupo del técnico | El área de TI cambia a un técnico de grupo. | Sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase (CU-06 A5). / — | D18 | P-03, P-06, P-08 |

**Nota de numeración (ES-02):** RN-09 y CA-09 no existen. ES-01 usa RN-01…RN-08 y CA-01…CA-08; ES-02 empieza en RN-10 y CA-10 para separarlos. Se mantiene así para no desfasar las referencias de la fase 2 (decisión del estudiante, fase 3).

**Pieza técnica que hará cumplir cada regla (diseño propuesto en ET-01 y ET-02; nada está implementado):**

| Regla | Pieza técnica prevista | Fuente |
|---|---|---|
| RN-01 | `reportSchema` (Zod) bloquea el envío inválido; `createTicket` en `services/ticket-service.ts` crea el ticket Open. | ET-01 |
| RN-02 | `createTicket`: código `TF-` + número secuencial de 4 dígitos. | ET-01 (D30) |
| RN-03 | Grupo por categoría en `domain/ticket-rules.ts`, usado por `createTicket` y `changeCategory`; el usuario no elige el grupo. | ET-01, ET-02 |
| RN-04 | `getTicketByCode` y `listTicketsByEmail` (servicio); `emailSearchSchema` (Zod) en la búsqueda por correo. | ET-01 |
| RN-05 | `components/employee/TicketDetail.tsx` muestra solo los datos que existen. | ET-01 |
| RN-06 | `addComment` rechaza tickets Resolved y comentarios vacíos o con solo espacios (D42); `CommentForm` se oculta si el ticket está Resolved y no valida en el cliente: muestra junto al formulario el error del servicio. | ET-01 (D42) |
| RN-07 | Las rutas `/` y `/empleado` no tienen ingreso; no existe sesión para empleados. | ET-01 |
| RN-08 | `TicketDetail` sin acciones de edición ni cancelación; el servicio no ofrece funciones de edición para el empleado. | ET-01 |
| RN-10 | `services/auth-service.ts` (`signInTechnician`), `stores/session-store.ts` (Zustand) y la vista condicionada de `pages/TechnicianPage.tsx`. Guardia visual simulada, no autorización real (D31). | ET-02 |
| RN-11 | `listQueue` con el orden de `domain/ticket-rules.ts`. | ET-02 |
| RN-12 | Grupo mostrado como estado local de `TicketQueue`; grupo en la query key; `assignTicket` acepta tickets del otro grupo. | ET-02 |
| RN-13 | `assignTicket` y transiciones permitidas en `domain/ticket-rules.ts`. | ET-02 |
| RN-14 | `changeCategory` + grupo por categoría en `domain/ticket-rules.ts`; `CategoryForm`. | ET-02 |
| RN-15 | `transferTicket` (rechaza si no es el responsable) y `listTechnicians`; `TransferForm`. | ET-02 |
| RN-16 | `scheduleVisit` + comprobación de fecha futura en `domain/ticket-rules.ts`; `VisitForm`. | ET-02 |
| RN-17 | `resolveTicket` (rechaza nota vacía o ticket que no está In progress); `ResolveForm`. | ET-02 |
| RN-18 | Transiciones de `domain/ticket-rules.ts` (Resolved es final); `addComment` rechaza Resolved. | ET-01, ET-02 |
| RN-19 | Sin código específico: la responsabilidad está en el ticket y no depende del grupo del técnico. | ET-02 |

## 13. Datos necesarios y su significado

Origen: **U** = lo ingresa el usuario; **P** = lo conoce o calcula el producto.

**P-01 Reportar falla**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Nombre del solicitante | U (empleado) | Quién reporta. | Sí | Texto no vacío | Ve: técnico [PENDIENTE: RN-05 no lo incluye en la vista del empleado]. Modifica: nadie después de enviar (RN-08). |
| Correo corporativo | U (empleado) | Contacto del empleado y clave de búsqueda. | Sí | Formato de correo [PENDIENTE: comprobación de dominio, pregunta abierta] | Ve: técnico (contacto). Modifica: nadie después de enviar. |
| Título | U | Resumen de la falla. | Sí | Texto no vacío | Ven: empleado y técnico. Modifica: nadie después de enviar. |
| Descripción | U | Detalle de la falla. | Sí | Texto no vacío | Ve: técnico. Modifica: nadie después de enviar. |
| Prioridad | U | Urgencia elegida por el empleado. | Sí | Baja, Media, Alta, Crítica | Ven: ambos. Modifica: nadie después de enviar. |
| Categoría | U | Tipo de falla; determina el grupo. | Sí | Hardware, Software, Red, Accesos | Ven: ambos. Modifica: el técnico (RN-14). |
| Código | P | Identificador único para consultar. | Sí (se genera siempre) | Único; TF-0001 es un ejemplo | Ven: ambos. No se modifica. |
| Fecha de creación | P | Cuándo se creó; sirve para ordenar la cola. | Sí | Fecha | Ven: técnico (cola) y empleado (lista por correo). |
| Estado | P | Situación del ticket. | Sí | Abierto, En progreso, Resuelto | Ven: ambos. Cambia por acciones del técnico (sección 15). |
| Grupo | P (derivado de la categoría) | Cola en la que está. | Sí | Soporte de equipos, Infraestructura | Ve: técnico. Cambia solo al corregir categoría. |

**P-02 Consultar y comentar**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Código buscado | U | Ticket a consultar. | Uno de los dos | Texto | Empleado. |
| Correo buscado | U | Para listar sus tickets. | Uno de los dos | Correo | Empleado. |
| Comentario | U (empleado) | Información adicional. | No (si se envía, no vacío) | Texto no vacío | Ven: empleado y técnico. Agrega: empleado, solo si no está Resuelto. |
| Fecha del comentario | P | Cuándo se comentó. | Sí | Fecha | Ven: ambos. |

**P-03 Ingresar como técnico**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Usuario y contraseña | U (técnico); cuentas creadas por TI | Credenciales. | Sí | Los creados por TI | Modifica: área de TI, fuera del producto. |
| Grupo del técnico | P (asignado por TI) | Cola por defecto. | Sí para acceder | Soporte de equipos, Infraestructura | Modifica: área de TI, fuera del producto. |

**P-04 a P-06 Tomar, corregir, traspasar**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Filtros | U (técnico) | Acotan la cola. | No | Prioridad y/o categoría | Técnico. |
| Técnico responsable | P (registrado al tomar o traspasar) | Quién atiende el ticket. | No (vacío si Abierto) | Un técnico con cuenta | Ven: ambos. Cambia: al tomar (P-04), al traspasar (P-06, solo el responsable) o queda vacío al pasar al otro grupo (P-05). |
| Nueva categoría | U (técnico) | Corrección de clasificación. | Sí en P-05 | Hardware, Software, Red, Accesos | Técnico. |
| Técnico destino | U (técnico responsable) | Nuevo responsable. | Sí en P-06 | Técnico de cualquier grupo | Técnico responsable. |

**P-07 Agendar visita**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Fecha y hora | U (técnico) | Cuándo será la visita. | Sí | Futuras | Ven: ambos. Modifica: técnico responsable. |
| Lugar o nota de ubicación | U (técnico) | Dónde. | [PENDIENTE: las fuentes solo validan fecha y hora] | Texto | Ven: ambos. Modifica: técnico responsable. |

**P-08 Resolver ticket**

| Dato | Origen | Significado | Obligatorio | Valores permitidos | Quién lo ve / modifica |
|---|---|---|---|---|---|
| Nota de resolución | U (técnico) | Constancia de la solución. | Sí | Texto no vacío | Ven: ambos. No se modifica (Resuelto es final). |
| Fecha de resolución | P | Cuándo se resolvió. | Sí | Fecha | [PENDIENTE: las fuentes no indican quién la ve]. |

## 14. Validaciones, permisos y restricciones

**Permisos por actor:**

| Actor | Puede | Condición | No puede |
|---|---|---|---|
| Empleado | Reportar una falla; consultar por código o correo; comentar. | Sin sesión; comentar solo si el ticket no está Resuelto. | Iniciar sesión; editar o cancelar un ticket enviado; comentar un ticket Resuelto; aceptar o rechazar visitas; reabrir. |
| Técnico de Nivel 2 | Ver la cola de su grupo y la del otro; filtrar; tomar tickets; corregir la categoría. | Sesión iniciada y grupo asignado; tomar solo tickets Abiertos sin asignar. | Actuar sin sesión; tomar un ticket ya asignado. |
| Técnico responsable del ticket | Traspasar; agendar o modificar la visita; resolver. | Ticket En progreso asignado a él; visita con fecha y hora futuras; nota no vacía. | Resolver un ticket Abierto; reabrir un ticket Resuelto. |
| Técnico no responsable | — | — | Traspasar, agendar visita o resolver ese ticket. |
| Área de TI (externa) | Crear cuentas, asignar y cambiar grupos. | Fuera del producto. | — (no actúa dentro del producto). |

**Respuestas del producto ante datos faltantes, inválidos o acciones prohibidas.** Las fuentes no fijan la redacción exacta de los mensajes; se describe su contenido.

| Situación | Respuesta del producto (contenido del mensaje) | ¿Se puede reintentar? |
|---|---|---|
| Reporte con campo vacío o solo espacios | No envía; señala el campo que falta; conserva lo escrito. | Sí, completando el campo. |
| Correo con formato inválido | No envía; señala el campo de correo. | Sí, corrigiéndolo. |
| Código inexistente | Informa que no encontró ningún ticket con ese código; no revela otros. | Sí. |
| Correo sin tickets | Informa que no hay tickets asociados a ese correo. | Sí. |
| Comentario vacío o con solo espacios | El servicio `addComment` lo rechaza y no se agrega; el error se muestra junto al formulario de comentario, después del retraso simulado (D42). | Sí, escribiendo texto. |
| Comentar un ticket Resuelto | El ticket se muestra en solo lectura, sin opción de comentar. | No (si la falla persiste, reportar una falla nueva). |
| Ingreso con campos vacíos | No envía el formulario. | Sí. |
| Credenciales incorrectas | Aviso genérico, sin indicar qué dato falló. | Sí. |
| Cuenta sin grupo | Sin acceso; indica contactar al área de TI. | Solo después de que TI asigne el grupo. |
| Acción técnica sin sesión | No accede a la cola ni actúa sobre tickets. | Sí, tras iniciar sesión. |
| Tomar un ticket ya asignado | No se puede tomar desde la cola. [PENDIENTE: contenido del mensaje no definido en las fuentes] | No, para ese ticket. |
| Técnico no responsable intenta traspasar o resolver | No se permite. [PENDIENTE: contenido del mensaje no definido en las fuentes] | No, salvo que el ticket se le traspase. |
| Resolver sin nota | No cambia el estado; pide la nota. | Sí, escribiendo la nota. |
| Resolver un ticket Abierto | No se permite; debe tomarse primero (pasar a En progreso). | Sí, tras tomarlo. |
| Visita con fecha u hora pasada o vacía | No se guarda y se indica. | Sí, con fecha y hora futuras. |

**Validaciones del cliente y garantías de un servicio (fase 3).** En el diseño propuesto, Zod valida en el navegador el formulario de reporte y la búsqueda por correo (sección 26); el resto de reglas (toma, traspaso, visita, resolución, comentario en Resuelto, sesión) las comprueba el servicio simulado con `domain/ticket-rules.ts` (sección 25). El comentario vacío es una regla del servicio, no una validación del cliente: `CommentForm` no valida y `addComment` lo rechaza (D42). Como ese servicio también corre en el navegador (D19, provisional por D34), **ninguna de estas comprobaciones es hoy una garantía de un servicio externo**: el acceso del técnico es una guardia visual con credenciales de prueba (D31), no una autorización. Las garantías del lado del servicio dependen del bloqueo D34.

## 15. Estados y cambios permitidos

Ciclo del ticket (ES-02 RF-03):

| Desde | Hacia | Actor | Condición | Efecto |
|---|---|---|---|---|
| — | Abierto | Empleado (al reportar) | Reporte válido (RN-01). | Ticket con código, sin responsable, en la cola del grupo de su categoría. |
| Abierto | En progreso | Técnico | Ticket Abierto y sin asignar; sesión iniciada (RN-13). | El técnico queda responsable. |
| En progreso | Abierto | Técnico | Cambia la categoría a una del otro grupo (RN-14). | Sin responsable, en la cola del otro grupo. |
| En progreso | En progreso | Técnico responsable | Traspaso a otro técnico (RN-15). | Cambia el responsable; categoría y grupo se conservan. |
| En progreso | Resuelto | Técnico responsable | Nota no vacía (RN-17). | Se guardan nota y fecha de resolución. |
| Resuelto | — | — | Estado final (RN-18). | No se reabre; solo lectura para el empleado. |

**Cambios no permitidos:** Abierto → Resuelto; Resuelto → cualquier estado; cualquier cambio hecho por el empleado (RN-08).

**Respuestas temporales:** mensajes como "cargando" o un error al consultar o enviar no son estados del ticket; no cambian su estado ni se registran. En la fase 3, ET-01 y ET-02 las tratan como estados de la interfaz administrados por TanStack Query (carga durante el retraso simulado, error de una consulta o mutación, envío pendiente); se describen en la sección 27. El envío pendiente del reporte no tiene indicador visible: el botón de envío sigue activo mientras la mutación `createTicket` está pendiente (D47). Los textos exactos de esos mensajes siguen sin definirse.

**Operaciones sin ciclo de estados:**
- **Sesión del técnico:** solo hay sesión iniciada o no; las fuentes no le dan estados de negocio propios.
- **Visita:** no tiene estados; hay como máximo una vigente, que se modifica reemplazándola (RN-16). El empleado no la confirma ni la rechaza (D17).
- **Comentarios:** se agregan y no cambian.

## 16. Cálculos y ejemplos

**No aplica.** El producto no realiza cálculos numéricos. El orden de la cola (RN-11) y la correspondencia categoría → grupo (RN-03) son reglas, no cálculos: aplican un criterio de orden y una tabla fija.

**Implementación propuesta (fase 3):** el orden de la cola, el grupo por categoría y la comprobación de fecha futura de la visita se ubicarán como funciones puras en `domain/ticket-rules.ts` (ET-02), probadas con Vitest (sección 28).

## 17. Alternativas, errores y recuperación

| Alternativa (fuente) | Qué ve el usuario | Qué cambia / qué se mantiene | Cómo continuar |
|---|---|---|---|
| Campo vacío (CU-01 A1) | Se señala el campo que falta. | No se crea ticket; se conserva lo escrito. | Completar y reenviar. |
| Abandono del formulario (CU-01 A2) | — | No se crea ticket. | Volver a reportar. |
| Correo inválido (CU-01 A3) | Se señala el campo de correo. | No se crea ticket. | Corregir y reenviar. |
| Código inexistente (CU-02 A1) | Aviso de que no se encontró. | No se muestra ningún ticket. | Reintentar o buscar por correo. |
| Código perdido (CU-02 A2) | Lista de tickets del correo. | Nada cambia. | Elegir un ticket de la lista. |
| Correo sin tickets (CU-02 A3) | Aviso de que no hay tickets. | Nada cambia. | Revisar el correo y reintentar. |
| Comentario vacío (CU-02 A4) | El comentario no se envía. | Nada cambia. | Escribir texto. |
| Ticket Resuelto (CU-02 A5) | Ticket en solo lectura. | No admite comentarios. | Si la falla persiste, reportar una falla nueva (D16). |
| Cola vacía (CU-03 A1) | Mensaje de cola vacía. | Nada cambia. | Ver la cola del otro grupo o volver más tarde. |
| Filtro sin resultados (CU-03 A2) | Aviso. | Nada cambia. | Quitar el filtro. |
| Ticket ya asignado (CU-03 A3) | No se puede tomar. | El responsable se mantiene. | Elegir otro ticket. |
| Ticket del otro grupo (CU-03 A4) | La cola del otro grupo. | Al tomarlo, conserva categoría y grupo. | Asignárselo. |
| Ticket mal clasificado (CU-03 A5) | El ticket deja su cola si pasa al otro grupo. | Nueva categoría; Abierto y sin asignar en el otro grupo. | Otro técnico lo toma. |
| Traspaso (CU-03 A6) | Nuevo responsable. | Sigue En progreso; categoría y grupo se mantienen. | El nuevo técnico continúa. |
| Nota vacía (CU-04 A1) | Se pide la nota. | Sigue En progreso. | Escribir la nota. |
| Ticket no asignado al técnico (CU-04 A2) | No puede resolverlo. | Nada cambia. | Lo resuelve el responsable. |
| Falla persiste después de resuelta (CU-04 A3; D16) | El ticket sigue Resuelto, en solo lectura. | No se reabre. | Reportar una falla nueva (CU-01). |
| Fecha pasada o vacía (CU-05 A1) | Se indica el error. | No se guarda la visita. | Indicar fecha y hora futuras. |
| Cambio de visita (CU-05 A2) | Se muestra la visita más reciente. | Reemplaza la vigente. | El empleado la ve al consultar con su código o por correo. |
| La visita no le conviene al empleado (CU-05 A3; D17) | La visita sigue visible; no hay botones de aceptar o rechazar. | La visita no cambia hasta que el técnico la modifique. | El empleado lo indica en un comentario; el técnico modifica la visita (A2). |
| Credenciales incorrectas (CU-06 A1) | Aviso genérico. | Sin acceso. | Reintentar. |
| Campos vacíos al ingresar (CU-06 A2) | El formulario no se envía. | Sin acceso. | Completar. |
| Cuenta sin grupo (CU-06 A3) | Sin acceso; contactar al área de TI. | Sin acceso. | Pedir a TI que asigne el grupo. |
| Cerrar sesión (CU-06 A4) | Página pública. | Fin de la sesión. | Volver a ingresar. |
| Técnico cambiado de grupo (CU-06 A5; RN-19, D18) | — | Sus tickets siguen a su cargo. | Resolverlos o traspasarlos. |

## 18. Criterios de aceptación y ejemplos comprobables

> Estos criterios describen el **comportamiento esperado**. **No son pruebas ejecutadas**: ninguno se ha comprobado sobre el producto. El plan técnico que comprobará su implementación está separado, en la sección 28.

| Id | Proceso | Reglas | Condición inicial | Acción | Resultado esperado |
|---|---|---|---|---|---|
| CA-01 | P-01 | RN-01, RN-02 | Formulario vacío. | Enviar los seis datos válidos. | Se crea un ticket Abierto y se muestra su código. |
| CA-02 | P-01 | RN-01 | Formulario con un dato vacío o correo inválido. | Enviar. | No se crea el ticket y se señala el campo. |
| CA-03 | P-01 | RN-02 | Existe un ticket. | Crear otro ticket. | Los dos tienen códigos distintos. |
| CA-04 | P-01, P-04 | RN-03 | Sin tickets previos. | Reportar uno de categoría Red y otro de Software. | El de Red aparece en la cola de Infraestructura; el de Software, en la de Soporte de equipos. |
| CA-05 | P-02 | RN-04, RN-05 | Existe un ticket. | Consultar con su código; luego con un código inexistente. | Se muestra el ticket; con el inexistente, aviso y ningún ticket. |
| CA-06 | P-02 | RN-04 | Tickets reportados con distintos correos. | Buscar por un correo; luego por uno sin tickets. | Solo se listan los de ese correo; con el otro, aviso. |
| CA-07 | P-02 | RN-06 | Un ticket no resuelto y uno Resuelto. | Comentar en ambos. | En el no resuelto, el comentario queda visible para el técnico; en el Resuelto no se puede. |
| CA-08 | P-02 | RN-08 | Ticket enviado. | El empleado lo consulta. | No hay opción de editarlo ni cancelarlo. |
| CA-10 | P-03 | RN-10 | Técnico sin sesión. | Intentar acceder a la cola; ingresar con credenciales incorrectas. | Sin acceso; aviso genérico. |
| CA-11 | P-04 | RN-11 | Técnico con sesión; tickets de varias prioridades y fechas. | Abrir la cola. | Tickets de su grupo, de mayor a menor prioridad y, a igual prioridad, del más antiguo al más reciente. |
| CA-12 | P-04 | RN-12 | Ticket Abierto en el otro grupo. | Asignárselo. | Queda asignado y conserva su categoría. |
| CA-13 | P-04 | RN-13 | Ticket Abierto sin asignar; otro ya asignado. | Tomar ambos. | El primero pasa a En progreso con el técnico como responsable; el segundo no se puede tomar. |
| CA-14 | P-05 | RN-14 | Ticket de categoría del grupo propio. | Cambiar a una categoría del otro grupo. | Aparece en la cola del otro grupo, Abierto y sin asignar; el empleado ve la nueva categoría. |
| CA-15 | P-06 | RN-15 | Ticket En progreso con un responsable. | Traspasar como responsable; intentar como no responsable. | Tras el traspaso, el nuevo técnico es responsable y sigue En progreso; el no responsable no puede. |
| CA-16 | P-07, P-02 | RN-16 | Ticket En progreso asignado al técnico. | Agendar con fecha pasada o vacía; luego con una válida. | La primera no se guarda; la válida se ve en la consulta del empleado. |
| CA-17 | P-08 | RN-17 | Ticket En progreso; otro Abierto. | Resolver sin nota; intentar resolver el Abierto. | Ninguno pasa a Resuelto. |
| CA-18 | P-08, P-02 | RN-06, RN-18 | Ticket Resuelto. | Intentar reabrirlo o comentarlo. | No se puede. |
| CA-19 | P-06, P-08 | RN-19 | Técnico con tickets asignados. | El área de TI lo cambia de grupo. | Sus tickets asignados siguen a su cargo. |

*No existe CA-09 en las fuentes: ES-01 termina en CA-08 y ES-02 empieza en CA-10. Desde el 14/11/2026, ES-02 lo declara en una nota de numeración (decisión del estudiante, fase 3).*

## 19. Relación entre casos, procesos, reglas y criterios

| Caso de uso | Proceso | Reglas | Datos / estados | Criterios | Especificación fuente |
|---|---|---|---|---|---|
| CU-01 | P-01 | RN-01, RN-02, RN-03, RN-07 | Datos del reporte, código, fecha de creación, grupo; — → Abierto | CA-01, CA-02, CA-03, CA-04 | ES-01 |
| CU-02 | P-02 | RN-04, RN-05, RN-06, RN-07, RN-08 | Código o correo buscado, comentario; Resuelto = solo lectura | CA-05, CA-06, CA-07, CA-08, CA-18 | ES-01 |
| CU-06 | P-03 | RN-07, RN-10, RN-19 | Usuario, contraseña, grupo del técnico | CA-10, CA-19 | ES-02 |
| CU-03 | P-04 | RN-10, RN-11, RN-12, RN-13 | Filtros, responsable; Abierto → En progreso | CA-04, CA-11, CA-12, CA-13 | ES-02 (y ES-01 para RN-03) |
| CU-03 | P-05 | RN-03, RN-10, RN-14 | Nueva categoría, grupo; En progreso → Abierto | CA-14 | ES-02 |
| CU-03 | P-06 | RN-10, RN-15, RN-19 | Técnico destino, responsable; En progreso → En progreso | CA-15, CA-19 | ES-02 |
| CU-05 | P-07 | RN-10, RN-16 | Fecha, hora, lugar; sin ciclo | CA-16 | ES-02 |
| CU-04 | P-08 | RN-10, RN-17, RN-18 | Nota y fecha de resolución; En progreso → Resuelto | CA-17, CA-18 | ES-02 |

## 20. Cambios respecto de la primera entrega

| Cambio | Antes (fase 1) | Ahora (fase 2) | Motivo / decisión | Tipo | Fuentes afectadas |
|---|---|---|---|---|---|
| Grupos por categoría | Cola única de Nivel 2. | Dos grupos (Soporte de equipos, Infraestructura); cola propia por defecto, ver y tomar del otro grupo; corrección de categoría. | D1–D5 | Modificación de alcance | CU-01, CU-03, ES-01, ES-02 |
| Inicio de sesión de técnicos y CU-06 | Sin inicio de sesión para nadie; pregunta abierta sobre cómo identificar al técnico. | Los técnicos inician sesión (CU-06); cuentas y grupos fuera del producto. Exclusión pasa a "inicio de sesión para empleados". | D6, D7 | Modificación de alcance | CU-03, CU-04, CU-05, CU-06, ES-02 |
| Correo obligatorio | Cinco campos; sin dato de contacto. | Seis campos, con correo corporativo obligatorio y validación de formato. | D9, D10 | Modificación de alcance | CU-01, ES-01 |
| Búsqueda por correo | Solo por código; sin recuperación del código perdido. | Consulta por código o por correo, con riesgo aceptado. | D11 | Modificación de alcance | CU-02, ES-01 |
| Empleado no edita ni cancela | Exclusión implícita, propuesta del agente. | Decisión del estudiante: solo puede comentar (RN-08, CA-08). | D12 | Precisión de regla | ES-01 |
| Traspaso de tickets | Pregunta abierta "¿puede reasignarse?". | El responsable pasa el ticket a un técnico concreto de cualquier grupo; sigue En progreso. | D13, D14 | Modificación de alcance | CU-03, ES-02 |
| Aviso de cambio de categoría | — | El empleado lo ve al consultar; sin aviso aparte. | D15 | Precisión de regla | ES-02 (RN-14) |
| Falla persistente | Pregunta abierta. | Se reporta una falla nueva. | D16 | Precisión de regla | ES-02 (RN-18) |
| Respuesta del empleado a la visita | Pregunta abierta. | No acepta ni rechaza; objeta por comentario. | D17 | Precisión de regla | ES-02 (RN-16) |
| Cambio de grupo del técnico | — | Sus tickets siguen a su cargo. | D18 | Precisión de regla | ES-02 (RN-19) |
| Organización en especificaciones | Solo casos de uso. | Dos especificaciones por actor (ES-01, ES-02) y secciones 11 a 20. | D8 | Corrección de redacción | ES-01, ES-02, este documento |
| Pantallas | Cinco pantallas. | Se agrega "Ingreso de técnicos"; cola con el otro grupo; consulta por código o correo; más acciones en el detalle. | Derivado de D4–D7, D11, D13 | Corrección de redacción | Sección 6 |
| Mejoras futuras | Notificaciones, recuperación de código, reapertura. | Solo notificaciones. | D11, D16 | Corrección de redacción | Sección 5 |

**Lo que se mantuvo igual:** los estados Abierto → En progreso → Resuelto; la prioridad elegida por el empleado; que un ticket Resuelto no se reabre; el empleado sin cuenta; el Nivel 1 fuera de los actores; la ausencia de notificaciones.

### Correcciones posteriores a la aprobación (14/11/2026, D26)

Antes de derivar las especificaciones técnicas, el estudiante decidió corregir las inconsistencias de los casos aprobados (preguntas abiertas ya resueltas por D15–D18, propuestas del agente marcadas como pendientes de revisión, el paso 5 de CU-05 y la ausencia de RN-09/CA-09). Cada corrección se hizo con una revisión separada `ahk-use-case` (o `ahk-spec`), se validó con `specs.validate` sin errores y se volvió a aprobar.

| Documento | Corrección | Tipo | Revisión |
|---|---|---|---|
| CU-02 | Se aprobó el contenido de la lista de A2 (código, título, estado y fecha), que era propuesta del agente. | Aprobación de propuesta | Reaprobado |
| CU-03 | Se incorporó D15 a A5; se aprobaron R4 (solo el responsable traspasa) y que el ticket siga En progreso al traspasarlo. Sin preguntas abiertas. | Incorporación de decisión y aprobación de propuestas | Reaprobado |
| CU-04 | Se incorporó D16 como A3; el resultado observable dice ahora "con su código o por correo" (coherente con CU-02 y D11). Sin preguntas abiertas. | Incorporación de decisión y corrección de redacción | Reaprobado |
| CU-05 | Paso 5 ajustado a "con su código o por correo"; se incorporó D17 como A3; la pregunta del dato de contacto se cerró con D9–D10 (interpretación del agente aceptada por el estudiante). Sin preguntas abiertas. | Incorporación de decisión y corrección de redacción | Reaprobado |
| CU-06 | Se aprobaron A1, A3 y A4 (propuestas del agente) y se incorporó D18 como A5. Sin preguntas abiertas. | Aprobación de propuestas e incorporación de decisión | Reaprobado |
| ES-01 | Sin cambios de contenido (el estudiante eligió no añadir los datos de la lista a RN-04). | — | Reaprobada |
| ES-02 | Se añadió la nota de numeración: RN-09 y CA-09 no existen y se mantiene la numeración desde RN-10/CA-10 (elección del estudiante "A"). | Corrección de redacción | Reaprobada |

Estas correcciones no cambian reglas ni alcance: incorporan a los casos decisiones ya tomadas en la fase 2 y aprueban propuestas que ya se aplicaban en ES-01 y ES-02. CU-01 no cambió.

## 21. Stack y matriz de herramientas obligatorias

### 21.1 Paquetes y versiones

**Ya instalados (base existente, `package.json`, 14/11/2026):**

| Paquete | Versión | Comentario |
|---|---|---|
| `react`, `react-dom` | 19.2.8 | Coincide con la versión de la cohorte. |
| `vite` | 8.2.2 | Base del proyecto. |
| `typescript` | 6.0.3 | Base del proyecto. |
| pnpm (`packageManager`) | 11.17.0 | Cumple. |
| Node (entorno) | v26.7.0 | **No cumple** la versión exigida (Node 22, ≥ 22.22.0); diferencia declarada (D25). |

**Propuestos (no instalados; la instalación queda para la fase de construcción, con autorización y revisión separadas):**

| Paquete | Versión de la cohorte | Compatibilidad declarada / motivo |
|---|---|---|
| `react-router` | 8.3.1 | Se importa desde `react-router` (v8 elimina `react-router-dom`); modo declarativo. |
| `@tanstack/react-query` | 5.102.8 | Administración de datos del servidor (bloqueo D34, ver 21.2). |
| `zustand` | 5.0.15 | Sesión simulada del técnico (D22). |
| `zod` | 4.4.3 | Imports desde `zod/v4`. |
| `@mantine/form` | 9.4.1 | Mismo número de versión que `@mantine/core`; `schemaResolver` integrado (sin `mantine-form-zod-resolver`). |
| `@mantine/core` | 9.4.1 | Componentes visuales de las pantallas nuevas (D48) y `Modal`. |
| `@mantine/hooks` | 9.4.1 | Dependencia necesaria de Mantine: la documentación de Mantine 9.0.0 indica instalar `@mantine/core` junto con `@mantine/hooks` (D37). El Modal no usa `useDisclosure`; se controla con `useState` (D28, D37). |
| `@mantine/notifications` | 9.4.1 | Toast de error cuando falla el envío del reporte (D38); misma versión que el resto de Mantine. Justificación abajo. |
| Vitest | [PENDIENTE: versión de Vitest de la cohorte] | Pruebas puras de esquemas, reglas y servicio (ET-01, ET-02). La consigna pide "Vitest de la cohorte" sin indicar el número. |

**Justificación de `@mantine/notifications` (D38):** la consigna dice "Toast Notification no es obligatorio. No añadas una librería de notificaciones para cumplir esta consigna". El paquete no se añade para cumplir ese punto ni ningún otro requisito: el estudiante decidió mostrar el error de envío del reporte como toast por la experiencia del empleado. Solo se usa para ese error; el éxito sigue confirmándose con el Modal. Es un riesgo declarado (sección 29).

**No se añaden:** `mantine-form-zod-resolver` (la consigna lo prohíbe), `persist` de Zustand (D32). *(La duda sobre `@mantine/hooks` como dependencia de `@mantine/core` quedó resuelta por D37.)*

### 21.2 Matriz de herramientas obligatorias

| Herramienta | Versión | Caso o regla de origen | Responsabilidad concreta | Pantalla o módulo consumidor | Comprobación prevista |
|---|---|---|---|---|---|
| React y React DOM | 19.2.8 (instalada) | Todos los casos | Componentes, props y estado local de las vistas internas (D20), de los filtros (D22) y del código creado que abre el Modal (D28, D37). | `pages/EmployeePage.tsx`, `pages/TechnicianPage.tsx`, `components/employee/*`, `components/technician/*` | Build en verde; recorridos manuales en el navegador (sección 28). |
| React Router | 8.3.1 | Secciones de la sección 6; CU-06 R2 / RN-10 (sección del técnico); RN-07 (empleado sin ingreso) | Navegación declarativa entre tres secciones (`/`, `/empleado`, `/tecnico`) y ruta desconocida `*` (D20, D30); `useNavigate` en el manejador del botón de cerrar sesión: `signOut()` y luego `navigate('/')` (CU-06 A4, D39); menú con tres `NavLink` (Home `/` con `end`, Report or Track `/empleado`, Technicians `/tecnico`) que resalta el enlace activo con `className` según `isActive` (D45). | `AppRoutes.tsx`, `main.tsx` (`BrowserRouter`); `components/Header.tsx` (`NavLink`, D45); manejador del botón de cerrar sesión (`useNavigate`) | Recorrido manual de navegación (sección 28): los tres enlaces del menú llevan a `/`, `/empleado` y `/tecnico` y marcan el activo; una ruta desconocida muestra el aviso con enlace a `/` (ET-01, "Navegación (D43, D44, D45)"). |
| TanStack Query | 5.102.8 | RN-04, RN-05, RN-06 (CU-02); RN-01, RN-02 (CU-01); RN-11 a RN-17 (CU-03 a CU-05) | Consultas: ticket por código, tickets por correo, cola por grupo y técnicos; mutaciones con invalidación. **La consulta remota real está BLOQUEADA (D34):** el diseño con datos fijos (D19) es provisional y no cumple el requisito de la consigna hasta que exista un servicio viable. | `queries/ticket-keys.ts`, `queries/use-ticket-queries.ts`; consumidores: `TicketLookup`, `TicketDetail`, `CommentForm`, `ReportForm`, `TicketQueue`, `TechnicianTicketDetail`, formularios de acciones, `SignInForm` (mutación de ingreso) | Vitest sobre las funciones del servicio; recorrido manual de carga, error, vacío y éxito. Petición de red real: bloqueada. |
| Zustand | 5.0.15 | CU-06 (RN-10), CU-03 a CU-05 (acciones que identifican al técnico) | Sesión simulada del técnico: `technician: { id, name, group } \| null`, acciones `signIn` y `signOut`; solo en memoria (D22, D31, D32). | `stores/session-store.ts`; consumidores: `TechnicianPage`, `SignInForm`, `TicketQueue`, `TechnicianTicketDetail` y formularios de acciones | Recorrido manual: sin sesión solo se ve el ingreso (CA-10); al recargar vuelve el ingreso (D32). |
| Zod | 4.4.3 | RF-01, RN-01, CA-02 (CU-01 A1, A3); RN-04, CA-06 (CU-02 A2) | Esquemas `reportSchema`, `emailSearchSchema` y `corporateEmailSchema` compartido (D24). | `schemas/ticket-schemas.ts` | Vitest con entradas válidas e inválidas (sección 26). |
| Mantine Form | 9.4.1 | CU-01 (reporte), CU-02 (búsqueda por correo), CU-06 (ingreso, sin Zod), CU-03 a CU-05 (acciones, sin Zod) | Valores y errores de los formularios; conexión con Zod mediante `schemaResolver(schema, { sync: true })`; `form.reset()` al cerrar el Modal (D36). | `ReportForm`, `TicketLookup`, `SignInForm`, `TransferForm`, `VisitForm`, `ResolveForm`, `CategoryForm` | Recorrido manual: error debajo del campo (`getInputProps`, D48) y datos conservados tras un error de envío (D35, D38). |
| Mantine Core (Modal y componentes, D48) | 9.4.1 | CU-01 paso 6, RN-02, CA-01, CA-02; CU-02 a CU-06 (pantallas nuevas) | `MantineProvider` y estilos; `Modal` de confirmación del reporte con el código (D23, D28, D35, D36, D37). Componentes de las pantallas nuevas (D48): empleado con `TextInput`, `Textarea`, `Select`, `Button` y `Modal`; técnico con `TextInput`, `PasswordInput`, `Select`, `Textarea`, `Button` y `Table` (cola). Los campos reciben `form.getInputProps`, así el error de Zod aparece debajo del campo. Las páginas existentes conservan su CSS. No se añade `@mantine/dates` (componente de fecha y hora de la visita: pregunta abierta 8.4 d). | `components/employee/ReportConfirmationModal.tsx`, `main.tsx`; `components/employee/*` y `components/technician/*` (`TicketQueue` con `Table`) | Recorrido manual: el Modal se abre solo tras un envío exitoso, no se abre ante un error (se ve el toast de error, D38) y al cerrarlo el formulario queda vacío; el error de cada campo aparece debajo del campo (D48). |

**Paquete no obligatorio añadido:** `@mantine/notifications` 9.4.1 (D38) muestra el toast de error de `createTicket` (`notifications.show`), con `<Notifications />` una sola vez dentro de `MantineProvider` en `main.tsx` y sus estilos después de los de core. Consumidor: la mutación `createTicket` (`onError`). Comprobación prevista: recorrido manual con un envío fallido. No responde a ningún requisito de la consigna (justificación en 21.1).

**Uso de Vitest:** pruebas puras de esquemas, reglas del dominio y servicio simulado (ET-01, ET-02). No se instala otra infraestructura de pruebas.

### 21.3 Equivalencias de idioma (D29)

| Concepto | Español (casos, reglas, criterios) | Inglés (interfaz y tipos) |
|---|---|---|
| Prioridad | Baja, Media, Alta, Crítica | Low, Medium, High, Critical (ya existen en el código) |
| Categoría | Hardware, Software, Red, Accesos | Hardware, Software, Network, Access (ya existen en el código) |
| Estado | Abierto, En progreso, Resuelto | Open, In progress, Resolved (propuesta del agente aprobada, D30) |
| Grupo | Soporte de equipos, Infraestructura | Device Support, Infrastructure (propuesta del agente aprobada, D30) |

## 22. Arquitectura y responsabilidades

**Base existente (14/11/2026):** navegación por estado en `src/App.tsx` (`Page`: landing, services, industries, certifications, create, dashboard); los tickets viven en `useState` de `App` y se pierden al recargar; `src/types/ticket.ts` con `TicketInput` sin correo y estado solo `Open`; `src/pages/Dashboard.tsx` lista tickets sin sesión, grupos ni acciones. No existe almacén global.

**Piezas propuestas y sus responsabilidades (ET-01, ET-02):**

| Capa | Pieza | Responsabilidad |
|---|---|---|
| Arranque | `main.tsx` | Proveedores en este orden: `MantineProvider` (con `<Notifications />` como hermano de la app, D38) → `QueryClientProvider` → `BrowserRouter` → `AppRoutes` (D30). Estilos: `@mantine/core/styles.css` y después `@mantine/notifications/styles.css`. |
| Rutas | `AppRoutes.tsx` | Tabla declarativa de rutas `/`, `/empleado`, `/tecnico`, `*`. |
| Menú | `components/Header.tsx` (existente, se modifica) | Reemplaza sus seis entradas por estado con tres `NavLink`: Home (`/`, con `end`), Report or Track (`/empleado`) y Technicians (`/tecnico`); resalta el enlace activo con `className` según `isActive`. Está en todas las secciones como vuelta a `/`. Ya no muestra Services, Industries, Certifications ni el contador de tickets (D45). |
| Páginas | `pages/EmployeePage.tsx` | Sección del empleado: solo elige la vista interna de `/empleado` (reportar / consultar / detalle), en estado local (D41). |
| Páginas | `pages/TechnicianPage.tsx` | Sección del técnico: muestra el ingreso o la cola según la sesión de Zustand; ticket elegido en estado local. |
| Componentes del empleado | `ReportForm`, `ReportConfirmationModal`, `TicketLookup`, `TicketDetail`, `CommentForm` | Formulario de reporte, Modal de confirmación, búsqueda por código o correo, detalle (RN-05, RN-08) con botón "Volver" a "Consultar ticket" (D44) y comentario (RN-06). `ReportForm` contiene `useForm`, la mutación `createTicket`, el código creado (`useState`) y el `ReportConfirmationModal` (D41). |
| Componentes del técnico | `SignInForm`, `TicketQueue`, `QueueFilters`, `TechnicianTicketDetail`, `TransferForm`, `VisitForm`, `ResolveForm`, `CategoryForm` | Ingreso, cola con grupo y filtros locales, detalle con botón "Volver" a la cola (D44) y formularios de acciones. |
| Hooks de datos | `queries/ticket-keys.ts`, `queries/use-ticket-queries.ts` | Fábrica de query keys y hooks `useQuery` / `useMutation` que usan los componentes. |
| Servicios | `services/ticket-service.ts`, `services/auth-service.ts` | Acceso a datos (simulado, provisional por D34) e ingreso simulado (D31). |
| Datos semilla | `data/ticket-seed.ts`, `data/technician-seed.ts` | Tickets y técnicos ficticios iniciales, sin datos personales (D19, D31). |
| Dominio | `domain/ticket-rules.ts` | Reglas puras: orden de la cola, grupo por categoría, transiciones permitidas, fecha futura. |
| Validación | `schemas/ticket-schemas.ts` | Esquemas Zod del reporte y de la búsqueda por correo. |
| Estado global | `stores/session-store.ts` | Sesión simulada del técnico (Zustand). |
| Tipos | `types/ticket.ts` | `Ticket`, `TicketSummary` y valores permitidos. |

No se usan layouts ni rutas hijas (D20): cada sección es una página con sus vistas internas.

**Componentes visuales (Mantine Core, D48):** las pantallas nuevas usan componentes de Mantine Core; las páginas existentes (Landing, Services, Industries, Certifications) conservan su CSS actual.

- Empleado: `TextInput` (nombre, correo, título, código de búsqueda, correo de búsqueda), `Textarea` (descripción, comentario), `Select` (prioridad, categoría), `Button` (envíos, cambio de vista, "Volver") y `Modal` (D23).
- Técnico: ingreso con `TextInput` (usuario), `PasswordInput` (contraseña) y `Button`; cola con `Table` (código, título, categoría, prioridad, estado, técnico asignado, fecha), `Select` (grupo mostrado, prioridad, categoría) y `Button` (tomar); detalle y acciones con `Select` (técnico destino del traspaso, nueva categoría), `Textarea` (nota de resolución), `TextInput` (lugar de la visita) y `Button` (acciones, "Volver", cierre de sesión).
- Fecha y hora de la visita: el componente concreto queda abierto (pregunta abierta 8.4 d); no se añade `@mantine/dates`.
- Riesgo: las pantallas nuevas pueden verse distintas de las existentes; se adaptan colores con el tema de `MantineProvider`.

**Árbol de carpetas propuesto (unión de ET-01 y ET-02). Es un plan, no archivos ya generados:**

```
src/
  main.tsx
  AppRoutes.tsx
  types/
    ticket.ts
  data/
    ticket-seed.ts
    technician-seed.ts
  services/
    ticket-service.ts
    auth-service.ts
  domain/
    ticket-rules.ts
  queries/
    ticket-keys.ts
    use-ticket-queries.ts
  schemas/
    ticket-schemas.ts
  stores/
    session-store.ts
  pages/
    EmployeePage.tsx               # solo la vista interna de /empleado (D41)
    TechnicianPage.tsx
  components/
    Header.tsx                     # existente; pasa a tres NavLink (D45)
    employee/
      ReportForm.tsx               # formulario, envío, código creado y Modal (D41)
      ReportConfirmationModal.tsx
      TicketLookup.tsx
      TicketDetail.tsx
      CommentForm.tsx
    technician/
      SignInForm.tsx
      TicketQueue.tsx              # Table de Mantine (D48)
      QueueFilters.tsx
      TechnicianTicketDetail.tsx
      TransferForm.tsx
      VisitForm.tsx
      ResolveForm.tsx
      CategoryForm.tsx
```

Piezas existentes que se retirarán cuando las reemplacen las nuevas: la navegación por estado de `App.tsx` (paso 6) y `pages/Dashboard.tsx` (paso 11). [PENDIENTE: ET-01 no indica dónde quedan las vistas existentes de Inicio (Landing, Services, Industries, Certifications) dentro del árbol.]

## 23. Navegación con React Router

Modo declarativo (`BrowserRouter`, `Routes`, `Route` desde `react-router`), sin loaders ni actions de Router (D20).

| Ruta | Pantalla | Propósito | Parámetros | Casos |
|---|---|---|---|---|
| `/` | Inicio | Presentar el servicio y dar acceso a reportar, consultar o ingresar como técnico. Vistas internas existentes: Landing, Services, Industries, Certifications; Services, Industries y Certifications se abren desde la página de inicio (D45). | Ninguno | CU-01, CU-02, CU-06 (accesos) |
| `/empleado` | Sección del empleado | Reportar una falla · Consultar ticket (por código o por correo) · Detalle, como vistas internas en estado local. | Ninguno: el código y el correo buscados no van en la URL (D20). | CU-01, CU-02 |
| `/tecnico` | Sección del técnico | Ingreso (sin sesión) o cola y detalle del ticket (con sesión), en estado local (D21). | Ninguno | CU-03, CU-04, CU-05, CU-06 |
| `*` | Página no encontrada | Aviso con enlace a `/` (D30). | — | — |

- **Enlaces:** desde Inicio hacia `/empleado` y `/tecnico`, según las acciones de la pantalla Inicio (sección 6).
- **Menú (D45):** `Header` muestra tres `NavLink` de React Router: Home (`/`, con `end` para que solo se marque en la raíz), Report or Track (`/empleado`) y Technicians (`/tecnico`); el enlace activo se resalta con `className` según `isActive`. El menú está en todas las secciones, de modo que siempre hay un enlace de vuelta a `/`. Services, Industries y Certifications salen del menú y se abren desde la página de inicio como vistas internas de `/`; el contador de tickets desaparece del menú. Los nombres de los enlaces fueron propuestos por el agente y aprobados con D45.
- **Vista inicial de `/empleado`:** "Reportar falla" (D43); un control de `EmployeePage` cambia a "Consultar ticket".
- **Navegación de vuelta entre vistas internas (D44):** las vistas de detalle tienen un botón "Volver" que cambia el estado local a la vista anterior: en `/empleado`, `TicketDetail` vuelve a "Consultar ticket"; en `/tecnico`, `TechnicianTicketDetail` vuelve a la cola. Consecuencia declarada: como las vistas internas no tienen URL propia (D20), el "Atrás" del navegador sale de la sección, no vuelve a la vista interna anterior.
- **Abrir o recargar una URL directamente:** `/empleado` se abre en la vista "Reportar falla" (D43); se pierden los tickets creados durante la sesión, porque los datos simulados viven en memoria (D19), y la vista interna en la que estaba (D20). `/tecnico` al recargar muestra el formulario de ingreso, porque la sesión solo vive en memoria (D32). Una ruta desconocida muestra la página no encontrada.
- **Acceso restringido:** `/tecnico` muestra el ingreso si no hay sesión en Zustand y la cola si la hay (D21). Es una **guardia visual en el cliente, no autorización**: las credenciales son de prueba y visibles en el código (D31) y no existe un servicio que autorice las acciones. Una autorización real dependería de un servicio externo que no existe (bloqueo D34).
- **Cerrar sesión (CU-06 A4, D39):** el manejador del botón llama a `signOut()`, que vacía la sesión, y luego a `navigate('/')` (`useNavigate` de React Router), de modo que el técnico vuelve a la página pública, como dice CU-06 A4. Si después vuelve a abrir `/tecnico`, ve el formulario de ingreso porque ya no hay sesión (D21).
- **Layouts y rutas hijas:** no se usan; no aportan con solo tres secciones (D20).

## 24. Propiedad del estado y uso de Zustand

| Dato | Propietario | Motivo / fuente |
|---|---|---|
| Tickets (detalle por código, lista por correo, cola por grupo) | Caché de TanStack Query | Datos del servicio; nunca se copian a Zustand ni a otro estado (D22). |
| Lista de técnicos para el traspaso | Caché de TanStack Query (`['technicians']`) | ET-02. |
| Estado de envío y error de las mutaciones | `useMutation` de TanStack Query | En `onError` de `createTicket` se muestra el toast de error con `notifications.show` (D38, modifica D35); el toast no guarda datos del ticket. |
| Valores y errores del formulario de reporte | Mantine Form (`useForm` en `ReportForm`) | D24, D41; `form.reset()` al cerrar el Modal, en el mismo componente (D36, D41). |
| Valores y errores de la búsqueda por correo | Mantine Form (con Zod) | D24. |
| Código escrito en la búsqueda por código | [PENDIENTE: ET-01 solo dice que no usa Zod e impide enviar vacío; no indica si lo administra Mantine Form o estado local.] | ET-01 |
| Código o correo **enviados** (entrada de la query) | Estado local React, fijado en el evento de submit | Activa la query sin `useEffect` (D30). |
| Código del ticket recién creado (abre el Modal) | Estado local React (`useState` en `ReportForm`); el Modal está abierto mientras haya código | D28, D37, D41. |
| Vista interna de cada sección y ticket elegido por el técnico | Estado local React (en el empleado, `EmployeePage` solo administra la vista interna, D41, con valor inicial "Reportar falla", D43) | D20, D21, D43. |
| Grupo mostrado (propio u otro) y filtros de prioridad y categoría | Estado local de la vista de cola | D22; los filtros se aplican al renderizar. |
| Usuario y contraseña al ingresar | Mantine Form (sin Zod) mientras se escriben | D24; la contraseña nunca pasa a Zustand (D31). |
| Valores de traspaso, visita, nota y categoría | Mantine Form (sin Zod) | D33. |
| Sesión del técnico (`id`, `name`, `group`) | **Zustand** | D22, D31, D32. |
| Sección actual | URL (React Router) | D20. |

**Store requerido: `stores/session-store.ts` (Zustand, solo en memoria):**

- **Qué guarda:** `technician: { id, name, group } | null`. Nunca la contraseña (D31) ni tickets (D22).
- **Acciones:** `signIn(technician)` y `signOut()`, que reinicia con `set(store.getInitialState())`.
- **Quién lo modifica:** `SignInForm`, en el `onSuccess` de la mutación de ingreso (`signIn`); el manejador del botón de cerrar sesión, que llama a `signOut()` y luego a `navigate('/')` (D39). [PENDIENTE: ET-02 no indica qué componente muestra el botón de cerrar sesión.]
- **Quién lo consume (con selectores, `useSessionStore((s) => s.technician)`):** `TechnicianPage` (decide entre ingreso y cola), `TicketQueue` (grupo propio por defecto) y `TechnicianTicketDetail` con sus formularios (el técnico que actúa es una entrada de `assignTicket`, `changeCategory`, `transferTicket`, `scheduleVisit` y `resolveTicket`).
- **Por qué es global:** la misma identidad la necesitan varios componentes independientes de la sección del técnico; pasarla por props atravesaría la página, la cola, el detalle y cada formulario.
- **Qué queda fuera y cómo se evita duplicar:** los tickets solo están en la caché de Query; los filtros son locales; los valores del formulario son de Mantine Form. Sin `persist` ni almacenamiento del navegador (D32): al recargar se pierde la sesión.

## 25. Datos, servicios y límites de integración

> **BLOQUEO (D34): no existe todavía un servicio remoto real viable para la consulta de TanStack Query.** La consigna exige al menos una consulta remota real y aclara que una lista local fija no se convierte en estado remoto por envolverla en una consulta. El diseño de esta sección (D19) es **provisional** y no se presenta como solución del requisito. Queda pendiente de la respuesta del docente. [PENDIENTE: respuesta del docente sobre el servicio remoto]
>
> **El bloqueo cubre los dos flujos:** el del empleado (ET-01, D34) y el del técnico (ET-02, D40). La cola y las acciones del técnico usan el mismo servicio simulado provisional que el reporte y la consulta del empleado.

**Contratos existentes verificados:** ninguno. No hay endpoints definidos y **no se inventa ninguno**. No se usa el backend docente, porque corresponde a otro dominio; tampoco se implementa ni se modifica.

**Contrato provisional del servicio simulado (hipótesis de diseño, ET-01 y ET-02).** Las funciones devuelven promesas con un retraso simulado corto; los datos viven en un arreglo en memoria inicializado desde `data/ticket-seed.ts` y se pierden al recargar.

| Función | Entrada | Salida | Errores / rechazo | Regla |
|---|---|---|---|---|
| `createTicket` | Datos validados del reporte | `Ticket` creado, estado Open, código `TF-` + 4 dígitos, grupo derivado | [PENDIENTE: ET-01 no define motivos de rechazo; D35 y D38 describen la respuesta de la interfaz si rechaza] | RN-01, RN-02, RN-03 |
| `getTicketByCode` | Código | `Ticket` | "No encontrado" | RN-04, CA-05 |
| `listTicketsByEmail` | Correo | `TicketSummary[]` (código, título, estado, fecha); puede ser vacía | — (lista vacía = aviso en la interfaz) | RN-04, CA-06 |
| `addComment` | Código, texto | `Ticket` actualizado | Rechaza si el ticket está Resolved o si el texto está vacío o solo tiene espacios (D42) | RN-06, CA-07, CU-02 A4 |
| `listQueue` | Grupo | Tickets Open e In progress del grupo, ordenados | — | RN-11, RN-12 |
| `assignTicket` | Código, técnico | Ticket In progress con responsable | Rechaza si ya tiene responsable | RN-13, CA-13 |
| `changeCategory` | Código, categoría, técnico | Si cambia de grupo: Open y sin responsable | [PENDIENTE: efecto con categoría del mismo grupo, como en RN-14] | RN-14, CA-14 |
| `transferTicket` | Código, técnico actual, técnico destino | Nuevo responsable; sigue In progress | Rechaza si no es el responsable | RN-15, CA-15 |
| `scheduleVisit` | Código, técnico, fecha/hora, lugar | Guarda o reemplaza la única visita | Rechaza fecha pasada o vacía | RN-16, CA-16 |
| `resolveTicket` | Código, técnico, nota | Resolved con nota y fecha | Rechaza nota vacía o ticket que no está In progress | RN-17, RN-18, CA-17, CA-18 |
| `listTechnicians` | — | Técnicos de cualquier grupo | — | RN-15 |
| `signInTechnician` (`auth-service.ts`) | Usuario, contraseña | `{ id, name, group }` | Error genérico si no coinciden (RN-10, CA-10); error "sin grupo, contacte a TI" (CU-06 A3) | RN-10 |

**Proyección para la interfaz:** la lista por correo usa `TicketSummary` (código, título, estado y fecha; CU-02 A2). El detalle del empleado muestra solo los datos de RN-05 que existan; la vista del técnico muestra además los datos del reporte (incluido el correo, sección 6).

**Fronteras de validación:** en el cliente, Zod valida el reporte y la búsqueda por correo antes de llamar al servicio; las reglas del ticket (toma, traspaso, visita, resolución, comentario en Resolved) las comprueba el servicio usando `domain/ticket-rules.ts`, y el error se muestra junto al formulario. El comentario vacío o con solo espacios no se valida en el cliente: lo rechaza `addComment` (D42). Mientras el servicio sea simulado, todas estas comprobaciones ocurren en el navegador; ninguna es una garantía de un servicio externo (sección 14).

**Secretos y acceso:** no hay claves, tokens ni credenciales reales en el cliente. Las contraseñas de los técnicos semilla son datos de prueba visibles en el código (D31) y no deben confundirse con seguridad. Si un servicio remoto futuro requiriera un secreto, se registrará la dependencia y se acordará una solución antes de considerarlo integrado.

## 26. Formularios, Zod y Mantine Modal

### 26.1 Formulario elegido: reporte de falla (CU-01, ES-01 RF-01)

| Campo (interfaz en inglés, D29) | Regla funcional | Valor inicial | Schema Zod propuesto (`reportSchema`) | Inválido (ejemplos derivados de RF-01) |
|---|---|---|---|---|
| Nombre del solicitante | RF-01: obligatorio, texto no vacío; solo espacios = vacío (CU-01 A1) | Vacío | `z.string().trim().min(1)` | Campo vacío; campo con solo espacios. |
| Correo corporativo | RF-01: obligatorio, formato de correo (CU-01 A3, R4) | Vacío | `corporateEmailSchema` = `z.email({ error: … })` | Campo vacío; texto sin formato de correo electrónico. (El dominio no se comprueba: pregunta abierta 8.4 b.) |
| Título | RF-01: obligatorio, texto no vacío | Vacío | `z.string().trim().min(1)` | Campo vacío; solo espacios. |
| Descripción | RF-01: obligatorio, texto no vacío | Vacío | `z.string().trim().min(1)` | Campo vacío; solo espacios. |
| Prioridad | RF-01: Baja, Media, Alta o Crítica (CU-01 R1, CA3) | Sin selección, también tras `form.reset()`; sin valor por defecto (D46) | `z.enum(['Low', 'Medium', 'High', 'Critical'])` | Prioridad sin selección (D46); un valor fuera de la lista. |
| Categoría | RF-01: Hardware, Software, Red o Accesos (CA3) | Sin selección, también tras `form.reset()`; sin valor por defecto (D46) | `z.enum(['Hardware', 'Software', 'Network', 'Access'])` | Categoría sin selección (D46); un valor fuera de la lista. |

- **Válido:** los seis campos con texto no vacío, un correo con formato de correo electrónico y prioridad y categoría de las listas (CA-01).
- **Mensajes:** se definen con `{ error }` en cada regla y se muestran junto al campo (CA-02). [PENDIENTE: redacción de los mensajes (en inglés, D29).]
- **Valores iniciales:** los campos de texto empiezan vacíos y prioridad y categoría sin selección (D46), coherente con D36 (al cerrar el Modal el formulario "queda vacío" volviendo a `initialValues`). Si se envía sin elegir prioridad o categoría, `z.enum` rechaza el valor y el error aparece junto al campo (CA-02).

**Cadena regla → schema → formulario → respuesta visible:** RF-01 / RN-01 / CA-02 → `reportSchema` en `schemas/ticket-schemas.ts` → `useForm({ initialValues, validate: schemaResolver(reportSchema, { sync: true }) })` en `ReportForm` → cada campo (`TextInput`, `Textarea`, `Select`, D48) recibe `form.getInputProps(campo)` → al enviar, Mantine Form ejecuta el resolver; si hay errores, no se envía y el error aparece debajo del campo, conservando lo escrito (CU-01 A1, A3) → si es válido, se llama a la mutación `createTicket`.

**Comportamiento del submit:** válido → `createTicket`; éxito → se abre el Modal (26.3); error → el Modal no se abre, toast de error y datos conservados (D35, D38). Mientras la mutación está pendiente, el botón de envío sigue activo y no muestra indicador propio (D47). Riesgo declarado: un doble clic puede crear dos tickets con códigos distintos y la interfaz no indica que el envío está en curso.

**`z.infer`:** si los tipos del formulario se derivan con `z.infer<typeof reportSchema>`, eso solo describe la forma en TypeScript; **no valida nada en ejecución**. La validación ocurre cuando corre el resolver (o `safeParse` en las pruebas).

### 26.2 Segundo formulario con Zod: búsqueda por correo (CU-02 A2)

`emailSearchSchema = { email: corporateEmailSchema }`, la misma regla de correo del reporte (D24). El campo es un `TextInput` que recibe `form.getInputProps` (D48). Con un correo sin formato válido no se envía y el error aparece debajo del campo; con uno válido, el valor enviado activa la consulta `['tickets', 'by-email', { email }]`. La búsqueda por código no usa Zod: solo impide enviar vacío. El ingreso del técnico y los formularios de acciones usan Mantine Form sin Zod (D24, D33); sus reglas las comprueba el servicio.

### 26.3 Modal de confirmación del reporte (D23, D28/D37, D35/D38, D36, D41)

| Aspecto | Diseño |
|---|---|
| Propósito | Confirmar que el ticket se creó y mostrar su código con el recordatorio de guardarlo (CU-01 paso 6, CA-01). |
| Disparador / quién lo abre | El `onSuccess` de la mutación `createTicket`: `ReportForm` guarda en `useState` el código creado (D41); el Modal está abierto mientras haya código (D28; motivo corregido en D37: es un estado que ya existe, sin un segundo estado). |
| Contenido | Código del ticket y recordatorio de guardarlo para consultar el estado. |
| Componente | `ReportConfirmationModal`, que recibe `opened`, `code` y `onClose`; lo renderiza `ReportForm` (D41). |
| Cierre | Con el botón de cierre o la X: `onClose` limpia el código guardado y llama a `form.reset()` en el mismo componente (`ReportForm`, que crea la instancia de `useForm`, D41), que vuelve a los valores iniciales y limpia los errores; el formulario queda vacío (D36). |
| Cancelación | No aplica: cuando el Modal se abre el ticket ya existe; no hay "cancelar" (D35). |
| Éxito | Es el único caso en que se abre. |
| Error | Si `createTicket` rechaza, el Modal **no** se abre; se muestra un toast de error con `notifications.show` (color rojo, mensaje de que no se pudo crear el ticket) y Mantine Form conserva los valores para reintentar (D38, modifica D35). |
| Reabrir | Otro envío exitoso abre el Modal con el nuevo código; no conserva nada del anterior. |
| Dónde vive la información | Código: estado local de `ReportForm` (D41). Valores del formulario: Mantine Form (`useForm` en `ReportForm`). Estado de error: `useMutation` (su `onError` muestra el toast, D38). Nada en Zustand. |

## 27. Recorridos técnicos y sincronización con TanStack Query

> Toda "consulta remota" de esta sección usa hoy el servicio simulado (D19), que **no** hace peticiones de red. La consulta remota real está bloqueada (D34, sección 25), tanto en los recorridos del empleado (ET-01) como en los del técnico (ET-02, D40).

| Recorrido | Pantalla | Acción | Validación | Acceso a datos | Estado | Resultado visible |
|---|---|---|---|---|---|---|
| Reportar (CU-01) | `/empleado` · `ReportForm` | Enviar el reporte | `reportSchema` vía `schemaResolver` | `useMutation(createTicket)` en `ReportForm` (D41); `onSuccess` guarda el código (abre el Modal) e invalida `['tickets']`; `onError` muestra el toast de error (D38) | Mantine Form y código creado en `useState`, ambos en `ReportForm`; al cerrar el Modal, limpia el código y `form.reset()` (D36, D41); mientras la mutación está pendiente, el botón de envío sigue activo y sin indicador propio (D47) | Modal con el código; error → toast de error, sin Modal y datos conservados; envío pendiente → sin indicador visible (D47) |
| Consultar por código (CU-02) | `/empleado` · `TicketLookup` → `TicketDetail` | Enviar el código | No vacío (sin Zod) | `useQuery(['tickets', 'by-code', { code }])` | Código enviado en estado local | Detalle (RN-05) o aviso de no encontrado |
| Consultar por correo (CU-02 A2) | `/empleado` · `TicketLookup` | Enviar el correo y elegir un ticket | `emailSearchSchema` | `useQuery(['tickets', 'by-email', { email }])` | Correo enviado en estado local | Lista (código, título, estado, fecha) o aviso de sin tickets |
| Comentar (CU-02) | `/empleado` · `CommentForm` | Enviar un comentario | Sin validación en el cliente; `addComment` rechaza el comentario vacío o con solo espacios y el ticket Resolved (D42) | `useMutation(addComment)`; `onSuccess` invalida `['tickets', 'by-code', { code }]`; `onError` muestra el mensaje del servicio junto al formulario de comentario (D42) | — | Comentario visible; oculto si Resolved; comentario vacío → error junto al formulario, después del retraso simulado (D42) |
| Ingresar (CU-06) | `/tecnico` · `SignInForm` | Enviar usuario y contraseña | No vacíos (Mantine Form sin Zod) | `useMutation(signInTechnician)`; `onSuccess` → `signIn` | Zustand | Cola del grupo, aviso genérico o "contacte a TI" |
| Ver cola y tomar (CU-03) | `/tecnico` · `TicketQueue` | Cambiar grupo, filtrar, tomar | Servicio + `ticket-rules.ts` | `useQuery(['tickets', 'queue', { group }])`; `useMutation(assignTicket)` invalida `['tickets']` | Grupo y filtros locales | Cola ordenada; ticket In progress con responsable |
| Corregir categoría (CU-03 A5) | Detalle técnico · `CategoryForm` | Elegir nueva categoría | Servicio | `useMutation(changeCategory)` invalida `['tickets']` | — | Ticket en la otra cola, Open y sin asignar |
| Traspasar (CU-03 A6) | Detalle técnico · `TransferForm` | Elegir técnico destino | Servicio (solo el responsable) | `useQuery(['technicians'])`; `useMutation(transferTicket)` invalida `['tickets']` | — | Nuevo responsable |
| Agendar visita (CU-05) | Detalle técnico · `VisitForm` | Indicar fecha, hora y lugar | Servicio (fecha futura) | `useMutation(scheduleVisit)` invalida `['tickets']` | — | Visita visible para técnico y empleado |
| Resolver (CU-04) | Detalle técnico · `ResolveForm` | Escribir nota y marcar Resuelto | Servicio (nota, responsable, In progress) | `useMutation(resolveTicket)` invalida `['tickets']` | — | Ticket Resolved con nota |
| Volver del detalle del empleado (D44) | `/empleado` · `TicketDetail` | Pulsar "Volver" | — | — | Vista interna de `EmployeePage` en estado local | Vista "Consultar ticket" |
| Volver del detalle del técnico (D44) | `/tecnico` · `TechnicianTicketDetail` | Pulsar "Volver" | — | — | Ticket elegido en estado local de `TechnicianPage` | Cola del técnico |
| Cerrar sesión (CU-06 A4) | `/tecnico` | Salir | — | — | Zustand `signOut()`; luego `navigate('/')` (`useNavigate`, D39) | Página pública `/`; al volver a `/tecnico`, formulario de ingreso |

**Consultas (identidad, función, condiciones y estados):**

| Query key | Función | Entrada | Condición de ejecución | Carga | Error | Vacío | Éxito |
|---|---|---|---|---|---|---|---|
| `['tickets', 'by-code', { code }]` | `getTicketByCode` | Código enviado | `enabled` solo cuando hay un código enviado | Indicador mientras dura el retraso simulado | Aviso "no encontrado" (CA-05) | — | Detalle del ticket |
| `['tickets', 'by-email', { email }]` | `listTicketsByEmail` | Correo enviado y válido | `enabled` solo cuando hay un correo enviado y válido | Indicador de carga | [PENDIENTE: ET-01 no define un error distinto de la lista vacía] | Aviso "no hay tickets asociados" (CA-06) | Lista de resúmenes |
| `['tickets', 'queue', { group }]` | `listQueue` | Grupo mostrado | La cola solo se muestra con sesión (ET-02); [PENDIENTE: ET-02 no define un `enabled` explícito] | Indicador de carga | [PENDIENTE: no definido en ET-02] | Mensaje de cola vacía (CU-03 A1); con filtros, aviso y opción de quitarlos (A2) | Cola ordenada (RN-11) |
| `['technicians']` | `listTechnicians` | — | Al usar el formulario de traspaso | Indicador de carga | [PENDIENTE: no definido en ET-02] | — | Selector de técnico destino |

- La entrada de las consultas se fija en el **evento** de submit (estado local); la query key cambia y TanStack Query consulta. No se usa `useEffect` para disparar consultas, copiar respuestas ni mantener filtros: los filtros se aplican al renderizar sobre los datos de la query.
- **Cambio confirmado:** una mutación se considera confirmada cuando la promesa del servicio se resuelve (`onSuccess`). Entonces se invalidan las consultas afectadas: `['tickets']` (todas las de tickets: cola, detalle y consulta del empleado) en las mutaciones del técnico y en `createTicket`; solo `['tickets', 'by-code', { code }]` en `addComment`. La mutación de ingreso no invalida consultas; actualiza la sesión en Zustand.
- Los estados de carga, error o envío pendiente son estados de la interfaz, no del ticket (sección 15).

## 28. Estrategia de verificación y límites de evidencia

> **Nada de esta sección se ha ejecutado.** Es el plan para cuando exista código. No hay pruebas, capturas ni resultados de producto.

| Criterio | Comprobación prevista | Resultado esperado | Herramienta / entorno | Límite de la evidencia |
|---|---|---|---|---|
| CA-01, CA-02 | Pruebas de `reportSchema` con entradas válidas e inválidas (vacío, solo espacios, correo inválido, prioridad o categoría sin selección, D46) | Válido pasa; inválido devuelve el error del campo | Vitest (prueba pura) | No prueba que el error se vea en pantalla. |
| CA-01, CA-02 | Recorrido del formulario, el Modal, el toast de error de envío (D38) y el formulario vacío al cerrar (D36) | Modal con código; error debajo de cada campo (D48); ante un error de envío, toast de error, sin Modal y datos conservados; formulario vacío al cerrar | Navegador (manual) | Manual; con servicio simulado. |
| CA-03 | Dos `createTicket` seguidos | Códigos distintos | Vitest | Solo sobre los datos en memoria. |
| CA-04 | Grupo derivado de la categoría | Network → Infrastructure; Software → Device Support | Vitest | — |
| CA-05, CA-06 | `getTicketByCode` y `listTicketsByEmail`; recorrido manual | Ticket o aviso; solo los tickets del correo o aviso | Vitest + navegador | Servicio simulado. |
| CA-07 | `addComment` sobre un ticket Resolved y con un comentario vacío o con solo espacios (D42); recorrido manual del envío de un comentario vacío | Rechazo en ambos casos; el error se ve junto al formulario de comentario, después del retraso simulado | Vitest + navegador (manual) | Servicio simulado; Vitest no muestra el error en pantalla, por eso se añade la prueba manual. |
| CA-08 | Revisión del detalle | Sin acciones de edición ni cancelación | Revisión manual | — |
| CA-10 | `signInTechnician`; recorrido sin sesión | Error genérico; sin sesión solo se ve el ingreso | Vitest + navegador | Guardia visual, no autorización real (D31). |
| CA-11 | Orden de la cola | Mayor a menor prioridad, más antiguo primero | Vitest | — |
| CA-12, CA-13 | `assignTicket` (otro grupo, ya asignado) | Se asigna conservando categoría; ya asignado se rechaza | Vitest | — |
| CA-14 | `changeCategory` y grupo por categoría; consulta del empleado | Otra cola, Open y sin asignar; el empleado ve la nueva categoría | Vitest + navegador | — |
| CA-15 | `transferTicket` | Solo el responsable traspasa; sigue In progress | Vitest | — |
| CA-16 | Fecha futura y `scheduleVisit`; consulta del empleado | Fecha pasada o vacía se rechaza; la válida se ve | Vitest + navegador | — |
| CA-17, CA-18 | Transiciones y `resolveTicket`; `addComment` en Resolved | Sin nota o desde Open no se resuelve; Resolved no se reabre ni se comenta | Vitest | — |
| CA-19 | Revisión del modelo | El responsable no depende del grupo del técnico | Revisión | No hay código que probar. |
| Navegación (D43, D44, D45) | Recorrido: usar los tres enlaces del menú; abrir y recargar `/empleado`; pulsar "Volver" en el Detalle; pulsar "Atrás" del navegador; abrir una ruta desconocida | Los tres enlaces del menú llevan a `/`, `/empleado` y `/tecnico` y marcan el activo; abrir o recargar `/empleado` muestra "Reportar falla"; "Volver" en el Detalle regresa a "Consultar ticket"; el "Atrás" del navegador sale de la sección; una ruta desconocida muestra el aviso con enlace a `/` | Navegador (manual) | Manual; comprobación definida en ET-01. |
| Vista inicial de `/empleado` (D43) | Recorrido: abrir `/empleado` directamente y recargarlo; usar el control de `EmployeePage` | Al abrir y al recargar se ve "Reportar falla"; el control cambia a "Consultar ticket" | Navegador (manual) | Manual; servicio simulado. |
| Botón "Volver" (D44) | Recorrido: abrir el detalle de un ticket en `/empleado` y pulsar "Volver"; con sesión, abrir el detalle de un ticket en `/tecnico` y pulsar "Volver" | En `/empleado` se ve "Consultar ticket"; en `/tecnico` se ve la cola | Navegador (manual) | Manual; servicio simulado. |
| "Atrás" del navegador (D44, D20) | Recorrido: desde una vista de detalle, pulsar "Atrás" del navegador | Se sale de la sección; no se vuelve a la vista interna anterior (consecuencia declarada) | Navegador (manual) | Manual. |
| CU-06 A4 (D39) | Recorrido: con sesión, cerrar sesión; después volver a abrir `/tecnico` | Cerrar sesión lleva a `/`; al volver a `/tecnico` aparece el formulario de ingreso | Navegador (manual) | Manual; sesión simulada (D31). |
| Store compartido | Recorrido: ingresar, ver cola, cerrar sesión, recargar | La sesión se refleja en la sección; al recargar vuelve el ingreso (D32) | Navegador (manual) | Derivado de CA-10 y D32; [PENDIENTE: no figura como comprobación explícita en ET-02]. |
| Build | `pnpm build` | En verde | Terminal | Un build no demuestra las integraciones. |
| Petición real | Consulta remota de TanStack Query contra un servicio | — | **Bloqueada (D34)** | No puede planificarse hasta que exista un servicio viable. |
| Despliegue | — | — | **Fuera de alcance** | Las fuentes no prevén publicación. |

## 29. Plan de construcción, dependencias y riesgos

Etapas en orden de dependencias (ET-01 pasos 1–6, D30; ET-02 pasos 7–11, D33). Sin fechas. La construcción necesita una autorización separada; aprobar este documento no la autoriza.

| # | Objetivo | Requisitos cubiertos | Archivos o módulos previstos | Criterio de cierre observable | Bloqueos externos |
|---|---|---|---|---|---|
| 1 | Instalar dependencias (incluidos `@mantine/hooks` y `@mantine/notifications`, D37, D38) y montar proveedores (incluido `<Notifications />`), rutas y el menú con `NavLink` (D45) sin cambiar el aspecto actual | Base para todos; D45 | `package.json`, `main.tsx`, `AppRoutes.tsx`, `components/Header.tsx` (D45) | `pnpm build` en verde; `/`, `/empleado`, `/tecnico` y `*` responden; los tres enlaces del menú llevan a `/`, `/empleado` y `/tecnico` y marcan el activo (D45); el aspecto actual no cambia | Autorización para instalar; Node 26 en vez de 22 (D25); [PENDIENTE: versión de Vitest] |
| 2 | Tipos, datos semilla y servicio simulado | RN-01 a RN-06; CA-03, CA-04, CA-05, CA-06, CA-07 | `types/ticket.ts`, `data/ticket-seed.ts`, `services/ticket-service.ts` | Pruebas Vitest del servicio en verde | **Consulta remota real bloqueada (D34)**: la etapa produce la versión provisional |
| 3 | Esquemas Zod | RF-01, RN-01, RN-04; CA-01, CA-02, CA-06 | `schemas/ticket-schemas.ts` | Pruebas Vitest de entradas válidas e inválidas en verde | Pregunta abierta del dominio del correo (no bloquea) |
| 4 | Formulario de reporte con Mantine Form y componentes de Mantine Core (D48), Modal y toast de error | CU-01; CA-01, CA-02; D35, D36, D38, D41, D43, D46, D48 | `ReportForm` (formulario, mutación, código creado y Modal, D41), `ReportConfirmationModal`, `EmployeePage` (solo la vista interna, inicial "Reportar falla", y el control que cambia a "Consultar ticket", D43), `queries/*` | Recorrido manual: `/empleado` abre y recarga en "Reportar falla" (D43), prioridad y categoría empiezan sin selección y, si se envía sin elegirlas, el error aparece junto al campo (D46); error debajo de cada campo (D48), Modal con código, toast de error y sin Modal ante un error de envío, formulario vacío al cerrar, con prioridad y categoría otra vez sin selección | — |
| 5 | Consulta por código y por correo, detalle y comentarios | CU-02; RN-04 a RN-08; CA-05 a CA-08; D44 | `TicketLookup`, `TicketDetail` (con botón "Volver", D44), `CommentForm` | Recorrido manual de consulta, avisos y comentario; sin comentario en Resolved; "Volver" lleva a "Consultar ticket" (D44) | — |
| 6 | Retirar la navegación por estado de `App.tsx` que reemplazan las rutas | D20 | `App.tsx` | Build en verde; las secciones se abren por ruta | — |
| 7 | Reglas puras | RN-03, RN-11, RN-13, RN-14, RN-16, RN-17, RN-18 | `domain/ticket-rules.ts` | Pruebas Vitest en verde | — |
| 8 | Técnicos semilla, `auth-service`, almacén de sesión e ingreso en `/tecnico` | CU-06; RN-10; CA-10 | `data/technician-seed.ts`, `services/auth-service.ts`, `stores/session-store.ts`, `TechnicianPage`, `SignInForm`, manejador del botón de cerrar sesión (`signOut()` + `navigate('/')`, D39) | Vitest de `signInTechnician`; recorrido: sin sesión solo ingreso, aviso genérico, cuenta sin grupo; cerrar sesión lleva a `/` y al volver a `/tecnico` aparece el ingreso (CU-06 A4) | Seguridad simulada (D31) |
| 9 | Cola (`Table` de Mantine, D48) con grupo propio/otro, filtros locales y toma | CU-03; RN-11 a RN-13; CA-11 a CA-13; D48 | `TicketQueue` (`Table`, D48), `QueueFilters` | Vitest de `assignTicket` y orden; recorrido de cola, filtros y toma | Consulta remota real bloqueada (D34) |
| 10 | Detalle con cambio de categoría, traspaso, visita y resolución | CU-03 A5–A6, CU-04, CU-05; RN-14 a RN-18; CA-14 a CA-18; D44 | `TechnicianTicketDetail` (con botón "Volver", D44), `CategoryForm`, `TransferForm`, `VisitForm`, `ResolveForm` | Vitest de las funciones; recorrido manual con la consulta del empleado actualizada; "Volver" lleva a la cola (D44) | — |
| 11 | Retirar `Dashboard.tsx` cuando la cola lo reemplace | — | `pages/Dashboard.tsx` | Build en verde sin `Dashboard.tsx` | — |

**Publicación:** las fuentes no prevén publicación; no se planifica destino, cuentas ni variables.

**Riesgos y cómo reducirlos:**

| Riesgo | Fuente | Reducción prevista |
|---|---|---|
| Sin servicio remoto real, el uso de TanStack Query no cumple la consigna, ni en el flujo del empleado (ET-01) ni en el del técnico (ET-02) | D19, D34, D40 | Declarado como bloqueo; consulta al docente antes de construir la etapa 2 de forma definitiva. |
| Node 26.7.0 en vez de Node 22 | D25 | Declarado; justificarlo ante el docente. |
| Ingreso y guardia simulados: contraseñas de prueba visibles; no es autorización | D31 | Declarado; datos ficticios, sin credenciales reales. |
| Al recargar se pierden sesión, tickets y vista interna | D19, D20, D32 | Declarado como consecuencia aceptada. |
| Versiones de documentación consultadas distintas de las exigidas (misma versión mayor) | ET-01, ET-02 | Comprobar el contrato contra la versión exigida al instalar. |
| Trazabilidad entre reglas en español e interfaz en inglés | D29 | Tabla de equivalencias (21.3). |
| La consigna dice "No añadas una librería de notificaciones para cumplir esta consigna" y se añade `@mantine/notifications` | D38 | Declarado; se usa solo para el error de envío por decisión de experiencia del estudiante, no para cumplir un requisito; justificado en 21.1. |
| El error del comentario vacío aparece después del retraso simulado, no al instante, porque `CommentForm` no valida en el cliente | D42 | Declarado como consecuencia aceptada; el error se muestra junto al formulario de comentario y se comprueba en el recorrido manual de CA-07 (sección 28). |
| El "Atrás" del navegador sale de la sección en lugar de volver a la vista interna anterior, porque las vistas internas no tienen URL propia | D20, D44 | Declarado como consecuencia aceptada; las vistas de detalle tienen un botón "Volver" y se comprueba en el recorrido manual (sección 28). |
| Services, Industries y Certifications dejan el menú y el contador de tickets desaparece; dependen de los enlaces de la página de inicio | D45 | Declarado como consecuencia aceptada; el menú conserva siempre la vuelta a `/`, donde están esos enlaces. |
| Mientras `createTicket` está pendiente, el botón de envío sigue activo: un doble clic puede crear dos tickets con códigos distintos y la interfaz no indica que el envío está en curso | D47 | Declarado como riesgo aceptado por elección del estudiante. |
| Las pantallas nuevas, con componentes de Mantine Core, pueden verse distintas de las páginas existentes, que conservan su CSS | D48 | Se reduce adaptando colores con el tema de `MantineProvider`. |

## 30. Trazabilidad técnica y cambios respecto de la segunda entrega

### 30.1 Matriz de trazabilidad

| Caso | Regla | Especificación funcional | Especificación técnica | Pieza responsable | Herramienta | Criterio y comprobación prevista |
|---|---|---|---|---|---|---|
| CU-01 | RN-01 | ES-01 | ET-01 | `reportSchema`, `ReportForm`, `createTicket` | Zod, Mantine Form, TanStack Query (mutación) | CA-01, CA-02: Vitest + recorrido |
| CU-01 | RN-02 | ES-01 | ET-01 | `createTicket`, `ReportConfirmationModal`; toast de error en `onError` (D38) | TanStack Query, Mantine Modal, `@mantine/notifications` (no obligatoria) | CA-01, CA-03: Vitest + recorrido (incluye el toast de error) |
| CU-01, CU-03 | RN-03 | ES-01 | ET-01, ET-02 | `domain/ticket-rules.ts`, `createTicket` | — (función pura) | CA-04: Vitest |
| CU-02 | RN-04 | ES-01 | ET-01 | `getTicketByCode`, `listTicketsByEmail`, `emailSearchSchema`, `TicketLookup` | TanStack Query (consulta, **bloqueada D34**), Zod, Mantine Form | CA-05, CA-06: Vitest + recorrido |
| CU-02 | RN-05 | ES-01 | ET-01 | `TicketDetail` | React, TanStack Query | CA-05: recorrido |
| CU-02 | RN-06 | ES-01 | ET-01 | `addComment` (rechaza Resolved y comentario vacío, D42), `CommentForm` (sin validación en el cliente; error en `onError`) | TanStack Query (mutación) | CA-07: Vitest + recorrido manual del error |
| CU-01, CU-02, CU-06 | RN-07 | ES-01 | ET-01 | Rutas `/` y `/empleado` sin ingreso | React Router (`NavLink`, D45) | CU-06 CA4: recorrido de navegación "Navegación (D43, D44, D45)" de ET-01 (sección 28) |
| CU-02 | RN-08 | ES-01 | ET-01 | `TicketDetail` sin edición | React | CA-08: revisión |
| CU-06 | RN-10 | ES-02 | ET-02 | `auth-service.ts`, `session-store.ts`, `TechnicianPage`, `SignInForm` | Zustand, React Router (`/tecnico`), TanStack Query (mutación), Mantine Form | CA-10: Vitest + recorrido |
| CU-03 | RN-11 | ES-02 | ET-02 | `listQueue`, `domain/ticket-rules.ts` | TanStack Query | CA-11: Vitest |
| CU-03 | RN-12 | ES-02 | ET-02 | `TicketQueue` (grupo local), `assignTicket` | TanStack Query | CA-12: Vitest |
| CU-03 | RN-13 | ES-02 | ET-02 | `assignTicket`, `domain/ticket-rules.ts` | TanStack Query (mutación) | CA-13: Vitest |
| CU-03 | RN-14 | ES-02 | ET-02 | `changeCategory`, `CategoryForm` | TanStack Query (mutación), Mantine Form | CA-14: Vitest + recorrido |
| CU-03 | RN-15 | ES-02 | ET-02 | `transferTicket`, `listTechnicians`, `TransferForm` | TanStack Query, Mantine Form, Zustand (técnico actual) | CA-15: Vitest |
| CU-05 | RN-16 | ES-02 | ET-02 | `scheduleVisit`, `domain/ticket-rules.ts`, `VisitForm` | TanStack Query (mutación), Mantine Form | CA-16: Vitest + recorrido |
| CU-04 | RN-17 | ES-02 | ET-02 | `resolveTicket`, `ResolveForm` | TanStack Query (mutación), Mantine Form | CA-17: Vitest |
| CU-04 | RN-18 | ES-02 | ET-01, ET-02 | Transiciones en `domain/ticket-rules.ts`, `addComment` | — (función pura), TanStack Query | CA-18: Vitest |
| CU-06 (A4) | RN-10 | ES-02 | ET-02 | `session-store.ts` (`signOut`), manejador del botón de cerrar sesión (`navigate('/')`, D39) | Zustand, React Router (`useNavigate`) | CU-06 A4: recorrido manual (cerrar sesión → `/`; volver a `/tecnico` → ingreso) |
| CU-06 | RN-19 | ES-02 | ET-02 | Modelo `Ticket` (responsable independiente del grupo) | — | CA-19: revisión del modelo |

**Uso trazable de cada herramienta obligatoria:** React Router → RN-07, RN-10; TanStack Query → RN-01, RN-02, RN-04 a RN-06, RN-10 a RN-18 (consulta remota real bloqueada, D34); Zustand → RN-10, RN-15 (y las acciones del técnico); Zod → RN-01, RN-04; Mantine Form → RN-01, RN-04, RN-10, RN-14 a RN-17; Mantine Modal → RN-02 (CU-01 paso 6).

### 30.2 Cambios desde la segunda entrega

**Nuevas decisiones técnicas (no cambian reglas ni alcance):**

| Cambio | Motivo / decisión | Fuentes afectadas | Revisión |
|---|---|---|---|
| Capa de datos simulada consumida por TanStack Query, provisional y con bloqueo declarado | D19, D34 | ET-01, ET-02 | Aprobadas por el estudiante |
| Rutas solo por sección e ingreso dentro de `/tecnico` | D20, D21 | ET-01, ET-02 | Aprobadas |
| Zustand solo para la sesión simulada, en memoria | D22, D31, D32 | ET-02 | Aprobada |
| Modal de confirmación del reporte, con `useState`, sin abrirse ante error y con formulario vacío al cerrar | D23, D28, D35, D36 | ET-01 (reaprobada tras D35 y D36) | Aprobada |
| Corrección del motivo de D28: `@mantine/hooks` 9.4.1 se instala con `@mantine/core`; el Modal sigue con `useState` | D37 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| Toast de error con `@mantine/notifications` 9.4.1 cuando falla el envío del reporte, en lugar del aviso sobre el formulario (modifica D35); riesgo declarado frente a la consigna | D38 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| Al cerrar sesión se navega a `/` con `useNavigate` después de `signOut()`; nueva decisión técnica que resuelve la contradicción entre CU-06 A4 y ET-02. CU-06 no cambia | D39 | ET-02 | Elección del estudiante; ET-02 reaprobada el 14/11/2026 |
| ET-02 declara el mismo bloqueo que ET-01: la cola y las acciones del técnico usan el mismo servicio simulado provisional y la consulta remota real queda bloqueada hasta la respuesta del docente; nueva decisión técnica que resuelve la inconsistencia entre ET-01 y ET-02 respecto de D34. Sin cambio de diseño | D40 | ET-02 | Elección del estudiante; ET-02 reaprobada el 14/11/2026 |
| `ReportForm` administra el formulario de reporte (`useForm`), la mutación `createTicket`, el código creado y el Modal; al cerrar el Modal limpia el código y llama a `form.reset()` en el mismo componente. `EmployeePage` solo elige la vista interna de `/empleado`. Resuelve el vacío de ET-01 sobre quién llama a `form.reset()` | D41 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| El comentario vacío o con solo espacios lo rechaza solo el servicio `addComment`; `CommentForm` no valida en el cliente y el error del servicio se muestra junto al formulario (`onError`), después del retraso simulado. Resuelve el vacío de ET-01 sobre qué pieza impide enviar un comentario vacío | D42 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| `/empleado` abre en la vista "Reportar falla", también al abrir o recargar la URL directamente; un control de `EmployeePage` cambia a "Consultar ticket". Resuelve qué vista interna abre `/empleado` por defecto y cuál se muestra al recargar | D43 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| Las vistas de detalle tienen un botón "Volver" que cambia el estado local a la vista anterior: "Consultar ticket" en `/empleado` (`TicketDetail`) y la cola en `/tecnico` (`TechnicianTicketDetail`). Consecuencia declarada: el "Atrás" del navegador sale de la sección, porque las vistas internas no tienen URL propia (D20). Resuelve la navegación de vuelta entre vistas internas | D44 | ET-01, ET-02 | Elección del estudiante; ET-01 y ET-02 reaprobadas el 14/11/2026 |
| El menú (`Header`) pasa de seis entradas por estado a tres `NavLink` de React Router: Home (`/`, con `end`), Report or Track (`/empleado`) y Technicians (`/tecnico`), con el enlace activo resaltado; está en todas las secciones como vuelta a `/`. Services, Industries y Certifications salen del menú y se abren desde la página de inicio; el contador de tickets desaparece del menú. Resuelve los enlaces de vuelta a `/` y la forma del menú | D45 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| En el formulario de reporte, prioridad y categoría empiezan sin selección, también tras `form.reset()`; si se envía sin elegirlas, `z.enum` rechaza el valor y el error aparece junto al campo (CA-02). No se añade un valor por defecto. Resuelve el valor inicial de prioridad y categoría | D46 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| Mientras la mutación `createTicket` está pendiente, el botón de envío del reporte sigue activo y no muestra indicador propio. Riesgo declarado: un doble clic puede crear dos tickets con códigos distintos y la interfaz no indica que el envío está en curso. Resuelve si el botón de envío se deshabilita mientras la mutación está pendiente | D47 | ET-01 | Elección del estudiante; ET-01 reaprobada el 14/11/2026 |
| Las pantallas nuevas usan componentes de Mantine Core: empleado con `TextInput`, `Textarea`, `Select`, `Button` y `Modal`; técnico con `TextInput`, `PasswordInput`, `Select`, `Textarea`, `Button` y `Table` (cola). Los campos reciben `form.getInputProps`, así el error de Zod aparece debajo del campo. Las páginas existentes conservan su CSS (riesgo de aspecto distinto, reducido con el tema de Mantine). No se añade `@mantine/dates`; el componente de fecha y hora de la visita queda como pregunta abierta en ET-02. Resuelve qué componentes concretos de Mantine Core se usan | D48 | ET-01, ET-02 | Elección del estudiante; ET-01 y ET-02 reaprobadas el 14/11/2026 |
| Zod + Mantine Form en reporte y búsqueda por correo | D24 | ET-01 | Aprobada |
| Node 26 declarado | D25 | Entorno | Decisión del estudiante |
| Dos especificaciones técnicas | D27 | ET-01, ET-02 | Aprobadas |
| Interfaz en inglés con equivalencias | D29 | ET-01 | Aprobada |
| Propuestas del agente aprobadas en bloque | D30, D33 | ET-01, ET-02 | Aprobadas |
| Secciones 21 a 30 de este documento | Consigna de la fase 3 | Este documento | [PENDIENTE: revisión y aprobación del estudiante de este documento] |

**Cambios funcionales que volvieron a aprobarse (D26):** correcciones de CU-02, CU-03, CU-04, CU-05 y CU-06 y nota de numeración de ES-02, todas reaprobadas el 14/11/2026 (detalle en la sección 20). ES-01 se reaprobó sin cambios de contenido. No se añadieron reglas, actores ni casos. En este documento esas correcciones se reflejan en las secciones 7, 11, 12, 17 y 20.

**Lo que se conserva:** `docs/entregas/fase-01.md` (versión 1.0) y `docs/entregas/fase-02.md` (versión 2.0) sin cambios.
