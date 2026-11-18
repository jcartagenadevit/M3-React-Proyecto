---
slug: "diseno-tecnico-tecnico"
title: "ET-02 Diseño técnico de la atención técnica por grupos"
description: "Diseño técnico de ES-02: ingreso simulado dentro de /tecnico, sesión en Zustand, cola por grupo con TanStack Query y acciones del técnico sobre la capa de datos de ET-01."
spec_kind: spec-tech
status: approved
created_at: "2026-11-14T11:00:38.072Z"
last_updated: "2026-11-14T11:51:02.367Z"
source_spec: atencion-tecnica-por-grupos
---
## Source and current evidence

**Fuente funcional (aprobada):** ES-02 Atención técnica por grupos (RF-02, RF-03, RN-10…RN-19, CA-10…CA-19), derivada de CU-03, CU-04, CU-05 y CU-06.

**Diseño común (aprobado):** ET-01 `diseno-tecnico-empleado` define proveedores, rutas (`/`, `/empleado`, `/tecnico`, `*`), menú, tipos `Ticket`, servicio simulado `ticket-service.ts`, datos semilla, fábrica de query keys, equivalencias de idioma (D29), componentes visuales (D48) y plan de dependencias. ET-02 los cita y no los repite.

**Decisiones técnicas confirmadas por el estudiante (docs/proceso.md):** D19 (datos fijos), D20 (rutas por sección), D21 (ingreso dentro de `/tecnico`), D22 (Zustand solo para la sesión; filtros locales; tickets fuera de Zustand), D23 (el Modal solo se usa en el reporte del empleado), D24 (el ingreso no usa Zod), D25, D27, D29, D30, D31 (técnicos ficticios con contraseña de prueba; Zustand nunca guarda la contraseña), D32 (sesión solo en memoria), D33 (aprobación de las propuestas del agente de este documento), D34 (D19 es provisional; la consulta remota real queda bloqueada hasta la respuesta del docente), D39 (al cerrar sesión se navega a `/`), D40 (este documento declara el mismo bloqueo que ET-01), D44 (botón "Volver" en el detalle del ticket), D48 (componentes de Mantine Core en las pantallas nuevas).

**Estado actual del código (14/11/2026):** `src/pages/Dashboard.tsx` lista los tickets en memoria sin sesión, grupos, toma, traspaso, visita ni resolución. No existe ningún almacén de estado global.

**Documentación consultada (Context7, 14/11/2026):**
| Librería | Versión exigida | Versión consultada | Concepto |
|---|---|---|---|
| zustand | 5.0.15 | 5.0.14 | `create<T>()((set) => …)`, acciones con `set`, reinicio con `set(store.getInitialState())`; `persist` revisado y descartado (D32) |
| @tanstack/react-query | 5.102.8 | 5.90.3 | `useQuery` con `queryKey` y `enabled`; `useMutation` + `invalidateQueries` (ver ET-01) |
| react-router | 8.3.1 | rama `main` (v8) | `Route` declarativo para `/tecnico` (ver ET-01); `useNavigate` para navegar desde un manejador de evento, `navigate('/')` (D39) |
| @mantine/core | 9.4.1 | 9.0.0 | `Table` (prop `data` con `head` y `body`) y campos que reciben `form.getInputProps` (D48, ver ET-01) |

## Boundaries, contracts, and design

**Límites:** cubre la ruta `/tecnico`. No cubre la gestión de cuentas ni grupos (exclusión de ES-02), notificaciones ni seguridad real (D31). Sin `useEffect` para filtros, eventos, estado derivado ni carga de datos.

**Vistas internas de `/tecnico` (estado local, D20–D21)**
| Condición | Vista |
|---|---|
| Sin sesión en Zustand | Formulario de ingreso (CU-06) |
| Con sesión | Cola de tickets (CU-03); al elegir un ticket, su detalle con acciones (CU-03, CU-04, CU-05) |
- Vuelta atrás (D44): el detalle del ticket tiene un botón "Volver" que cambia el estado local a la cola. Como las vistas internas no tienen URL propia (D20), el botón "Atrás" del navegador sale de la sección; se declara como consecuencia.

