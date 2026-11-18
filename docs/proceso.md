# Registro de proceso — TechFix Agenda

Este registro contiene solo decisiones confirmadas por el estudiante en conversación con el agente (Claude Code + AHK 3.7.0).

## Fase 2 · Procesos y reglas — 12 de noviembre de 2026

### Comprobación previa del entorno
- `ahk --version` → 3.7.0 (se mantiene 3.7.0 por decisión del estudiante desde la fase 1; 3.0.0 no podía ejecutar el health check en Windows).
- Harness: `agent-harness-kit.config.json` y `CLAUDE.md` presentes en la raíz del proyecto.
- Skill `ahk-spec`: `SKILL.md`, `resources/workflow.md` y `resources/template.md` leídos.
- MCP: `specs.list` respondió con 5 casos de uso, todos en `approved`.

### Explicación del estudiante (con sus palabras)
> "El empleado ve una página que no le pide inicio de sesión y puede reportar su problema clasificándolo dependiendo del problema y criticidad. El ticket queda ingresado con un número de referencia o ticket a la espera de ser asignado al departamento correspondiente."

### Decisiones confirmadas
| # | Decisión | Opciones comparadas | Casos afectados |
|---|---|---|---|
| D1 | El ticket se dirige a un grupo según su categoría y dentro del grupo un técnico se lo asigna. | Cola única de Nivel 2 / grupo por categoría / coordinador que reparte | CU-03 |
| D2 | Dos grupos: **Soporte de equipos** (Hardware, Software) e **Infraestructura** (Red, Accesos). | Un grupo por categoría / menos grupos que categorías / otra agrupación | CU-03 |
| D3 | Si un ticket está mal clasificado, el técnico cambia la categoría; el ticket pasa al otro grupo, sin asignar y Abierto. | Cambiar categoría / devolver al empleado / atenderlo igual | CU-03 |
| D4 | Cada técnico pertenece a un grupo y ve por defecto la cola de su grupo, con opción de ver la del otro. | Solo su grupo / su grupo con opción de ver el otro / todos | CU-03 |
| D5 | Un técnico puede asignarse tickets del otro grupo; el ticket conserva su categoría y grupo. | Puede tomarlos / solo verlos | CU-03 |
| D6 | Los técnicos inician sesión; los empleados siguen sin cuenta. | Inicio de sesión para técnicos / elegir nombre de una lista / escribir nombre y grupo | CU-03, CU-04, CU-05, nuevo CU-06 |
| D7 | Las cuentas y grupos de los técnicos los crea el área de TI fuera del producto. | Fuera del producto / coordinador en el producto / auto-registro | CU-06 |

### Consecuencias registradas
- D1 cambió un caso aprobado (CU-03). Se detuvo la derivación de especificaciones y se revisó con `ahk-use-case`.
- CU-03, CU-04 y CU-05 volvieron a `draft` para su revisión. Se creó CU-06 "Ingresar como técnico" en `draft`. `specs.validate`: sin errores.
- La exclusión de la fase 1 "inicio de sesión" pasa a ser "inicio de sesión para empleados" (pendiente de actualizar en la entrega revisada).

### Aprobación de casos revisados
- El estudiante aprobó explícitamente CU-03, CU-04, CU-05 y CU-06 ("Apruebo todos"). En AHK, `specs.transition` los pasó a `approved`; `specs.validate` no dio errores.
- Con los seis casos aprobados (CU-01 a CU-06) se retoma la derivación de especificaciones funcionales con `ahk-spec`.

### Agrupación de especificaciones y revisión de CU-01
| # | Decisión | Opciones comparadas | Afecta |
|---|---|---|---|
| D8 | Dos especificaciones funcionales, por actor: *Reporte y seguimiento del empleado* (CU-01, CU-02) y *Atención técnica por grupos* (CU-03 a CU-06). | Por actor (2) / por proceso (3) / una sola | Especificaciones |
| D9 | El empleado da un dato de contacto obligatorio al reportar. | Solo nombre / contacto obligatorio / contacto opcional | CU-01, CU-05 |
| D10 | El dato de contacto es el correo electrónico corporativo. | Correo corporativo / extensión interna / cualquiera de los dos | CU-01 |

- D9 cambió un caso aprobado: CU-01 volvió a `draft`, se revisó con `ahk-use-case` (nuevo campo obligatorio, alternativa A3 por formato inválido, regla R4) y el estudiante lo aprobó explícitamente ("si"). `specs.validate`: sin errores.
- Pregunta abierta añadida en CU-01: ¿comprobar el dominio de la empresa en el correo o basta el formato?

