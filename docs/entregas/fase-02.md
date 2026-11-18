# TechFix Agenda — Fase 2 · Procesos y reglas del negocio

## 1. Identificación del proyecto

- **Producto:** TechFix Agenda
- **Autor:** Julio Cartagena Izquierdo
- **Cohorte:** IV
- **Fecha:** 13 de noviembre de 2026
- **Versión del documento:** 2.0
- **Entrega:** Fase 2 · Procesos y reglas del negocio

> La versión de la fase 1 (versión 1.0) se conserva sin cambios en `docs/entregas/fase-01.md`. Este documento es la versión revisada: corrige lo que cambió en la fase 2 y agrega procesos, reglas, datos, estados y criterios (secciones 11 a 20).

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

## 7. Casos de uso de la versión inicial

> **Estado:** los seis casos están aprobados explícitamente por el estudiante y su estado en AHK es `approved`. CU-01, CU-02, CU-03, CU-04 y CU-05 se revisaron en la fase 2 y volvieron a aprobarse; CU-06 es nuevo en la fase 2. Las marcas "decisión del estudiante" y "propuesta del agente" se conservan tal como figuran en cada caso.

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
- Condición previa: el empleado tiene acceso a TechFix Agenda. No necesita cuenta ni inicio de sesión (decisión del estudiante; RN-07).

**4. Pasos del recorrido principal:**

1. El empleado elige la opción "Reportar una falla".
2. El producto muestra el formulario con estos campos, todos obligatorios: nombre del solicitante, **correo electrónico corporativo**, título de la falla, descripción detallada, prioridad (Baja, Media, Alta, Crítica) y categoría (Hardware, Software, Red, Accesos).
3. El empleado completa los campos, elige la prioridad y la categoría, y envía el reporte.
4. El producto comprueba que todos los campos estén completos y que el correo tenga formato de correo electrónico.
5. El producto registra el ticket con el estado **Abierto** y lo dirige al grupo que corresponde a su categoría (RN-01, RN-03).
6. El producto muestra una confirmación con el **código del ticket** (por ejemplo, TF-0001) y le indica que lo guarde (RN-02).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Campo vacío:** si algún campo obligatorio está vacío o solo tiene espacios, el producto no envía el reporte, señala el campo que falta y conserva lo ya escrito (propuesta del agente, aprobada en la fase 1).
- **A2. El empleado abandona el formulario:** no se crea ningún ticket.
- **A3. Correo con formato inválido:** el producto no envía el reporte y señala el campo de correo (revisión de la fase 2).
- **R1:** la prioridad la elige el empleado (decisión del estudiante).
- **R2:** todo ticket nuevo nace Abierto; estados Abierto → En progreso → Resuelto (decisión del estudiante).
- **R3:** código único para consultar sin iniciar sesión (decisión del estudiante); el formato TF-0001 es un ejemplo (propuesta del agente, aprobada en la fase 1).
- **R4:** el correo corporativo es obligatorio y es el dato de contacto del empleado para el técnico (decisión del estudiante, fase 2; D9, D10).

**6. Resultado observable:** el empleado ve una confirmación con el código de su ticket, y el ticket queda Abierto en la cola del grupo de su categoría.

**7. Criterios de aceptación:** CA1. Con los seis campos completos y un correo válido, el reporte se envía y se muestra un código. CA2. Con cualquier campo vacío, no se envía y se indica qué campo falta. CA3. Prioridad solo Baja, Media, Alta o Crítica; categoría solo Hardware, Software, Red o Accesos; correo con formato de correo electrónico. CA4. El ticket aparece Abierto en la cola del grupo de su categoría. CA5. Dos reportes distintos reciben códigos distintos.

### CU-02 Dar seguimiento a mis tickets

**1. Identificador y nombre:** `dar-seguimiento-a-mis-tickets` — CU-02 Dar seguimiento a mis tickets.

