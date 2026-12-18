# AGENTS.md — Reglas Inquebrantables para `mis-skills`

Todo agente de IA (Antigravity, Claude Code, Gemini CLI, Cursor) que trabaje en este repositorio **DEBE** seguir estas reglas sin excepción:

1. **Listar antes de tocar:** Antes de crear o modificar cualquier skill, ejecuta `node bin/index.js --list --json` para ver exactamente qué skills ya existen.
2. **Prohibido sobrescribir sin leer:** NUNCA uses `write_file` con `Overwrite: true` sobre un `SKILL.md` existente. Primero lee el archivo completo con `read_file` y usa `edit_file` o `Append: true` para extenderlo sin borrar la esencia original.
3. **Respetar las 8 skills base:** No elimines ni renombres `anti-slop-real`, `design-landing-editorial`, `design-mobile-app`, `design-video-editorial`, `design-web-minimal`, `code-review-qa`, `app-security` ni `unit-and-integration` sin autorización explícita del usuario.
4. **Instalar vía CLI:** Para aplicar una skill a otro proyecto, usa siempre `node <ruta>/mis-skills/bin/index.js <skill>` (o `npx github:jdecore/mis-skills <skill>`).
