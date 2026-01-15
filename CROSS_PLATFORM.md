# Cross-Platform Building Guide

## Overview

Tauri apps can be built for Linux, macOS, and Windows. However, **you must build on each platform** (or use CI/CD like GitHub Actions).

## Building for Different Platforms

### Linux (Current Platform)

**Build .deb package (recommended):**
```bash
# In tauri.conf.json, set targets to ["deb"]
npm run tauri:build
```

**Output:** `src-tauri/target/release/bundle/deb/snippetvault_0.1.0_amd64.deb`

**Note:** AppImage builds can fail due to linuxdeploy issues. The .deb package is more reliable.

### macOS

**Requirements:**
- macOS computer (or macOS VM)
- Xcode Command Line Tools
- Rust installed

**Build:**
```bash
# On macOS
npm install
npm run tauri:build
```

**Output:** 
- `.dmg`: `src-tauri/target/release/bundle/dmg/`
- `.app`: `src-tauri/target/release/bundle/macos/`

**Distribution:**
- `.dmg` file for easy installation
- Can be code-signed and notarized for distribution outside App Store
- Or submit to Mac App Store

### Windows

**Requirements:**
- Windows computer (or Windows VM)
- Microsoft Visual Studio C++ Build Tools
- Rust installed

**Build:**
```bash
# On Windows
npm install
npm run tauri:build
```

**Output:**
- `.msi`: `src-tauri/target/release/bundle/msi/`
- `.exe` (NSIS): `src-tauri/target/release/bundle/nsis/`

**Distribution:**
- `.msi` installer (Windows Installer)
- `.exe` installer (NSIS - more customizable)

## Using GitHub Actions (Recommended)

The easiest way to build for all platforms is using GitHub Actions. This automatically builds for Linux, macOS, and Windows when you create a release.

### Setup GitHub Actions

Create `.github/workflows/release.yml`:

```yaml
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    strategy:
      matrix:
        include:
          - platform: 'ubuntu-latest'
            args: ''
          - platform: 'macos-latest'
            args: ''
          - platform: 'windows-latest'
            args: ''

    runs-on: ${{ matrix.platform }}
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Setup Rust
        uses: dtolnay/rust-toolchain@stable

      - name: Install dependencies (Ubuntu)
        if: matrix.platform == 'ubuntu-latest'
        run: |
          sudo apt-get update
          sudo apt-get install -y \
            libwebkit2gtk-4.1-dev \
            build-essential \
            curl \
            wget \
            libssl-dev \
            libgtk-3-dev \
            libayatana-appindicator3-dev \
            librsvg2-dev

      - name: Install dependencies (macOS)
        if: matrix.platform == 'macos-latest'
        run: |
          brew install create-dmg

      - name: Install dependencies (Windows)
        if: matrix.platform == 'windows-latest'
        run: |
          # Windows dependencies are handled by Tauri

      - name: Install frontend dependencies
        run: npm install

      - name: Build the app
        uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          TAURI_PRIVATE_KEY: ${{ secrets.TAURI_PRIVATE_KEY }}
          TAURI_KEY_PASSWORD: ${{ secrets.TAURI_KEY_PASSWORD }}
        with:
          projectPath: .
          tagName: ${{ github.ref_name }}
          releaseName: 'SnippetVault v__VERSION__'
          releaseBody: 'See the assets to download and install this version.'
          releaseDraft: true
          prerelease: false
```

### How to Use GitHub Actions

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for release"
   git push origin main
   ```

2. **Create a release tag:**
   ```bash
   git tag v0.1.0
   git push --tags
   ```

3. **GitHub Actions will automatically:**
   - Build for Linux, macOS, and Windows
   - Create release artifacts
   - Upload them to GitHub Releases

4. **Download from Releases:**
   - Go to your GitHub repo → Releases
   - Download the appropriate package for your OS

## Manual Cross-Platform Building

If you don't want to use GitHub Actions, you need to build on each platform:

### Option 1: Use Multiple Machines
- Build Linux version on Linux machine
- Build macOS version on Mac
- Build Windows version on Windows PC

### Option 2: Use Virtual Machines
- Linux: Your current setup
- macOS: macOS VM (requires macOS host or cloud Mac)
- Windows: Windows VM

### Option 3: Use Cloud Build Services
- **GitHub Actions** (free for public repos)
- **GitLab CI/CD**
- **CircleCI**
- **Travis CI**

## Platform-Specific Notes

### Linux
- **Best format:** `.deb` package (works on Ubuntu/Debian)
- **Alternative:** AppImage (portable, but can have issues)
- **Alternative:** Flatpak (requires manifest setup)

### macOS
- **Best format:** `.dmg` (disk image)
- **Code signing:** Required for distribution outside App Store
- **Notarization:** Required for Gatekeeper (Apple's security)

### Windows
- **Best format:** `.msi` (Windows Installer - standard)
- **Alternative:** `.exe` (NSIS installer - more customizable)
- **Code signing:** Recommended (prevents Windows Defender warnings)

## Updating tauri.conf.json for Different Targets

You can specify which formats to build:

```json
"bundle": {
  "active": true,
  "targets": ["deb"],           // Linux: only .deb
  "targets": ["dmg"],           // macOS: only .dmg
  "targets": ["msi"],           // Windows: only .msi
  "targets": ["deb", "appimage"], // Linux: both formats
  "targets": "all"              // Build all available formats
}
```

## Troubleshooting

### AppImage Build Fails
**Solution:** Use `.deb` instead (more reliable):
```json
"targets": ["deb"]
```

### macOS Build Requires Code Signing
**Solution:** For testing, you can skip signing. For distribution, you need:
- Apple Developer account ($99/year)
- Code signing certificates
- Notarization

### Windows Build Fails
**Solution:** Install Visual Studio Build Tools:
- Download from Microsoft
- Install "Desktop development with C++" workload

## Recommended Approach

**For open source projects:**
1. Use GitHub Actions (free, automatic)
2. Build for all platforms on every release
3. Users download from GitHub Releases

**For commercial projects:**
1. Use GitHub Actions for automated builds
2. Add code signing for macOS/Windows
3. Consider App Store distribution

## Next Steps

1. **Set up GitHub Actions** (easiest option)
2. **Test Linux build** (you're already doing this)
3. **Create release tags** to trigger builds
4. **Share GitHub Releases link** with users