**2. Actor principal y objetivo:** Empleado. Conocer el estado de su ticket y aportar información adicional sin depender del Nivel 1.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el empleado reportó una falla (CU-01) y quiere saber en qué va o necesita agregar un dato.
- Condición previa: existe un ticket creado con CU-01. El empleado tiene su código o recuerda el correo corporativo con el que reportó.

**4. Pasos del recorrido principal (con código):**

1. El empleado elige "Consultar mi ticket".
2. El empleado escribe el código del ticket y lo envía.
3. El producto muestra el ticket: título, categoría, prioridad, estado actual, técnico asignado (si existe), visita agendada (si existe), nota de resolución (si existe) y comentarios (RN-05).
4. Si el ticket no está Resuelto, el empleado puede escribir un comentario y enviarlo.
5. El producto agrega el comentario con su fecha y lo deja visible para el técnico (RN-06).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Código inexistente o mal escrito:** el producto informa que no encontró ningún ticket con ese código y permite intentarlo de nuevo, sin revelar otros tickets.
- **A2. Código perdido, búsqueda por correo (decisión del estudiante, fase 2):** el empleado escribe su correo corporativo; el producto lista los tickets reportados con ese correo (código, título, estado y fecha) y el empleado elige uno (paso 3). Que la lista muestre esos datos es una propuesta del agente.
- **A3. Correo sin tickets:** el producto informa que no hay tickets asociados a ese correo.
- **A4. Comentario vacío:** no se envía.
- **A5. Ticket Resuelto:** se muestra en solo lectura y no admite comentarios (propuesta del agente, aprobada en la fase 1).
- **R1:** un ticket se consulta con su código o con el correo con el que se reportó (decisión del estudiante; RN-04).
- **Riesgo aceptado (decisión del estudiante, fase 2; D11):** quien conozca el correo de otra persona podría ver sus tickets.

**6. Resultado observable:** el empleado ve el estado actual de su ticket, encontrado por código o por correo, y si comenta, su comentario aparece en el ticket.

**7. Criterios de aceptación:** CA1. Con un código válido se muestran el estado y los datos. CA2. Con un código inexistente aparece un aviso y no se muestra ningún ticket. CA3. Con un correo que tiene tickets, se listan solo los reportados con ese correo. CA4. Con un correo sin tickets, aparece un aviso y no se lista ninguno. CA5. Un comentario sobre un ticket no resuelto aparece en el ticket. CA6. Un ticket Resuelto no permite comentarios.

### CU-03 Atender la cola de tickets

**1. Identificador y nombre:** `atender-la-cola-de-tickets` — CU-03 Atender la cola de tickets.

**2. Actor principal y objetivo:** Técnico de Nivel 2, que pertenece a un grupo. Saber qué tickets están pendientes, sobre todo los de su grupo, y tomar uno para que ningún caso quede sin responsable.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico empieza su jornada o termina un caso y busca el siguiente.
- Condiciones previas: el técnico inició sesión (CU-06) y pertenece a un grupo (decisión del estudiante); existen tickets creados con CU-01.
- Grupos (decisión del estudiante; RN-03): Soporte de equipos (Hardware, Software); Infraestructura (Red, Accesos).

**4. Pasos del recorrido principal:**

1. El técnico abre la "Cola de tickets".
2. El producto muestra por defecto los tickets Abiertos y En progreso **de su grupo**, con código, título, categoría, prioridad, estado, técnico asignado y fecha de creación (RN-11).
3. El técnico filtra por prioridad, por categoría o por ambas.
4. El producto muestra solo los tickets que cumplen el filtro.
5. El técnico elige un ticket Abierto sin asignar y se lo asigna (RN-13).
6. El producto registra al técnico como responsable y cambia el estado a **En progreso**.

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Sin tickets pendientes:** mensaje de cola vacía.
- **A2. Filtro sin resultados:** el producto lo indica y permite quitar el filtro.
- **A3. Ticket ya asignado a otro técnico:** no puede tomarse desde la cola (propuesta del agente, aprobada en la fase 1).
- **A4. Ver la cola del otro grupo:** el técnico puede verla y asignarse esos tickets; el ticket conserva su categoría y su grupo (decisión del estudiante; RN-12).
- **A5. Ticket mal clasificado:** el técnico puede cambiar la categoría; si pertenece al otro grupo, el ticket pasa a esa cola, sin asignar y Abierto (decisión del estudiante; RN-14).
- **A6. Pasar el ticket a otro técnico (decisión del estudiante, fase 2):** el responsable puede pasarlo a otro técnico concreto de cualquier grupo; el nuevo técnico queda responsable, el ticket sigue En progreso y conserva categoría y grupo (que siga En progreso es propuesta del agente; RN-15).
- **R1:** el grupo se determina por la categoría (decisión del estudiante). **R2:** al asignarse, Abierto → En progreso (propuesta del agente, aprobada en la fase 1). **R3:** orden por prioridad y antigüedad (propuesta del agente, aprobada en la fase 1). **R4:** solo el responsable puede pasar el ticket (propuesta del agente).

