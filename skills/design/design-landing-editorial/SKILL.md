---
name: design-landing-editorial
description: Diseño de landing pages de alto impacto con esencia editorial (inspirado en Apple.com). Escenarios full-bleed de esquinas rectas, tipografía monumental, 60-70% de aire/producto y cero AI slop.
---

# Design System — Landing Pages (`design-landing-editorial`)

## Esencia Unificada
Parte del sistema `mis-skills`: **sobriedad radical, 90% lienzo neutro, cero gradientes neón IA, cero card-soup**. El color y la emoción los aporta el producto/fotografía, nunca la decoración del UI.

## 1. Layout y Grid (Referencia: `apple.com`)
- **Barra superior:** `44px` sticky translúcida, una sola fila, sin botones inflados.
- **Escenarios full-bleed (`100%` ancho):** Bloques apilados con **esquinas rectas (`0px`)** separados por canales limpios de `12px`.
- **Grid promocional:** 2 columnas simétricas (`50% / 50%` en desktop, 1 columna en móvil) con márgenes y gutters de `12px`.
- **Regla del 60–70%:** Agrupa titular + subtítulo + CTA arriba (o abajo en bloques oscuros) y deja al menos el **60–70% del bloque libre** para la imagen del producto.

## 2. Tipografía y Copy
- Sans-serif humanista limpia (`SF Pro` / `Inter`), tracking ajustado en titulares.
- **Héroe:** `48–56px` semibold/bold · **Tiles:** `32–40px` · **Subtítulo:** 1 sola frase (`19–24px`).
- **Techo estricto:** Máximo 2 líneas por bloque de copy. Prohibido listas de bullets dentro de módulos hero.

## 3. Paleta y Geometría
- Alternar escenarios `#ffffff` / `#f5f5f7` y `#000000` puro.
- Texto `#1d1d1f` en claro, `#f5f5f7` en oscuro.
- **Un solo acento funcional** (ej. `#0071e3` o el color de marca) solo en enlaces/CTA.
- **Máximo 2 CTAs por módulo** (primario sólido + secundario con borde `1px`). Contenedores siempre planos (`0px`), sin sombras ni bordes de tarjeta.

## 4. Prohibido (Anti-Slop)
- Cero sombras flotantes (`box-shadow` pesadas), cero glassmorphism en tarjetas de marketing, cero gradientes morado/cian detrás de texto, cero tablas de precios saturadas en el hero.


## Extensión HermesAgent + OpenCode (Landing Clara → App Oscura)
- **Geometría `0px` estricta (OpenCode):** cero píldoras, cero cards redondeadas; botones rectangulares sólidos (`#0000F2` o `#161616`) con `outline-offset: 2px` en hover.
- **Color con vida (HermesAgent):** alternar bandas `#F2F2F2` (claro editorial) con bloques de marca `#0000F2` (cobalto eléctrico) y arte ASCII/dithered a color o duotono en marcos `0px`.
- **Transición Landing → App:** la landing usa modo claro (`#F2F2F2` + `#0000F2`), y al entrar a la app / producto interactivo cambia limpiamente a superficie oscura (`#0D1020` / `#19192F` / `#000000` OLED).
