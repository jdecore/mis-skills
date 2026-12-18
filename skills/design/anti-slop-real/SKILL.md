---
name: anti-slop-real
description: "Sistema de diseño anti-slop real estilo Apple.com: lienzo blanco puro como separador fino (12px) entre paneles cuadrados (0px) a pantalla completa que alternan gris claro (#F5F5F7) y negro (#0A0A0C), narrativa paso a paso y solo tipografía mediana y grande."
allowed-tools: Read Write Edit Glob Grep
---
# anti-slop-real — Sistema Apple.com (Paneles Cuadrados a Pantalla Completa)

> Reglas estrictas para erradicar el *AI slop* y construir interfaces limpias, narrativas y de alto contraste inspiradas directamente en **Apple.com**.

---

## 1. Estructura de Pantalla Completa (Cero Cards Redondeadas Flotantes)

* **PROHIBIDO:**
  - Cards pequeñas con bordes redondeados (`rounded-xl`, `rounded-2xl`), sombras difusas (`shadow-lg`) y grids repetitivos de 3–4 cajitas con íconos.
  - Contenedores estrechos con márgenes vacíos enormes a los lados.
  - Cards anidadas dentro de otras cards (*card inside a card*).
* **PATRÓN OBLIGATORIO (Apple.com Grid):**
  1. **Lienzo blanco puro (`#FFFFFF`):** El fondo blanco actúa únicamente como **separador fino (`12px` / `gap-3`, `px-3`)** entre paneles grandes.
  2. **Paneles cuadrados (`rounded-none`, `0px` de radio) a pantalla completa:** Cada panel ocupa todo el ancho (1 columna) o la mitad exacta (2 columnas `lg:grid-cols-2 gap-3`), aprovechando toda la pantalla.
  3. **Alternancia de fondo con propósito:** Nunca usar blanco sobre blanco. Alternar paneles **gris claro (`#F5F5F7`)** y **negro profundo (`#0A0A0C`)** para crear ritmo visual y jerarquía entre historia, controles y métricas.
  4. **Storytelling de un solo producto (estilo Apple iPhone Duo):**
     - **Acto 1 (Hero puro):** Nombre del producto + titular nativo grueso (`Helvetica Neue Heavy`, `weight: 900`) + 1 subtítulo. **Sin botones de acción que distraigan arriba.**
     - **Acto 2 (El Problema):** Bloque centrado sobre blanco con título fuerte y párrafo donde la frase clave va resaltada en tinta fuerte (`font-semibold text-ink`).
     - **Acto 3 (La Solución en vivo):** Paneles interactivos alternando tono cálido claro (`#F4F1EA`) y carbón cálido (`#141311`).
     - **Acto 4 (Cierre y Acción):** Evidencia/resultados y el botón de exportación o acción final al terminar la historia.

---

## 2. Tipografía: Solo Mediana y Grande (Cero Letras Pequeñas)

* **PROHIBIDO:**
  - `text-xs` (`12px`) o cualquier texto menor a `15px–16px` en etiquetas, subtítulos, métricas, cabecera o tablas.
  - Subtítulos técnicos pequeños al lado del logo (ej. `v1.0 · ISO · AI-POWERED`).
  - Eyebrows / cejas decorativas en mayúsculas encima de los títulos.
* **ESCALA OBLIGATORIA:**
  - **Hero H1:** `48px–60px` (`text-5xl sm:text-6xl`), peso `700`, tracking apretado (`-0.025em`), máximo 7–8 palabras.
  - **Subtítulo Hero:** `20px–24px` (`text-xl sm:text-2xl`), 1 sola oración clara.
  - **Títulos de panel (H2):** `30px–36px` (`text-3xl sm:text-4xl`), peso `700`.
  - **Cuerpo, etiquetas, botones y tablas:** `16px–18px` (`text-base` / `text-lg`) con contraste alto.
  - **Cifras y estados técnicos:** Tipografía monoespaciada con `tabular-nums` (`font-mono-tabular`).

---

## 3. Paleta y Controles (Tokens Obligatorios)

Define siempre los colores en `@theme` (cero `#hex` sueltos en JSX):
- `--color-gutter: #ffffff` (separadores)
- `--color-tile-light: #f5f5f7` (panel claro)
- `--color-tile-dark: #0a0a0c` (panel oscuro)
- `--color-ink: #1d1d1f` / `--color-ink-muted: #424245`
- `--color-ink-light: #f5f5f7` / `--color-ink-light-muted: #a1a1a6`
- `--color-apple-blue: #0071e3` (CTA primario)