**6. Resultado observable:** el ticket tomado muestra al técnico como responsable y el estado En progreso, también en la consulta del empleado (CU-02).

**7. Criterios de aceptación:** CA1. Por defecto, solo tickets Abiertos y En progreso del grupo del técnico. CA2. Puede ver la cola del otro grupo y asignarse un ticket de ella. CA3. Al filtrar, solo aparecen los que coinciden. CA4. Al asignarse un ticket Abierto, pasa a En progreso con el técnico como responsable. CA5. Un ticket ya asignado no puede tomarse desde la cola. CA6. Al cambiar a una categoría del otro grupo, el ticket aparece en esa cola, sin asignar y Abierto. CA7. Al traspasar, el nuevo técnico es responsable y el ticket sigue En progreso. CA8. Un técnico no responsable no puede traspasar.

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
5. El producto cambia el estado a **Resuelto** y guarda la nota y la fecha de resolución (RN-17).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Nota vacía:** no se permite marcar como Resuelto y se pide la nota.
- **A2. Ticket no asignado al técnico:** no puede resolverlo (propuesta del agente, aprobada en la fase 1).
- **R1:** solo se avanza de En progreso a Resuelto (propuesta del agente, aprobada en la fase 1).
- **R2:** un ticket Resuelto no se reabre (propuesta del agente, aprobada en la fase 1; RN-18, D16).

**6. Resultado observable:** el ticket aparece como Resuelto con su nota, y el empleado lo ve así al consultarlo (CU-02).

**7. Criterios de aceptación:** CA1. Con nota, pasa a Resuelto y la nota queda guardada. CA2. Sin nota, no cambia de estado. CA3. La consulta del empleado muestra Resuelto y la nota. CA4. Un ticket Abierto no puede pasar directamente a Resuelto. CA5. Sin sesión no se puede resolver.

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
4. El producto guarda la visita en el ticket (RN-16).
5. El empleado ve la visita al consultar su ticket con el código (CU-02).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Fecha u hora pasada o vacía:** no se guarda la visita y se indica.
- **A2. Cambio de visita:** el técnico puede modificar fecha y hora; se muestra la más reciente (propuesta del agente, aprobada en la fase 1).
- **R1:** como máximo una visita vigente por ticket (propuesta del agente, aprobada en la fase 1).
- **Restricción:** sin notificaciones; el empleado se entera al consultar (propuesta del agente, aprobada en la fase 1).

**6. Resultado observable:** el ticket muestra la visita con fecha, hora y lugar, para el técnico y para el empleado.

**7. Criterios de aceptación:** CA1. Con fecha y hora futuras, la visita queda guardada y visible. CA2. Con fecha pasada o vacía, no se guarda. CA3. La consulta del empleado muestra la visita. CA4. Sin sesión no se puede agendar.

### CU-06 Ingresar como técnico

**1. Identificador y nombre:** `ingresar-como-tecnico` — CU-06 Ingresar como técnico.

**2. Actor principal y objetivo:** Técnico de Nivel 2. Identificarse en el producto para que este sepa quién es y a qué grupo pertenece, y pueda atender tickets.

**3. Situación que lo inicia y condiciones previas:**

