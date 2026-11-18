---
slug: "diseno-tecnico-empleado"
title: "ET-01 Diseño técnico del reporte y seguimiento del empleado"
description: "Diseño técnico de ES-01: rutas comunes, capa de datos simulada con TanStack Query, formularios con Zod y Mantine Form, y Modal de confirmación del reporte."
spec_kind: spec-tech
status: approved
created_at: "2026-11-14T10:53:11.635Z"
last_updated: "2026-11-14T11:51:02.300Z"
source_spec: reporte-y-seguimiento-del-empleado
---
## Source and current evidence

**Fuente funcional (aprobada):** ES-01 Reporte y seguimiento del empleado (RN-01…RN-08, CA-01…CA-08), derivada de CU-01 y CU-02.

**Decisiones técnicas confirmadas por el estudiante (docs/proceso.md):** D19 (datos fijos en código detrás de una función asíncrona consumida por TanStack Query), D20 (rutas solo para secciones: inicio, empleado, técnico), D22 (los tickets nunca se copian a Zustand), D23 (Modal de confirmación del reporte), D24 (Zod + Mantine Form en reporte y búsqueda por correo, regla de correo compartida), D25 (Node 26.7.0 declarado), D27 (dos specs técnicas; rutas y capa de datos se definen aquí y ET-02 las cita), D28 y D37 (Modal con `useState`; motivo corregido en D37), D29 (interfaz en inglés con tabla de equivalencias), D30 (aprobación de las propuestas del agente de este documento), D34 (D19 es provisional; la consulta remota real queda bloqueada hasta la respuesta del docente), D35 y D38 (si falla el envío, el Modal no se abre y se muestra un toast de error), D36 (al cerrar el Modal tras un envío exitoso, el formulario queda vacío), D41 (`ReportForm` administra el formulario, la mutación, el código creado y el Modal), D42 (el comentario vacío lo rechaza solo el servicio `addComment`), D43 (`/empleado` abre en "Reportar falla", también al recargar), D44 (botón "Volver" en las vistas internas de detalle), D45 (menú con `NavLink` a las tres secciones), D46 (prioridad y categoría empiezan sin selección), D47 (el botón de envío sigue activo mientras el envío está pendiente), D48 (componentes de Mantine Core en las pantallas nuevas).

**Estado actual del código (14/11/2026):**
- Dependencias: solo `react` y `react-dom` 19.2.8; Vite 8.2.2, TypeScript 6.0.3, pnpm 11.17.0. No hay React Router, TanStack Query, Zustand, Zod ni Mantine.
- Navegación por estado en `src/App.tsx` (`Page`: landing, services, industries, certifications, create, dashboard). Los tickets viven en `useState` de `App` y se pierden al recargar.
- `src/components/Header.tsx`: menú con seis entradas por estado (Home, Services, Industries, Certifications, Report an Issue, Dashboard con contador de tickets).
- `src/types/ticket.ts`: `TicketInput` sin correo; prioridades `Low…Critical` y categorías `Hardware, Software, Network, Access`; estado solo `Open`.
- Brechas frente a ES-01: falta el correo obligatorio (RF-01), consulta por código o correo (RN-04), comentarios (RN-06) y un código único con formato de código (RN-02).

**Documentación consultada (Context7, 14/11/2026):**
| Librería | Versión exigida | Versión consultada | Concepto |
|---|---|---|---|
| react-router | 8.3.1 | rama `main` (v8) | Modo declarativo: `BrowserRouter`, `Routes`, `Route` desde `react-router`; v8 elimina `react-router-dom`; `NavLink` con `end` y `className` según `isActive` (D45) |
| @tanstack/react-query | 5.102.8 | 5.90.3 | `QueryClientProvider`, `useQuery` (`queryKey`, `enabled`), `useMutation` + `invalidateQueries` |
| zod | 4.4.3 | 4.3.6 | `import { z } from 'zod/v4'`, `z.object`, `z.email`, `z.enum`, `z.infer`, mensajes con `{ error }` |
| @mantine/form | 9.4.1 | 9.0.0 | `useForm` + `schemaResolver(schema, { sync: true })`; `zodResolver` ya no existe en 9.x; `form.reset()` vuelve a `initialValues` y limpia errores; `form.getInputProps(campo)` entrega `value`/`defaultValue`, `onChange`, `onFocus`, `onBlur` y `error` para pasar al campo (D48) |
| @mantine/core | 9.4.1 | 9.0.0 | `MantineProvider`, `@mantine/core/styles.css`, `Modal` (`opened`, `onClose`, `title`); `TextInput`, `Table`; se instala junto con `@mantine/hooks` (D37) |
| @mantine/notifications | 9.4.1 (misma versión que Mantine, D38) | 9.0.0 | `<Notifications />` una sola vez dentro de `MantineProvider`; `notifications.show({ title, message, color })`; `@mantine/notifications/styles.css` después de los estilos de core |

