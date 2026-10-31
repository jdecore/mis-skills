# MANUAL DE USO: Mis Skills (Instalador Multi-Skill)

Este repositorio contiene tu catálogo privado de skills para **Google Antigravity**, **Gemini CLI**, **Claude Code** y agentes de IA compatibles.

---

## 📂 Categorías Disponibles

| Categoría | Skill Interna | Propósito |
| :--- | :--- | :--- |
| **design** | **`anti-vibecoding`** | **Diseño Industrial (Apple · Huawei · Xiaomi)**: Erradicación del vibecoding slop (cabeceras limpias sin color invasivo, logo a la izquierda, sin micro-textos enanos, tarjetas de precisión y jerarquía de hardware). |
| **design** | `brutal-nouveau-core` & `web` | Sistema de diseño Brutal Nouveau, siluetas asimétricas, torn-edge y paleta *Mercado al Atardecer*. |
| **testing** | `unit-and-integration` | Estándares de tests unitarios/integración con Vitest, React Testing Library, Playwright y aislamiento de red. |
| **qa** | `code-review-qa` | Checklist de revisión previo a entrega (TypeScript estricto, accesibilidad a11y, limpieza de logs). |
| **security** | `app-security` | Prevención de XSS, inyección, manejo seguro de cookies/JWT y sanitización de inputs. |

---

## 🚀 Comandos de Instalación con `npx`

> **Nota:** Como el repositorio vive en GitHub (`https://github.com/jdecore/mis-skills.git`), puedes ejecutar directamente:

### 1. Instalar en el Proyecto Actual (`.agents/skills/`)
Abre tu terminal en la carpeta de tu proyecto (por ejemplo `C:\Users\jenri\Videos\brain`) y corre:

- **Instalar TODAS las skills:**
  ```bash
  npx github:jdecore/mis-skills --all
  ```
- **Instalar solo diseño (Anti-Vibecoding):**
  ```bash
  npx github:jdecore/mis-skills design
  ```
- **Instalar solo testing:**
  ```bash
  npx github:jdecore/mis-skills testing
  ```

---

### 2. Instalar Globalmente en tu Máquina (`~/.gemini/config/skills/`)
Si quieres que las skills estén disponibles en **cualquier proyecto de tu PC** sin tener que instalarlas en cada repositorio:

- **Instalar TODAS globalmente:**
  ```bash
  npx github:jdecore/mis-skills --all --global
  ```
- **Instalar solo diseño globalmente:**
  ```bash
  npx github:jdecore/mis-skills design --global
  ```

---

## 🤖 ¿Cómo las usa el Agente de IA?

Tú **no necesitas ejecutar scripts manualmente** después de instalarlas.

El agente lee la descripción de cada `SKILL.md` y las activa de forma inteligente:
- Si le dices: *Diseña esta página con patrón Apple/Huawei*, activará **`anti-vibecoding`**.
- Si le dices: *Escribe pruebas para este formulario*, activará **`unit-and-integration`**.
- Si le dices: *Revisa este código antes de hacer commit*, activará **`code-review-qa`**.
- Si le dices: *Revisa si hay vulnerabilidades*, activará **`app-security`**.