- Situación: el técnico quiere acceder a la cola de tickets.
- Condición previa: el técnico tiene una cuenta y un grupo asignado; el área de TI los crea y asigna fuera del producto (decisión del estudiante; D7).

**4. Pasos del recorrido principal:**

1. El técnico elige "Ingreso de técnicos".
2. El producto pide usuario y contraseña.
3. El técnico los escribe y los envía.
4. El producto comprueba las credenciales.
5. El producto muestra la cola de tickets de su grupo (CU-03).

**5. Alternativas, errores y restricciones relevantes:**

- **A1. Credenciales incorrectas:** no da acceso y muestra un aviso genérico, sin indicar qué dato falló (propuesta del agente).
- **A2. Campos vacíos:** el producto no envía el formulario.
- **A3. Cuenta sin grupo asignado:** no da acceso e indica que debe contactar al área de TI (propuesta del agente).
- **A4. Cerrar sesión:** el técnico puede salir y el producto vuelve a la página pública (propuesta del agente).
- **R1:** solo los técnicos inician sesión (decisión del estudiante). **R2:** CU-03, CU-04 y CU-05 requieren sesión (decisión del estudiante; RN-10).
- **Exclusión:** el producto no crea cuentas, no recupera contraseñas ni gestiona grupos (decisión del estudiante).

**6. Resultado observable:** el técnico accede a la cola de su grupo y el producto lo identifica en las acciones que realiza.

**7. Criterios de aceptación:** CA1. Con credenciales válidas y grupo, ve la cola de su grupo. CA2. Con credenciales incorrectas, no hay acceso y aparece un aviso genérico. CA3. Sin sesión no se accede a la cola ni se actúa sobre tickets. CA4. Un empleado reporta y consulta sin iniciar sesión.

## 8. Decisiones y preguntas pendientes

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

**Supuestos por validar:**

| Supuesto | Afecta a |
|---|---|
| Los empleados no exagerarán la prioridad al elegirla. | CU-01, CU-03, ES-01 |
| La falta de visibilidad provoca reportes repetidos y demoras (supuesto del agente). | Sección 2 |

**Riesgo aceptado (D11):** quien conozca el correo corporativo de otra persona puede ver sus tickets. El estudiante lo aceptó frente a enviar correos (excluido) o no ofrecer recuperación.

**Preguntas abiertas:**

| Pregunta | Documentos afectados | ¿Bloquea? |
|---|---|---|
| ¿Hay que comprobar que el correo pertenezca al dominio de la empresa, o basta con el formato? | CU-01, ES-01 (RF-01, RN-04) | No bloquea |

**Preguntas abiertas de la fase 1 y su estado:**

| Pregunta de la fase 1 | Estado |
|---|---|
| ¿Se pide algún dato de contacto al reportar? | Resuelta: D9, D10 (correo corporativo obligatorio). |
| ¿Cómo recupera el empleado un código perdido? | Resuelta: D11 (búsqueda por correo). |
| ¿Cómo se identifica al técnico sin inicio de sesión? | Resuelta: D6, D7 (inicio de sesión de técnicos, CU-06). |
| ¿Puede reasignarse un ticket? | Resuelta: D13, D14 (traspaso a un técnico concreto de cualquier grupo). |
| ¿Qué ocurre si la falla persiste después de resuelta? | Resuelta: D16 (se reporta una falla nueva). |
| ¿El empleado puede aceptar o rechazar la visita? | Resuelta: D17 (no; objeciones por comentario). |

Las preguntas que aparecieron durante la fase 2 en los casos también quedaron resueltas: aviso al empleado por cambio de categoría (D15) y cambio de grupo de un técnico con tickets asignados (D18).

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

## 10. Fuentes y comprobaciones de esta fase

**Fuentes:**

