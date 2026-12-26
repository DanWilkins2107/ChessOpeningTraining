# Terraform

Settings for outside services, kept as code. Nothing is managed here yet.

## How it fits together

- `versions.tf` pins Terraform. Providers get pinned there too, and
  `.terraform.lock.hcl` is committed once there is one.
- `backend.tf` keeps the state (Terraform's record of what it created) in a
  private Cloudflare R2 bucket, `chess-terraform-state`. The bucket is made by
  hand, as Terraform can't store state in a bucket it hasn't made yet.
- A run that could change the state locks it first, so two can't clash.
- State can hold secrets. Never commit it or paste it anywhere.
- CI checks formatting and validity on PRs, without connecting to R2.

## Checking a change

No keys needed:

```bash
cd terraform
terraform fmt -recursive
terraform init -backend=false
terraform validate
```

## Connecting to the state

The account ID stays out of the repo, so the address is an environment variable:

```bash
export AWS_ENDPOINT_URL_S3="https://<account ID>.r2.cloudflarestorage.com"
export AWS_ACCESS_KEY_ID="<R2 access key ID>"
export AWS_SECRET_ACCESS_KEY="<R2 secret access key>"
terraform init
```

In GitHub the account ID is the `CLOUDFLARE_ACCOUNT_ID` secret. A read-only key
can't take the lock, so plan with `-lock=false`.

## Recovering

- **Stuck lock** (a run was killed): check nothing is still running, then
  `terraform force-unlock <lock ID>`. The error message gives the ID.
- **Lost or broken state:** R2 keeps no old versions, so there's nothing to roll
  back to. The real resources are untouched, but Terraform no longer knows about
  them, and applying would try to create them again. Instead:
  1. If a broken `terraform.tfstate` is still in the bucket, download a copy, then
     delete it from the bucket.
  2. Run `terraform init`, then `terraform import <address> <id>` for each resource
     in the `.tf` files. Each provider's docs give the ID format.
  3. Run `terraform plan`. Apply only once it shows nothing being created or
     destroyed that you don't expect.
