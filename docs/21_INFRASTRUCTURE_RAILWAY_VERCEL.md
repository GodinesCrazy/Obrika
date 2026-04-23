# Infrastructure — Railway + Vercel

## Vercel
Deployar:
- marketing,
- customer web,
- admin web.

## Railway
Deployar:
- api,
- worker,
- postgres,
- redis.

## Storage
Proveedor S3-compatible externo.

## Ambientes
- local
- preview
- staging
- production

## Servicios recomendados
- `obrika-web`
- `obrika-api`
- `obrika-worker`
- `obrika-postgres`
- `obrika-redis`

## Variables de entorno por servicio
Documentarlas en `.env.example` y `docs/28_DEPLOYMENT_RUNBOOK.md`.

## Requisitos de deploy
- migraciones seguras,
- seeds opcionales para staging,
- checks post-deploy,
- rollback documentado.