| Fuente | Identificador | Ubicación |
|---|---|---|
| CU-01 Reportar una falla | `reportar-una-falla` | `docs/use-cases/2026-11-13-reportar-una-falla.md` |
| CU-02 Dar seguimiento a mis tickets | `dar-seguimiento-a-mis-tickets` | `docs/use-cases/2026-11-13-dar-seguimiento-a-mis-tickets.md` |
| CU-03 Atender la cola de tickets | `atender-la-cola-de-tickets` | `docs/use-cases/2026-11-13-atender-la-cola-de-tickets.md` |
| CU-04 Resolver un ticket | `resolver-un-ticket` | `docs/use-cases/2026-11-13-resolver-un-ticket.md` |
| CU-05 Agendar una visita | `agendar-una-visita` | `docs/use-cases/2026-11-13-agendar-una-visita.md` |
| CU-06 Ingresar como técnico | `ingresar-como-tecnico` | `docs/use-cases/2026-11-13-ingresar-como-tecnico.md` |
| ES-01 Reporte y seguimiento del empleado | `reporte-y-seguimiento-del-empleado` | `docs/specs/2026-11-13-reporte-y-seguimiento-del-empleado.md` |
| ES-02 Atención técnica por grupos | `atencion-tecnica-por-grupos` | `docs/specs/2026-11-13-atencion-tecnica-por-grupos.md` |
| Registro de proceso (D1–D18) | — | `docs/proceso.md` |
| Entrega de la fase 1 (versión 1.0) | — | `docs/entregas/fase-01.md` |

**Comprobaciones:**

| Comprobación | Resultado | Límite |
|---|---|---|
| `ahk --version` | 3.7.0 | El enunciado pide 3.0.0; se actualizó porque la comprobación de salud de 3.0.0 falló en Windows. |
| Harness presente | `agent-harness-kit.config.json` y `CLAUDE.md` en la raíz del proyecto. | Solo comprueba que existen. |
| Skill `ahk-spec` | `SKILL.md`, `resources/workflow.md` y `resources/template.md` leídos. | — |
| `specs.list` (llamada MCP real) | Al inicio de la fase 2: 5 casos `approved`. Al cierre: 6 casos (CU-01 a CU-06) y 2 especificaciones (ES-01, ES-02) `approved`, sin diagnósticos. | — |
| `specs.validate` tras cada escritura | Válido, sin errores. | Comprueba formato y relaciones, no que una regla sea correcta. |
| `pnpm build` (13/11/2026) | Correcto: `tsc -b && vite build` terminó sin errores (código de salida 0). | Comprueba la compilación del código existente, no los procesos ni las reglas de este documento. |
| Revisión propia del estudiante | El estudiante revisó el PDF completo y declaró que se lee bien (13/11/2026) | Revisión de legibilidad y coherencia hecha por el estudiante; no prueba que las reglas sean correctas ni que el producto funcione |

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
- **Reglas:** RN-10, RN-07.
- **Resultado:** *Éxito:* sesión iniciada y cola del grupo visible. *Cancelación:* el técnico no envía; sin acceso. *Fallo:* campos vacíos (no se envía); credenciales incorrectas (aviso genérico); cuenta sin grupo (sin acceso, contactar al área de TI).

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
- **Pasos:** 1) el técnico indica los datos; 2) el producto comprueba que fecha y hora sean futuras; 3) guarda la visita (o reemplaza la vigente, si se modifica); 4) el empleado la ve al consultar.
- **Decisiones:** ¿fecha y hora presentes y futuras? ¿ya existe una visita vigente?
- **Reglas:** RN-10, RN-16.
- **Resultado:** *Éxito:* visita guardada y visible para técnico y empleado. *Cancelación:* no se guarda; queda la visita anterior, si había. *Fallo:* fecha u hora pasada o vacía; no se guarda y se indica. Si al empleado no le conviene, lo dice en un comentario (P-02) y el técnico modifica la visita (D17).

### P-08 Resolver ticket

