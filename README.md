# Arknet Browser

A modern, sleek web browser built with Electron featuring Claude.ai in a sidebar for instant AI assistance while browsing.

## Features

- 🌐 Full-featured web browser with navigation controls
- 🤖 Integrated Claude.ai sidebar for AI assistance
- 🎨 Smooth, macOS-like interface with glassmorphism design
- 🔒 Secure with context isolation and preload scripts
- ⚡ Fast and responsive

## Screenshots

The browser features:
- macOS-style traffic light window controls
- Back, forward, and reload navigation buttons
- Smart URL bar with search integration
- Toggle sidebar to access Claude.ai instantly
- Dark theme with smooth animations

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/Arknet.git
   cd Arknet
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Running in Development

```bash
npm start
```

This will launch the Arknet Browser in development mode.

### Building for macOS

To build a distributable .app for macOS:

```bash
npm run build
```

This will create a `.dmg` and `.zip` file in the `dist` folder.

The built application will support both Intel (x64) and Apple Silicon (arm64) Macs.

### Other Build Options

- Build DMG only: `npm run build:dmg`
- Build PKG installer: `npm run build:pkg`

## Project Structure

```
Arknet/
├── main.js           # Main Electron process
├── preload.js        # Preload script for security
├── renderer.js       # Renderer process (UI logic)
├── index.html        # Main HTML structure
├── styles.css        # Styling and animations
├── package.json      # Project configuration
└── README.md         # This file
```

## How It Works

### Main Process (main.js)
- Creates and manages the browser window
- Handles window controls (minimize, maximize, close)
- Configures security settings

### Renderer Process (renderer.js)
- Manages navigation (back, forward, reload)
- Handles URL bar and navigation
- Controls sidebar visibility
- Updates UI based on browser state

### Preload Script (preload.js)
- Safely exposes IPC methods to renderer
- Maintains security with context isolation

### UI Components
- **Custom Title Bar**: macOS-style window controls
- **Navigation Bar**: Browser controls and URL bar
- **Browser View**: Main webview for browsing
- **Sidebar**: Integrated Claude.ai for assistance

## Features Explained

### Navigation
- **Back/Forward**: Navigate through browsing history
- **Reload**: Refresh the current page
- **URL Bar**: Enter URLs or search queries (uses Google search)
- Buttons auto-disable when not applicable

### Claude.ai Sidebar
- Toggle sidebar with the button in the navigation bar
- Sidebar slides in smoothly from the right
- Full access to Claude.ai while browsing
- Resizable and can be closed anytime

### Window Controls
- macOS-style traffic light buttons (red, yellow, green)
- Close, minimize, and maximize functionality
- Frameless window with custom controls

## Customization

### Changing the Sidebar Width
Edit `styles.css`, line with `.sidebar`:
```css
.sidebar {
  width: 420px; /* Change this value */
}
```

### Changing Default Homepage
Edit `index.html`, the webview src:
```html
<webview id="browser-view" src="https://www.google.com" allowpopups></webview>
```

### Enabling Developer Tools
Uncomment in `main.js`:
```javascript
mainWindow.webContents.openDevTools();
```

## Security

- Context isolation enabled
- Node integration disabled
- Preload script for safe IPC communication
- Webview tags sandboxed

## Troubleshooting

### Dependencies won't install
If you get network errors when running `npm install`, try:
```bash
npm install --legacy-peer-deps
```

### App won't build
Make sure you have:
- Latest Node.js version
- Xcode Command Line Tools (macOS): `xcode-select --install`

### Sidebar not showing Claude.ai
Make sure you have an active internet connection. The sidebar loads claude.ai from the web.

## License

See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Electron
