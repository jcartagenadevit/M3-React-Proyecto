---
slug: "ingresar-como-tecnico"
title: "CU-06 Ingresar como técnico"
description: "El técnico de Nivel 2 inicia sesión con una cuenta creada fuera del producto para acceder a la cola de su grupo."
spec_kind: use-case
status: approved
created_at: "2026-11-13T04:33:11.615Z"
last_updated: "2026-11-14T10:43:20.489Z"
---
## Actor, goal, and trigger

- **Actor principal:** Técnico de Nivel 2.
- **Objetivo:** Identificarse en el producto para que este sepa quién es y a qué grupo pertenece, y pueda atender tickets.
- **Situación que lo inicia:** El técnico quiere acceder a la cola de tickets.

## Preconditions and main flow

**Condiciones previas**
- El técnico tiene una cuenta y un grupo asignado. El área de TI los crea y asigna **fuera del producto**; TechFix Agenda solo los usa (decisión del estudiante).

**Recorrido principal**
1. El técnico elige "Ingreso de técnicos".
2. El producto pide su usuario y su contraseña.
3. El técnico los escribe y los envía.
4. El producto comprueba las credenciales.
5. El producto muestra la cola de tickets de su grupo (CU-03).

## Alternatives, failures, and rules

- **A1. Credenciales incorrectas:** el producto no da acceso y muestra un aviso genérico, sin indicar cuál de los dos datos falló (propuesta del agente, aprobada en la fase 3).
- **A2. Campos vacíos:** el producto no envía el formulario.
- **A3. Cuenta sin grupo asignado:** el producto no da acceso e indica que debe contactar al área de TI (propuesta del agente, aprobada en la fase 3).
- **A4. Cerrar sesión:** el técnico puede salir, y el producto vuelve a la página pública (propuesta del agente, aprobada en la fase 3).
- **A5. Cambio de grupo con tickets asignados:** si el área de TI cambia a un técnico de grupo, sus tickets asignados siguen a su cargo hasta que los resuelva o los traspase (CU-03) (decisión del estudiante, D18).
- **Regla R1:** solo los técnicos inician sesión; los empleados no tienen cuenta (decisión del estudiante).
- **Regla R2:** las acciones de CU-03, CU-04 y CU-05 requieren sesión iniciada (decisión del estudiante).
- **Exclusión:** el producto no crea cuentas, no recupera contraseñas y no gestiona grupos. Todo eso lo hace el área de TI fuera del producto (decisión del estudiante).

## Observable outcome and acceptance criteria

**Resultado observable:** el técnico accede a la cola de su grupo y el producto lo identifica en las acciones que realiza.

**Criterios de aceptación**
- CA1. Con credenciales válidas y grupo asignado, el técnico ve la cola de su grupo.
- CA2. Con credenciales incorrectas, no se da acceso y se muestra un aviso genérico.
- CA3. Sin sesión iniciada, no se puede acceder a la cola ni actuar sobre los tickets.
- CA4. Un empleado puede reportar y consultar sin iniciar sesión.

## Decisions and open questions

**Decisiones del estudiante:** inicio de sesión solo para técnicos; las cuentas y los grupos se gestionan fuera del producto, por el área de TI; (fase 2, D18) los tickets siguen con el técnico si cambia de grupo; (fase 3) se aprueban A1, A3 y A4.
**Propuestas del agente:** A1, A3 y A4, aprobadas en la fase 3.
**Dependencia externa:** el área de TI debe crear las cuentas y asignar los grupos.
**Preguntas abiertas:** ninguna (el cambio de grupo con tickets asignados se resolvió con D18).