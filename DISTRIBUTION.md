# Distribution Guide for SnippetVault

## Quick Start for Building

```bash
# 1. Build the app
npm run tauri:build

# 2. Find your packages
ls -lh src-tauri/target/release/bundle/
```

## Distribution Options

### 1. Direct File Sharing

**Simplest method** - Share the built files directly:

- **Linux**: Share the `.deb` or `.AppImage` file
- **macOS**: Share the `.dmg` file  
- **Windows**: Share the `.msi` or `.exe` file

Users download and install manually.

### 2. GitHub Releases (Recommended)

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial release"
   git remote add origin https://github.com/yourusername/snippetvault.git
   git push -u origin main
   ```

2. **Create a release**
   - Go to your GitHub repo
   - Click "Releases" → "Create a new release"
   - Tag: `v0.1.0`
   - Upload built packages from `src-tauri/target/release/bundle/`

3. **Users install from GitHub**
   - Download from Releases page
   - Install according to their OS

### 3. Create an Installer Script

Create `install.sh` for easy installation:

```bash
#!/bin/bash
# SnippetVault Installer

echo "Installing SnippetVault..."

# Download latest release
VERSION="0.1.0"
ARCH="amd64"

# Detect OS
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Download .deb
    wget https://github.com/yourusername/snippetvault/releases/download/v${VERSION}/snippetvault_${VERSION}_${ARCH}.deb
    sudo dpkg -i snippetvault_${VERSION}_${ARCH}.deb
    sudo apt-get install -f
    echo "SnippetVault installed successfully!"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    echo "macOS installation not yet available"
else
    echo "Unsupported OS"
fi
```

### 4. Package Manager Distribution

#### For Ubuntu/Debian (.deb)

The `.deb` package is automatically created. Users can:
```bash
sudo dpkg -i snippetvault_0.1.0_amd64.deb
```

#### For AppImage

No installation needed - users just run:
```bash
chmod +x snippetvault_0.1.0_amd64.AppImage
./snippetvault_0.1.0_amd64.AppImage
```

### 5. Create a Website/Download Page

Create a simple website with:
- Download links for each platform
- Installation instructions
- Screenshots
- System requirements

## User Installation Instructions

Create a simple `INSTALL.md` for users:

```markdown
# Installing SnippetVault

## Linux

### Option 1: .deb Package (Recommended)
1. Download `snippetvault_0.1.0_amd64.deb`
2. Install: `sudo dpkg -i snippetvault_0.1.0_amd64.deb`
3. Fix dependencies: `sudo apt-get install -f`

### Option 2: AppImage
1. Download `snippetvault_0.1.0_amd64.AppImage`
2. Make executable: `chmod +x snippetvault_0.1.0_amd64.AppImage`
3. Run: `./snippetvault_0.1.0_amd64.AppImage`

## System Requirements

- Ubuntu 20.04+ or similar Linux distribution
- GNOME Shell with AppIndicator extension
- 50MB disk space

## First Run

1. Enable AppIndicator extension (if on GNOME):
   ```bash
   sudo apt-get install gnome-shell-extension-appindicator
   gnome-extensions enable ubuntu-appindicators@ubuntu.com
   ```
2. Restart GNOME Shell (Alt+F2, type 'r', Enter)
3. Launch SnippetVault from applications menu
4. Look for the tray icon in the system tray
```

## Automated Releases with GitHub Actions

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
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
      - name: Install dependencies (Ubuntu)
        if: matrix.platform == 'ubuntu-latest'
        run: |
          sudo apt-get update
          sudo apt-get install -y libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev
          # ... other deps
      - name: Install frontend dependencies
        run: npm install
      - name: Build the app
        run: npm run tauri:build
      - name: Upload artifacts
        uses: actions/upload-artifact@v3
        with:
          name: ${{ matrix.platform }}
          path: src-tauri/target/release/bundle/
```

## Version Management

Before each release:

1. Update version in:
   - `package.json`
   - `src-tauri/Cargo.toml`
   - `src-tauri/tauri.conf.json`

2. Commit and tag:
   ```bash
   git add .
   git commit -m "Release v0.1.0"
   git tag v0.1.0
   git push --tags
   ```

3. Build and distribute

## Checklist Before Distribution

- [ ] Version numbers updated
- [ ] App tested on target platforms
- [ ] Icons look good
- [ ] README updated
- [ ] Installation instructions clear
- [ ] System requirements documented
- [ ] License file included
- [ ] Changelog updated
