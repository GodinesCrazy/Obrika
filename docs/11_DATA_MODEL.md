# Data Model

## Entidades principales
- User
- CustomerProfile
- ProviderProfile
- ProviderDocument
- ProviderCertification
- ServiceCategory
- ServiceSubcategory
- CoverageArea
- AvailabilitySlot
- Address
- JobRequest
- Quote
- Order
- OrderStatusHistory
- PaymentIntent
- PaymentTransaction
- LedgerAccount
- LedgerEntry
- Payout
- Review
- Dispute
- Refund
- SupportTicket
- FileAsset
- Notification
- AuditLog

## Estados de orden
- DRAFT
- REQUESTED
- MATCHED
- ACCEPTED
- EN_ROUTE
- IN_PROGRESS
- WAITING_CUSTOMER_APPROVAL
- COMPLETED
- DISPUTED
- CANCELED
- REFUNDED

## Regla de integridad
Nunca actualizar un estado crítico sin:
- escribir history,
- registrar actor,
- timestamp,
- motivo si aplica.