Las versiones consultadas no coinciden exactamente con las exigidas (misma versión mayor); se declara como riesgo.

## Boundaries, contracts, and design

**Límites:** cubre la sección del empleado y las piezas comunes (proveedores, rutas, menú, capa de datos, equivalencias de idioma, componentes visuales). La sección del técnico se diseña en ET-02. Sin backend, sin `useEffect` para filtros, eventos, estado derivado ni carga de datos.

**Idioma (D29):** la interfaz y los valores del código están en inglés; las reglas y criterios siguen en español. Equivalencias:
| Concepto | Español (ES-01, ES-02) | Inglés (interfaz y tipos) |
|---|---|---|
| Prioridad | Baja, Media, Alta, Crítica | Low, Medium, High, Critical (ya existen) |
| Categoría | Hardware, Software, Red, Accesos | Hardware, Software, Network, Access (ya existen) |
| Estado | Abierto, En progreso, Resuelto | Open, In progress, Resolved (propuesta del agente, aprobada, D30) |
| Grupo | Soporte de equipos, Infraestructura | Device Support, Infrastructure (propuesta del agente, aprobada, D30) |

**Rutas (React Router, modo declarativo, D20)** — común con ET-02
| Ruta | Sección | Vistas internas (estado local) |
|---|---|---|
| `/` | Inicio | Landing, Services, Industries, Certifications (existentes; Services, Industries y Certifications se abren desde la página de inicio, D45) |
| `/empleado` | Empleado | Reportar falla (vista inicial, también al abrir o recargar la URL directamente, D43) · Consultar ticket (por código o por correo) · Detalle |
| `/tecnico` | Técnico | Definidas en ET-02 (ingreso dentro de la sección, D21) |
| `*` | — | Aviso de página no encontrada con enlace a `/` (propuesta del agente, aprobada, D30) |
- Desde "Reportar falla", un control de `EmployeePage` cambia a "Consultar ticket" (D43).
- Vuelta atrás (D44): el Detalle tiene un botón "Volver" que cambia el estado local a "Consultar ticket". Como las vistas internas no tienen URL propia (D20), el botón "Atrás" del navegador sale de la sección y vuelve a la página visitada antes de `/empleado`; se declara como consecuencia.

**Menú (D45)** — común con ET-02
- `Header` (componente existente) reemplaza sus seis entradas por estado con tres `NavLink` de React Router: **Home** (`/`, con `end` para que solo se marque en la raíz), **Report or Track** (`/empleado`) y **Technicians** (`/tecnico`). El enlace activo se resalta con `className` según `isActive`.
- El menú está en todas las secciones, de modo que siempre hay un enlace de vuelta a `/`.
- Services, Industries y Certifications salen del menú; se abren desde la página de inicio como vistas internas de `/`.
- El contador de tickets del antiguo Dashboard desaparece del menú (los tickets ya no viven en `App`).
- Los nombres "Report or Track" y "Technicians" fueron propuestos por el agente y aprobados con D45.

**Componentes visuales (Mantine Core, D48)** — común con ET-02
- Las pantallas nuevas usan componentes de Mantine Core; las páginas existentes (Landing, Services, Industries, Certifications) conservan su CSS actual.
- Empleado: `TextInput` (nombre, correo, título, código de búsqueda, correo de búsqueda), `Textarea` (descripción, comentario), `Select` (prioridad, categoría), `Button` (envíos, cambio de vista, "Volver") y `Modal` (D23).
- Cada campo de un formulario con Mantine Form recibe `form.getInputProps(campo)`, de modo que el error de Zod aparece debajo del campo sin código adicional (CA-02).
- Riesgo: las pantallas nuevas pueden verse distintas de las existentes; se adaptan colores con el tema de `MantineProvider`.

