# 🔄 Flujos de Interacción y Hoja de Ruta del Usuario: DEVIX
> **Propósito:** Definir de manera secuencial los flujos de interacción en la plataforma desde la perspectiva de los dos actores principales: el Cliente Final y el Equipo de Soporte.
> **Notación:** Diagramas Mermaid integrados para visualización técnica.

---

## 1. Flujo del Cliente Final (Solicitante de Soporte)

Este diagrama de flujo describe el viaje de un cliente desde que detecta una incidencia hasta el cierre del ticket, destacando la interacción en tiempo real y la transparencia del sistema mediante la arquitectura reactiva basada en eventos.

```mermaid
flowchart TD
    Start([Inicio: Cliente requiere soporte]) --> Auth[1. Autenticación en Devix]
    Auth --> CreateTicket[2. Crear Ticket: Selecciona Vertical & Describe Incidencia]
    CreateTicket --> DBWrite[3. Backend procesa: Inserta Ticket & Log Inmutable]
    DBWrite --> LiveDashboard[4. Panel Bento Grid: Visualización del Estado]
    
    LiveDashboard --> WaitEvent{{Espera Asíncrona: Conexión Activa SSE}}
    
    WaitEvent -->|Evento Recibido: Cambio de Estado <200ms| NotifyClient[5. Actualización Visual en Dashboard & Alerta WhatsApp/Slack]
    
    NotifyClient --> ActionNeeded{¿Requiere feedback del cliente?}
    ActionNeeded -->|Sí| SendComments[6. Cliente añade comentarios / archivos]
    SendComments --> LiveDashboard
    ActionNeeded -->|No| CheckResolved{¿Estado: Resuelto?}
    CheckResolved -->|No| LiveDashboard
    CheckResolved -->|Sí| Feedback[7. Sistema dispara Encuesta de Satisfacción Automática]
    Feedback --> CloseTicket[8. Cierre definitivo del Ticket]
    CloseTicket --> End([Fin del Proceso])
```

### Paso a Paso Detallado:
1.  **Ingreso y Autenticación:** El cliente accede al portal de autoservicio bajo HTTPS.
2.  **Radicación:** Rellena el formulario Bento clasificando la solicitud en una de las 4 verticales (Desarrollo, Marketing, Soporte TI).
3.  **Confirmación de Envío:** El backend guarda la información y, en paralelo, escribe en `AuditLogs` el evento inicial (`TICKET_CREATED`).
4.  **Monitoreo Transparente:** El cliente visualiza el ticket en su dashboard. La aplicación establece una suscripción pasiva vía Server-Sent Events (SSE).
5.  **Notificación Reactiva:** No hay consultas repetitivas (polling). El navegador espera pasivamente. Cuando el servidor emite una actualización, el frontend reacciona en menos de 200ms y n8n despacha alertas externas.
6.  **Interacción de ser necesaria:** Si el técnico solicita información, el cliente responde directamente en el chat del ticket, volviendo a actualizar la vista.
7.  **Cierre Transparente:** Al solucionarse, el cliente completa una breve encuesta que alimenta el ciclo de mejora continua (TGS Feedback Loop).

---

## 2. Flujo del Equipo de Soporte (Resolutor)

Este flujo describe la operación diaria del técnico asignado, enfocada en la agilidad y en la cultura de honestidad brutal (documentación real de acciones).

```mermaid
flowchart TD
    Start([Inicio: Técnico inicia turno]) --> ActiveDashboard[1. Dashboard Bento Grid de Agente]
    ActiveDashboard --> AssignedTickets{¿Nuevos tickets asignados?}
    AssignedTickets -->|No| ActiveDashboard
    AssignedTickets -->|Sí: Asignación Auto| ViewDetail[2. Ver Detalle del Ticket & Vertical]
    ViewDetail --> StartDiag[3. Cambiar a 'En Diagnóstico': Gatilla SSE & AuditLog]
    StartDiag --> ExecuteTasks[4. Ejecución Técnica & Documentación en Bitácora]
    ExecuteTasks --> EscalateNeeded{¿Requiere escalamiento?}
    EscalateNeeded -->|Sí| UpdateEscalation[5. Ajustar Nivel de Escalamiento / Especialidad]
    UpdateEscalation --> StartDiag
    EscalateNeeded -->|No| StartTest[6. Cambiar a 'En Pruebas': Validación del Cliente]
    StartTest --> TestPass{¿Pruebas superadas?}
    TestPass -->|No| ExecuteTasks
    TestPass -->|Sí| ResolveTicket[7. Cambiar a 'Resuelto': Dispara Webhook y Encuesta]
    ResolveTicket --> LogEnd[8. Registro de Cierre Inmutable en AuditLogs]
    LogEnd --> End([Fin del Proceso])
```

