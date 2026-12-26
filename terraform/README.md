# Terraform

Settings for outside services, kept as code. Nothing is managed here yet.

- State lives in a private Cloudflare R2 bucket, `chess-terraform-state`, made by hand. It can hold secrets, so never commit it.
- CI checks formatting and validity on PRs, without connecting to R2.
- To connect, Terraform needs these `AWS_` names, though the values are Cloudflare's. Workflows set them from our GitHub secrets, on the steps that connect:
  - `AWS_ACCESS_KEY_ID`: `R2_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`: `R2_SECRET_ACCESS_KEY`
  - `AWS_ENDPOINT_URL_S3`: `https://<CLOUDFLARE_ACCOUNT_ID>.r2.cloudflarestorage.com`. Keep the account ID out of the repo.

## Recovering

- **Stuck lock:** check nothing is running, then `terraform force-unlock <lock ID>`.
- **Lost state:** R2 keeps no old versions. Don't apply, as it would create everything again. `terraform import` each resource, then check `terraform plan`.
