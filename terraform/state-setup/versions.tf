terraform {
  required_version = "1.17.3"

  # No backend: this makes the bucket the main setup keeps its state in, so its
  # own state stays on the PC that runs it.

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.30"
    }
    github = {
      source  = "integrations/github"
      version = "~> 6.13"
    }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_account_api_token
}

# Account tokens can't create user tokens, so these need a token of their own.
provider "cloudflare" {
  alias     = "user"
  api_token = var.cloudflare_user_api_token
}

# Signs in with the GitHub CLI's login.
provider "github" {
  owner = "DanWilkins2107"
}