**Proveedores en `src/main.tsx`:** `MantineProvider` (con `<Notifications />` como hermano de la app, D38) → `QueryClientProvider` → `BrowserRouter` → `AppRoutes` (orden: propuesta del agente, aprobada, D30). Estilos: `@mantine/core/styles.css` y después `@mantine/notifications/styles.css`.

**Árbol de carpetas (propuesta del agente, aprobada, D30)**
```
src/
  main.tsx
  AppRoutes.tsx
  components/Header.tsx          # existente; pasa a tres NavLink (D45)
  types/ticket.ts
  data/ticket-seed.ts            # tickets ficticios iniciales (D19)
  services/ticket-service.ts     # funciones async sobre los datos fijos
  queries/ticket-keys.ts         # fábrica de query keys
  queries/use-ticket-queries.ts  # hooks useQuery / useMutation
  schemas/ticket-schemas.ts      # Zod: correo compartido, reporte, búsqueda
  pages/EmployeePage.tsx         # elige la vista interna de /empleado (inicial: Reportar falla, D43)
  components/employee/ReportForm.tsx               # formulario, envío, código creado y Modal (D41)
  components/employee/ReportConfirmationModal.tsx
  components/employee/TicketLookup.tsx
  components/employee/TicketDetail.tsx             # incluye el botón "Volver" (D44)
  components/employee/CommentForm.tsx
```

**Modelo de datos (tipos en `src/types/ticket.ts`)**
- `Ticket`: `code`, `requesterName`, `requesterEmail`, `title`, `description`, `priority`, `category`, `group`, `status` (Open | In progress | Resolved), `assignedTechnician?`, `visit?`, `resolutionNote?`, `comments[]`, `createdAt`.
- `group` se deriva de la categoría con la tabla de RN-03; no lo elige el usuario.
- `TicketSummary` para la lista por correo: código, título, estado y fecha (CU-02 A2).

**Servicio simulado (`ticket-service.ts`, D19, provisional por D34)** — común con ET-02
| Función | Entrada | Salida | Regla |
|---|---|---|---|
| `createTicket` | datos validados del reporte | `Ticket` creado, estado Open | RN-01, RN-02, RN-03 |
| `getTicketByCode` | código | `Ticket` o error "no encontrado" | RN-04, CA-05 |
| `listTicketsByEmail` | correo | `TicketSummary[]` (puede ser vacía) | RN-04, CA-06 |
| `addComment` | código, texto | `Ticket` actualizado; rechaza si está Resolved o si el texto está vacío o solo tiene espacios (D42) | RN-06, CA-07, CU-02 A4 |
- Las funciones devuelven promesas con un retraso simulado corto para que se vean los estados de carga (propuesta del agente, aprobada, D30).
- Los datos viven en un arreglo en memoria del módulo, inicializado desde `ticket-seed.ts`; se pierden al recargar (consecuencia de D19).
- Código: `TF-` + número secuencial de 4 dígitos (RN-02 lo deja como ejemplo; propuesta del agente, aprobada, D30).

**Query keys y sincronización (TanStack Query)**
| Uso | Query key | Activación |
|---|---|---|
| Ticket por código | `['tickets', 'by-code', { code }]` | `enabled` solo cuando hay un código enviado |
| Tickets por correo | `['tickets', 'by-email', { email }]` | `enabled` solo cuando hay un correo enviado y válido |
- El valor enviado se guarda en estado local al hacer submit (evento), no con `useEffect`; la query key cambia y TanStack Query consulta (propuesta del agente, aprobada, D30).
- `useMutation(createTicket)` (en `ReportForm`, D41): en `onSuccess` guarda el código (abre el Modal) e invalida `['tickets']`; en `onError` muestra el toast de error (D38).
- `useMutation(addComment)`: en `onSuccess` invalida `['tickets', 'by-code', { code }]`; en `onError` el mensaje del servicio (ticket Resolved o comentario vacío, D42) se muestra junto al formulario de comentario.
- Los datos de tickets solo viven en la caché de TanStack Query (D22).