- **Casos:** CU-04. **Actor:** Técnico responsable, con sesión.
- **Inicio:** el técnico abre el ticket y elige "Marcar como Resuelto".
- **Precondiciones:** sesión iniciada; ticket En progreso asignado al técnico.
- **Datos de entrada:** nota de resolución.
- **Pasos:** 1) el producto muestra el detalle; 2) el técnico escribe la nota y marca como Resuelto; 3) el producto comprueba que la nota no esté vacía y que el ticket esté En progreso con él como responsable; 4) cambia el estado a Resuelto y guarda nota y fecha de resolución.
- **Decisiones:** ¿nota vacía? ¿es el responsable? ¿está En progreso?
- **Reglas:** RN-10, RN-17, RN-18.
- **Resultado:** *Éxito:* ticket Resuelto (estado final) con nota visible para el empleado. *Cancelación:* no se marca; el ticket sigue En progreso. *Fallo:* nota vacía, ticket no asignado al técnico o ticket Abierto; el estado no cambia.

## 12. Reglas del negocio

| Id | Condición | Comportamiento exigido (si se cumple / si no se cumple) | Motivo | Procesos |
|---|---|---|---|---|
| RN-01 Creación | Se envía un reporte. | Si es válido, se crea un ticket Abierto. / Si no, no se crea ticket. | Decisión del estudiante (estados, CU-01 R2) | P-01 |
| RN-02 Código | Se crea un ticket. | Recibe un código único, distinto de cualquier otro (TF-0001 es solo un ejemplo). / Nunca dos tickets comparten código. | Decisión del estudiante (CU-01 R3); formato: propuesta del agente aprobada en la fase 1 | P-01, P-02 |
| RN-03 Dirección por categoría | Un ticket tiene categoría. | Hardware y Software → Soporte de equipos; Red y Accesos → Infraestructura. / No aplica: la categoría es obligatoria. | D1, D2 | P-01, P-04, P-05 |
| RN-04 Consulta | El empleado busca por código o por correo. | Con código existente se muestra el ticket; con correo se listan solo los tickets reportados con ese correo. / Aviso de no encontrado, sin mostrar tickets. | Decisión del estudiante (código, fase 1); D11 (correo) | P-02 |
| RN-05 Información visible al empleado | El empleado ve un ticket. | Muestra título, categoría, prioridad, estado, técnico asignado, visita, nota de resolución y comentarios, cada uno solo si existe. / Lo que no existe no se muestra. | CU-02 [motivo no registrado] | P-02 |
| RN-06 Comentarios | El empleado comenta. | Si el ticket no está Resuelto y el comentario no está vacío, se agrega. / Si está Resuelto (solo lectura) o el comentario está vacío, no se agrega. | Decisión del estudiante (comentar); solo lectura: propuesta del agente aprobada en la fase 1 | P-02 |
| RN-07 Sin cuenta | Un empleado usa el producto. | Reporta y consulta sin iniciar sesión. / No aplica: no existe inicio de sesión para empleados. | Decisión del estudiante (fase 1); D6 | P-01, P-02, P-03 |
| RN-08 Ticket no modificable por el empleado | El ticket ya fue enviado. | El empleado solo puede comentar (RN-06). / No tiene opción de editar ni cancelar. | D12 | P-02 |
| RN-10 Sesión | Un técnico quiere actuar. | Con sesión iniciada y grupo asignado, accede. / Sin sesión no accede; credenciales incorrectas → aviso genérico; cuenta sin grupo → sin acceso. | D6, D7; aviso genérico y cuenta sin grupo: propuestas del agente (CU-06) | P-03 a P-08 |
| RN-11 Cola por defecto | El técnico abre la cola. | Ve primero los tickets Abiertos y En progreso de su grupo, de mayor a menor prioridad y, dentro de cada prioridad, del más antiguo al más reciente. / — | D4; orden: propuesta del agente aprobada en la fase 1 | P-04 |
| RN-12 Otro grupo | El técnico consulta la cola del otro grupo. | Puede verla y asignarse tickets; el ticket conserva categoría y grupo. / — | D4, D5 | P-04 |
| RN-13 Toma | El técnico intenta tomar un ticket. | Si está Abierto y sin asignar, pasa a En progreso con él como responsable. / Si no, no se puede tomar. | Propuesta del agente aprobada en la fase 1 (CU-03 A3, R2) | P-04 |
| RN-14 Corrección de categoría | El técnico cambia la categoría. | Si es del otro grupo, el ticket pasa a esa cola, Abierto y sin asignar; el empleado ve la nueva categoría al consultar, sin otro aviso. / Si es del mismo grupo: [PENDIENTE: efecto no descrito en las fuentes]. | D3, D15 | P-05 |
| RN-15 Traspaso | Un técnico intenta pasar un ticket a otro. | Si es el responsable, el técnico destino (de cualquier grupo) queda responsable y el ticket sigue En progreso. / Si no es el responsable, no puede. | D13, D14; responsable y En progreso: propuestas del agente | P-06 |
| RN-16 Visita | El técnico agenda una visita. | Si el ticket está En progreso y asignado a él y la fecha y hora son futuras, se guarda; máximo una vigente, modificable; el empleado la ve, no acepta ni rechaza y objeta por comentario. / Fecha u hora pasada o vacía: no se guarda. | Decisión del estudiante (agendar); D17; una vigente: propuesta del agente aprobada en la fase 1 | P-07, P-02 |
| RN-17 Resolución | El técnico marca un ticket como Resuelto. | Si es el responsable, el ticket está En progreso y la nota no está vacía, pasa a Resuelto. / Si no, el estado no cambia. | Decisión del estudiante (nota y estado); nota obligatoria: propuesta del agente aprobada en la fase 1 | P-08 |
| RN-18 Sin reapertura | La falla persiste tras resolver. | El empleado reporta una falla nueva (P-01). / El ticket Resuelto no se reabre. | D16 | P-08, P-01 |
| RN-19 Cambio de grupo del técnico | El área de TI cambia a un técnico de grupo. | Sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase. / — | D18 | P-06, P-08 |

