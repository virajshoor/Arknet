// Get DOM elements
const browserView = document.getElementById('browser-view');
const claudeView = document.getElementById('claude-view');
const urlInput = document.getElementById('url-input');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');
const reloadBtn = document.getElementById('reload-btn');
const goBtn = document.getElementById('go-btn');
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');
const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
const browserContainer = document.getElementById('browser-container');

// Window controls
const closeBtn = document.getElementById('close-btn');
const minimizeBtn = document.getElementById('minimize-btn');
const maximizeBtn = document.getElementById('maximize-btn');

// Sidebar state
let sidebarVisible = true;

// Initialize
function init() {
  // Set up navigation controls
  backBtn.addEventListener('click', () => {
    if (browserView.canGoBack()) {
      browserView.goBack();
    }
  });

  forwardBtn.addEventListener('click', () => {
    if (browserView.canGoForward()) {
      browserView.goForward();
    }
  });

  reloadBtn.addEventListener('click', () => {
    browserView.reload();
  });

  goBtn.addEventListener('click', navigateToURL);

  urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      navigateToURL();
    }
  });

  // Sidebar controls
  sidebarToggle.addEventListener('click', toggleSidebar);
  sidebarCloseBtn.addEventListener('click', toggleSidebar);

  // Window controls
  closeBtn.addEventListener('click', () => {
    window.electron.closeWindow();
  });

  minimizeBtn.addEventListener('click', () => {
    window.electron.minimizeWindow();
  });

  maximizeBtn.addEventListener('click', () => {
    window.electron.maximizeWindow();
  });

  // Update URL bar when navigation happens
  browserView.addEventListener('did-navigate', updateUrlBar);
  browserView.addEventListener('did-navigate-in-page', updateUrlBar);

  // Update navigation button states
  browserView.addEventListener('did-navigate', updateNavigationButtons);
  browserView.addEventListener('did-navigate-in-page', updateNavigationButtons);

  // Handle new window requests
  browserView.addEventListener('new-window', (e) => {
    e.preventDefault();
    browserView.loadURL(e.url);
  });

  // Update page title
  browserView.addEventListener('page-title-updated', (e) => {
    document.title = e.title ? `${e.title} - Arknet Browser` : 'Arknet Browser';
  });

  // Loading indicator
  browserView.addEventListener('did-start-loading', () => {
    reloadBtn.classList.add('loading');
  });

  browserView.addEventListener('did-stop-loading', () => {
    reloadBtn.classList.remove('loading');
  });
}

function navigateToURL() {
  let url = urlInput.value.trim();

  if (!url) return;

  // If it doesn't look like a URL, treat it as a search query
  if (!url.includes('.') && !url.startsWith('http://') && !url.startsWith('https://')) {
    url = `https://www.google.com/search?q=${encodeURIComponent(url)}`;
  } else if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  browserView.src = url;
}

function updateUrlBar() {
  const currentURL = browserView.getURL();
  if (currentURL && !currentURL.startsWith('chrome://')) {
    urlInput.value = currentURL;
  }
}

function updateNavigationButtons() {
  backBtn.disabled = !browserView.canGoBack();
  forwardBtn.disabled = !browserView.canGoForward();
}

function toggleSidebar() {
  sidebarVisible = !sidebarVisible;

  if (sidebarVisible) {
    sidebar.classList.add('visible');
    browserContainer.classList.add('sidebar-visible');
    sidebarToggle.classList.add('active');
  } else {
    sidebar.classList.remove('visible');
    browserContainer.classList.remove('sidebar-visible');
    sidebarToggle.classList.remove('active');
  }
}

// Wait for webviews to be ready
document.addEventListener('DOMContentLoaded', () => {
  browserView.addEventListener('dom-ready', () => {
    updateUrlBar();
    updateNavigationButtons();
  });

  init();
});
