#!/bin/bash
# Build script for SnippetVault with proper environment setup

echo "Building SnippetVault for production..."

# Check if dev package is installed
if ! dpkg -l | grep -q "libayatana-appindicator3-dev"; then
    echo "⚠️  Missing libayatana-appindicator3-dev"
    echo "Installing required package..."
    sudo apt-get install -y libayatana-appindicator3-dev
fi

# Set the tray library explicitly
export TAURI_TRAY=ayatana

# Make sure we're using the right cargo
source ~/.cargo/env

# Build
npm run tauri:build

echo ""
echo "Build complete! Check src-tauri/target/release/bundle/ for packages"
