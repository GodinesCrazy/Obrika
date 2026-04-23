# Prompt 03 — Database and domain model

## Objetivo
Implementar el modelo de datos, dominio y Prisma.

## Antes de empezar
Lee obligatoriamente:
- `docs/11_DATA_MODEL.md`
- `docs/12_BACKEND_MODULES.md`
- `docs/16_PAYMENTS_LEDGER_ESCROW_STRATEGY.md`

## Instrucciones
1. Configura Prisma con PostgreSQL.
2. Modela entidades principales.
3. Añade enums y relaciones críticas.
4. Crea migración inicial.
5. Agrega seeds mínimos para categorías y badges.
6. Implementa packages/domain y types base.

## Validación obligatoria
- `prisma validate`
- `prisma migrate diff` o equivalente
- typecheck green

## Commit obligatorio
`git commit -m 'feat(domain): add prisma schema and domain modules'`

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
