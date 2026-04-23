# Prompt 01 — Repo bootstrap

## Objetivo
Crear el monorepo base y la estructura de trabajo completa.

## Antes de empezar
Lee obligatoriamente:
- `README.md`
- `AGENTS.md`
- `docs/02_FINAL_TARGET_STATE.md`
- `docs/10_TECH_ARCHITECTURE.md`
- `docs/32_REPO_STRUCTURE.md`

## Instrucciones
1. Inicializa monorepo con pnpm + turborepo.
2. Crea apps vacías: web, mobile, api, worker.
3. Crea packages compartidos: ui, config, domain, types, utils, eslint-config, tsconfig, testing.
4. Configura TypeScript, ESLint y Prettier.
5. Agrega `.editorconfig`, `.gitignore`, `.env.example`.
6. Deja scripts raíz funcionales: lint, typecheck, test, build.
7. Actualiza docs si algo cambia.

## Validación obligatoria
- `pnpm install`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`

## Commit obligatorio
`git commit -m 'feat(foundation): bootstrap monorepo and shared tooling'`

## Push obligatorio
Después del commit, hacer `git push`.

## Formato obligatorio de cierre
- QUÉ SE IMPLEMENTÓ
- ARCHIVOS TOCADOS
- VALIDACIÓN EJECUTADA
- EVIDENCIA REAL
- COMMIT
- PUSH
- ESTADO EXACTO VS TARGET
- SIGUIENTE PASO
