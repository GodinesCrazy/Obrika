# Final Target State

## Definición del estado final deseado
El proyecto se considera en **estado objetivo alcanzado** cuando exista una plataforma funcional, desplegada y demostrable con:

## 1. Superficie de producto completa
### Cliente
- onboarding y login,
- selección de categoría,
- flujo “urgencia” y flujo “cotización”,
- búsqueda por comuna/zona,
- ranking de prestadores,
- perfil del prestador con badges,
- reserva de servicio,
- pago dentro de la plataforma,
- seguimiento del trabajo,
- confirmación de término,
- liberación de pago,
- calificación,
- soporte y garantía.

### Prestador
- onboarding,
- validación documental,
- perfil profesional,
- cobertura geográfica,
- disponibilidad,
- recepción y aceptación de solicitudes,
- chat/logística de llegada,
- cierre de trabajo con evidencia,
- historial,
- balance/payouts,
- reputación y desempeño.

### Operaciones
- revisión documental,
- aprobación/rechazo de prestadores,
- gestión de tickets,
- revisión de disputas,
- reversos/refunds,
- control de payouts,
- panel de métricas,
- auditoría de eventos.

## 2. Infraestructura productiva
- frontend web en Vercel,
- backend API en Railway,
- workers en Railway,
- PostgreSQL en Railway,
- Redis en Railway,
- storage S3-compatible,
- variables de entorno separadas por ambiente,
- CI/CD automático sobre GitHub.

## 3. Calidad técnica
- monorepo ordenado,
- tipado estricto,
- control de errores consistente,
- observabilidad,
- health checks,
- logging estructurado,
- pruebas básicas automatizadas,
- seguridad mínima de producción.

## 4. Operación realista
- ledger interno de órdenes y movimientos,
- payouts controlados,
- control de disputas,
- verificación de identidad y documentos,
- badges visibles,
- tiempos SLA definidos,
- base para expansión por ciudad y categoría.

## 5. Estado GO
El estado GO requiere:
- build green,
- rutas críticas probadas,
- despliegue productivo estable,
- documentación actualizada,
- variables de entorno definidas,
- dashboards básicos operativos,
- runbooks y rollback documentados.

## Fuera del target inicial
- expansión nacional total,
- pricing algorítmico complejo,
- wallet interna regulada,
- suscripciones corporativas grandes,
- marketplace de materiales,
- inteligencia de matching avanzada ML.