### Revisión de CU-02 y borrador de ES-01
| # | Decisión | Opciones comparadas | Afecta |
|---|---|---|---|
| D11 | Si el empleado pierde el código, busca sus tickets escribiendo su correo corporativo. Acepta el riesgo de que quien conozca su correo vea sus tickets. | Sin recuperación / reenvío de códigos por correo / búsqueda por correo | CU-02 |

- D11 cambió un caso aprobado: CU-02 volvió a `draft` y se revisó con `ahk-use-case` (alternativas A2 y A3, regla R1, riesgo aceptado, criterios CA3 y CA4). El estudiante lo aprobó tal como estaba ("como está"). `specs.validate`: sin errores.
- Se guardó el borrador de la especificación **ES-01 Reporte y seguimiento del empleado** (`docs/specs/2026-11-13-reporte-y-seguimiento-del-empleado.md`), vinculada a CU-01 y CU-02 mediante `sourceUseCases`. `specs.validate`: sin errores. Pendiente de aprobación del estudiante.

### Cierre de ES-01
| # | Decisión | Opciones comparadas | Afecta |
|---|---|---|---|
| D12 | El empleado no puede editar ni cancelar un ticket enviado; solo agregar comentarios. Convierte en decisión propia una exclusión que había propuesto el agente. | No (mantener exclusión) / sí, cancelar mientras esté Abierto | ES-01 (RN-08, CA-08) |

- Se actualizó ES-01 con RN-08 y CA-08. `specs.validate`: sin errores.
- El estudiante aprobó ES-01 explícitamente ("Tal como está"). `specs.transition` → `approved`; `specs.validate`: sin errores.
- Siguiente: especificación 2, *Atención técnica por grupos* (CU-03 a CU-06).

### Especificación 2 · Revisión de CU-03 (traspaso de tickets)
| # | Decisión | Opciones comparadas | Afecta |
|---|---|---|---|
| D13 | El técnico puede pasar un ticket que ya tomó a otro técnico concreto. | No reasignar / liberarlo a la cola / pasarlo a un técnico concreto | CU-03 |
| D14 | Puede pasarlo a un técnico de cualquier grupo. | Solo de su grupo / de cualquier grupo | CU-03 |

- D13 y D14 cambiaron un caso aprobado: CU-03 volvió a `draft` y se revisó con `ahk-use-case`. Se añadieron la alternativa A6, la regla R4 (propuesta del agente) y los criterios CA7 y CA8. El estudiante lo aprobó tal como estaba ("Tal como está"). `specs.validate`: sin errores.

### Especificación 2 · Preguntas abiertas resueltas y borrador de ES-02
| # | Decisión | Opciones comparadas | Afecta |
|---|---|---|---|
| D15 | El empleado se entera del cambio de categoría al consultar su ticket; sin aviso aparte. | Al consultar / comentario automático / correo | ES-02 (RN-14) |
| D16 | Si la falla persiste tras resolverse, el empleado reporta una falla nueva; no hay reapertura. | Falla nueva / falla nueva citando el código anterior / reabrir en X días | ES-02 (RN-18) |
| D17 | El empleado no acepta ni rechaza visitas; si no le conviene, lo indica en un comentario y el técnico la modifica. | No / botones aceptar-rechazar / coordinación externa por correo | ES-02 (RN-16) |
| D18 | Si TI cambia a un técnico de grupo, sus tickets asignados siguen a su cargo hasta resolverlos o traspasarlos. | Siguen asignados / vuelven a la cola / fuera del producto | ES-02 (RN-19) |

- D15–D18 no cambiaron ningún caso aprobado.
- Se guardó el borrador **ES-02 Atención técnica por grupos** (`docs/specs/2026-11-13-atencion-tecnica-por-grupos.md`), vinculado a CU-03, CU-04, CU-05 y CU-06 mediante `sourceUseCases`. `specs.validate`: sin errores. Pendiente de aprobación del estudiante.

### Cierre de ES-02 y estado de la fase 2
- El estudiante aprobó ES-02 explícitamente ("Tal como está"). `specs.transition` → `approved`; `specs.validate`: sin errores.
- Estado en AHK (`specs.list`): CU-01 a CU-06 `approved`; ES-01 y ES-02 `approved`; sin diagnósticos.
- Pendiente para la entrega de la fase 2: documento revisado (fase 1 corregida + procesos, reglas y requisitos), redacción propia del estudiante y su lectura final.

