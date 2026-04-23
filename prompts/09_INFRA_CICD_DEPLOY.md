# Prompt 09 — Infra, CI/CD and deploy

## Objetivo
Conectar repo con Railway y Vercel.

## Antes de empezar
Lee obligatoriamente:
- `docs/21_INFRASTRUCTURE_RAILWAY_VERCEL.md`
- `docs/22_CI_CD_GITHUB.md`
- `docs/28_DEPLOYMENT_RUNBOOK.md`

## Instrucciones
1. Configura GitHub Actions.
2. Crea archivos de configuración para Vercel y Railway.
3. Agrega `.env.example` completos.
4. Añade scripts de despliegue y checks post-deploy.
5. Deja health/readiness endpoints.
6. Documenta proceso exacto de deploy.

## Validación obligatoria
- CI green
- preview deploy funcionando
- health endpoints OK
- configuración versionada

## Commit obligatorio
`git commit -m 'chore(infra): add railway vercel ci cd'`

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
