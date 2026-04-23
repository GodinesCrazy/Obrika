# Non-Functional Requirements

## Performance
- TTFB web razonable
- APIs críticas < 500ms p95 sin contar terceros
- jobs asíncronos para procesos no críticos

## Security
- JWT con refresh rotativo
- RBAC
- rate limiting
- storage privado para documentos
- secrets por ambiente
- auditoría en acciones sensibles

## Reliability
- retries controlados
- idempotencia en pagos y webhooks
- colas para notificaciones y payouts
- health y readiness

## Maintainability
- monorepo limpio
- módulos por dominio
- adapters para terceros
- documentación viva

## Accessibility
- contraste adecuado
- flujos móviles claros
- formularios accesibles
