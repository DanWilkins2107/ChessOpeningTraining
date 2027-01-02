# The main setup's own Cloudflare access, to manage Access and Turnstile.

locals {
  token_permissions = {
    terraform-cloudflare-plan  = ["Access: Apps and Policies Read", "Turnstile Sites Read"]
    terraform-cloudflare-apply = ["Access: Apps and Policies Write", "Turnstile Sites Write"]
  }

  # Only the names we use, as Cloudflare doesn't promise every name is unique.
  account_permission_ids = {
    for group in data.cloudflare_api_token_permission_groups_list.account.result : group.name => group.id
    if contains(flatten(values(local.token_permissions)), group.name)
  }
}

# Limited to account permissions, as Access has zone ones with the same names.
data "cloudflare_api_token_permission_groups_list" "account" {
  provider = cloudflare.user
  scope    = "com.cloudflare.api.account"
}

# Owned by a user, as Turnstile doesn't support account tokens:
# https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#compatibility-matrix
resource "cloudflare_api_token" "terraform" {
  provider = cloudflare.user
  for_each = local.token_permissions

  name = each.key

  policies = [{
    effect            = "allow"
    permission_groups = [for permission_name in each.value : { id = local.account_permission_ids[permission_name] }]
    resources = jsonencode({
      "com.cloudflare.api.account.${var.cloudflare_account_id}" = "*"
    })
  }]
}
