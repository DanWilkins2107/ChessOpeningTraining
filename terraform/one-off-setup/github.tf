locals {
  repository = "ChessOpeningTraining"
}

# Repository secrets: any branch can read these, so they get the read-only keys.

resource "github_actions_secret" "account_id" {
  repository  = local.repository
  secret_name = "CLOUDFLARE_ACCOUNT_ID"
  value       = var.cloudflare_account_id
}

resource "github_actions_secret" "plan_key_id" {
  repository  = local.repository
  secret_name = "R2_ACCESS_KEY_ID"
  value       = local.r2_keys["terraform-plan"].id
}

resource "github_actions_secret" "plan_key_secret" {
  repository  = local.repository
  secret_name = "R2_SECRET_ACCESS_KEY"
  value       = local.r2_keys["terraform-plan"].secret
}

resource "github_actions_secret" "plan_cloudflare_token" {
  repository  = local.repository
  secret_name = "TERRAFORM_CLOUDFLARE_API_TOKEN"
  value       = cloudflare_api_token.terraform["terraform-cloudflare-plan"].value
}

resource "github_actions_secret" "dev_site_access_email" {
  repository  = local.repository
  secret_name = "DEV_SITE_ACCESS_EMAIL"
  value       = var.dev_site_access_email
}

# Environment secrets: only main can read these, so they get the write keys. The
# names match on purpose, so jobs in this environment use the write keys instead.

resource "github_repository_environment" "terraform" {
  repository  = local.repository
  environment = "terraform"

  deployment_branch_policy {
    protected_branches     = false
    custom_branch_policies = true
  }
}

resource "github_repository_environment_deployment_policy" "main" {
  repository     = local.repository
  environment    = github_repository_environment.terraform.environment
  branch_pattern = "main"
}

resource "github_actions_environment_secret" "apply_key_id" {
  repository  = local.repository
  environment = github_repository_environment.terraform.environment
  secret_name = "R2_ACCESS_KEY_ID"
  value       = local.r2_keys["terraform-apply"].id
}

resource "github_actions_environment_secret" "apply_key_secret" {
  repository  = local.repository
  environment = github_repository_environment.terraform.environment
  secret_name = "R2_SECRET_ACCESS_KEY"
  value       = local.r2_keys["terraform-apply"].secret
}

resource "github_actions_environment_secret" "apply_cloudflare_token" {
  repository  = local.repository
  environment = github_repository_environment.terraform.environment
  secret_name = "TERRAFORM_CLOUDFLARE_API_TOKEN"
  value       = cloudflare_api_token.terraform["terraform-cloudflare-apply"].value
}
