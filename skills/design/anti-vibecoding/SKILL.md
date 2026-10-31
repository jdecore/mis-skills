---
name: anti-vibecoding
description: "Reglas maestras de diseño industrial y UI inspiradas en Apple, Huawei y Xiaomi para erradicar el AI/vibecoding slop: sin barras de color invasivas, tipografía legible sin textos enanos, tarjetas limpias y jerarquía visual de hardware."
allowed-tools: Read Write Edit Glob Grep
---
# anti-vibecoding — Principios de Hardware & Diseño Industrial (Apple · Huawei · Xiaomi)

> Guía canónica para erradicar el **vibecoding slop** y la estética genérica de IA en interfaces modernas.

Inspirado directamente en la sobriedad, escala tipográfica y elegancia industrial de **Apple** (iOS / Apple Intelligence), **Huawei** (HarmonyOS / Mate Series) y **Xiaomi** (HyperOS / SU7).

---

## 1. La Ley de la Barra Superior (Header & Navbar)

* **El Error de Vibecoding (SLOP):** Barras teñidas de colores saturados o degradados chillones (azul-morado, verde neón) que roban la atención antes de que el usuario vea el contenido principal.
* **El Patrón de los Grandes (Apple/Huawei/Xiaomi):**
  - **Fondo:** Transparente con desenfoque de cristal sutil (`backdrop-filter: blur(16px)` / `rgba(255,255,255,0.85)` en claro o `rgba(10,12,18,0.8)` en oscuro) o lienzo plano idéntico al fondo.
  - **Distribución de Oro:**
    - **Izquierda:** Símbolo/Logo o Monograma limpio.
    - **Centro:** Vacío o cápsula segmentada flotante discreta (`9999px`) para tabs clave.
    - **Derecha:** Máximo 1 o 2 acciones esenciales (e.g. selector de idioma + CTA principal). Cero saturación de botones.

---

## 2. Erradicación del Texto Fantasma y Micro-Textos Ilegibles

* **El Error de Vibecoding (SLOP):** Textos decorativos diminutos (< 12px) tipo `// GIOVE ENGINE`, `// AI-POWERED`, `// PROMPT v2.1` o notas en gris claro ilegibles que causan fatiga visual.
* **El Patrón de los Grandes:**
  - **Tamaño Mínimo:** Todo texto funcional de lectura humana debe ser **≥ 13px** (o 14px en párrafos).
  - **Títulos con Jerarquía Monumental:** Titulares grandes y rotundos (`clamp(28px, 4vw, 56px)`) con tracking negativo (-0.025em), seguidos de un subtítulo breve y honesto.
  - **Contraste WCAG AAA/AA:** Contraste mínimo de 4.5:1 (texto normal) y 7:1 (cifras clave). Si un texto no aporta información indispensable al usuario, **se elimina, no se encoge**.

---

## 3. Tarjetas de Hardware (Estilo Huawei Mate / Xiaomi Car)

* **El Error de Vibecoding (SLOP):** Tarjetas cuadradas idénticas repetidas en serie con sombras gigantes flotantes que hacen parecer que toda la web está levitando sin plano de tierra.
* **El Patrón de los Grandes:**
  - **Bordes de Precisión de 1px:** Bordes nítidos (`#CBD5E1` en light o `rgba(255,255,255,0.18)` en dark) con sombras dobles tenues y naturales.
  - **Acción Secundaria Discreta (Botón `+` circular):** Como en las tarjetas de Huawei Mate, las cards usan un botón circular de expansión `+` en la esquina inferior derecha en lugar de un botón enorme que robe atención a la fotografía o producto.
  - **Harmony Glass Táctico:** El efecto de cristal traslúcido (`.card-glass`) se usa como **acento selectivo** (máximo 1 o 2 elementos flotantes por pantalla), nunca en todas las tarjetas a la vez.

---

## 4. Jerarquía de Radios (Cura para la "Fiebre de Píldoras")

* **El Error de Vibecoding (SLOP):** Convertir todo en píldoras: botones píldora, inputs píldora, tarjetas con radio absurdo, badges píldora.
* **El Patrón de los Grandes:**
  - **Píldora (`9999px`):** Reservada exclusivamente para el CTA primario de conversión y el riel de navegación segmentada.
  - **Inputs y Controles:** Radio de **10px a 14px** para transmitir estabilidad y forma de control de entrada.
  - **Tarjetas y Módulos:** Radio de **16px a 24px** (superelipse / squircle) con padding generoso.

---

## 5. Micro-Física y Rendimiento (Cero `transition-all`)

* **El Error de Vibecoding (SLOP):** `transition: all 0.3s ease` indiscriminado y librerías pesadas 3D (Three.js/Spline > 250 KB) para animaciones que ralentizan el scroll.
* **El Patrón de los Grandes:**
  - Transiciones de hardware de **100ms a 160ms** usando resortes físicos elásticos (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
  - Animar únicamente propiedades aceleradas por GPU: `transform`, `opacity`, `border-color` y `box-shadow`.
  - Interactividad visual ligera con Canvas 2D táctico (< 2KB) o micro-resortes `:active { transform: scale(0.965) }`.

---

## 6. Checklist Rápido Anti-Vibecoding

1. [ ] ¿La cabecera es transparente o limpia, sin franjas de color estridente?
2. [ ] ¿El logo está a la izquierda y la derecha tiene máximo 2 acciones?
3. [ ] ¿Se eliminaron todos los textos decorativos diminutos menores a 12px y los comentarios tipo `// AI`?
4. [ ] ¿Los títulos son grandes, claros y con verbos directos?
5. [ ] ¿La píldora `9999px` está reservada solo para la acción principal y no para todas las cajas?
6. [ ] ¿Se evitó `transition-all` y Three.js pesado?
