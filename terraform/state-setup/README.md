# State bucket setup

Run once, from a PC. Makes what the main Terraform setup needs before it can run:

- a private R2 bucket, `chess-terraform-state`
- two R2 keys limited to that bucket: `terraform-plan` (read-only) and `terraform-apply` (read and write)
- a `terraform` GitHub environment that only `main` can use
- five GitHub secrets, holding the account ID and both keys

## Before you start

- Turn on R2 in the Cloudflare dashboard.
- Install Terraform 1.17.3, and sign in to the GitHub CLI (`gh auth login`) as a repo admin.
- In Cloudflare, go to Manage account → Account API tokens and create a token for the entire account, with the shortest expiry. Give it two permissions: **Account API Tokens: Edit** and **Workers R2 Storage: Edit**.

## Run it

Use your main checkout, not a worktree, as the state file is lost if the folder is deleted.

```
cd terraform/state-setup
terraform init
terraform apply
```

It asks for the account ID and the token, and hides both as you type. Expect 10 resources to add.

## Afterwards

1. **Delete the temporary token.** It can create other tokens.
2. Check `terraform-plan` and `terraform-apply` are still active under Account API tokens. They belong to the account, so deleting the temporary token shouldn't affect them.
3. Keep `terraform.tfstate` private: it holds both keys in plain text. Git ignores it. Without it, Terraform can't change or replace what it made here.

To change anything later, make a new temporary token and apply again.
