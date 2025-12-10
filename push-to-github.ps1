# Script to push code to GitHub
# Run this AFTER you create the GitHub repository

param(
    [Parameter(Mandatory=$true)]
    [string]$GitHubUsername
)

Write-Host "`n=== Pushing to GitHub ===" -ForegroundColor Green
Write-Host ""

$repoUrl = "https://github.com/$GitHubUsername/homegymconfig.git"

Write-Host "Repository URL: $repoUrl" -ForegroundColor Cyan
Write-Host ""

# Check if remote already exists
$remoteExists = git remote -v | Select-String "origin"

if ($remoteExists) {
    Write-Host "Remote 'origin' already exists. Updating..." -ForegroundColor Yellow
    git remote set-url origin $repoUrl
} else {
    Write-Host "Adding remote 'origin'..." -ForegroundColor Cyan
    git remote add origin $repoUrl
}

Write-Host "Pushing code to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✓ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "`nYour code is now at: https://github.com/$GitHubUsername/homegymconfig" -ForegroundColor Cyan
    Write-Host "`nNext: Deploy to Vercel!" -ForegroundColor Yellow
} else {
    Write-Host "`n✗ Error pushing to GitHub" -ForegroundColor Red
    Write-Host "You may need to authenticate. Try:" -ForegroundColor Yellow
    Write-Host "  git push -u origin main" -ForegroundColor Gray
}

