# Payments, Ledger and Controlled Hold Strategy

## Filosofía
No construir una wallet regulada propia.
Usar PSPs/adapters y un ledger interno sólido.

## Flujo recomendado
1. Cliente reserva.
2. Se crea PaymentIntent.
3. Se autoriza o cobra depósito.
4. Si existe cotización final, cliente la aprueba.
5. Se cobra saldo o se actualiza cobro.
6. Se ejecuta el trabajo.
7. Cliente aprueba cierre.
8. Se libera payout.
9. Si hay disputa, el payout se bloquea.

## Regla del ledger
Cada movimiento real o lógico debe tener:
- cuenta origen,
- cuenta destino,
- referencia,
- moneda,
- tipo,
- metadata,
- idempotency key.

## Cuentas lógicas mínimas
- customer_cash_in_transit
- platform_fee_revenue
- provider_payable
- refunds_reserve
- dispute_hold
- payout_clearing

## Eventos financieros
- PAYMENT_AUTHORIZED
- PAYMENT_CAPTURED
- DEPOSIT_CAPTURED
- ORDER_COMPLETED
- PLATFORM_FEE_BOOKED
- PROVIDER_PAYABLE_BOOKED
- PAYOUT_RELEASED
- REFUND_BOOKED
- CHARGEBACK_REGISTERED
