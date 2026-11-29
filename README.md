# nghiand-portfolio

Personal portfolio of Andrew Nguyen (Nguyễn Đức Nghĩa), Junior DevOps Engineer.

## Architecture

```
git push → GitHub Actions (OIDC) → S3 (private) → CloudFront (OAC + ACM) → Route 53
```

- **S3**: private bucket, public access blocked, readable only by this CloudFront distribution (Origin Access Control).
- **CloudFront**: HTTPS with an ACM certificate, HTTP/2 + HTTP/3, managed security headers.
- **Route 53**: A/AAAA alias records on a subdomain.
- **GitHub Actions**: assumes an IAM role through OIDC (no stored access keys), syncs `site/` and invalidates the cache.

Cost is about $0 on top of the existing Route 53 hosted zone ($0.50/month). CloudFront always-free tier: 1 TB transfer and 10M requests per month.

## Layout

```
site/     static site (index.html, 404.html, cv.pdf)
infra/    Terraform
.github/  deploy workflow
```

## Deploy infrastructure

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars   # fill in account, domain and GitHub IDs
terraform init
terraform plan
terraform apply
terraform output -raw gh_variable_commands      # run these once
```
