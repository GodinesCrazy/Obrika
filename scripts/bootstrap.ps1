\
    Write-Host "Bootstrapping Obrika repository..."
    if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
      Write-Host "pnpm no encontrado. Instálalo antes de continuar."
      exit 1
    }
    pnpm install
    Write-Host "Listo. Revisa prompts/01_REPO_BOOTSTRAP.md"
