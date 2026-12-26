# Terraform

Settings for outside services, kept as code. Nothing is managed here yet.

- State lives in a private Cloudflare R2 bucket, `chess-terraform-state`, made by hand. It can hold secrets, so never commit it.
- CI checks formatting and validity on PRs, without connecting to R2.
- To connect, set `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` to the R2 key, and `AWS_ENDPOINT_URL_S3` to `https://<account ID>.r2.cloudflarestorage.com`. Keep the account ID out of the repo.

## Recovering

- **Stuck lock:** check nothing is running, then `terraform force-unlock <lock ID>`.
- **Lost state:** R2 keeps no old versions. Don't apply, as it would create everything again. `terraform import` each resource, then check `terraform plan`.
