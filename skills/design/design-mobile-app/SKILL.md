---
name: design-mobile-app
description: Diseño de apps móviles (iOS/Android/React Native/Flutter) con esencia monocroma OLED de alto contraste (inspirado en Grok iOS). Contenido sin cajas, navegación mínima y foco total en la acción principal.
---

# Design System — Apps Móviles (`design-mobile-app`)

## Esencia Unificada
Parte del sistema `mis-skills`: **lienzo `#000000` OLED edge-to-edge, 95% monocromo, cero ruido visual**. El color solo entra por el contenido real (fotos, cámara, medios).

## 1. Layout y Navegación (Referencia: `Grok iOS`)
- **Lienzo `#000000` puro** aprovechando el 100% de la altura vertical.
- **Top bar mínima:** Menú/drawer izquierda, selector compacto de modo al centro, acción nueva a la derecha.
- **Stream principal sin cajas (unboxed):** El contenido principal o respuestas se renderizan **directamente sobre `#000000`** sin burbujas ni tarjetas envolventes.
- **Dock inferior anclado:** Agrupa la entrada y la acción principal abajo (al alcance del pulgar), colapsando herramientas secundarias detrás de un único botón `+`.

## 2. Tipografía y Color
- Tipografía nativa del sistema (`SF Pro` / `Roboto`), texto principal `#ffffff`, metadatos `#8e8e93`.
- Superficies elevadas discretas (`#161618`–`#1e1e20`) con borde hairline `1px` (`#2c2c2e`).
- Acción principal en contraste puro (`#ffffff` con texto `#000000`).

## 3. Prohibido (Anti-Slop)
- **No usar barras inferiores persistentes de 5 pestañas** si roban espacio al flujo principal.
- No encerrar respuestas ni texto largo dentro de cards con bordes o gradientes.
- No meter múltiples filas de toolbars ni badges de colores chillones.
