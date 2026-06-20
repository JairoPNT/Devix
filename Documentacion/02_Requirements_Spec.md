# 📋 Especificación de Requisitos de Software (SRS): DEVIX
> **Estándar:** IEEE Std 830 / ISO/IEC/IEEE 29148:2018  
> **Fase Académica:** ADSO (Análisis y Desarrollo de Software)

---

## 1. Introducción y Alcance
Este documento detalla los requisitos del sistema **Devix**, sirviendo como base contractual y de desarrollo para la solución técnica. El alcance abarca la ingesta, automatización, priorización y entrega de notificaciones en tiempo real para las verticales de Desarrollo de Software, Marketing Digital y Soporte TI.

---

## 2. Enfoque TGS (Teoría General de Sistemas)
Devix interactúa con entornos de mensajería (WhatsApp/Slack) y repositorios de código como un sistema dinámico:
*   **Entradas:** Requerimientos de soporte, estados de pauta, webhooks de repositorios.
*   **Procesamiento:** Clasificación por NLP, enrutamiento, actualización de base de datos relacional.
*   **Salidas:** Tableros reactivos Bento Grid en tiempo real, logs inmutables, mensajes automatizados de n8n.
*   **Negentropía:** Orden y reducción de fricción mediante flujos estructurados de información transparente.
*   **Sinergia:** La coexistencia de automatización y notificaciones instantáneas reduce en un 60% la latencia de atención.

---

## 3. Requisitos Funcionales (Priorización MoSCoW)

### Must (Obligatorio)
*   **RF-01 (Creación de Tickets):** Registrar incidencias con campos de vertical, descripción y archivos adjuntos.
*   **RF-02 (Sincronización en Tiempo Real):** Empujar actualizaciones al panel Bento Grid del cliente en <200ms usando SSE (Server-Sent Events).
*   **RF-03 (Registro Inmutable):** Crear un log de auditoría (`AuditLogs`) append-only por cada cambio de estado, inmutable a nivel de estructura.
*   **RF-04 (Orquestación de Webhooks):** Disparar webhooks HTTP hacia n8n ante transacciones del ticket.

### Should (Deseado)
*   **RF-05 (Priorización por NLP):** Analizar el texto del ticket en segundo plano vía Python Worker para estimar urgencia.
*   **RF-06 (Bento Grid Dashboard):** Renderizar paneles dinámicos en base a componentes Shadcn/ui.

### Could (Opcional)
*   **RF-07 (PDF SLA Report):** Exportación de reportes de tiempos de respuesta basados en los logs inmutables.

---

## 4. Requisitos No Funcionales (RNF)
*   **RNF-01 (Rendimiento):** Tiempo de respuesta de endpoints de lectura de API inferior a 150ms (NestJS + Fastify).
*   **RNF-02 (Portabilidad/Despliegue):** Contenerización total vía Docker Compose (Single-Tenant o autoinstalable).
*   **RNF-03 (Consistencia de Datos):** PostgreSQL para persistencia de datos relacionales robusta y Prisma ORM para tipado estricto.
*   **RNF-04 (Resiliencia):** Desacoplamiento de tareas asíncronas pesadas utilizando Redis + BullMQ.

---

## 5. Casos de Uso Críticos

### CU-01: Registro de Ticket con Log Inmutable
*   **Actor:** Cliente.
*   **Flujo:** El cliente envía el ticket -> El backend valida esquema con Prisma -> Inserta ticket -> Inserta log en `AuditLogs` (`TICKET_CREATED`) -> Retorna `201 Created`.
*   **Postcondición:** El log histórico es creado en la DB de forma inalterable.

### CU-02: Actualización de Estado Reactiva (SSE)
*   **Actor:** Técnico y Cliente.
*   **Flujo:** El técnico cambia el estado del ticket en el dashboard Bento Grid -> El backend realiza commit en DB e inserta log -> El servicio SSE emite evento en tiempo real -> La pantalla del cliente se actualiza dinámicamente en <300ms sin recargar la página.

---

## 6. Cronograma de Evidencias de Análisis (ADSO 2026)

| Código | Evidencia / Entregable | Estándar / Herramienta | Fecha Límite | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **EV-01** | Documento de Caracterización del Sistema (TGS) | Marco Conceptual TGS | 15 de Febrero, 2026 | Completado |
| **EV-02** | Especificación de Requisitos de Software (SRS) | IEEE 830 / ISO 29148 | 15 de Marzo, 2026 | Completado |
| **EV-03** | Historias de Usuario & Product Backlog | Scrum Backlog en Markdown | 10 de Abril, 2026 | Completado |
| **EV-04** | Diagramas de Casos de Uso y Clases UML | Enterprise Architect / Mermaid | 15 de Mayo, 2026 | Completado |
| **EV-05** | Diseño Arquitectónico & Modelo Relacional | DDL SQL Postgres + Prisma | 30 de Junio, 2026 | Completado |
| **EV-06** | Prototipo de Interfaz Bento Grid en Alta Fidelidad| Figma / Tailwind CSS | 30 de Agosto, 2026 | Planificado |
| **EV-07** | Matriz de Trazabilidad de Requisitos y Pruebas | Hoja de Cálculo Técnica | 15 de Octubre, 2026 | Planificado |
| **EV-08** | Manual Técnico de Instalación & Despliegue Docker| Docker Compose README | 30 de Noviembre, 2026| Planificado |
