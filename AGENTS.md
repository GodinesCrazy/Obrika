# AGENTS.md

## Misión
Construir Obrika con nivel profesional de producto, diseño, arquitectura e infraestructura, siguiendo la documentación del repo y sin improvisar cambios estructurales no justificados.

## Reglas obligatorias
1. Leer primero `docs/00_MASTER_INDEX.md`, `docs/02_FINAL_TARGET_STATE.md`, `docs/10_TECH_ARCHITECTURE.md`, `docs/31_CODEX_WORKFLOW.md` y `docs/32_REPO_STRUCTURE.md`.
2. Ejecutar el trabajo por fases siguiendo los archivos dentro de `prompts/`.
3. Al finalizar cada fase:
   - correr lint / test / typecheck si aplica,
   - actualizar documentación afectada,
   - hacer commit semántico,
   - hacer push.
4. No introducir librerías o servicios críticos sin justificarlo en la documentación.
5. Mantener nomenclatura, estructura y decisiones arquitectónicas alineadas con el repo.
6. Ante cualquier ambigüedad, prevalece lo indicado en `docs/02_FINAL_TARGET_STATE.md`.

## Cierre obligatorio de cada fase
- Qué se implementó
- Evidencia real
- Qué falta
- Riesgos o bloqueos
- Commit realizado