*No existe RN-09 en las fuentes: ES-01 termina en RN-08 y ES-02 empieza en RN-10.*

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
| Comentario vacío | No se envía. | Sí, escribiendo texto. |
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

**Respuestas temporales:** mensajes como "cargando" o un error al consultar o enviar no son estados del ticket; no cambian su estado ni se registran. [PENDIENTE: las fuentes no describen estas respuestas temporales.]

**Operaciones sin ciclo de estados:**
- **Sesión del técnico:** solo hay sesión iniciada o no; las fuentes no le dan estados de negocio propios.
- **Visita:** no tiene estados; hay como máximo una vigente, que se modifica reemplazándola (RN-16). El empleado no la confirma ni la rechaza (D17).
- **Comentarios:** se agregan y no cambian.

## 16. Cálculos y ejemplos

**No aplica.** El producto no realiza cálculos numéricos. El orden de la cola (RN-11) y la correspondencia categoría → grupo (RN-03) son reglas, no cálculos: aplican un criterio de orden y una tabla fija.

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
| Fecha pasada o vacía (CU-05 A1) | Se indica el error. | No se guarda la visita. | Indicar fecha y hora futuras. |
| Cambio de visita (CU-05 A2; D17) | Se muestra la visita más reciente. | Reemplaza la vigente. | El empleado la ve al consultar; si no le conviene, comenta. |
| Credenciales incorrectas (CU-06 A1) | Aviso genérico. | Sin acceso. | Reintentar. |
| Campos vacíos al ingresar (CU-06 A2) | El formulario no se envía. | Sin acceso. | Completar. |
| Cuenta sin grupo (CU-06 A3) | Sin acceso; contactar al área de TI. | Sin acceso. | Pedir a TI que asigne el grupo. |
| Cerrar sesión (CU-06 A4) | Página pública. | Fin de la sesión. | Volver a ingresar. |
| Técnico cambiado de grupo (RN-19, D18) | — | Sus tickets siguen a su cargo. | Resolverlos o traspasarlos. |

## 18. Criterios de aceptación y ejemplos comprobables

> Estos criterios describen el **comportamiento esperado**. **No son pruebas ejecutadas**: ninguno se ha comprobado sobre el producto.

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

*No existe CA-09 en las fuentes: ES-01 termina en CA-08 y ES-02 empieza en CA-10.*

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
