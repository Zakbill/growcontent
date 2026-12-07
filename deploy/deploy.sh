#!/usr/bin/env bash
# Reconstruit l'image et redéploie growcontent sur le labo. Usage : deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
T=$(cat ~/.config/coolify/token); API=http://127.0.0.1:8000/api/v1
api() { curl -s -H "Authorization: Bearer $T" -H 'Content-Type: application/json' "$@"; }
docker build -q -t growcontent:latest . >/dev/null
docker cp deploy/traefik-growcontent.yaml coolify-proxy:/traefik/dynamic/growcontent.yaml
U=$(cat deploy/.service-uuid)
api -X POST $API/services/$U/restart >/dev/null || api -X POST $API/services/$U/start >/dev/null
echo "service $U redéployé"
