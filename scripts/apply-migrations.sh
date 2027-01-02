#!/usr/bin/env bash
#
# ANBS' Créart — Application des migrations Supabase
#
# Un seul appel pour les cinq migrations, dans le bon ordre, avec la bonne
# gestion des transactions et une sauvegarde automatique avant la seule
# étape destructive.
#
# Usage :
#   DATABASE_URL="postgresql://..." ./scripts/apply-migrations.sh
#
# Options :
#   --dry-run     Affiche ce qui serait fait, sans rien exécuter
#   --no-backup   Ne pas créer de sauvegarde (déconseillé)
#   --from N      Reprendre à la migration N (1 à 5)
#
# Sortie : 0 si tout a réussi, 1 sinon.
#
# ⚠️  Cette migration 0004 recrée deux types énumérés. Elle ne peut PAS
#     s'exécuter dans une transaction. Le script le gère automatiquement :
#     il n'utilise jamais --single-transaction.

set -euo pipefail

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
MIGRATIONS_DIR="${REPO_ROOT}/supabase/migrations"

# Ordre imposé par les dépendances. Ne pas réordonner.
# Format : fichier|description|transaction_autorisée
MIGRATIONS=(
  "0003_align_frontend_model.sql|Alignement du schéma sur le frontend|oui"
  "0004_replace_request_enums.sql|Remplacement des énumérations de demande|NON"
  "0005_rls_hardening.sql|Durcissement des droits d'accès|oui"
  "0006_cart_items_snapshots.sql|Instantanés du panier|oui"
  "0007_request_constraints.sql|Contraintes métier des demandes|oui"
)

BACKUP_INDEX=2   # Sauvegarde prise AVANT la migration d'index 2 (0004)

# ---------------------------------------------------------------------------
# Arguments
# ---------------------------------------------------------------------------

DRY_RUN=false
NO_BACKUP=false
FROM=1

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run)  DRY_RUN=true; shift ;;
    --no-backup) NO_BACKUP=true; shift ;;
    --from)
      FROM="${2:?--from exige un numéro de migration (1 à 5)}"
      shift 2
      ;;
    -h|--help)
      sed -n '2,25p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      echo "Option inconnue : $1" >&2
      exit 1
      ;;
  esac
done

# ---------------------------------------------------------------------------
# Prérequis
# ---------------------------------------------------------------------------

if [[ -z "${DATABASE_URL:-}" ]]; then
  cat >&2 <<'EOF'
ERREUR : DATABASE_URL n'est pas défini.

Obtenir l'URL de connexion dans Supabase :
  Projet → Project Settings → Database → Connection string → URI

Puis :
  export DATABASE_URL="postgresql://postgres.[...]:[...]@aws-0-[...].pooler.supabase.com:5432/postgres"
  ./scripts/apply-migrations.sh

⚠️  Utiliser la connexion « Session pooler » ou « Direct connection ».
    La connexion « Transaction pooler » (pgbouncer) ne supporte pas
    certaines instructions DDL et fera échouer 0004.
EOF
  exit 1
fi

if ! command -v psql >/dev/null 2>&1; then
  echo "ERREUR : psql introuvable. Installer le client PostgreSQL." >&2
  exit 1
fi

if [[ ! -d "${MIGRATIONS_DIR}" ]]; then
  echo "ERREUR : répertoire introuvable : ${MIGRATIONS_DIR}" >&2
  exit 1
fi

# ---------------------------------------------------------------------------
# Fonctions
# ---------------------------------------------------------------------------

run_psql() {
  # ON_ERROR_STOP=1 : s'arrête à la première erreur.
  # JAMAIS de --single-transaction : 0004 contient create type, interdit
  # dans un bloc transactionnel.
  psql "${DATABASE_URL}" \
       -v ON_ERROR_STOP=1 \
       --no-psqlrc \
       --set=VERBOSITY=terse \
       "$@"
}

backup() {
  local stamp path
  stamp="$(date +%Y%m%d-%H%M%S)"
  path="${REPO_ROOT}/backup-avant-0004-${stamp}.sql"

  if [[ "${NO_BACKUP}" == true ]]; then
    echo "  !! Sauvegarde désactivée (--no-backup)"
    return 0
  fi

  if [[ "${DRY_RUN}" == true ]]; then
    echo "  [dry-run] pg_dump > ${path}"
    return 0
  fi

  echo "  Sauvegarde en cours..."
  if ! pg_dump "${DATABASE_URL}" \
       --no-owner --no-privileges \
       --file="${path}"; then
    echo "ERREUR : la sauvegarde a échoué. Migration interrompue." >&2
    exit 1
  fi

  local size
  size="$(wc -c < "${path}" | tr -d ' ')"
  if [[ "${size}" -lt 100 ]]; then
    echo "ERREUR : sauvegarde suspecte (${size} octets). Migration interrompue." >&2
    exit 1
  fi

  echo "  OK — ${path} (${size} octets)"
}

# ---------------------------------------------------------------------------
# Exécution
# ---------------------------------------------------------------------------

echo "==========================================================="
echo " ANBS' Créart — application des migrations"
echo "==========================================================="
echo " Dépôt        : ${REPO_ROOT}"
echo " Base         : ${DATABASE_URL%%@*}@…"
echo " Mode         : $([[ "${DRY_RUN}" == true ]] && echo 'DRY-RUN' || echo 'RÉEL')"
echo " Reprise      : migration ${FROM}"
echo "==========================================================="
echo

if [[ "${DRY_RUN}" == true ]]; then
  echo "Aucune instruction ne sera envoyée à la base."
  echo
fi

index=0
for entry in "${MIGRATIONS[@]}"; do
  index=$((index + 1))

  IFS='|' read -r file description transactional <<< "${entry}"
  path="${MIGRATIONS_DIR}/${file}"

  if [[ "${index}" -lt "${FROM}" ]]; then
    echo "  [${index}/5] ${file}"
    echo "             ignorée (--from ${FROM})"
    continue
  fi

  if [[ ! -f "${path}" ]]; then
    echo "ERREUR : fichier manquant : ${path}" >&2
    exit 1
  fi

  echo "  [${index}/5] ${file}"
  echo "             ${description}"

  if [[ "${index}" -eq "${BACKUP_INDEX}" ]]; then
    echo "             ⚠️  étape destructive — sauvegarde préalable"
    backup
  fi

  if [[ "${transactional}" == "NON" ]]; then
    echo "             ⚠️  HORS TRANSACTION (create type interdit en transaction)"
  fi

  if [[ "${DRY_RUN}" == true ]]; then
    echo "             [dry-run] psql -v ON_ERROR_STOP=1 -f ${file}"
    echo
    continue
  fi

  if run_psql --file="${path}"; then
    echo "             OK"
  else
    echo >&2
    echo "ERREUR : ${file} a échoué." >&2
    if [[ "${index}" -eq "${BACKUP_INDEX}" ]]; then
      echo "Le schéma peut être partiellement converti." >&2
      echo "Restaurer la sauvegarde créée juste avant cette étape." >&2
    fi
    exit 1
  fi
  echo
done

echo "==========================================================="
if [[ "${DRY_RUN}" == true ]]; then
  echo " Dry-run terminé. Rien n'a été modifié."
else
  echo " Les cinq migrations ont été appliquées."
  echo
  echo " Prochaine étape : les données de démonstration"
  echo "   psql \"\$DATABASE_URL\" -v ON_ERROR_STOP=1 -f supabase/seed.sql"
  echo
  echo " Puis les contrôles post-application :"
  echo "   docs/consolidation/guide-application-migrations.md §5"
fi
echo "==========================================================="
