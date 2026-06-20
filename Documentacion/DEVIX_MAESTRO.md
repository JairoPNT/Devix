# 👑 DEVIX - DOCUMENTACIÓN MAESTRA
> *"Eleva tu ritmo, domina el caos."*

Bienvenido a la documentación oficial de **Devix**, una plataforma de soporte y gestión de tickets de alto rendimiento, honestidad brutal y transparencia en tiempo real. Este directorio centraliza toda la ingeniería del proyecto.

---

## 📂 Estructura de Documentación

Aquí se desglosan los módulos de diseño, requerimientos y construcción del software:

1.  **[01. Manual de Identidad de Marca y ADN](file:///d:/Antigravity/Devix/Documentacion/01_Brand_Identity.md):** 
    Define los valores clave, la filosofía de transparencia radical, la paleta cromática, el tono de voz y los principios visuales (Bento Grid) de Devix.
2.  **[02. Especificación de Requisitos de Software (SRS)](file:///d:/Antigravity/Devix/Documentacion/02_Requirements_Spec.md):** 
    Contiene la ingeniería de requisitos bajo estándares IEEE 830 / ISO 29148:2018, el modelado por Teoría General de Sistemas (TGS) y el cronograma formal de evidencias ADSO 2026.
3.  **[03. Arquitectura Técnica y Stack Tecnológico](file:///d:/Antigravity/Devix/Documentacion/03_Technical_Architecture.md):** 
    Desglosa el stack (NestJS/Fastify backend, Vite SPA frontend, Postgres DB con logs inmutables, n8n y Python Workers) junto con los esquemas contenerizados en Docker Compose y Caddy.
4.  **[04. Guía de Estilos y Prompt de Diseño UI](file:///d:/Antigravity/Devix/Documentacion/04_Style_Guide.md):**
    Consolida las directrices de interfaz SaaS clara/corporativa, elementos futuristas, tokens CSS y prompts específicos para generadores de prototipos IA.
5.  **[05. Flujos de Interacción del Usuario](file:///d:/Antigravity/Devix/Documentacion/05_User_Flows.md):**
    Detalla los diagramas de secuencia y flujos paso a paso Mermaid del Cliente Final y del Equipo de Soporte.
6.  **[06. Arquitectura de Componentes y Reutilización](file:///d:/Antigravity/Devix/Documentacion/06_Component_Architecture.md):**
    Guía técnica activa que especifica la API de los componentes atómicos y la estrategia de desacoplamiento para exportar módulos a futuros proyectos SaaS.

---

## 🏛️ Decisiones de Diseño y Dirección de Proyecto

*   **Enfoque de Despliegue:** **Alternativa B (Single-Tenant Autoinstalable)**. Se ha priorizado mantener la aplicación liviana para levantarla en contenedores independientes por organización. Esto simplifica la validación in-house en servidores VPS económicos (1GB RAM) y sienta las bases de un empaquetamiento autohospedable.
*   **Enfoque Frontend:** SPA estática con **Vite + React** para maximizar la velocidad de carga detrás de la pantalla de inicio de sesión y facilitar la portabilidad extrema del contenedor.
*   **Gestión del Tiempo Real:** Implementación vía **Server-Sent Events (SSE)** en NestJS para empujar transacciones al frontend de forma inmediata sin sobrecargar el hilo del servidor.
