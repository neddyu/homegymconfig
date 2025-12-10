# Manual Steps to Push and Deploy

## Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `homegymconfig`
3. Description: `Build your perfect home gym in 30 seconds`
4. Visibility: **PUBLIC** (required for free Vercel)
5. **DO NOT** check: Add README, .gitignore, or license
6. Click "Create repository"

## Step 2: Push to GitHub

After creating the repo, GitHub will show you commands. Run these in PowerShell:

```powershell
cd C:\Users\neduk\Documents\Marg\homegymconfig

# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/homegymconfig.git

git push -u origin main
```

If it asks for authentication:
- Use a Personal Access Token (not your password)
- Or use GitHub Desktop app

## Step 3: Deploy to Vercel

1. Go to: https://vercel.com
2. Sign up with GitHub (free)
3. Click "Add New Project"
4. Import your `homegymconfig` repository
5. Vercel auto-detects Next.js - just click "Deploy"
6. Wait 2-3 minutes
7. Your site is live! You'll get: `https://homegymconfig.vercel.app`

## That's it!

Your site will be live and you can edit it anytime by pushing to GitHub.

