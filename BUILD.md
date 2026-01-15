# Building SnippetVault for Production

## Prerequisites

Make sure you have all dependencies installed:

```bash
# Install system dependencies (Ubuntu/Debian)
sudo apt-get install -y \
    build-essential \
    pkg-config \
    libwebkit2gtk-4.1-dev \
    libjavascriptcoregtk-4.1-dev \
    libssl-dev \
    libgtk-3-dev \
    libglib2.0-dev \
    libgdk-pixbuf2.0-dev \
    libpango1.0-dev \
    libcairo2-dev \
    libayatana-appindicator3-dev \
    librsvg2-dev \
    libappindicator3-dev

# IMPORTANT: Make sure libayatana-appindicator3-dev is installed
# This is required for the build process to detect the tray library

# Install Rust (if not already installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env

# Install Node.js dependencies
npm install
```

## Building the App

### 1. Build for Production

```bash
npm run tauri build
```

This will:
- Compile the React frontend
- Build the Rust backend
- Create distributable packages in `src-tauri/target/release/bundle/`

### 2. Output Locations

After building, you'll find:

**Linux:**
- `.deb` package: `src-tauri/target/release/bundle/deb/snippetvault_0.1.0_amd64.deb`
- AppImage: `src-tauri/target/release/bundle/appimage/snippetvault_0.1.0_amd64.AppImage`

**macOS:**
- `.dmg`: `src-tauri/target/release/bundle/dmg/`
- `.app`: `src-tauri/target/release/bundle/macos/`

**Windows:**
- `.msi`: `src-tauri/target/release/bundle/msi/`
- `.exe`: `src-tauri/target/release/bundle/nsis/`

## Distribution Methods

### Option 1: Direct Distribution

**For Linux (.deb package):**
```bash
# Install on user's system
sudo dpkg -i src-tauri/target/release/bundle/deb/snippetvault_0.1.0_amd64.deb

# Fix dependencies if needed
sudo apt-get install -f
```

**For Linux (AppImage):**
```bash
# Make executable
chmod +x src-tauri/target/release/bundle/appimage/snippetvault_0.1.0_amd64.AppImage

# Run directly (no installation needed)
./src-tauri/target/release/bundle/appimage/snippetvault_0.1.0_amd64.AppImage
```

### Option 2: GitHub Releases

1. Create a GitHub repository
2. Tag your release: `git tag v0.1.0`
3. Push tags: `git push --tags`
4. Create a GitHub Release and upload the built packages

### Option 3: Create a PPA (Personal Package Archive) for Ubuntu

1. Set up a Launchpad account
2. Create a PPA
3. Upload your `.deb` package
4. Users can install with:
   ```bash
   sudo add-apt-repository ppa:your-username/snippetvault
   sudo apt-get update
   sudo apt-get install snippetvault
   ```

### Option 4: Flathub (Flatpak)

1. Create a Flatpak manifest
2. Submit to Flathub for review
3. Users can install from Flathub

## User Installation Instructions

### For End Users (Linux)

**Method 1: Using .deb package**
```bash
# Download the .deb file
wget https://your-domain.com/releases/snippetvault_0.1.0_amd64.deb

# Install
sudo dpkg -i snippetvault_0.1.0_amd64.deb
sudo apt-get install -f  # Fix dependencies if needed
```

**Method 2: Using AppImage**
```bash
# Download the AppImage
wget https://your-domain.com/releases/snippetvault_0.1.0_amd64.AppImage

# Make executable
chmod +x snippetvault_0.1.0_amd64.AppImage

# Run (no installation needed)
./snippetvault_0.1.0_amd64.AppImage
```

**Method 3: From PPA**
```bash
sudo add-apt-repository ppa:your-username/snippetvault
sudo apt-get update
sudo apt-get install snippetvault
```

## System Requirements for Users

Users need to have:
- Ubuntu 20.04+ or similar Linux distribution
- GNOME Shell with AppIndicator extension enabled
- Required system libraries (usually auto-installed with .deb package)

### Enabling System Tray (for users)

Users on GNOME need to enable the AppIndicator extension:

1. Install: `sudo apt-get install gnome-shell-extension-appindicator`
2. Enable via Extensions app or:
   ```bash
   gnome-extensions enable ubuntu-appindicators@ubuntu.com
   ```
3. Restart GNOME Shell (Alt+F2, type 'r', Enter)

## Building for Multiple Platforms

### Cross-compilation

Tauri supports cross-compilation, but it's easier to build on each platform:

- **Linux**: Build on Linux
- **macOS**: Build on macOS (or use GitHub Actions)
- **Windows**: Build on Windows (or use GitHub Actions)

### Using GitHub Actions

Create `.github/workflows/release.yml` to automatically build for all platforms on release.

## Updating Version

Before building a new release:

1. Update version in `package.json`
2. Update version in `src-tauri/Cargo.toml`
3. Update version in `src-tauri/tauri.conf.json`
4. Build: `npm run tauri build`

## Troubleshooting

### Build fails with "Can't detect any appindicator library"
**Solution:**
```bash
# Install the development package
sudo apt-get install -y libayatana-appindicator3-dev

# Set environment variable and rebuild
export TAURI_TRAY=ayatana
npm run tauri:build
```

Or use the build script:
```bash
./build-release.sh
```

### Build fails with missing dependencies
- Run the setup script: `./setup-ubuntu.sh`
- Or install dependencies manually (see Prerequisites)
- **Make sure** `libayatana-appindicator3-dev` is installed (not just the runtime library)

### App doesn't show tray icon
- User needs AppIndicator extension enabled (see above)

### Window doesn't appear
- Check if window is hidden (click tray icon)
- Check terminal for errors

## Additional Resources

- [Tauri Documentation](https://tauri.app/)
- [Tauri Building Guide](https://tauri.app/v1/guides/building/)
- [Tauri Distribution](https://tauri.app/v1/guides/distribution/)
