# Hello World Chrome Extension

A simple Chrome extension that displays a "Hello World" popup with an interactive button.

## Features

- Clean, modern UI with gradient background
- Interactive button with click counter
- Persistent storage of click count
- Smooth animations and hover effects
- Content script that runs on all web pages
- Background script for extension lifecycle management
- Page visit tracking and statistics
- Welcome notification on installation

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked" and select this directory
4. The extension should now appear in your extensions list

## Usage

1. Click the extension icon in your Chrome toolbar
2. You'll see a popup with "Hello World!" message
3. Click the button to increment the counter
4. The click count is saved and persists between sessions

## Files Structure

```
ad-skipper/
├── manifest.json      # Extension configuration
├── popup.html        # Popup interface
├── popup.css         # Styling
├── popup.js          # Interactive functionality
├── content.js        # Content script (runs on web pages)
├── background.js     # Background script (service worker)
├── icons/            # Extension icons (placeholder)
└── README.md         # This file
```

## Development

To modify the extension:

1. Edit the files as needed
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. The changes will be applied immediately

## Note

The extension currently uses placeholder icons. You can replace the icon files in the `icons/` directory with your own 16x16, 48x48, and 128x128 pixel PNG images.

## Permissions

This extension requires the following permissions:
- `storage`: To save the click counter and statistics between sessions
- `notifications`: To show welcome notification on installation
- `tabs`: To track page visits and access tab information 