**Componentes visuales (Mantine Core, D48)**
- Ingreso: `TextInput` (usuario), `PasswordInput` (contraseña) y `Button`.
- Cola: `Table` con los datos de CU-03 (código, título, categoría, prioridad, estado, técnico asignado, fecha); `Select` para grupo mostrado, prioridad y categoría; `Button` para tomar un ticket.
- Detalle y acciones: `Select` (técnico destino del traspaso, nueva categoría), `Textarea` (nota de resolución), `TextInput` (lugar de la visita), `Button` (acciones, "Volver", cierre de sesión).
- Fecha y hora de la visita: el componente concreto queda abierto (ver preguntas abiertas); no se añade `@mantine/dates`.

**Almacén de sesión (Zustand, D22, D32)** — `stores/session-store.ts` (propuesta del agente, aprobada, D33)
- Estado: `technician: { id, name, group } | null`. Nunca la contraseña (D31).
- Acciones: `signIn(technician)`, `signOut()` con `set(store.getInitialState())`.
- Cierre de sesión (CU-06 A4, D39): el manejador del botón de cierre de sesión llama a `signOut()` y después a `navigate('/')` (`useNavigate` de React Router), de modo que el técnico vuelve a la página pública. Si después vuelve a `/tecnico`, ve el formulario de ingreso.
- Solo en memoria, sin `persist` (D32). Los componentes leen con selectores (`useSessionStore((s) => s.technician)`).

**Ingreso simulado (D31)**
- `data/technician-seed.ts`: técnicos ficticios con `id`, `name`, `username`, contraseña de prueba y `group` (uno sin grupo para probar CU-06 A3). Propuesta del agente, aprobada, D33.
- `services/auth-service.ts`: `signInTechnician(username, password)` → promesa con `{ id, name, group }`; error genérico si no coinciden (RN-10, CA-10); error "sin grupo, contacte a TI" si no tiene grupo (CU-06 A3).
- El formulario usa Mantine Form sin Zod (D24): solo impide enviar campos vacíos (CU-06 A2). Se llama al servicio con `useMutation`; en `onSuccess`, `signIn`. Propuesta del agente, aprobada, D33.

**Ampliación del servicio de tickets (ET-01, D19, provisional por D34)**
| Función | Entrada | Salida / rechazo | Regla |
|---|---|---|---|
| `listQueue` | grupo | Tickets Open e In progress del grupo, ordenados | RN-11, RN-12 |
| `assignTicket` | código, técnico | In progress con responsable; rechaza si ya tiene responsable | RN-13, CA-13 |
| `changeCategory` | código, categoría, técnico | Si cambia de grupo: Open y sin responsable | RN-14, CA-14 |
| `transferTicket` | código, técnico actual, técnico destino | Nuevo responsable, sigue In progress; rechaza si no es el responsable | RN-15, CA-15 |
| `scheduleVisit` | código, técnico, fecha/hora, lugar | Guarda o reemplaza la única visita; rechaza fecha pasada o vacía | RN-16, CA-16 |
| `resolveTicket` | código, técnico, nota | Resolved con nota y fecha; rechaza nota vacía o si no está In progress | RN-17, RN-18, CA-17, CA-18 |
| `listTechnicians` | — | Técnicos de cualquier grupo, para elegir destino del traspaso | RN-15 |
- Las reglas viven en funciones puras (`domain/ticket-rules.ts`: orden de la cola, grupo por categoría, transiciones permitidas, fecha futura) que el servicio usa y Vitest prueba (propuesta del agente, aprobada, D33).
- RN-19 (cambio de grupo del técnico) no requiere código: la responsabilidad está en el ticket y no depende del grupo del técnico.

**Query keys y sincronización (TanStack Query)**
| Uso | Query key |
|---|---|
| Cola de un grupo | `['tickets', 'queue', { group }]` |
| Detalle | `['tickets', 'by-code', { code }]` (ET-01) |
| Técnicos | `['technicians']` |
- Grupo mostrado (propio u otro, RN-12), filtro por prioridad y por categoría son estado local de la vista de cola (D22). El grupo forma parte de la query key; los filtros se aplican al renderizar sobre los datos de la query, sin `useEffect` ni copia en estado (propuesta del agente, aprobada, D33).
- Cada mutación del técnico invalida `['tickets']` en `onSuccess`, de modo que la cola, el detalle y la consulta del empleado (ET-01) se actualizan.

**Formularios de acciones:** traspaso (selector de técnico), visita (fecha, hora, lugar), resolución (nota) y cambio de categoría (selector) usan Mantine Form sin Zod (D24) con los componentes de D48 y se muestran dentro del detalle, no en un Modal (D23). Las reglas se validan en el servicio y el error se muestra junto al formulario. Propuesta del agente, aprobada, D33.

