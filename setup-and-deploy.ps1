# HomeGymConfig - Automated Setup and Deployment Script
# Run this AFTER Git is installed

Write-Host "`n=== HomeGymConfig Setup & Deployment ===" -ForegroundColor Green
Write-Host ""

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Git first, then restart PowerShell and run this script again." -ForegroundColor Yellow
    exit 1
}

# Navigate to project directory
Set-Location $PSScriptRoot

Write-Host "`nStep 1: Initializing Git repository..." -ForegroundColor Cyan
if (Test-Path .git) {
    Write-Host "  Git repository already exists" -ForegroundColor Gray
} else {
    git init
    Write-Host "  ✓ Git repository initialized" -ForegroundColor Green
}

Write-Host "`nStep 2: Configuring Git (if needed)..." -ForegroundColor Cyan
$userName = git config --global user.name
$userEmail = git config --global user.email

if (-not $userName) {
    Write-Host "  Git user name not set. Please enter your name:" -ForegroundColor Yellow
    $name = Read-Host "  Your name"
    git config --global user.name $name
    Write-Host "  ✓ User name set" -ForegroundColor Green
} else {
    Write-Host "  User name: $userName" -ForegroundColor Gray
}

if (-not $userEmail) {
    Write-Host "  Git user email not set. Please enter your email:" -ForegroundColor Yellow
    $email = Read-Host "  Your email"
    git config --global user.email $email
    Write-Host "  ✓ User email set" -ForegroundColor Green
} else {
    Write-Host "  User email: $userEmail" -ForegroundColor Gray
}

Write-Host "`nStep 3: Adding all files..." -ForegroundColor Cyan
git add .
Write-Host "  ✓ Files added" -ForegroundColor Green

Write-Host "`nStep 4: Creating initial commit..." -ForegroundColor Cyan
git commit -m "Initial commit: HomeGymConfig MVP"
Write-Host "  ✓ Initial commit created" -ForegroundColor Green

Write-Host "`nStep 5: Setting up main branch..." -ForegroundColor Cyan
git branch -M main
Write-Host "  ✓ Branch set to 'main'" -ForegroundColor Green

Write-Host "`n=== Next Steps ===" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Create a GitHub repository:" -ForegroundColor Cyan
Write-Host "   - Go to: https://github.com/new" -ForegroundColor White
Write-Host "   - Name it: homegymconfig" -ForegroundColor White
Write-Host "   - Make it PUBLIC (for free Vercel deployment)" -ForegroundColor White
Write-Host "   - DO NOT initialize with README, .gitignore, or license" -ForegroundColor Yellow
Write-Host ""
Write-Host "2. After creating the repo, GitHub will show you commands." -ForegroundColor Cyan
Write-Host "   Run these commands (replace YOUR_USERNAME):" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/homegymconfig.git" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Deploy to Vercel:" -ForegroundColor Cyan
Write-Host "   - Go to: https://vercel.com" -ForegroundColor White
Write-Host "   - Sign up with GitHub" -ForegroundColor White
Write-Host "   - Click 'Add New Project'" -ForegroundColor White
Write-Host "   - Import your 'homegymconfig' repository" -ForegroundColor White
Write-Host "   - Click 'Deploy' (auto-detects Next.js)" -ForegroundColor White
Write-Host "   - Wait 2-3 minutes" -ForegroundColor White
Write-Host "   - Your site will be live!" -ForegroundColor Green
Write-Host ""
Write-Host "Or tell me when you've created the GitHub repo and I'll help you push!" -ForegroundColor Cyan
Write-Host ""

