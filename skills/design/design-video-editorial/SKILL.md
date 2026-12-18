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

## 2. Tipografía y Subtítulos
- Titulares grandes en sans-serif geométrica o monospace (`>= 56px` en 1080p), alto contraste (`#ffffff` sobre oscuro o banda rectangular negra `#0b0b0b`).
- Subtítulos `.ass` limpios, sin cajas redondeadas ni colores arcoíris palabra por palabra.

## 3. Visuales que NO parecen IA
- **Imágenes reales / escudos / jugadores:** Buscar referencia real con `/browser` y estilizar con `ascii-cli --mode comic` (`--quality 720p|1080p --animate`) en vez de pedirle a una IA que invente logos o caras.
- **Escenas generadas (`image-generator`):** Siempre 16:9 cinematográficas, alto contraste, **cero texto** y cero colores neón morado/cian.
- **Movimiento:** Cortes secos limpios, Ken Burns muy sutil (2–4%), transiciones breves; nunca rebotes caricaturescos ni efectos excesivos.
