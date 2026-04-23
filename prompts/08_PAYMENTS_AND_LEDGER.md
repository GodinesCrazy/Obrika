# Prompt 08 — Payments and ledger

## Objetivo
Implementar pagos, ledger y payouts.

## Antes de empezar
Lee obligatoriamente:
- `docs/16_PAYMENTS_LEDGER_ESCROW_STRATEGY.md`
- `docs/20_OBSERVABILITY_SECURITY.md`
- `docs/27_ACCEPTANCE_CRITERIA.md`

## Instrucciones
1. Implementa payment adapter layer.
2. Implementa ledger interno y cuentas lógicas.
3. Crea pipeline de captura, booking de fees y provider payable.
4. Implementa payout release.
5. Implementa dispute hold y refund básico.
6. Asegura idempotencia y auditoría financiera.

## Validación obligatoria
- pruebas de ledger
- idempotencia en transacciones
- flujo cierre -> payout release

## Commit obligatorio
`git commit -m 'feat(payments): add payments, ledger and payout pipeline'`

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