**Formularios (Zod 4 + Mantine Form, D24)** — `schemas/ticket-schemas.ts`
- `corporateEmailSchema`: `z.email({ error: … })`, compartido por ambos formularios. Solo comprueba formato; el dominio sigue como pregunta abierta de ES-01.
- `reportSchema`: nombre, título y descripción con `z.string().trim().min(1)` (un campo con solo espacios cuenta como vacío, RF-01); prioridad `z.enum(['Low', 'Medium', 'High', 'Critical'])`; categoría `z.enum(['Hardware', 'Software', 'Network', 'Access'])` (equivalencias D29); correo con `corporateEmailSchema`.
- Valores iniciales del reporte (D46): todos los campos empiezan vacíos; prioridad y categoría empiezan **sin selección**, de modo que el empleado debe elegirlas. Si envía sin elegir, `z.enum` rechaza el valor y el error aparece junto al campo (CA-02). `form.reset()` (D36) vuelve a este mismo estado vacío.
- Envío pendiente (D47): mientras la mutación `createTicket` está pendiente, el botón de envío sigue activo y no muestra un indicador propio. Riesgo declarado: un doble clic puede crear dos tickets con códigos distintos.
- `emailSearchSchema`: `{ email: corporateEmailSchema }`.
- La búsqueda por código no usa Zod (D24); solo impide enviar vacío.
- El formulario de comentario (`CommentForm`) no usa Zod ni valida en el cliente; el comentario vacío lo rechaza `addComment` (D42).
- Cada formulario con Zod usa `useForm({ validate: schemaResolver(schema, { sync: true }) })` y muestra el error junto al campo mediante `getInputProps` (CA-02, D48).

**Modal de confirmación (D23, D28/D37, D36, D38, D41)**
- Propósito: confirmar que el ticket se creó y mostrar su código con el recordatorio de guardarlo (CA-01).
- Propietario (D41): `ReportForm` contiene `useForm`, la mutación `createTicket`, el estado `useState` del código creado y el `ReportConfirmationModal`. `EmployeePage` solo elige la vista interna de `/empleado`.
- Disparador: el `onSuccess` de la mutación guarda el código; el Modal está abierto mientras haya código (D37). `ReportConfirmationModal` recibe `opened`, `code` y `onClose`.
- Error (D38, modifica D35): si `createTicket` rechaza, el Modal no se abre; se muestra una notificación toast de error con `notifications.show` (color rojo, mensaje de que no se pudo crear el ticket) y Mantine Form conserva los valores escritos para reintentar.
- Cierre (D36): con el botón de cierre o la X, `onClose` limpia el código guardado y llama a `form.reset()` en el mismo componente, que vuelve a los valores iniciales y limpia los errores; el formulario queda vacío para un nuevo reporte.
- No hay "cancelar": cuando el Modal se abre, el ticket ya existe. Al reabrir (otro envío exitoso), el Modal muestra el nuevo código; no conserva nada del anterior.

**Detalle del ticket:** muestra los datos de RN-05, solo los que existen; no ofrece editar ni cancelar (RN-08, CA-08); el formulario de comentario se oculta si el ticket está Resolved (RN-06); un comentario vacío lo rechaza el servicio y el error aparece junto al formulario (D42); el botón "Volver" regresa a "Consultar ticket" (D44).

## Dependencies, rollout, risks, and validation

**Dependencias a añadir (versiones exactas de la consigna):** `react-router` 8.3.1, `@tanstack/react-query` 5.102.8, `zod` 4.4.3, `@mantine/core` 9.4.1, `@mantine/form` 9.4.1. Además, por la documentación de Mantine y decisiones del estudiante: `@mantine/hooks` 9.4.1 (se instala con `@mantine/core`, D37) y `@mantine/notifications` 9.4.1 (toast de error, D38). Vitest para pruebas puras (versión de la cohorte). Zustand 5.0.15 se usa en ET-02. No se añade `mantine-form-zod-resolver` ni `@mantine/dates`. La instalación queda para la fase de construcción, con revisión separada.

