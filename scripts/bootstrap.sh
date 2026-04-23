#!/usr/bin/env bash
set -euo pipefail

echo "Bootstrapping Obrika repository..."
if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm no encontrado. Instálalo antes de continuar."
  exit 1
fi

pnpm install
echo "Listo. Revisa prompts/01_REPO_BOOTSTRAP.md"
