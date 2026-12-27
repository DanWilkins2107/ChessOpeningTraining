# State bucket setup

Run once, from a PC, to make the main setup's state bucket, its keys and their GitHub secrets.

1. Turn on R2 in the Cloudflare dashboard.
2. Install Terraform 1.17.3, and run `gh auth login` as a repo admin.
3. In Cloudflare, go to Manage account → Account API tokens. Create a short-lived token for the entire account with **Account API Tokens: Edit** and **Workers R2 Storage: Edit**.
4. In your main checkout, not a worktree, run this. It asks for the account ID and the token.

   ```
   cd terraform/state-setup
   terraform init
   terraform apply
   ```

5. **Delete the token**, as it can create others. Check `terraform-plan` and `terraform-apply` are still active.
6. Keep `terraform.tfstate`, and keep it private: it holds both keys in plain text.
