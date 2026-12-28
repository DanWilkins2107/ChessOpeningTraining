#!/usr/bin/env bash
# Runs Terraform connected to its state in Cloudflare R2, e.g. ./terraform-with-r2.sh plan
# Terraform only reads the R2 key and address from AWS_ names, so map ours here.
set -euo pipefail

: "${CLOUDFLARE_ACCOUNT_ID:?}" "${R2_ACCESS_KEY_ID:?}" "${R2_SECRET_ACCESS_KEY:?}"

export AWS_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID"
export AWS_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY"
export AWS_ENDPOINT_URL_S3="https://$CLOUDFLARE_ACCOUNT_ID.r2.cloudflarestorage.com"

cd "$(dirname "$0")"
exec terraform "$@"
