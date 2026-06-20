# 🎨 Guía de Estilos y Prompt de Diseño UI: DEVIX SaaS
> **Propósito:** Instrucciones y tokens de diseño para generación de prototipos por Inteligencia Artificial.  
> **Estética:** Corporativo-Limpio, Futurista Sutil y Glassmorphism (Efecto Vidrio).

---

## 1. Prompt Maestro para Generadores de UI/UX (Figma / v0 / Claude)

Copie y pegue el siguiente prompt en herramientas de generación de interfaces o asistentes de código de Inteligencia Artificial para crear el prototipo de la aplicación:

```text
Actúa como un Diseñador UI/UX Senior experto en interfaces SaaS modernas de alta gama. 
Diseña la interfaz de un dashboard de soporte técnico modular (Bento Grid) llamado "Devix".
La interfaz debe equilibrar un tono corporativo, claro y profesional con elementos tecnológicos futuristas y efectos de vidrio translúcido (glassmorphism).

Sigue estas directrices estrictas:

1. Estructura y Distribución (Layout):
   - Diseño basado en una cuadrícula modular tipo "Bento Grid".
   - Tarjetas organizadas asimétricamente para mostrar métricas clave, logs de auditoría en tiempo real y estados de tickets.

2. Paleta de Colores (Clara pero Tecnológica):
   - Fondos: Base blanca pura (#FFFFFF) y gris corporativo ultra suave (#F8FAFC o #F1F5F9).
   - Contenedores/Tarjetas: Blanco con opacidad translúcida (#FFFFFF con Alpha entre 0.6 y 0.8) sobre fondos sutilmente degradados.
   - Colores de Acento (Futuristas): 
     - Cyan Eléctrico (#00F0FF) para estados de agilidad y prioridad estándar.
     - Magenta/Neon Pink (#FF007A) para alertas críticas e incidentes de alta prioridad.
     - Texto Primario: Azul Slate muy oscuro (#0F172A) para una legibilidad corporativa impecable.

3. Estilo Visual (Glassmorphism & Futurismo):
   - Botones Glassmorphism: Fondo blanco translúcido con desenfoque de fondo (backdrop-filter: blur(12px)), borde blanco muy fino con opacidad sutil (border: 1px solid rgba(255, 255, 255, 0.4)), sombra interna suave y un efecto de brillo cuando el usuario pasa el cursor (hover effect) que destaca con un resplandor cyan o magenta.
   - Tarjetas (Bento Cards): Bordes redondeados amplios (border-radius: 16px o 24px) con efecto glass y bordes brillantes muy delgados (rgba(15, 23, 42, 0.05) o rgba(0, 240, 255, 0.15) para indicar estados activos).
   - Sombras: Sombras muy suaves y difusas (box-shadow) en color azul/slate para dar sensación de profundidad y flotabilidad.

4. Tipografía:
   - Uso de fuentes Sans-Serif de corte tecnológico y limpio como "Outfit", "Space Grotesk" o "Inter".
   - Jerarquía clara de títulos con grosores de fuente audaces (bold) y tracking ligeramente ajustado para darle un aire futurista y corporativo premium.
```

---

## 2. Tokens de Diseño CSS (Tailwind & CSS Vanilla)

Para su implementación exacta en desarrollo, se definen los siguientes estilos base:

### Variables CSS (Custom Properties)
```css
:root {
  /* Fondos */
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  
  /* Colores de Acento */
  --color-neon-cyan: #00f0ff;
  --color-neon-magenta: #ff007a;
  --color-corporate-slate: #0f172a;
  --color-text-muted: #64748b;

  /* Glassmorphism */
  --glass-bg: rgba(255, 255, 255, 0.65);
  --glass-border: rgba(255, 255, 255, 0.5);
  --glass-blur: blur(16px);
}
```

### Clase de Utilidad para Contenedores Glassmorphism
```css
.glass-container {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow: 0 8px 32px 0 rgba(15, 23, 42, 0.04);
}
```

### Clase de Utilidad para Botones Glass (Futuristas)
```css
.btn-glass-neon {
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  color: var(--color-corporate-slate);
  padding: 10px 24px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
}

.btn-glass-neon:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--color-neon-cyan);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
  transform: translateY(-2px);
}
```
