#!/bin/bash
# Script to install GNOME system tray extension

echo "Installing GNOME system tray extension..."
echo ""

# Check if extension manager is installed
if ! command -v gnome-extensions &> /dev/null; then
    echo "Installing GNOME Extension Manager..."
    sudo apt-get update
    sudo apt-get install -y gnome-shell-extension-manager
fi

echo ""
echo "To install the system tray extension, you have two options:"
echo ""
echo "Option 1: Using Extension Manager (GUI - Recommended)"
echo "  1. Open 'Extensions' app (or install from Software Center)"
echo "  2. Search for 'AppIndicator' or 'TopIcons'"
echo "  3. Install 'AppIndicator and KStatusNotifierItem Support'"
echo ""
echo "Option 2: Using command line"
echo "  Run: gnome-extensions install appindicatorsupport@rgcjonas.gmail.com"
echo ""
echo "After installation:"
echo "  1. Open 'Extensions' app"
echo "  2. Enable 'AppIndicator and KStatusNotifierItem Support'"
echo "  3. Restart GNOME Shell (Alt+F2, type 'r', press Enter)"
echo "  4. Or log out and log back in"
echo ""
