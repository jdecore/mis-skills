---
name: design-web-minimal
description: Diseño de webs normales, dashboards y sitios de producto/dev con esencia editorial minimalista (inspirado en OpenCode.ai). Geometría recta (0-2px), tipografía monospace + sans, cero píldoras y cero card-soup.
---

# Design System — Webs Normales (`design-web-minimal`)

## Esencia Unificada
Parte del sistema `mis-skills`: **precisión editorial, contraste alto, geometría cuadrada (`0px–2px`), cero decoración innecesaria**.

## 1. Layout y Grid (Referencia: `opencode.ai`)
- **Header minimal (`56px`):** Marca geométrica a la izquierda, 2–3 acciones limpias a la derecha.
- **Flujo editorial de una columna** con espacio vertical generoso:
  - Hero directo (`h1` + 2 frases, sin muro de botones).
  - **Grids sin cajas (unboxed):** Para capacidades/features, usa 2 columnas de `Título + descripción de 1 línea` separadas solo por espacio en blanco (sin encerrar cada ítem en una card).
  - **Flujos numerados (`01 / 02 / 03`):** Índice monospace a la izquierda, acción única a la derecha.

## 2. Tipografía y Color
- **Titulares e índices:** Monospace nítido (`JetBrains Mono`, `Geist Mono`, `IBM Plex Mono`).
- **Cuerpo:** Sans-serif limpia (`16–18px`). Enlaces secundarios subrayados en texto plano en lugar de llenar la pantalla de botones.
- **Paleta:** Lienzo monocromo (`#0b0b0b`–`#0d0d0d` en oscuro o `#ffffff` en claro), superficies sutiles (`#141414`), bordes finos `1px` (`#262626`), texto `#ffffff` y gris neutro.

## 3. Geometría
- **Botones y contenedores cuadrados/rectos (`border-radius: 0px–2px`).**
- Botón primario de alto contraste (`#ffffff` con texto `#000000` en dark mode); secundarios planos con borde `1px`.

## 4. Prohibido (Anti-Slop)
- **Prohibido botones píldora (`999px`)** y tarjetas SaaS burbujeantes (`rounded-2xl` con sombras).
- Prohibido glows neón, blobs 3D decorativos o iconos encerrados en círculos de colores en cada feature.


## Extensión HermesAgent + OpenCode (Web App Oscura `0px`)
- **Transición desde Landing Clara:** mientras la landing es clara (`#F2F2F2`), la web app entra en modo oscuro (`#0D1020` / `#19192F` / `#0C0C0C`) con divisores `1px` (`#2E2E2E`), botones cuadrados `0px` y un solo acento eléctrico (`#0000F2` / `#4F8BFF`).
- **Metadatos técnicos:** usar prefijos `//`, índices `[1]`, `[2]` y tabs con línea inferior `2px` sin cápsulas.
