# Setting Up GitLab CI/CD for Cross-Platform Builds

This guide will help you set up automatic builds for Linux and Windows using GitLab CI/CD.

## Step 1: Create GitLab Repository

1. Go to [GitLab](https://gitlab.com) and sign in
2. Click "New project" → "Create blank project"
3. Name it: `snippetvault` (or any name you prefer)
4. Make it **Public** (for free CI/CD) or **Private**
5. **Don't** initialize with README (we already have files)
6. Click "Create project"

## Step 2: Push Your Code to GitLab

```bash
# Navigate to your project
cd /home/snow/Desktop/snip

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - SnippetVault v0.1.0"

# Add GitLab remote (replace YOUR_USERNAME with your GitLab username)
git remote add origin https://gitlab.com/YOUR_USERNAME/snippetvault.git

# Push to GitLab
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

## Step 4: GitLab CI Will Automatically Build

Once you push the tag:
1. Go to your GitLab project
2. Click "CI/CD" → "Pipelines"
3. You'll see the build running for Linux and Windows
4. Wait for builds to complete (10-20 minutes)

## Step 5: Download Built Packages

After builds complete:
1. Go to "CI/CD" → "Pipelines"
2. Click on the completed pipeline
3. Click on each job (build-linux, build-windows)
4. Download artifacts from the job page
5. Or go to "CI/CD" → "Artifacts browser"

## What Gets Built

- **Linux**: `SnippetVault_0.1.0_amd64.deb` and `.rpm`
- **Windows**: `SnippetVault_0.1.0_x64_en-US.msi` and `.exe`

## macOS Builds

**Important:** GitLab.com free tier doesn't include macOS runners.

### Option 1: Use GitHub Actions for macOS
- Keep GitLab for Linux/Windows
- Use GitHub Actions just for macOS builds
- Best of both worlds!

### Option 2: Self-Hosted macOS Runner
- Requires a Mac computer
- Set up GitLab Runner on Mac
- Configure in GitLab project settings

### Option 3: Cloud Mac Service
- Use services like MacStadium or MacInCloud
- Set up as self-hosted runner
- Costs money (~$50-100/month)

### Option 4: Skip macOS for Now
- Build Linux and Windows on GitLab
- Build macOS manually when needed
- Or use GitHub Actions just for macOS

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

3. GitLab CI automatically builds new release!

## Troubleshooting

### Builds fail on GitLab CI

**Check:**
- All dependencies are listed in `.gitlab-ci.yml`
- Version numbers are consistent
- No syntax errors in code

**View logs:**
- Go to CI/CD → Pipelines
- Click on the failed pipeline
- Click on the failed job
- Check the logs for errors

### Windows build fails

**Common issues:**
- Missing Visual Studio Build Tools
- Node.js version mismatch
- Rust toolchain issues

**Solution:** The Windows image should have everything, but you may need to adjust the `before_script` section.

### Linux build fails

**Common issues:**
- Missing system dependencies
- AppIndicator library not found

**Solution:** Make sure all packages are listed in the `apt-get install` command.

## GitLab CI/CD Features

- **Free CI/CD minutes**: 400 minutes/month on free tier
- **Artifacts**: Built packages stored for 30 days
- **Pipeline visualization**: See build progress
- **Job logs**: Debug build issues easily

## Recommended Setup

1. **Use GitLab for Linux/Windows** (automatic)
2. **Use GitHub Actions for macOS** (if needed)
3. **Or build macOS manually** when needed

This gives you the best coverage with minimal cost!
