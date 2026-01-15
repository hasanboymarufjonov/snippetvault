#!/bin/bash
# Setup script for SnippetVault on Ubuntu

echo "Installing Tauri dependencies for Ubuntu..."
echo ""
echo "This script requires sudo privileges."
echo ""

# Update package list
sudo apt-get update

# Install required system dependencies
# build-essential includes gcc, g++, make, and other essential build tools
sudo apt-get install -y \
    build-essential \
    pkg-config \
    libwebkit2gtk-4.1-dev \
    libjavascriptcoregtk-4.1-dev \
    curl \
    wget \
    libssl-dev \
    libgtk-3-dev \
    libglib2.0-dev \
    libgdk-pixbuf2.0-dev \
    libpango1.0-dev \
    libcairo2-dev \
    libayatana-appindicator3-dev \
    librsvg2-dev \
    libappindicator3-dev

echo ""
echo "Dependencies installed!"
echo ""
echo "To run the app, use:"
echo "  source ~/.cargo/env"
echo "  npm run tauri dev"
