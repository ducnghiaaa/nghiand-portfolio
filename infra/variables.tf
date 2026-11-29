variable "region" {
  description = "Region for the S3 bucket"
  type        = string
  default     = "ap-southeast-1"
}

variable "account_id" {
  description = "AWS account that owns the hosted zone; Terraform refuses any other"
  type        = string
}

variable "domain_name" {
  description = "Route 53 hosted zone name, e.g. example.com"
  type        = string
}

variable "subdomain" {
  description = "Subdomain for the site, e.g. portfolio -> portfolio.example.com"
  type        = string
  default     = "portfolio"
}

variable "github_repo" {
  description = "GitHub repo allowed to deploy, owner/name"
  type        = string
  default     = "ducnghiaaa/nghiand-portfolio"
}

variable "github_owner_id" {
  description = "Numeric GitHub owner ID (immutable OIDC subject)"
  type        = string
}

variable "github_repo_id" {
  description = "Numeric GitHub repo ID (immutable OIDC subject)"
  type        = string
}

variable "price_class" {
  description = "CloudFront price class (PriceClass_200 includes Asia)"
  type        = string
  default     = "PriceClass_200"
}
