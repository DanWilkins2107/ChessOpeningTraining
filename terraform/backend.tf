terraform {
  # Cloudflare R2, through its S3-compatible API. The address holds the
  # account ID, so terraform-with-r2.sh builds it from CLOUDFLARE_ACCOUNT_ID instead.
  backend "s3" {
    bucket       = "chess-terraform-state"
    key          = "terraform.tfstate"
    region       = "auto"
    use_lockfile = true

    # R2 isn't AWS: turn off the AWS-only checks.
    use_path_style              = true
    skip_credentials_validation = true
    skip_metadata_api_check     = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_s3_checksum            = true
  }
}
