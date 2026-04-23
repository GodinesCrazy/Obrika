# Codex Workflow

## Modo de ejecución
Codex debe trabajar por fases cerradas.

## Regla de cada fase
1. leer docs relevantes,
2. implementar exactamente el alcance,
3. validar,
4. documentar,
5. commit,
6. push,
7. informar estado exacto.

## Prohibiciones
- no saltar fases,
- no mezclar infra con producto sin control,
- no cambiar stack sin ADR,
- no dejar fases “semi-hechas”.

## Plantilla de commit por fase
- feat(foundation): bootstrap monorepo and shared tooling
- feat(brand): add design system and brand assets
- feat(domain): add prisma schema and domain modules
- feat(auth): implement auth and verification flows
- feat(customer): implement customer booking flow
- feat(provider): implement provider operations flow
- feat(admin): add admin ops panel
- feat(payments): add payments, ledger and payout pipeline
- chore(infra): add railway vercel ci cd
- test(qa): harden critical flows and production checklist
