# Hybrid Setup: GitLab (Linux) + GitHub Actions (Windows/macOS)

This is the **recommended approach** to build for all platforms automatically and for free!

## How It Works

- **GitLab CI** → Builds Linux packages (`.deb`, `.rpm`)
- **GitHub Actions** → Builds Windows (`.msi`, `.exe`) and macOS (`.dmg`) packages
- **Push to both** → Both build automatically when you create a release tag

## Setup Instructions

### Step 1: GitLab (Already Set Up ✅)

Your GitLab CI is already configured for Linux builds. Just push tags and it will build!

### Step 2: GitHub (For Windows/macOS)

1. **Create GitHub repository:**
   - Go to https://github.com
   - Create new repository: `snippetvault`
   - Don't initialize with README

2. **Push to GitHub:**
   ```bash
   cd /home/snow/Desktop/snip
   
   # Add GitHub remote (if not already added)
   git remote add github https://github.com/YOUR_USERNAME/snippetvault.git
   
   # Push code
   git push github main
   ```

3. **GitHub Actions will automatically build** Windows and macOS when you push tags!

### Step 3: Create Release Tags

When ready to release:

```bash
# Update versions if needed, then:
git tag v0.1.0
git push gitlab main --tags  # Triggers Linux build
git push github main --tags  # Triggers Windows/macOS builds
```

## What Gets Built Where

### GitLab CI (Linux)
- ✅ `.deb` package (Ubuntu/Debian)
- ✅ `.rpm` package (Fedora/RHEL)
- Location: GitLab CI/CD → Artifacts

### GitHub Actions (Windows/macOS)
- ✅ `.msi` installer (Windows)
- ✅ `.exe` installer (Windows - NSIS)
- ✅ `.dmg` disk image (macOS)
- ✅ `.app` bundle (macOS)
- Location: GitHub Actions → Artifacts

## Downloading Built Packages

### From GitLab:
1. Go to your GitLab project
2. CI/CD → Pipelines
3. Click on completed pipeline
4. Download artifacts from `build-linux` job

### From GitHub:
1. Go to your GitHub project
2. Actions tab
3. Click on completed workflow
4. Download artifacts:
   - `windows-packages` (Windows installers)
   - `macos-packages` (macOS installers)

## Benefits of This Approach

✅ **Free** - Both GitLab and GitHub Actions are free for public repos  
✅ **Automatic** - Just push tags, everything builds  
✅ **All Platforms** - Linux, Windows, and macOS covered  
✅ **No Infrastructure** - No need for self-hosted runners  
✅ **Reliable** - Each platform uses the best available service  

## Alternative: Single Repository

If you prefer one repository:

### Option A: GitLab Only
- Linux: ✅ Automatic (GitLab CI)
- Windows: ❌ Need self-hosted Windows runner
- macOS: ❌ Need self-hosted macOS runner

### Option B: GitHub Only
- Linux: ✅ Automatic (GitHub Actions)
- Windows: ✅ Automatic (GitHub Actions)
- macOS: ✅ Automatic (GitHub Actions)

**Recommendation:** Use GitHub for all platforms if you want simplicity, or use the hybrid approach if you prefer GitLab.

## Quick Reference

**Build Linux:**
```bash
git tag v0.1.0
git push gitlab --tags
```

**Build Windows/macOS:**
```bash
git tag v0.1.0
git push github --tags
```

**Build All:**
```bash
git tag v0.1.0
git push gitlab --tags
git push github --tags
```

Both will build automatically! 🚀
