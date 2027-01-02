resource "cloudflare_r2_bucket" "state" {
  account_id = var.cloudflare_account_id
  name       = "chess-terraform-state"
}

# The permissions that can be limited to a single bucket.
data "cloudflare_account_api_token_permission_groups_list" "bucket" {
  account_id = var.cloudflare_account_id
  scope      = "com.cloudflare.edge.r2.bucket"
}

locals {
  bucket_permission_ids = {
    for group in data.cloudflare_account_api_token_permission_groups_list.bucket.result : group.name => group.id
  }

  key_permissions = {
    terraform-plan  = "Workers R2 Storage Bucket Item Read"
    terraform-apply = "Workers R2 Storage Bucket Item Write"
  }

  # R2 takes a token's ID as the access key ID, and the SHA-256 of its value as
  # the secret: https://developers.cloudflare.com/r2/api/tokens/
  r2_keys = {
    for name, token in cloudflare_account_token.r2 : name => {
      id     = token.id
      secret = sha256(token.value)
    }
  }
}

# Owned by the account, so they don't depend on the token that made them.
resource "cloudflare_account_token" "r2" {
  for_each = local.key_permissions

  account_id = var.cloudflare_account_id
  name       = each.key

  policies = [{
    effect            = "allow"
    permission_groups = [{ id = local.bucket_permission_ids[each.value] }]
    resources = jsonencode({
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.state.name}" = "*"
    })
  }]
}
