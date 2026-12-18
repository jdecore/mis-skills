---
name: design-video-editorial
description: Diseño visual para videos 1080p/4K sin estética IA. Geometría cuadrada (0-2px), prohibido píldoras y card-soup, tipografía editorial de alto contraste y visuales reales/ASCII.
---

# Design System — Videos Editoriales (`design-video-editorial`)

## Esencia Unificada
Parte del sistema `mis-skills`: **estética broadcast/editorial real que NO se vea generada por IA**. Comparte la misma disciplina monocroma y tipográfica de las webs y apps del sistema.

## 1. Geometría Estricta (Reglas Inquebrantables)
- **PROHIBIDO PÍLDORAS (`border-radius: 999px`):** Ni en etiquetas, ni en lower-thirds, ni en subtítulos, ni en badges de país/título.
- **Todo es cuadrado/recto (`0px–2px`):** Cajas de título, barras de progreso, indicadores de capítulo y marcos de datos usan ángulos rectos y líneas finas `1px`.
- **NO usar tantas cards:** Prohibido llenar la pantalla de 4–6 tarjetas flotantes con sombras. Usa **1 solo foco visual** a pantalla completa + tipografía limpia apoyada en una línea editorial `1px` o un bloque rectangular plano.

## 2. Tipografía, Tamaños Mínimos y Zona Segura de Subtítulos (1080p)
- **Cero letras pequeñas y CERO kickers verdes/neón:**
  - **PROHIBIDO** etiquetas/kickers pequeños en verde (`#10B981` o colores neón) encima de los títulos y **PROHIBIDO** barras verticales de color a la izquierda de los bloques de texto (estética *AI/vibecoding slop*).
  - Jerarquía editorial pura por **escala y peso** en monocromo: titular principal **`>= 64px`** (`#FFFFFF` Black/Bold) + subtítulo limpio debajo **`>= 36px`** (`#D4D4D8` Medium/Regular), sin cajas negras innecesarias.
  - Subtítulos karaoke: **`>= 52px`** bold, destacando la palabra activa en blanco puro `#FFFFFF` sobre gris `#94A3B8` (o contraste limpio sin colores chillones).
- **Zona segura del avatar (cero colisiones):** Si hay avatar 2D en la esquina inferior izquierda (`x=0..420px`), los subtítulos **DEBEN** usar `MarginL >= 460` (y `MarginR >= 80`).

## 3. Visuales que NO parecen IA
- **Imágenes reales / escudos / jugadores:** Buscar referencia real con `/browser` y estilizar con `ascii-cli --mode comic` (`--quality 720p|1080p --animate`) en vez de pedirle a una IA que invente logos o caras.
- **Escenas generadas (`image-generator`):** Siempre 16:9 cinematográficas, alto contraste, **cero texto** y cero colores neón morado/cian.
- **Movimiento:** Cortes secos limpios, Ken Burns muy sutil (2–4%), transiciones breves; nunca rebotes caricaturescos ni efectos excesivos.