**Botones:**
- **Píldora (`rounded-full`)** reservada para el CTA principal (`bg-apple-blue text-gutter`), el CTA secundario (`border border-apple-blue text-apple-blue`) y selectores de opción principales.
- **Prohibidos** los gradientes morado/índigo/neón, el glassmorphism en cards y las animaciones `fade-in` al hacer scroll.

---

## 4. Gráficas y Datos Legibles

- Leyenda siempre en `bottom: 0` (nunca chocando con los ejes).
- Márgenes amplios (`grid.left >= 64`, `grid.right >= 72`) y etiquetas de umbral con `position: 'insideEndTop'` para evitar recortes.
- Explicar en 1 línea clara qué significa la gráfica y qué acción debe tomar el usuario.

---

## 5. Optimización Agéntica (Web 2026)

Toda web construida con esta skill debe ser igual de clara para humanos y para agentes de IA:
- **Toggle flotante `HUMAN | AGENT`** (esquina inferior derecha): en `HUMAN` mantiene el diseño editorial limpio; en `AGENT` renderiza la vista estructurada en Markdown en tiempo real con frontmatter YAML y botón para copiar.
- **`public/llms.txt`:** Archivo Markdown en la raíz explicando propósito, capacidades y enlaces clave.
- **`JSON-LD` (`SoftwareApplication` / `WebSite`):** Datos estructurados en `index.html`.
- **Rendimiento 100/100:** Fuentes nativas (`Helvetica Neue`, `Segoe UI`, `system-ui`, `ui-monospace` — cero bloqueo por Google Fonts), imágenes en **WebP** con `width`/`height` explícitos y `role="img"` en contenedores de gráficas.

---

## 6. Checklist Pre-Entrega

1. [ ] ¿El fondo blanco `#FFFFFF` funciona como separador fino (`gap-3`) entre paneles cuadrados (`0px`) a pantalla completa?
2. [ ] ¿Los paneles usan paleta cálida (`#F4F1EA` + `#141311`) y el Hero es un bloque sólido de color de marca sin botones distractores?
3. [ ] ¿Se eliminó todo `text-xs` (`12px`) y cualquier subtítulo pequeño junto al logo?
4. [ ] ¿Cada panel cuenta un paso claro de la historia con tipografía nativa gruesa (`Helvetica Neue Heavy`) y mediana (`16px+`)?
5. [ ] ¿Incluye `HUMAN | AGENT`, `/llms.txt`, `JSON-LD` y `AGENTS.md`?


---

## 7. Extensión OpenCode — Botones Cuadrados (`0px`) y Textura Técnica (Cero Aburrimiento)

Inspirado en `opencode.ai` para que las interfaces tengan carácter técnico y alto oficio **sin caer en píldoras ni cards redondeadas**:

* **Geometría estricta `0px` (`border-radius: 0`):**
  * **Botones rectangulares afilados (`0px`)** en lugar de píldoras: fondo sólido `#161616` (claro) / `#FAFAFA` (oscuro) con texto invertido, o secundario `#EEEEEE` / `#242424`.
  * **Hover firma:** `outline: 1px solid #3B5CF6; outline-offset: 2px;` (en oscuro `#4F8BFF`) — sin *scale-bounce* ni sombras neón.
  * **Tabs sin cápsulas:** borde inferior `1px`, y el tab activo con subrayado rígido `2px solid` en tinta fuerte.
* **Textura técnica / CAD que da vida sin distraer:**
  * Índices monoespaciados en navegación y listas (`[1]`, `[2]`, `[-]`, `[ ]`).
  * Grids tipo bento con divisores `1px solid` (`#E0E0E0` claro / `#2E2E2E` oscuro) y `gap: 0`.
  * Un solo acento eléctrico disciplinado (`#3B5CF6` / `#4F8BFF`) reservado para estados activos, focus, links y badges rectangulares `NEW`.
  * Tipografía dual: monoespaciada (`OpenMono` / `Consolas` / `Menlo`) para titulares, botones, KPIs y navegación; sans limpia (`Inter` / sistema) para párrafos.
