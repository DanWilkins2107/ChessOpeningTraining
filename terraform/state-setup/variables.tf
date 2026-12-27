variable "cloudflare_api_token" {
  description = "The temporary Cloudflare token. See README.md for its permissions."
  type        = string
  sensitive   = true
  ephemeral   = true # Never written to state.
}

variable "cloudflare_account_id" {
  description = "The Cloudflare account ID."
  type        = string
  sensitive   = true

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.cloudflare_account_id))
    error_message = "The account ID is 32 characters, using only 0-9 and a-f."
  }
}