**Árbol añadido (propuesta del agente, aprobada, D33)**
```
src/
  stores/session-store.ts
  data/technician-seed.ts
  services/auth-service.ts
  domain/ticket-rules.ts
  pages/TechnicianPage.tsx
  components/technician/SignInForm.tsx
  components/technician/TicketQueue.tsx              # Table de Mantine (D48)
  components/technician/QueueFilters.tsx
  components/technician/TechnicianTicketDetail.tsx   # incluye el botón "Volver" (D44)
  components/technician/TransferForm.tsx
  components/technician/VisitForm.tsx
  components/technician/ResolveForm.tsx
  components/technician/CategoryForm.tsx
```

## Dependencies, rollout, risks, and validation

**Dependencias:** las de ET-01 más `zustand` 5.0.15. Sin `persist`, sin toasts propios de esta sección, sin `@mantine/dates`. Instalación en la fase de construcción, con revisión separada.

**Plan de construcción (continúa el de ET-01; propuesta del agente, aprobada, D33)**
7. Reglas puras (`ticket-rules.ts`) con pruebas Vitest.
8. Técnicos semilla, `auth-service`, almacén de sesión, ingreso dentro de `/tecnico` y cierre de sesión hacia `/`.
9. Cola (`Table`) con grupo propio/otro y filtros locales; toma de tickets.
10. Detalle con cambio de categoría, traspaso, visita, resolución y botón "Volver" a la cola (D44).
11. Retirar `Dashboard.tsx` cuando la cola lo reemplace.

**Verificación**
| Criterio ES-02 | Cómo se comprueba |
|---|---|
| CA-10 | Vitest sobre `signInTechnician`; prueba manual: sin sesión solo se ve el ingreso |
| CU-06 A4 | Prueba manual: cerrar sesión lleva a `/`; al volver a `/tecnico` aparece el ingreso (D39) |
| CA-11 | Vitest sobre el orden de la cola |
| CA-12, CA-13 | Vitest sobre `assignTicket` (otro grupo, ya asignado) |
| CA-14 | Vitest sobre `changeCategory` y grupo por categoría; prueba manual de la consulta del empleado |
| CA-15 | Vitest sobre `transferTicket` |
| CA-16 | Vitest sobre fecha futura y `scheduleVisit`; prueba manual de la consulta del empleado |
| CA-17, CA-18 | Vitest sobre transiciones y `resolveTicket`; `addComment` rechaza Resolved (ET-01) |
| CA-19 | Revisión del modelo: el responsable no depende del grupo del técnico |
| Navegación (D44) | Prueba manual: "Volver" en el detalle regresa a la cola; el "Atrás" del navegador sale de la sección |
| Build | `pnpm build` en verde |

**Riesgos**
- D19 y D34: la cola y las acciones del técnico usan el mismo servicio simulado de ET-01; los datos fijos no realizan ninguna petición de red y la consigna no acepta una lista local fija como estado remoto. La consulta remota real queda declarada como bloqueo hasta la respuesta del docente; la capa de datos es provisional.
- D31: las contraseñas de prueba están en el código; no es seguridad real y cualquiera puede leerlas en el navegador.
- D32 y D19: al recargar se pierden la sesión y los cambios en los tickets.
- D44: el botón "Atrás" del navegador no regresa a la cola, sino que sale de la sección.
- Riesgos comunes de ET-01: Node 26 (D25), versiones de documentación distintas de las exigidas, aspecto distinto entre pantallas nuevas y existentes (D48).

## Decisions and open questions

**Decisiones del estudiante aplicadas:** D19, D20, D21, D22, D23, D24, D25, D27, D29, D30, D31, D32, D33, D34, D39, D40, D44, D48.

**Propuestas del agente:** almacén `session-store.ts` con selectores; técnicos semilla (uno sin grupo); ingreso con `useMutation` y Mantine Form sin Zod; reglas puras en `domain/ticket-rules.ts`; grupo en la query key y filtros aplicados al renderizar; formularios de acciones dentro del detalle sin Zod; árbol añadido; plan de construcción 7–11. Todas aprobadas por el estudiante (D33). Lista de componentes de Mantine Core, aprobada con D48.

**Bloqueo:** servicio remoto real para TanStack Query, pendiente de la respuesta del docente (D34, mismo bloqueo que ET-01).

**Preguntas abiertas**
- ¿Qué componente se usa para la fecha y hora de la visita sin añadir `@mantine/dates`? No bloquea el resto del diseño.