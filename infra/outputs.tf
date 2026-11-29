output "site_url" {
  value = "https://${local.fqdn}"
}

output "bucket_name" {
  value = aws_s3_bucket.site.bucket
}

output "distribution_id" {
  value = aws_cloudfront_distribution.site.id
}

output "deploy_role_arn" {
  value = aws_iam_role.deploy.arn
}

# Chạy các lệnh này để gắn biến cho GitHub Actions
output "gh_variable_commands" {
  value = <<-EOT
    gh variable set AWS_REGION -R ${var.github_repo} --body "${var.region}"
    gh variable set AWS_ROLE_ARN -R ${var.github_repo} --body "${aws_iam_role.deploy.arn}"
    gh variable set S3_BUCKET -R ${var.github_repo} --body "${aws_s3_bucket.site.bucket}"
    gh variable set CLOUDFRONT_DISTRIBUTION_ID -R ${var.github_repo} --body "${aws_cloudfront_distribution.site.id}"
  EOT
}
