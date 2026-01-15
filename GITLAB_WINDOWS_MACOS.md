# Building Windows and macOS on GitLab

## The Problem

GitLab.com shared runners are **Linux-based** and cannot:
- Run Windows containers (Docker limitation)
- Run macOS (requires Apple hardware)

## Solutions

### Option 1: Use GitHub Actions for Windows/macOS (Recommended)

**Best approach:** Use GitLab for Linux, GitHub Actions for Windows/macOS.

1. **Keep GitLab CI** for Linux builds (already working)
2. **Add GitHub Actions** just for Windows and macOS
3. **Push to both** GitLab and GitHub (or use mirroring)

**GitHub Actions workflow** (`.github/workflows/release.yml`):
```yaml
name: Release Windows and macOS

on:
  push:
    tags:
      - 'v*'

jobs:
  build-windows:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - uses: dtolnay/rust-toolchain@stable
      - run: npm ci
      - run: npm run tauri:build
      - uses: actions/upload-artifact@v4
        with:
          name: windows
          path: src-tauri/target/release/bundle/

  build-macos:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - uses: dtolnay/rust-toolchain@stable
      - run: npm ci
      - run: npm run tauri:build
      - uses: actions/upload-artifact@v4
        with:
          name: macos
          path: src-tauri/target/release/bundle/
```

### Option 2: Self-Hosted Runners

#### Windows Runner Setup

1. **Get a Windows machine** (VM or physical)
2. **Install GitLab Runner:**
   ```powershell
   # Download GitLab Runner for Windows
   # From: https://docs.gitlab.com/runner/install/windows.html
   ```
3. **Register runner** in GitLab project settings
4. **Tag the runner** (e.g., `windows`)
5. **Uncomment Windows job** in `.gitlab-ci.yml`

#### macOS Runner Setup

1. **Get a Mac** (required - can't virtualize macOS on non-Apple hardware)
2. **Install GitLab Runner:**
   ```bash
   # On macOS
   brew install gitlab-runner
   ```
3. **Register runner** in GitLab project settings
4. **Tag the runner** (e.g., `macos`)
5. **Uncomment macOS job** in `.gitlab-ci.yml`

### Option 3: Cloud Services

#### For Windows:
- **GitLab.com Premium** (includes Windows runners) - $29/month
- **Self-hosted Windows VM** on cloud (Azure, AWS, etc.)

#### For macOS:
- **MacStadium** - Cloud Mac hosting (~$50-100/month)
- **MacInCloud** - Cloud Mac hosting (~$50-100/month)
- **GitHub Actions** (free for public repos) - **Recommended!**

### Option 4: Manual Building

Build Windows and macOS manually when needed:
- **Windows**: On a Windows PC or VM
- **macOS**: On a Mac

## Recommended Setup

**Hybrid Approach (Best):**

1. **GitLab CI** → Linux builds (automatic)
2. **GitHub Actions** → Windows + macOS builds (automatic)
3. **Push to both** repositories (or use GitLab → GitHub mirroring)

**Benefits:**
- ✅ Free (GitHub Actions free for public repos)
- ✅ Automatic builds for all platforms
- ✅ No self-hosted infrastructure needed
- ✅ Best of both worlds

## Quick Setup for Hybrid Approach

### 1. Keep GitLab for Linux
Your current `.gitlab-ci.yml` already builds Linux ✅

### 2. Add GitHub for Windows/macOS

Create `.github/workflows/release.yml` (I can create this for you)

### 3. Push to Both

```bash
# Add both remotes
git remote add gitlab https://gitlab.com/YOUR_USERNAME/snippetvault.git
git remote add github https://github.com/YOUR_USERNAME/snippetvault.git

# Push to both
git push gitlab main --tags
git push github main --tags
```

Both will build automatically!

## Current Status

✅ **Linux**: Working on GitLab  
❌ **Windows**: Needs Windows runner or GitHub Actions  
❌ **macOS**: Needs macOS runner or GitHub Actions  

**Next Step:** Set up GitHub Actions for Windows/macOS, or configure self-hosted runners.
