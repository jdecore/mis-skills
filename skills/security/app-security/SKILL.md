---
name: app-security
description: Consulta esta skill para auditar la seguridad en frontend y backend. Cubre prevencion de XSS, inyeccion SQL, proteccion CSRF, configuracion segura de cabeceras HTTP, sanitizacion de inputs y manejo seguro de tokens y secretos.
---

# Seguridad de Aplicaciones — Estándares y Protección

Esta skill define cómo prevenir vulnerabilidades comunes y proteger la aplicación contra vectores de ataque.

## 1. Reglas de Prevención Frontend y Móvil
1. **Prevención de XSS / Prompt Injection**:
   - Nunca usar `dangerouslySetInnerHTML` con contenido provisto por el usuario.
   - Si es necesario renderizar HTML enriquecido, sanitizar previamente con `DOMPurify`.
   - Sanitizar y truncar cualquier texto externo antes de interpolarlo en prompts de LLMs/SLMs.
2. **Enlaces y Navegación Segura**:
   - Todo enlace o botón externo (`target="_blank"`) debe llevar `rel="noopener noreferrer"`.
3. **Manejo de Tokens y Archivos**:
   - Nunca almacenar JWTs o API keys sensibles en `localStorage` si son susceptibles a robo por XSS. Preferir cookies con flags `HttpOnly`, `Secure` y `SameSite=Strict`.
   - Validar siempre que las rutas de escritura local en móvil permanezcan dentro del sandbox (`cacheDir` / `filesDir`).

## 2. Gotchas Comunes
- Hardcodear API keys o secretos de servidor en código de cliente.
- Desactivar reglas de validación en inputs creyendo que la base de datos es segura.
