# Setting Up GitHub Actions for Cross-Platform Builds

This guide will help you set up automatic builds for Linux, macOS, and Windows using GitHub Actions.

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it: `snippetvault` (or any name you prefer)
4. Make it **Public** (for free GitHub Actions) or **Private** (requires GitHub Pro)
5. **Don't** initialize with README (we already have files)
6. Click "Create repository"

## Step 2: Push Your Code to GitHub

```bash
# Navigate to your project
cd /home/snow/Desktop/snip

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - SnippetVault v0.1.0"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/snippetvault.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Create a Release Tag

When you're ready to build and release:

```bash
# Update version numbers first (if needed):
# - package.json
# - src-tauri/Cargo.toml  
# - src-tauri/tauri.conf.json

# Commit any changes
git add .
git commit -m "Prepare release v0.1.0"

# Create and push tag
git tag v0.1.0
git push origin main
git push --tags
```

## Step 4: GitHub Actions Will Automatically Build

Once you push the tag:
1. Go to your GitHub repository
2. Click "Actions" tab
3. You'll see the build running for all 3 platforms
4. Wait for builds to complete (10-20 minutes)

## Step 5: Download Built Packages

After builds complete:
1. Go to "Releases" in your GitHub repo
2. You'll see a new release with all packages:
   - **Linux**: `.deb` package
   - **macOS**: `.dmg` file
   - **Windows**: `.msi` installer
3. Download and share with users!

## What Gets Built

- **Linux**: `SnippetVault_0.1.0_amd64.deb`
- **macOS**: `SnippetVault_0.1.0_x64.dmg`
- **Windows**: `SnippetVault_0.1.0_x64_en-US.msi`

## Updating for New Releases

1. Update version numbers in:
   - `package.json`
   - `src-tauri/Cargo.toml`
   - `src-tauri/tauri.conf.json`

2. Commit and tag:
   ```bash
   git add .
   git commit -m "Release v0.2.0"
   git tag v0.2.0
   git push origin main --tags
   ```

3. GitHub Actions automatically builds new release!

## Troubleshooting

### Builds fail on GitHub Actions

**Check:**
- All dependencies are listed in the workflow file
- Version numbers are consistent
- No syntax errors in code

**View logs:**
- Go to Actions tab
- Click on the failed workflow
- Check the logs for errors

### Want to test before releasing?

Create a pre-release tag:
```bash
git tag v0.1.0-beta
git push --tags
```

This will create a "prerelease" on GitHub (you can mark it as draft in the workflow).

## Manual Alternative

If you prefer not to use GitHub Actions:

1. **macOS**: Build on a Mac or macOS VM
2. **Windows**: Build on Windows or Windows VM

But GitHub Actions is much easier! 🚀
