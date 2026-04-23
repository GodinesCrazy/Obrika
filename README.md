# Obrika

Monorepo inicial para construir un marketplace chileno de servicios para el hogar con validación, pagos dentro de la app, retención operativa, reputación bidireccional y panel administrativo.

## Objetivo
Este repositorio parte con:
- documentación maestra del producto,
- estructura monorepo,
- prompts operativos para Codex,
- lineamientos de arquitectura,
- branding y assets base.

## Stack objetivo
- Web: Next.js
- API: NestJS
- Mobile: Expo / React Native
- Worker: Node.js
- DB: PostgreSQL + Prisma
- Queue / cache: Redis
- Hosting: Vercel + Railway

## Uso
1. Extraer este contenido en `C:\Obrika`
2. Crear el repositorio Git o clonar el repo remoto dentro de esa carpeta
3. Revisar `docs/00_MASTER_INDEX.md`
4. Ejecutar los prompts de `prompts/` en orden estricto usando Codex
5. Exigir commit + push al final de cada prompt

## Orden recomendado
- prompts/01_REPO_BOOTSTRAP.md
- prompts/02_DESIGN_SYSTEM_AND_BRAND.md
- prompts/03_DATABASE_AND_DOMAIN_MODEL.md
- prompts/04_AUTH_VERIFICATION_AND_USERS.md
- prompts/05_CUSTOMER_EXPERIENCE.md
- prompts/06_PROVIDER_EXPERIENCE.md
- prompts/07_ADMIN_OPS_PANEL.md
- prompts/08_PAYMENTS_AND_LEDGER.md
- prompts/09_INFRA_CICD_DEPLOY.md
- prompts/10_QA_HARDENING_GO_LIVE.md
