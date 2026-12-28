# Terraform

Settings for outside services, kept as code. Nothing is managed here yet.

- State lives in a private Cloudflare R2 bucket, `chess-terraform-state`, made by [`state-setup`](state-setup/README.md). It can hold secrets, so never commit it.
- CI checks formatting and validity on PRs, and comments the plan. Fork PRs get no plan, as they can't use our secrets.
- The repo is public, so plans are too: mark secret values `sensitive`.
- To connect, run Terraform through `./terraform-with-r2.sh`, such as `./terraform-with-r2.sh plan`. It needs `CLOUDFLARE_ACCOUNT_ID`, `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY`, named the same as our GitHub secrets. Keep the account ID out of the repo.

## Recovering

- **Stuck lock:** check nothing is running, then `./terraform-with-r2.sh force-unlock <lock ID>`.
- **Lost state:** R2 keeps no old versions. Don't apply, as it would create everything again. `./terraform-with-r2.sh import` each resource, then check `./terraform-with-r2.sh plan`.
