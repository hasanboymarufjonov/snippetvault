# SnippetVault

A lightweight clipboard manager for Linux that lives in your system tray. Built with Tauri 2.0, React, TypeScript, and Tailwind CSS.

## Features

- 📋 Automatic clipboard monitoring (1-second polling)
- 🔍 Search through clipboard history
- 📝 Store up to 50 recent snippets
- 🗑️ Delete individual snippets
- 📌 Copy snippets with one click
- 💾 Persistent storage (survives restarts)
- 🎨 Dark mode UI with Spotlight-style design
- 🔒 No duplicates - smart deduplication

## Development

### Prerequisites

Install system dependencies:
```bash
./setup-ubuntu.sh
```

Or manually:
```bash
sudo apt-get install -y \
    build-essential pkg-config \
    libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev \
    libssl-dev libgtk-3-dev libglib2.0-dev \
    libgdk-pixbuf2.0-dev libpango1.0-dev libcairo2-dev \
    libayatana-appindicator3-dev librsvg2-dev
```

### Run Development Server

```bash
# Install dependencies
npm install

# Run in development mode
npm run tauri dev
```

## Building for Production

See [BUILD.md](./BUILD.md) for detailed build and distribution instructions.

Quick build:
```bash
npm run tauri build
```

Output will be in `src-tauri/target/release/bundle/`

## Installation (for End Users)

### Linux (.deb package)
```bash
sudo dpkg -i snippetvault_0.1.0_amd64.deb
sudo apt-get install -f
```

### Linux (AppImage)
```bash
chmod +x snippetvault_0.1.0_amd64.AppImage
./snippetvault_0.1.0_amd64.AppImage
```

### System Tray Setup

On GNOME, enable the AppIndicator extension:
```bash
sudo apt-get install gnome-shell-extension-appindicator
gnome-extensions enable ubuntu-appindicators@ubuntu.com
# Restart GNOME Shell (Alt+F2, type 'r', Enter)
```

## Usage

1. Click the tray icon to show/hide the window
2. Copy text - it automatically appears in the list
3. Click any snippet to copy it again
4. Use the search bar to filter snippets
5. Click the trash icon to delete snippets
6. Use the drag handle (grip icon) to move the window

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Rust + Tauri 2.0
- **Icons**: Lucide React
- **Plugins**: 
  - Clipboard Manager
  - Window State
  - Opener

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.