## Fase 3 · Diseño técnico

### Herramientas de consulta
- Context7 se instaló como servidor MCP a nivel de usuario (`https://mcp.context7.com/mcp`, fuera del repositorio) a pedido del estudiante el 14/11/2026. `claude mcp list`: conectado. Se usa para las decisiones que dependen de librerías.

### Decisiones técnicas confirmadas

| ID | Decisión | Opciones comparadas | Fuente |
|----|----------|---------------------|--------|
| D19 | Los tickets se simulan con datos fijos en el código (ficticios, sin datos personales), devueltos por una función asíncrona que consume TanStack Query. | A. Datos fijos en código / B. JSON servido por la app con `fetch` / C. Servicio que indique el docente | Elección del estudiante ("A"), 14/11/2026 |
| D20 | Rutas de React Router (modo declarativo) solo para las secciones principales: inicio, empleado y técnico. Dentro de cada sección las vistas cambian con estado, como hoy. | A. Una ruta por pantalla (incluido el detalle por código) / B. Rutas solo para secciones principales | Elección del estudiante ("b"), 14/11/2026 |
| D21 | Si alguien entra a la sección del técnico sin sesión, el formulario de ingreso se muestra dentro de esa misma ruta; al ingresar aparece su cola. La sesión es simulada, sin contraseñas reales. | A. Ingreso dentro de la sección / B. Redirigir a una ruta de ingreso aparte | Elección del estudiante ("A"), 14/11/2026 |
| D22 | Zustand guarda solo la sesión simulada del técnico (quién ingresó y su grupo). Los filtros de la cola son estado local de la pantalla. Los tickets nunca se copian a Zustand (los maneja TanStack Query). | A. Solo la sesión / B. Sesión y preferencias de la cola | Elección del estudiante ("A"), 14/11/2026 |
| D23 | El Modal de Mantine se usa para confirmar el reporte del empleado (CU-01): tras enviar el formulario muestra el código del ticket y recuerda guardarlo. | A. Confirmación del reporte / B. Acciones del técnico (traspaso, visita) / Ambas | Elección del estudiante ("A"), 14/11/2026 |
| D24 | Se validan con Zod 4 y Mantine Form el formulario de reporte de falla (CU-01) y el de búsqueda por correo (CU-02); la regla del correo corporativo se comparte entre ambos. El ingreso simulado del técnico no usa Zod. | A. Solo reporte / B. Reporte y búsqueda / C. Reporte, búsqueda e ingreso | Elección del estudiante ("B"), 14/11/2026 |
| D25 | Se mantiene Node v26.7.0 en lugar de la versión obligatoria Node 22 (≥ 22.22.0); la diferencia se declara en la entrega. pnpm 11.17.0 cumple. | A. Instalar Node 22 / B. Seguir con Node 26 y declarar la diferencia | Elección del estudiante ("B"), 14/11/2026 |
| D26 | Las inconsistencias de los casos aprobados (preguntas abiertas ya resueltas por D15–D18; propuestas "pendiente de revisión" en CU-02 A2, CU-03 R4, CU-06 A1/A3/A4; CU-05 paso 5; falta de RN-09/CA-09) se corrigen ahora, antes de las specs técnicas, con revisión separada `ahk-use-case` y reaprobación. | A. Corregir ahora / B. Diseñar primero y corregir antes de la síntesis / C. Declararlas sin corregir | Elección del estudiante ("A"), 14/11/2026 |
| D27 | Dos especificaciones técnicas (`spec-tech`): ET-01 con `sourceSpec` ES-01 (empleado) y ET-02 con `sourceSpec` ES-02 (técnico). Lo común (rutas, capa de datos) se escribe en una y se cita desde la otra. | A. Dos, una por especificación funcional / B. Una para todo el producto | Elección del estudiante ("A"), 14/11/2026 |
| D28 | El Modal de confirmación (D23) se abre y cierra con estado local de React (`useState`), sin `useDisclosure`, para no añadir `@mantine/hooks`, que no está en la lista obligatoria. Fuente técnica: Context7, Mantine 9.0.0 (Modal y useDisclosure). | A. `useState` / B. `useDisclosure` de `@mantine/hooks` | Elección del estudiante ("A"), 14/11/2026 |
| D29 | La interfaz se mantiene en inglés (como en la tarea #1). Las reglas y criterios siguen en español; ET-01 incluye una tabla de equivalencias español–inglés para prioridad, categoría, estado y grupo. | A. Interfaz en español / B. Interfaz en inglés con tabla de equivalencias | Elección del estudiante ("b"), 14/11/2026 |
| D30 | Se aprueban las propuestas del agente en ET-01: nombres en inglés de estados (Open, In progress, Resolved) y grupos (Device Support, Infrastructure); ruta `*`; orden de proveedores; árbol de carpetas; retraso simulado; código `TF-0000`; activación de queries por valor enviado sin `useEffect`; plan de construcción de 6 pasos. | A. Aprobar todas / B. Cambiar alguna | Elección del estudiante ("A"), 14/11/2026 |
| D31 | El ingreso simulado del técnico compara usuario y contraseña contra técnicos ficticios con contraseñas de prueba en los datos semilla; si fallan, aviso genérico (CU-06 A1). Zustand guarda solo quién ingresó y su grupo, nunca la contraseña. Se declara que no es seguridad real. Fuente técnica: Context7, Zustand v5.0.14. | A. Técnicos ficticios con usuario y contraseña de prueba / B. Elegir técnico de una lista sin contraseña | Elección del estudiante ("A"), 14/11/2026 |
| D32 | La sesión del técnico vive solo en memoria (Zustand sin `persist`): al recargar, vuelve el formulario de ingreso, coherente con D19. No se guarda nada en el navegador. Fuente técnica: Context7, Zustand v5.0.14 (`persist`, `sessionStorage`). | A. Solo en memoria / B. `persist` en `sessionStorage` | Elección del estudiante ("A"), 14/11/2026 |
| D33 | Se aprueban las propuestas del agente en ET-02: almacén `session-store.ts` con selectores; técnicos semilla (uno sin grupo); ingreso con `useMutation` y Mantine Form sin Zod; reglas puras en `domain/ticket-rules.ts`; grupo en la query key y filtros aplicados al renderizar; formularios de acciones dentro del detalle sin Zod ni Modal; árbol añadido; plan de construcción 7–11. | A. Aprobar todas / B. Cambiar alguna | Elección del estudiante ("A"), 14/11/2026 |
| D34 | D19 se mantiene como diseño provisional. La consigna de la fase 3 dice que "una lista local fija no se convierte en estado remoto por envolverla en una consulta" y exige declarar el bloqueo si no hay servicio viable; por eso la entrega declara la consulta remota real de TanStack Query como bloqueada hasta la respuesta del docente. ET-01 y ET-02 no cambian. | A. Mantener D19 provisional y declarar el bloqueo / B. Detener la síntesis hasta la respuesta del docente | Elección del estudiante ("A"), 14/11/2026 |
| D35 | Si falla el envío del reporte (`createTicket` rechaza), el Modal no se abre: se muestra un aviso de error sobre el formulario y se conservan los datos escritos para reintentar. El Modal solo confirma el ticket creado y no tiene "cancelar". | A. El Modal no se abre; aviso sobre el formulario / B. El Modal se abre con el error | Elección del estudiante ("A"), 14/11/2026 |
| D36 | Al cerrar el Modal tras un envío exitoso, el formulario de reporte queda vacío (`form.reset()` de Mantine Form vuelve a los valores iniciales y limpia errores). Se añade a ET-01 junto con D35, que requiere reaprobar ET-01. Fuente técnica: Context7, Mantine 9.0.0 (use-form `reset`). | Sí, queda vacío / No, conservar algunos datos | Aprobación del estudiante ("Si") de la propuesta del agente, 14/11/2026 |
| D37 | Corrección del motivo de D28: Mantine 9.0.0 indica instalar `@mantine/core` junto con `@mantine/hooks` (README de @mantine/core y "Getting started"), por lo que `@mantine/hooks` se instala igualmente y "no añadir @mantine/hooks" no era un motivo válido. El agente lo había afirmado sin comprobarlo. Se mantiene `useState` para el Modal con un nuevo motivo: el Modal está abierto mientras exista un código creado, un estado que ya existe, sin un segundo estado. `@mantine/hooks` 9.4.1 se declara como dependencia necesaria de Mantine. Fuente técnica: Context7, Mantine 9.0.0. | A. Mantener `useState` con nuevo motivo / B. Cambiar a `useDisclosure` | Elección del estudiante ("A"), 14/11/2026 |
| D38 | Modifica D35: si falla el envío del reporte, en lugar del aviso sobre el formulario se muestra una notificación toast de error con `@mantine/notifications` 9.4.1 (`notifications.show`, componente `<Notifications />` dentro de `MantineProvider`, estilos después de los de core). El Modal no se abre y el formulario conserva los datos. El Modal de éxito no cambia. Riesgo declarado: la consigna dice "Toast Notification no es obligatorio. No añadas una librería de notificaciones para cumplir esta consigna"; se añade por decisión del estudiante sobre la experiencia, no para cumplir un requisito, y debe justificarse en el apartado 21. Fuente técnica: Context7, Mantine 9.0.0 (x/notifications). | A. Toast solo para el error / B. Toast de éxito además del Modal / C. No usar toast | Elección del estudiante ("A"), 14/11/2026 |
| D39 | Al cerrar sesión, el manejador del botón llama a `signOut()` y luego a `navigate('/')` (`useNavigate` de React Router), para cumplir CU-06 A4 ("vuelve a la página pública"). Resuelve la contradicción entre CU-06 A4 y ET-02, que solo reiniciaba la sesión. CU-06 no cambia; ET-02 se actualiza y requiere reaprobación. Fuente técnica: Context7, React Router v8 (rama main, `useNavigate`). | A. Navegar a `/` / B. Quedarse en `/tecnico` y cambiar CU-06 A4 | Elección del estudiante ("A"), 14/11/2026 |
| D40 | ET-02 declara el mismo bloqueo que ET-01 (D34): la cola y las acciones del técnico usan el servicio simulado provisional y la consulta remota real queda bloqueada hasta la respuesta del docente. Resuelve la inconsistencia entre ET-01 y ET-02 (y precisa la frase "ET-01 y ET-02 no cambian" de D34). No cambia el diseño; ET-02 requiere reaprobación. | A. Añadir el bloqueo a ET-02 / B. Dejar ET-02 como está | Elección del estudiante ("A"), 14/11/2026 |
| D41 | `ReportForm` administra el formulario de reporte (`useForm`), la mutación `createTicket`, el código creado (`useState`) y el `ReportConfirmationModal`; al cerrar el Modal limpia el código y llama a `form.reset()` en el mismo componente. `EmployeePage` solo elige la vista interna de `/empleado`. Resuelve el vacío de ET-01 sobre quién llama a `form.reset()`; ET-01 requiere reaprobación. | A. `ReportForm` administra formulario, código y Modal / B. `EmployeePage` administra el formulario y lo pasa a `ReportForm` | Elección del estudiante ("A"), 14/11/2026 |
| D42 | El comentario vacío o con solo espacios (RN-06, CU-02 A4) lo rechaza solo el servicio `addComment`; `CommentForm` no valida en el cliente y el error del servicio se muestra junto al formulario. Consecuencia: el error aparece después del retraso simulado. Resuelve el vacío de ET-01; ET-01 requiere reaprobación. | A. Formulario y servicio / B. Solo el servicio | Elección del estudiante ("B"), 14/11/2026 |
| D43 | `/empleado` abre en la vista "Reportar falla", también al abrir o recargar la URL directamente; un control de `EmployeePage` cambia a "Consultar ticket". ET-01 requiere reaprobación. | A. Abrir en "Reportar falla" / B. Portada con dos botones | Elección del estudiante ("A"), 14/11/2026 |
| D44 | Las vistas de detalle tienen un botón "Volver" que cambia el estado local a la vista anterior: "Consultar ticket" en `/empleado` y la cola en `/tecnico`. Como las vistas internas no tienen URL propia (D20), el "Atrás" del navegador sale de la sección; se declara como consecuencia. ET-01 y ET-02 requieren reaprobación. | A. Botón "Volver" en cada vista interna / B. Sin botón, cambiar con los controles de la sección | Elección del estudiante ("A"), 14/11/2026 |
| D45 | El menú (`Header`) pasa de seis entradas por estado a tres `NavLink` de React Router: Home (`/`, con `end`), Report or Track (`/empleado`) y Technicians (`/tecnico`), con el enlace activo resaltado; está en todas las secciones como vuelta a `/`. Services, Industries y Certifications salen del menú y se abren desde la página de inicio; desaparece el contador de tickets del menú. Nombres propuestos por el agente, aprobados al elegir A. ET-01 requiere reaprobación. Fuente técnica: Context7, React Router v8 (rama main, `NavLink`). | A. Menú con las tres secciones / B. Mantener el menú actual adaptado | Elección del estudiante ("A"), 14/11/2026 |
| D46 | En el formulario de reporte, prioridad y categoría empiezan sin selección (también tras `form.reset()`); el empleado debe elegirlas y, si envía sin elegir, `z.enum` rechaza el valor con el error junto al campo (CA-02). No se añade un valor por defecto, que sería una regla nueva fuera de ES-01. ET-01 requiere reaprobación. | A. Sin selección / B. Con valor por defecto | Elección del estudiante ("A"), 14/11/2026 |
| D47 | Mientras la mutación `createTicket` está pendiente, el botón de envío del reporte sigue activo y no muestra indicador propio. Riesgo declarado: un doble clic puede crear dos tickets con códigos distintos y la interfaz no indica que el envío está en curso. ET-01 requiere reaprobación. | A. Desactivar el botón con indicador / B. Dejar el botón activo | Elección del estudiante ("b"), 14/11/2026 |
| D48 | Las pantallas nuevas usan componentes de Mantine Core: empleado con `TextInput`, `Textarea`, `Select`, `Button` y `Modal`; técnico con `TextInput`, `PasswordInput`, `Select`, `Textarea`, `Button` y `Table` (cola). Los campos reciben `form.getInputProps`, así el error de Zod aparece debajo del campo. Las páginas existentes conservan su CSS; riesgo de aspecto distinto, que se reduce con el tema de Mantine. No se añade `@mantine/dates`; el componente de fecha y hora de la visita queda como pregunta abierta en ET-02. Lista propuesta por el agente, aprobada al elegir A. ET-01 y ET-02 requieren reaprobación. Fuente técnica: Context7, Mantine 9.0.0 (`getInputProps`, `Table`). | A. Mantine en las pantallas nuevas / B. Solo Modal y notificaciones | Elección del estudiante ("A"), 14/11/2026 |

- Riesgo declarado al comparar: la consigna de la fase 3 exige al menos una consulta remota real; los datos fijos no realizan ninguna petición de red y la consigna no los acepta como estado remoto. Se declara como bloqueo pendiente de la respuesta del docente (D34).
- Consecuencia declarada de D20 al comparar: parte de la navegación queda sin dirección propia (recargar o compartir enlace no conserva la vista interna) y puede leerse como un uso parcial de React Router.
- Consecuencia declarada de D21 al comparar: la protección vive dentro de la sección y es menos visible en la matriz de rutas.
- Consecuencia declarada de D22 al comparar: al cambiar de vista y volver, los filtros de la cola vuelven a su valor inicial.
- Consecuencia declarada de D23 al comparar: el modal es informativo y no combina un formulario; los formularios con Zod y Mantine Form se ubican en otras pantallas.
- Consecuencia declarada de D24 al comparar: hay un esquema más que diseñar y probar; el ingreso del técnico queda fuera de Zod y debe justificarse.
- Consecuencia declarada de D25 al comparar: se incumple una versión obligatoria de la consigna; el estudiante debe justificarlo ante el docente y puede afectar la evaluación.
- Consecuencia declarada de D26 al comparar: toma varios turnos y, al cambiar casos aprobados, ES-01 y ES-02 pasan a `needs-decision` y requieren reaprobación.

### Corrección de inconsistencias (D26) y reaprobación
- **CU-02:** el estudiante aprobó el contenido de la lista de A2 (código, título, estado y fecha). Reaprobado.
- **CU-03:** se incorporó D15 a A5 y se aprobaron R4 y que el ticket siga En progreso al traspasarlo. Sin preguntas abiertas. Reaprobado.
- **CU-04:** se incorporó D16 como A3 y se ajustó el resultado observable a "con su código o por correo" (coherente con CU-02 y D11). Sin preguntas abiertas. Reaprobado.
- **CU-05:** paso 5 ajustado a "con su código o por correo"; se incorporó D17 como A3; la pregunta del dato de contacto se cerró con D9–D10 (el correo corporativo obligatorio; interpretación del agente aceptada por el estudiante). Sin preguntas abiertas. Reaprobado.
- **CU-06:** se aprobaron A1, A3 y A4 y se incorporó D18 como A5. Sin preguntas abiertas. Reaprobado.
- **ES-01:** sin cambios de contenido (el estudiante eligió no añadir los datos de la lista a RN-04). Reaprobada.
- **ES-02:** se añadió una nota de numeración: RN-09 y CA-09 no existen y se mantiene la numeración desde RN-10/CA-10 para no desfasar las referencias de la fase 2 (elección del estudiante "A"). Reaprobada.
- Todas las escrituras se validaron con `specs.validate` sin errores. Estado final (14/11/2026): CU-01 a CU-06 y ES-01, ES-02 `approved`.
