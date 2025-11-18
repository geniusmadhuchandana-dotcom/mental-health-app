# GitHub Pages Deployment Guide

## Quick Start (3 Simple Steps)

### Step 1: Create GitHub Account & Repository
1. Go to [github.com](https://github.com) and sign up (if you don't have an account)
2. Click the **+** icon (top right) → **New repository**
3. Repository settings:
   - **Name**: `mental-health-app` (or any name you prefer)
   - **Description**: "Interactive mental health and wellness activities"
   - **Public** ✓ (required for free GitHub Pages)
   - **DO NOT** initialize with README (we have files already)
4. Click **Create repository**

### Step 2: Push Your Code to GitHub
Open PowerShell in your project folder and run these commands:

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Mental health app with 28 activities"

# Add your GitHub repository (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/mental-health-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note**: Replace `YOUR-USERNAME` with your actual GitHub username!

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under **Source**:
   - Branch: Select **main**
   - Folder: Select **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes for deployment

🎉 **Your app will be live at**: `https://YOUR-USERNAME.github.io/mental-health-app/`

---

## First Time Using Git?

If you see "git is not recognized", install Git first:
1. Download from: https://git-scm.com/download/win
2. Run installer with default settings
3. Restart PowerShell
4. Try the commands again

---

## Authentication Required

When you push to GitHub, it will ask for credentials:

### Option A: Personal Access Token (Recommended)
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **Generate new token (classic)**
3. Give it a name (e.g., "Mental Health App")
4. Check **repo** (full control)
5. Click **Generate token**
6. **Copy the token** (you won't see it again!)
7. When pushing, use:
   - Username: your GitHub username
   - Password: paste the token

### Option B: GitHub Desktop (No Terminal)
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your GitHub account
3. Add existing repository (choose your project folder)
4. Commit and push using the GUI

---

## Updating Your App Later

After making changes to your code:

```powershell
git add .
git commit -m "Description of your changes"
git push
```

GitHub Pages will automatically update in 1-2 minutes!

---

## Troubleshooting

### Problem: "git is not recognized"
**Solution**: Install Git from https://git-scm.com/download/win

### Problem: Permission denied when pushing
**Solution**: Use a Personal Access Token instead of password (see above)

### Problem: 404 error on GitHub Pages URL
**Solution**: 
- Wait 2-3 minutes after enabling Pages
- Check that branch is set to "main" in Pages settings
- Verify index.html is in the root folder

### Problem: Files not loading (CSS, games)
**Solution**: All files are in the correct structure already - should work fine!

---

## Your App Features

✅ 28 interactive activities
✅ 12 games with tutorial systems
✅ Beautiful pastel design
✅ Sound therapy & breathing exercises
✅ 5-4-3-2-1 grounding technique
✅ Progressive muscle relaxation
✅ Journaling & emotion tracking

**Share the link with anyone, anywhere - completely free forever!** 🌈
