#!/bin/sh
# Выкладка на Cloudflare (см. deploy.mjs). Команда сборки в Cloudflare:
#   [ ! -f build/deploy.sh ] || sh build/deploy.sh
# Так старые ветки, где этой папки нет, выкладываются как раньше.
set -e
cd "$(dirname "$0")"
npm ci --no-audit --no-fund
node deploy.mjs
