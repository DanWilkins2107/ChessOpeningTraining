# One off setup

Run from a PC, to make what the main setup needs: its state bucket and keys, its Cloudflare tokens, and their GitHub secrets.

**Run it before?** Use the same checkout. If you used the old folder, move `terraform/state-setup/terraform.tfstate` into `terraform/one-off-setup/` first. Stop if the state file is missing or both folders have one. Without the original state, Terraform would try to make everything again.

1. Turn on R2 in the Cloudflare dashboard.
2. Install Terraform 1.17.3, and run `gh auth login` as a repo admin.
3. Create two short-lived Cloudflare tokens:
   - **Account token:** go to Manage account → Account API tokens. Create a token for the entire account with **Account API Tokens: Edit** and **Workers R2 Storage: Edit**.
   - **User token:** go to My Profile → API Tokens. Use the **Create Additional Tokens** template as it is, with only **API Tokens: Edit**.
4. In your main checkout, not a worktree, run this. It asks for the account ID, both tokens, and the email the dev site's login lets in.

   ```
   cd terraform/one-off-setup
   terraform init
   terraform apply
   ```

   If you've run it before, say no if the plan replaces or destroys anything.

5. **Delete both tokens**, as they can create others. Check these are still active:
   - Account API tokens: `terraform-plan` and `terraform-apply`
   - Your profile's API tokens: `terraform-cloudflare-plan` and `terraform-cloudflare-apply`
6. Keep `terraform.tfstate`, and keep it private: it holds the keys, tokens and email in plain text.
