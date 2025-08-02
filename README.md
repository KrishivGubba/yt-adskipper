# Ad Skipper Extension

A Chrome extension that automatically speeds up and skips YouTube ads.

## What it does

- Detects YouTube video ads
- Speeds up ads to 3x playback rate
- Automatically clicks skip buttons when available
- Works on all YouTube video pages

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked" and select this folder
4. The extension will appear in your toolbar

## How it works

The extension runs a content script on YouTube pages that:
- Monitors for ad elements every second
- Speeds up video playback during ads
- Clicks skip buttons when they appear
- Restores normal playback speed when ads end

## Files

- `manifest.json` - Extension configuration
- `content.js` - Ad detection and skipping logic
- `background.js` - Background service worker
- `popup.html/css` - Simple popup interface

That's it - no complex settings, just install and it works automatically. 