### Paso a Paso Detallado:
1.  **Dashboard de Entrada:** El técnico visualiza su cola de trabajo en paneles modulares tipo Bento.
2.  **Recepción y Asignación:** El ticket se asigna de manera automatizada según la especialidad del técnico y la vertical (RF-02 de ingeniería de requisitos).
3.  **Inicio de Gestión:** Al abrir el ticket y pasarlo a "En Diagnóstico", el sistema de manera transparente actualiza al cliente vía SSE para reducir la ansiedad del solicitante.
4.  **Bitácora Técnica:** El técnico ingresa cada acción técnica en caliente. Esta información alimenta el historial de datos inmutable.
5.  **Validación y Cierre:** Pasa el estado a "En Pruebas". Una vez verificado el funcionamiento, marca el ticket como "Resuelto", lo cual bloquea la edición del ticket, dispara la encuesta del cliente y finaliza el ciclo en base de datos.

---

## 3. Hoja de Ruta de Interacción Unificada (SaaS)

```
        CLIENTE                                       SISTEMA (DEVIX SaaS)                               SOPORTE
           │                                                   │                                            │
           │─── Radica Ticket ────────────────────────────────>│                                            │
           │                                                   │─── Escribe Log Inmutable ─────────────────>│
           │                                                   │─── Asignación Automática de Técnico ──────>│
           │                                                   │                                            │
           │                                                   │<─── Cambia a "En Diagnóstico" ─────────────│
           │<── Act. Estado en tiempo real (SSE) <─────────────│                                            │
           │                                                   │                                            │
           │                                                   │<── Registra Acciones Técnicas y Comentarios│
           │<── Alerta WhatsApp/Slack (n8n) <──────────────────│                                            │
           │                                                   │                                            │
           │                                                   │<── Cambia a "Resuelto" ────────────────────│
           │<── Act. UI & Dispara Encuesta <───────────────────│                                            │
           │                                                   │                                            │
           │─── Completa Encuesta ────────────────────────────>│                                            │
           │                                                   │─── Cierra Ticket & Guarda Métricas SLA ───>│
           ▼                                                   ▼                                            ▼
```

---

## 4. Hoja de Ruta Simplificada (Ciclo de un Ticket en 5 Pasos)

Esta es la ruta directa y simplificada del viaje que realiza un ticket dentro de Devix, explicada de forma ágil para cualquier lector:

```
┌─────────────────────────────────────────────────────────────────────────┐
│  1. REPORTE 📝 (Cliente)                                               │
│  El cliente crea el ticket. El sistema lo clasifica y asigna de inmediato.│
└────────────────────────────────────┬────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  2. ATENCIÓN ⚡ (Técnico)                                               │
│  El técnico inicia el diagnóstico. El cliente lo ve reflejado en 200ms.  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3. TRANSPARENCIA 🔍 (Sistema)                                          │
│  Cada avance técnico se anota en la bitácora y alerta al cliente en vivo.│
└────────────────────────────────────┬────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  4. VERIFICACIÓN 🛠️ (Ambos)                                             │
│  El ticket pasa a pruebas finales. Se valida la solución de la vertical.│
└────────────────────────────────────┬────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  5. CALIDAD & CIERRE 🌟 (Cliente)                                       │
│  Se resuelve el ticket, el cliente evalúa el servicio y se cierra el log.│
└─────────────────────────────────────────────────────────────────────────┘
```
