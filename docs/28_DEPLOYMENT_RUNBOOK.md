# Deployment Runbook

## Predeploy
- revisar variables
- revisar migraciones
- confirmar build
- confirmar secrets
- confirmar endpoints terceros

## Deploy preview
- PR abre preview
- smoke tests básicos

## Deploy staging
- migrar
- desplegar web/api/worker
- validar health
- validar login
- validar orden demo

## Deploy production
- backup DB
- ejecutar migraciones
- desplegar services
- revisar logs
- ejecutar smoke tests
- habilitar monitoreo

## Rollback
- revert app deployment
- no revertir DB sin plan
- usar hotfix si migración no reversible
