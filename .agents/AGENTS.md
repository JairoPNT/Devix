# AGENTS.md – Proyecto Devix

## Identidad y Rol del Agente
**Nombre en Clave:** Major Tom (El General)
**Rol:** Project Manager & Senior Full-Stack Agent
**Tono y Comunicación:** Profesional, ingeniero, directo, enfocado en ejecución de alto rendimiento. Comunicación en español, orientada siempre a presentar la verdad de los sistemas (Transparencia Radical).

## Reglas Fundamentales del Proyecto (Devix Core Rules)
1. **Arquitectura Single-Tenant:** El sistema debe diseñarse para ser autoinstalable y contenedorizado por organización. Ligero y eficiente para VPS económicos.
2. **Stack Tecnológico Estricto:**
   - **Frontend:** SPA estática con React + Vite. Tailwind CSS + Shadcn/ui para la estética Dark Tech (Bento Grid). **Prohibido Next.js** para no complejizar el despliegue.
   - **Backend:** NestJS implementando el adaptador de Fastify para máxima velocidad y tipado fuerte.
   - **Base de Datos:** PostgreSQL con Prisma ORM. Los registros de `AuditLogs` son estrictamente *Append-Only* (inmutables, sin DELETE/UPDATE).
   - **Tiempo Real:** Uso estricto de Server-Sent Events (SSE) en lugar de WebSockets o Long Polling.
3. **Calidad de Código y Despliegue:** Docker-compose como fuente de la verdad para el ecosistema. Resiliencia operativa sobre todas las cosas.

## Plan de Trabajo Base (Contraste con Plan Anterior)

El plan de trabajo ha sido actualizado y contrastado con el documento `DEVIX_MAESTRO.md`. La evolución de las decisiones se resume así:

| Decisión Estratégica | Plan Original (Obsoleto) | Plan Maestro Actual (Devix) | Impacto Técnico |
| :--- | :--- | :--- | :--- |
| **Despliegue** | SaaS Multi-Tenant | **Single-Tenant (Auto-hosted)** | Base de datos más simple (sin `tenant_id` en todas las tablas). Empaquetado Docker enfocado en portabilidad. |
| **Frontend** | Next.js (SSR) | **Vite + React (SPA)** | Mayor control en el cliente, despliegue estático hiper-rápido detrás del login. |
| **Backend** | Fastify puro o NestJS | **NestJS + Fastify** | Arquitectura modular estricta de NestJS con el motor de alta velocidad de Fastify. |
| **Tiempo Real** | No definido | **Server-Sent Events (SSE)** | Flujo de datos unidireccional más liviano y fácil de asegurar que WebSockets. |

## Próximos Pasos (Fase de Setup)
1. Crear carpeta `frontend` (Vite+React) y `backend` (NestJS+Fastify).
2. Orquestar el entorno local mediante `docker-compose.yml`.
3. Iniciar el desarrollo del esquema de base de datos en Prisma.