**Plan de construcción (propuesta del agente, aprobada, D30)**
1. Instalar dependencias y montar proveedores (incluido `<Notifications />`), rutas y el menú con `NavLink` (D45), sin cambiar el aspecto actual.
2. Tipos, datos semilla y servicio simulado con pruebas Vitest.
3. Esquemas Zod con pruebas Vitest.
4. Formulario de reporte (`ReportForm`) con Mantine Form y componentes de Mantine Core (D48), valores iniciales sin selección (D46), Modal y toast de error; vista inicial de `/empleado` (D43).
5. Consulta por código y por correo, detalle con botón "Volver" (D44) y comentarios.
6. Retirar la navegación por estado de `App.tsx` que reemplazan las rutas.

**Verificación**
| Criterio ES-01 | Cómo se comprueba |
|---|---|
| CA-01, CA-02 | Vitest sobre `reportSchema` (incluye prioridad y categoría sin selección, D46); prueba manual del formulario (error debajo de cada campo, D48), el Modal, el toast de error de envío (D38) y el formulario vacío al cerrar (D36) |
| CA-03 | Vitest: dos `createTicket` seguidos devuelven códigos distintos |
| CA-04 | Vitest: grupo derivado de la categoría (Network → Infrastructure, Software → Device Support) |
| CA-05, CA-06 | Vitest sobre `getTicketByCode` y `listTicketsByEmail`; prueba manual |
| CA-07 | Vitest: `addComment` rechaza tickets Resolved y comentarios vacíos o con solo espacios (D42); prueba manual del error junto al formulario |
| CA-08 | Revisión manual: el detalle no tiene acciones de edición ni cancelación |
| Navegación (D43, D44, D45) | Prueba manual: los tres enlaces del menú llevan a `/`, `/empleado` y `/tecnico` y marcan el activo; abrir o recargar `/empleado` muestra "Reportar falla"; "Volver" en el Detalle regresa a "Consultar ticket"; el "Atrás" del navegador sale de la sección; una ruta desconocida muestra el aviso con enlace a `/` |
| Build | `pnpm build` en verde |

**Riesgos**
- D19 y D34: los datos fijos no realizan ninguna petición de red y la consigna no acepta una lista local fija como estado remoto. La consulta remota real de TanStack Query queda declarada como bloqueo hasta la respuesta del docente; la capa de datos de este documento es provisional.
- D38: la consigna dice "No añadas una librería de notificaciones para cumplir esta consigna". `@mantine/notifications` se añade por decisión del estudiante sobre la experiencia de error, no para cumplir un requisito; debe justificarse en la matriz de herramientas.
- D42: el error de comentario vacío aparece después del retraso simulado del servicio, no al instante.
- D44: el botón "Atrás" del navegador no regresa a la vista interna anterior, sino que sale de la sección.
- D45: Services, Industries y Certifications dejan el menú y el contador de tickets desaparece; dependen de los enlaces de la página de inicio.
- D47: con el botón de envío activo durante el envío, un doble clic puede crear tickets duplicados con códigos distintos, y la interfaz no muestra que el envío está en curso.
- D48: las pantallas nuevas con Mantine pueden verse distintas de las páginas existentes; se reduce adaptando el tema.
- D25: Node 26.7.0 en vez de Node 22.
- Versiones de documentación consultadas distintas de las exigidas (misma versión mayor).
- Los datos se pierden al recargar (D19) y la vista interna también (D20); al recargar `/empleado` se vuelve a "Reportar falla" (D43).
- D29: la trazabilidad entre reglas en español e interfaz en inglés depende de la tabla de equivalencias.

## Decisions and open questions

**Decisiones del estudiante aplicadas:** D19, D20, D22, D23, D24, D25, D27, D28, D29, D30, D34, D35, D36, D37, D38, D41, D42, D43, D44, D45, D46, D47, D48.

**Propuestas del agente:** nombres en inglés de estados y grupos; ruta `*`; orden de proveedores; árbol de carpetas; retraso simulado; formato de código `TF-0000`; activación de queries por valor enviado; plan de construcción. Todas aprobadas por el estudiante (D30). Formulario vacío al cerrar el Modal, aprobado (D36). Nombres del menú, aprobados con D45. Lista de componentes de Mantine Core, aprobada con D48.

**Bloqueo:** servicio remoto real para TanStack Query, pendiente de la respuesta del docente (D34).

**Preguntas abiertas**
- ¿Comprobar el dominio del correo corporativo o solo el formato? (heredada de ES-01; no bloquea).