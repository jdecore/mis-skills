# Mis Skills — Catálogo Curado de Skills para Agentes de IA

Catálogo limpio y sin conflictos para **Google Antigravity**, **Gemini CLI** y **Claude Code**.

---

## Instalación Rápida con `npx`

### En el proyecto actual (`.agents/skills/`)
```bash
# Instalar solo la skill de diseño anti-slop real:
npx github:jdecore/mis-skills anti-slop-real

# O instalar todo el catálogo:
npx github:jdecore/mis-skills --all
```

### Globalmente (`~/.gemini/config/skills/`)
```bash
npx github:jdecore/mis-skills anti-slop-real --global
```

---

## Catálogo de Skills

| Categoría | Skill | Propósito |
| :--- | :--- | :--- |
| **design** | **`anti-slop-real`** | **Editorial 2020 & Instrumentación Técnica (Apple WWDC20)**: Cero card soup, bandas full-bleed, divisores de 1px, tablas densas, barra horizontal de métricas y lista negra estricta de clichés de IA. |
| **testing** | `unit-and-integration` | Pruebas robustas con Vitest, Playwright y aislamiento de red. |
| **qa** | `code-review-qa` | Checklist estricto pre-entrega (TypeScript estricto, a11y, limpieza). |
| **security** | `app-security` | Prevención de XSS, sanitización, manejo seguro de sesiones y tokens. |
