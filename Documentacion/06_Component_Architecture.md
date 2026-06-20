# 📐 Arquitectura de Componentes y Guía de Reutilización
> **Proyecto:** Devix - *Soporte Técnico de Alto Rendimiento*  
> **Fase:** Documentación Activa para Reusabilidad SaaS

Este manual define la arquitectura de software del frontend de **Devix**, especificando las interfaces y los niveles de desacoplamiento para que cualquier módulo o componente UI pueda ser exportado y reutilizado en futuros desarrollos del ecosistema.

---

## 1. Niveles de Desacoplamiento (Modularidad Estricta)

La interfaz se divide en tres niveles independientes para evitar el acoplamiento rígido de código:

```
┌────────────────────────────────────────────────────────┐
│ 1. COMPONENTES PRESENTACIONALES (ui/)                  │
│    Agnósticos a la lógica de negocio.                  │
└──────────────────────────┬─────────────────────────────┘
                           ▼
┌────────────────────────────────────────────────────────┐
│ 2. MÓDULOS DE DOMINIO (modules/)                       │
│    Encapsulan la interfaz por características.          │
└──────────────────────────┬─────────────────────────────┘
                           ▼
┌────────────────────────────────────────────────────────┐
│ 3. ABSTRACCIÓN DE LÓGICA (hooks/ y services/)          │
│    Controlan el estado, REST API y persistencia.       │
└────────────────────────────────────────────────────────┘
```

---

## 2. Catálogo de Componentes UI Reutilizables

### 2.1 [BentoCard](file:///d:/Antigravity/Devix/frontend/src/components/ui/BentoCard.tsx)
*   **Propósito:** Contenedor modular base para layouts tipo Bento Grid.
*   **Estilo:** Efecto vidrio templado (Glassmorphism) con un desenfoque de fondo de `16px`, bordes semitransparentes y resplandor neón inteligente en estado hover.
*   **API (Props):**
    ```typescript
    interface BentoCardProps {
      children: React.ReactNode;
      className?: string; // Estilos de posicionamiento en grilla
      glowColor?: 'cyan' | 'magenta' | 'none'; // Color de resplandor interactivo
    }
    ```

### 2.2 [GlassButton](file:///d:/Antigravity/Devix/frontend/src/components/ui/GlassButton.tsx)
*   **Propósito:** Botón estilizado con efecto de refracción vidriosa.
*   **Estilo:** Fondo blanco de baja opacidad con borde superior brillante y resplandor radial neón.
*   **API (Props):**
    ```typescript
    interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
      variant?: 'cyan' | 'magenta'; // Color del borde e iluminación
      children: React.ReactNode;
    }
    ```

---

## 3. Catálogo de Módulos de Dominio (SaaS Core)

### 3.1 [TicketForm](file:///d:/Antigravity/Devix/frontend/src/modules/tickets/TicketForm.tsx)
*   **Propósito:** Formulario modular de radicación de incidencias.
*   **Desacoplamiento:** No gestiona la inserción directa en APIs ni bases de datos. Delega la creación mediante la función callback `onCreate` provista por el padre.
*   **API (Props):**
    ```typescript
    interface TicketFormProps {
      onCreate: (
        title: string,
        description: string,
        vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT',
        severity: 'URGENT' | 'MEDIUM' | 'LOW',
        creatorName: string
      ) => Promise<any>;
    }
    ```

### 3.2 [AuditTimeline](file:///d:/Antigravity/Devix/frontend/src/modules/audit/AuditTimeline.tsx)
*   **Propósito:** Línea de tiempo visual, secuencial e inmutable (Append-Only) para auditorías.
*   **Seguridad y Desacoplamiento:** Exclusivamente de lectura. No expone ninguna prop ni manejador de edición (`UPDATE` / `DELETE`), garantizando en interfaz la política de honestidad brutal de la marca.
*   **API (Props):**
    ```typescript
    interface AuditTimelineProps {
      logs: AuditLog[]; // Historial de auditoría
      ticketId: string | null; // Filtro de ticket activo
    }
    ```

---

## 4. Guía para Exportar Módulos a Otros Proyectos

Si deseas integrar el módulo de Tickets o la Bitácora de Auditoría en otro sistema SaaS, sigue estos pasos:

1.  **Copiar la carpeta de estilos base:** Asegúrate de heredar las clases de utilidad `.glass-container` y `.btn-glass` configuradas en el archivo [src/index.css](file:///d:/Antigravity/Devix/frontend/src/index.css) de este proyecto.
2.  **Exportar Módulos:** Copia las carpetas `src/modules/tickets/` o `src/modules/audit/`.
3.  **Vincular un Adaptador de Datos:** En el nuevo proyecto, puedes proveer los datos consumiendo tu propio hook o store global (Redux, Zustand, Context) siempre que coincidan con la firma de datos de las interfaces `Ticket` y `AuditLog` definidas en [useTickets.ts](file:///d:/Antigravity/Devix/frontend/src/hooks/useTickets.ts).
