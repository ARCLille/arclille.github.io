#!/usr/bin/env bash
# ───────────────────────────────────────────────────────────
#  Déploiement du site sur le serveur de l'école.
#  Usage :  npm run deploy   (construit puis envoie le dossier dist/)
#
#  À COMPLÉTER une fois l'accès au serveur obtenu, soit ici,
#  soit via des variables d'environnement :
#    DEPLOY_HOST=login@serveur.centralelille.fr \
#    DEPLOY_PATH=/var/www/arcl \
#    npm run deploy
# ───────────────────────────────────────────────────────────
set -euo pipefail

DEPLOY_HOST="${DEPLOY_HOST:-}"   # ex. arcl@web.centralelille.fr
DEPLOY_PATH="${DEPLOY_PATH:-}"   # ex. /home/arcl/public_html

if [[ -z "$DEPLOY_HOST" || -z "$DEPLOY_PATH" ]]; then
  echo "⚠️  DEPLOY_HOST et DEPLOY_PATH ne sont pas définis."
  echo "   Le site est construit dans dist/ : copiez son contenu sur le serveur"
  echo "   (SFTP, FileZilla…) ou complétez scripts/deploy.sh."
  exit 1
fi

echo "→ Envoi de dist/ vers $DEPLOY_HOST:$DEPLOY_PATH"
rsync -avz --delete dist/ "$DEPLOY_HOST:$DEPLOY_PATH/"
echo "✓ Site déployé."
