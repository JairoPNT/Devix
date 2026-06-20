# 🛠️ Arquitectura Técnica y Stack Tecnológico: DEVIX
> *"La verdad y la transparencia a un clic"*

Este documento consolida la arquitectura del sistema, la infraestructura contenerizada y las decisiones tomadas por el equipo técnico y el agente orquestador para el desarrollo ágil de **Devix**.

---

## 1. El Stack Tecnológico Unificado

| Capa | Tecnología Seleccionada | Justificación y Rol en el ADN |
| :--- | :--- | :--- |
| **Frontend** | Vite + React + Tailwind CSS + Shadcn/ui | **SPA de bajísimo consumo.** Compila a estáticos livianos ideales para despliegue híbrido (*Self-Hosted* o SaaS). Soporte nativo para modo oscuro y Bento Grid. Sin la sobrecarga ni la complejidad de SSR de Next.js en entornos privados de login. |
| **Backend Core** | NestJS con Adaptador Fastify | **Rendimiento e inyección de dependencias.** NestJS aporta estructura modular escalable, mientras Fastify maneja webhooks y procesamiento de JSON de forma ultra-rápida. |
| **Base de Datos** | PostgreSQL + Prisma ORM | **Consistencia y Auditoría inmutable.** Relaciones sólidas de tickets y auditorías inmutables (*append-only*). Prisma proporciona tipado estricto en tiempo de compilación. |
| **Automatización**| n8n (Capa de Integración externa) | Desacoplamiento de flujos (notificaciones de Slack, WhatsApp Business) mediante webhooks HTTP para evitar sobrecarga del backend. |
| **Workers asíncronos**| Python Workers + Redis (BullMQ) | Procesamiento en segundo plano de tareas pesadas (clasificación de tickets IA mediante procesamiento de texto) sin bloquear la API principal. |
| **Infraestructura**| Docker + Docker Compose + Caddy | Contenerización multi-servicio. Caddy proporciona proxy inverso automatizado con HTTPS listo para levantar con `docker compose up --build`. |

---

## 2. Diagrama de Arquitectura de Servicios

El flujo de datos se implementa de manera asíncrona y reactiva para cumplir la política de **Veracidad en Tiempo Real**:

```mermaid
graph TD
    Client[Navegador / App Cliente] -->|HTTPS / SSE| Proxy[Caddy / Reverse Proxy]
    Proxy -->|Servir Estáticos| SPA[Vite SPA - React/HTML/CSS]
    Proxy -->|API Requests & WebSockets| BE[NestJS Backend Core]
    BE -->|Lectura / Escritura| DB[(PostgreSQL)]
    BE -->|Publicar Jobs| Redis[(Redis Queue)]
    Redis -->|Consumir Jobs| PY[Python Workers]
    BE -->|Disparar Eventos| n8n[n8n Workflow Engine]
    n8n -->|Notificaciones / API| Ext[WhatsApp / Slack / CRM]
```

---

## 3. Plan de Despliegue e Infraestructura Contenerizada
El proyecto cuenta con dockerización nativa bajo el estándar **Single-Tenant** (Alternativa B aprobada), lo que significa que cada organización corre su propio entorno encapsulado en su servidor VPS de manera independiente, segura y económica.

1.  **Multi-servicio:** Definido a través de `docker-compose.yml` en la raíz.
2.  **Volúmenes Persistentes:** PostgreSQL y Redis mapean datos locales fuera del contenedor para evitar pérdidas.
3.  **Caddyfile Minimalista:** Auto-gestiona los certificados SSL Let's Encrypt de forma automática.
