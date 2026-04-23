# Acceptance Criteria

## GO técnico
- lint green
- typecheck green
- tests críticos green
- deploy staging green
- deploy production green
- health endpoints OK

## GO funcional
- cliente puede reservar y pagar
- prestador puede aceptar y cerrar
- admin puede aprobar perfiles
- payout puede liberarse
- disputa puede abrirse y resolverse

## GO operacional
- métricas mínimas visibles
- soporte básico disponible
- runbooks completos
- logs útiles
- auditoría de acciones sensibles

## NO-GO
- pagos sin idempotencia
- estados incoherentes de orden
- ausencia de audit trail
- documentos expuestos públicamente
- despliegue sin rollback claro
- sin checklist de producción
