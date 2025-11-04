(function() {

    // --- GRADIENT DEFINITION ---
    // We define this once to use on text and the bar
    const gradient = 'linear-gradient(90deg, #FFA500, #FF4500)';
    
    // 1. CREATE OVERLAY
    const overlay = document.createElement('div');
    Object.assign(overlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: '#1a1a1a', // Dark background
        zIndex: '9999',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '30px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
        boxSizing: 'border-box',
        overflow: 'hidden' // Important for the final zoom
    });
    
    // 2. CREATE "UBX" TEXT CONTAINER
    const textContainer = document.createElement('div');
    Object.assign(textContainer.style, {
        display: 'flex', // Arrange letters side-by-side
        perspective: '100px' // Adds depth for 3D-ish movement
    });
    
    // --- Base styles for each letter ---
    const letterStyle = {
        fontSize: '3.5rem',
        fontWeight: 'bold',
        letterSpacing: '2px',
        background: gradient,
        webkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        // Set default transitions (will be overridden)
        transition: 'transform 0.5s, opacity 0.5s'
    };
    
    // Create each letter as its own element
    const spanU = document.createElement('span');
    spanU.textContent = 'U';
    Object.assign(spanU.style, letterStyle);
    
    const spanB = document.createElement('span');
    spanB.textContent = 'B';
    Object.assign(spanB.style, letterStyle);
    
    const spanX = document.createElement('span');
    spanX.textContent = 'X';
    Object.assign(spanX.style, letterStyle);
    
    // 3. CREATE LOADING BAR CONTAINER
    const barContainer = document.createElement('div');
    Object.assign(barContainer.style, {
        width: '80%',
        maxWidth: '400px',
        height: '8px',
        backgroundColor: '#333',
        borderRadius: '4px',
        overflow: 'hidden',
        transition: 'opacity 0.5s' // Add transition for later fade
    });
    
    // 4. CREATE LOADING BAR FILLER
    const barFiller = document.createElement('div');
    Object.assign(barFiller.style, {
        width: '0%',
        height: '100%',
        background: gradient, // Matching gradient
        borderRadius: '4px',
        transition: 'width 3s cubic-bezier(0.25, 1, 0.5, 1)'
    });
    
    // 5. ASSEMBLE AND ADD TO PAGE
    textContainer.appendChild(spanU);
    textContainer.appendChild(spanB);
    textContainer.appendChild(spanX);
    
    barContainer.appendChild(barFiller);
    
    overlay.appendChild(textContainer);
    overlay.appendChild(barContainer);
    document.body.appendChild(overlay);
    
    // 6. TRIGGER LOADING BAR ANIMATION
    setTimeout(() => {
        barFiller.style.width = '100%';
    }, 10);
    
    // 7. COMPLEX ANIMATION CHAIN (AFTER 3 SECONDS)
    setTimeout(() => {
        // --- PHASE 1: "Absorb" U and B ---
        // U moves right and fades
        spanU.style.transition = 'transform 0.5s ease-in, opacity 0.4s ease-in';
        spanU.style.transform = 'translateX(1.2em) scale(0.5)'; // Move towards X
        spanU.style.opacity = '0';
    
        // B moves left and fades
        spanB.style.transition = 'transform 0.5s ease-in, opacity 0.4s ease-in';
        spanB.style.transform = 'translateX(-1.2em) scale(0.5)'; // Move towards X
        spanB.style.opacity = '0';
    
        // X grows slightly
        spanX.style.transition = 'transform 0.5s cubic-bezier(0.5, 0, 0.5, 2)'; // Ease with "bounce"
        spanX.style.transform = 'scale(1.5)';
        
        // Fade out the loading bar
        barContainer.style.opacity = '0';
    
        // --- PHASE 2: Fade into X ---
        // This starts 500ms after Phase 1
        setTimeout(() => {
            // Fade out the dark background *color*
            overlay.style.transition = 'background-color 1s ease-out';
            overlay.style.backgroundColor = 'transparent';
    
            // Make the X zoom up and fade out
            spanX.style.transition = 'transform 1s ease-in, opacity 1s ease-in';
            spanX.style.transform = 'scale(100)'; // Zoom to fill screen
            spanX.style.opacity = '0';
    
            // --- PHASE 3: Cleanup ---
            // After the final 1s fade-in, remove the overlay
            setTimeout(() => {
                if (document.body.contains(overlay)) {
                    document.body.removeChild(overlay);
                }
            }, 1000); // Matches the 1s fade-out of the X
    
        }, 500); // Wait for U/B to be absorbed
    
    }, 3000); // Start this whole chain after 3 seconds
    
    })();
    // ===================================
    // CONSTANTS & CONFIGURATION
    // ===================================
    
    const STORAGE_KEYS = {
    THEME: "lorem_client_theme",
    CUSTOM_THEME: "lorem_client_custom_theme",
    CUSTOM_BG_URL: "lorem_client_custom_bg_url",
    HIDE_LEGAL: "hideLegalDialog", // Renamed from "https://esm.sh/hideLegalDialog" to be consistent
    }
    
    const THEMES = {
    "dark-theme": {
    "--bg-color": "#0d1117",
    "--card-color": "#161b22",
    "--sidebar-bg": "rgba(22, 27, 34, 0.9)",
    "--text-primary": "#f0f6fc",
    "--text-secondary": "#8b949e",
    "--border-color": "#30363d",
    "--primary-color": "#f5580a",
    "--primary-hover": "#d74d08",
    "--green-color": "#2ea043",
    "--green-color-rgb": "46, 160, 67",
    "--shadow-color": "rgba(0, 0, 0, 0.5)",
    "--highlight-color": "rgba(245, 88, 10, 0.15)",
    "--spotlight-color": "rgba(245, 88, 10, 0.2)",
    "--map-filter": "invert(1) hue-rotate(180deg) brightness(90%) contrast(120%)",
    "--tab-underline-color": "#f5580a",
    },
    "liquid-theme": {
    "--bg-color": "transparent",
    "--card-color": "rgba(255, 255, 255, 0.1)",
    "--sidebar-bg": "rgba(20, 20, 30, 0.5)",
    "--primary-color": "#00ffea",
    "--primary-hover": "#00d4c4",
    "--text-primary": "black",
    "--text-secondary": "rgba(255, 255, 255, 0.6)",
    "--border-color": "rgba(255, 255, 255, 0.1)",
    "--green-color": "#00ff7f",
    "--green-color-rgb": "0, 255, 127",
    "--shadow-color": "rgba(0, 0, 0, 0.5)",
    "--highlight-color": "rgba(0, 255, 234, 0.15)",
    "--spotlight-color": "rgba(0, 255, 234, 0.15)",
    "--map-filter": "invert(1) hue-rotate(220deg) brightness(120%) contrast(120%)",
    "--tab-underline-color": "#00ffea",
    },
    }
    
    const CUSTOMIZABLE_PROPERTIES = [
    { varName: "--bg-color", label: "Background" },
    { varName: "--card-color", label: "Card / Surface" },
    { varName: "--primary-color", label: "Primary Accent" },
    { varName: "--primary-hover", label: "Accent Hover" },
    { varName: "--text-primary", label: "Primary Text" },
    { varName: "--text-secondary", label: "Secondary Text" },
    { varName: "--border-color", label: "Borders" },
    { varName: "--green-color", label: "Status Green" },
    ]
    
    const SERVERS = [
    { name: "🇺🇸 Washington | DogeUB", url: "https://ledger.anchorchain.co.za/", coords: [47.65, -117.42] },
    { name: "🇺🇸 Washington | IN", url: "https://services.anchorchain.co.za/", coords: [47.6743, -117.1124] },
    ]
    
    const RESEARCH_ARTICLES = [
    
    {
    id: "lr-2025-01",
    title: "Get Any Extension On Chrome",
    excerpt: "Install any blocked extension from the chrome web store on your school device.",
    content: `<h3>Install any blocked extension from the chrome web store on your school device.</h3><hr><h2>Steps</h2><ol><li>Login to chrome on a non-school computer with your school email.</li><li>Open the chrome web store on that computer.</li><li>Install ANY extension.</li></ol><p>The extension you installed on that device will sync to your school laptop.</p>`,
    tags: ["RMS", "Windows", "Chrome"],
    author: { name: "Lorem Team" },
    date: "2025-08-21",
    },
    {
    id: "lr-2025-03",
    title: "NRI, IXL, and Test Solver",
    excerpt: "Use Chrome's AI to solve questions.",
    content: `<h1>Use Chrome's AI to solve questions.</h1><hr><h2>Steps</h2><ol><li>Hit the 3 dots in the corner.</li><li>Click <strong>Lens</strong> (This feature may be labeled differently).</li><li>Type <strong>"Answer this question"</strong> or a different prompt for the A.I.</li></ol><p style="color: red; font-weight: bold;">NOTE: THE AI CAN SEE YOUR SCREEN</p>`,
    tags: ["RMS", "Windows", "Chrome"],
    author: { name: "Lorem Team" },
    date: "2025-09-18",
    },
    {
    id: "lr-2025-02",
    title: "Get Minecraft Education Edition on your laptop!",
    excerpt: "Install Minecraft Education Edition on your laptop or school device.",
    content: `<h3>Install Minecraft Education Edition on your laptop or school device.</h3><hr><h2>Steps</h2><ol><li>Visit <a href="https://apps.microsoft.com/detail/9nblggh4r2r6" target="_blank" style="color: var(--primary-color);">https://apps.microsoft.com/detail/9nblggh4r2r6</a></li><p>Download it NOT FROM THE MICROSOFT STORE APP.</p><li>Download the installer.</li><p>Open the installer and follow its instructions.</p></ol>`,
    tags: ["RMS", "Windows", "Minecraft-Unblocked"],
    author: { name: "Lorem Team" },
    date: "2025-08-23",
    },
    {
    id: "lr-2025-4",
    title: "Cloud gaming on UBX",
    excerpt: "Play any game on UBX. No Lag.",
    content: `<iframe src="https://scribehow.com/embed/Cloud_Gaming_on_UBX__8H3g-iX_Rk2jAH8m7kwhnw?as=scrollable" width="100%" height="400" allow="fullscreen" style="border: 0; min-height: 440px"></iframe>`,
    tags: ["RMS", "Windows", "Chrome", "Linux"],
    author: { name: "Lorem Team" },
    date: "2025-01-03",
    },
    ]
    
    // ===================================
    // UTILITY FUNCTIONS
    // ===================================
    
    const debounce = (func, delay) => {
    let timeout
    return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), delay)
    }
    }
    
    const hexToRgb = (hex) => {
    const bigint = Number.parseInt(hex.slice(1), 16)
    const r = (bigint >> 16) & 255
    const g = (bigint >> 8) & 255
    const b = bigint & 255
    return `${r}, ${g}, ${b}`
    }
    
    // Import Leaflet library
    // This import will only work if running in a module context (e.g., using a bundler or <script type="module">)
    // If not, you'd need to include Leaflet as a global script before this file.
    import L from "https://esm.sh/leaflet"
    
    // ===================================
    // TAB SYSTEM
    // ===================================
    
    class TabSystem {
    constructor() {
    this.tabButtons = document.querySelectorAll('[role="tab"]')
    this.tabPanels = document.querySelectorAll('[role="tabpanel"]')
    this.tabUnderline = document.getElementById("tab-underline")
    this.init()
    }
    
    init() {
    this.tabButtons.forEach((button) => {
      button.addEventListener("click", () => this.switchTab(button))
    })
    
    // Initialize underline position
    this.updateUnderline()
    
    // Update underline on window resize
    window.addEventListener(
      "resize",
      debounce(() => this.updateUnderline(), 100),
    )
    }
    
    switchTab(clickedButton) {
    const targetTab = clickedButton.dataset.tab
    
    // Update buttons
    this.tabButtons.forEach((btn) => {
      btn.setAttribute("aria-selected", "false")
    })
    clickedButton.setAttribute("aria-selected", "true")
    
    // Update panels
    this.tabPanels.forEach((panel) => {
      panel.classList.remove("active")
    })
    document.getElementById(targetTab)?.classList.add("active")
    
    // Update underline
    this.updateUnderline()
    
    // Trigger map resize if VPN tab
    if (targetTab === "vpn-tab" && window.map) {
      setTimeout(() => window.map.invalidateSize(), 300)
    }
    }
    
    updateUnderline() {
    const activeButton = document.querySelector('[role="tab"][aria-selected="true"]')
    if (!activeButton || !this.tabUnderline) return
    
    const navRect = activeButton.parentElement.parentElement.getBoundingClientRect()
    const buttonRect = activeButton.getBoundingClientRect()
    
    this.tabUnderline.style.left = `${buttonRect.left - navRect.left}px`
    this.tabUnderline.style.width = `${buttonRect.width}px`
    }
    }
    
    // ===================================
    // THEME MANAGER
    // ===================================
    
    class ThemeManager {
    constructor() {
    this.root = document.documentElement
    this.body = document.body
    this.themeButtons = document.querySelectorAll(".theme-btn[data-theme]")
    this.customBgInput = document.getElementById("customBackgroundImageUrl")
    this.init()
    }
    
    init() {
    this.loadInitialTheme()
    this.attachEventListeners()
    }
    
    attachEventListeners() {
    this.themeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const theme = button.dataset.theme
        if (theme !== "custom") {
          localStorage.removeItem(STORAGE_KEYS.CUSTOM_THEME)
        }
        this.applyTheme(theme)
      })
    })
    
    if (this.customBgInput) {
      this.customBgInput.addEventListener(
        "input",
        debounce((e) => {
          const url = e.target.value.trim()
          if (url) {
            localStorage.setItem(STORAGE_KEYS.CUSTOM_BG_URL, url)
          } else {
            localStorage.removeItem(STORAGE_KEYS.CUSTOM_BG_URL)
          }
          this.applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || "dark-theme")
        }, 500),
      )
    }
    }
    
    applyTheme(themeName) {
    // Remove theme classes
    this.body.classList.remove("liquid-theme", "custom-theme", "dark-theme")
    
    // Reset custom properties
    CUSTOMIZABLE_PROPERTIES.forEach((prop) => {
      this.root.style.removeProperty(prop.varName)
    })
    
    if (themeName === "custom") {
      this.body.classList.add("custom-theme")
      this.loadCustomTheme()
    } else {
      const themeConfig = THEMES[themeName]
      if (themeConfig) {
        Object.entries(themeConfig).forEach(([prop, value]) => {
          this.root.style.setProperty(prop, value)
        })
        this.body.classList.add(themeName)
      }
    }
    
    // Handle background image for liquid theme
    if (themeName === "liquid-theme" || themeName === "custom") {
      const savedBgUrl = localStorage.getItem(STORAGE_KEYS.CUSTOM_BG_URL)
      if (savedBgUrl) {
        this.body.style.backgroundImage = `url('${savedBgUrl}')`
        this.body.style.backgroundSize = "cover"
        this.body.style.backgroundPosition = "center"
        this.body.style.backgroundAttachment = "fixed"
      } else {
        // Clear background image if no custom URL
        this.body.style.backgroundImage = ""
      }
    } else {
      // Always clear background image for non-liquid/custom themes
      this.body.style.backgroundImage = ""
    }
    
    // Update active button
    this.themeButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === themeName)
    })
    
    localStorage.setItem(STORAGE_KEYS.THEME, themeName)
    }
    
    loadInitialTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark-theme"
    const savedBgUrl = localStorage.getItem(STORAGE_KEYS.CUSTOM_BG_URL)
    
    if (this.customBgInput && savedBgUrl) {
      this.customBgInput.value = savedBgUrl
    }
    
    this.applyTheme(savedTheme)
    }
    
    loadCustomTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.CUSTOM_THEME)
    if (savedTheme) {
      const themeValues = JSON.parse(savedTheme)
      Object.entries(themeValues).forEach(([prop, value]) => {
        this.root.style.setProperty(prop, value)
      })
    }
    }
    
    saveCustomTheme(themeValues) {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_THEME, JSON.stringify(themeValues))
    this.applyTheme("custom")
    }
    
    resetCustomTheme() {
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_THEME)
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_BG_URL)
    this.applyTheme("dark-theme")
    }
    }
    
    // ===================================
    // THEME CREATOR
    // ===================================
    
    class ThemeCreator {
    constructor(themeManager) {
    this.themeManager = themeManager
    this.container = document.getElementById("customThemeCreator")
    this.saveBtn = document.getElementById("saveCustomThemeBtn")
    this.resetBtn = document.getElementById("resetCustomThemeBtn")
    this.init()
    }
    
    init() {
    if (!this.container) return
    
    this.renderColorPickers()
    this.attachEventListeners()
    }
    
    renderColorPickers() {
    this.container.innerHTML = ""
    
    CUSTOMIZABLE_PROPERTIES.forEach((prop) => {
      const group = document.createElement("div")
      group.className = "color-picker-group"
    
      // Ensure we get the actual computed style after all themes are applied
      const currentValue = getComputedStyle(document.documentElement)
        .getPropertyValue(prop.varName)
        .trim()
    
      group.innerHTML = `
        <label for="${prop.varName}">${prop.label}</label>
        <input type="color" id="${prop.varName}" value="${currentValue}" data-var="${prop.varName}">
      `
    
      this.container.appendChild(group)
    
      const input = group.querySelector("input")
      input.addEventListener("input", (e) => this.handleColorChange(e))
    })
    }
    
    handleColorChange(e) {
    const varName = e.target.dataset.var
    const value = e.target.value
    
    document.documentElement.style.setProperty(varName, value)
    
    // Update RGB values for special properties
    if (varName === "--green-color") {
      document.documentElement.style.setProperty(
        "--green-color-rgb",
        hexToRgb(value),
      )
    }
    if (varName === "--primary-color") {
      document.documentElement.style.setProperty("--tab-underline-color", value)
    }
    }
    
    attachEventListeners() {
    if (this.saveBtn) {
      this.saveBtn.addEventListener("click", () => this.saveTheme())
    }
    
    if (this.resetBtn) {
      this.resetBtn.addEventListener("click", () => this.resetTheme())
    }
    }
    
    saveTheme() {
    const themeValues = {}
    CUSTOMIZABLE_PROPERTIES.forEach((prop) => {
      const input = document.getElementById(prop.varName)
      if (input) {
        themeValues[prop.varName] = input.value
      }
    })
    
    this.themeManager.saveCustomTheme(themeValues)
    alert("Custom theme saved and applied!")
    }
    
    resetTheme() {
    this.themeManager.resetCustomTheme()
    // Re-render pickers after reset to show default values
    // Ensure this happens after the themeManager has applied the dark-theme defaults
    setTimeout(() => this.renderColorPickers(), 50)
    alert("Custom theme has been reset to default.")
    }
    }
    
    // ===================================
    // VPN TAB
    // ===================================
    
    class VPNTab {
    constructor() {
    this.map = null
    this.markers = []
    this.quickConnectBtn = document.getElementById("quickConnectBtn")
    this.serverList = document.getElementById("serverList")
    this.serverSearch = document.getElementById("serverSearch")
    this.statusText = document.getElementById("statusText")
    this.statusIndicator = document.getElementById("statusIndicator")
    this.init()
    }
    
    init() {
    if (!this.serverList) return
    
    this.initMap()
    this.renderServerList(SERVERS)
    this.attachEventListeners()
    }
    
    initMap() {
    const mapElement = document.getElementById("map")
    if (!mapElement) return
    
    try {
      this.map = L.map("map", {
        attributionControl: false,
        zoomControl: false,
      }).setView([20, 0], 2)
    
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(
        this.map,
      )
    
      SERVERS.forEach((server, index) => {
        const marker = L.marker(server.coords).addTo(this.map)
        marker.on("click", () => this.highlightServer(index))
        this.markers.push(marker)
      })
    
      window.map = this.map // For tab system access
    } catch (error) {
      console.error("[v0] Map initialization failed:", error)
    }
    }
    
    renderServerList(servers) {
    this.serverList.innerHTML = servers
      .map(
        (server, index) => `
      <div class="server-item" data-index="${index}">
        <span class="server-name">
          <span class="server-name-text">${server.name}</span>
        </span>
        <button class="connect-btn" data-url="${server.url}">Connect</button>
      </div>
    `,
      )
      .join("")
    }
    
    highlightServer(index) {
    const serverItem = this.serverList.querySelector(`[data-index="${index}"]`)
    if (!serverItem) return
    
    serverItem.scrollIntoView({ behavior: "smooth", block: "center" })
    
    document.querySelectorAll(".server-item").forEach((el) =>
      el.classList.remove("highlight"),
    )
    serverItem.classList.add("highlight")
    
    setTimeout(() => serverItem.classList.remove("highlight"), 1500)
    }
    
    connectToProxy(url) {
    if (!url) {
      console.error("[v0] Cannot connect: Server URL is missing")
      return
    }
    
    const newTab = window.open("about:blank", "_blank")
    if (!newTab) {
      alert("Popup blocked! Please allow popups for this site.")
      return
    }
    
    this.statusText.textContent = "Connected"
    this.statusIndicator.classList.add("connected")
    
    const icon = '<link rel="icon" href="https://www.gstatic.com/classroom/favicon.ico">'
    newTab.document.write(`
      <!DOCTYPE html>
      <html style="height:100%; width:100%; margin:0; padding:0;">
      <head><title>Browser</title>${icon}</head>
      <body style="height:100%; width:100%; margin:0; padding:0; overflow:hidden;">
        <iframe src="${url}" style="width:100%; height:100%; border:none;" title="Proxy Content"></iframe>
      </body>
      </html>
    `)
    newTab.document.close()
    }
    
    attachEventListeners() {
    if (this.quickConnectBtn) {
      this.quickConnectBtn.addEventListener("click", () => {
        if (SERVERS.length > 0) {
          this.connectToProxy(SERVERS[0].url)
        }
      })
    }
    
    if (this.serverList) {
      this.serverList.addEventListener("click", (e) => {
        const connectBtn = e.target.closest(".connect-btn")
        if (connectBtn) {
          this.connectToProxy(connectBtn.dataset.url)
        }
      })
    }
    
    if (this.serverSearch) {
      this.serverSearch.addEventListener(
        "input",
        debounce(() => {
          const searchTerm = this.serverSearch.value.toLowerCase()
          const filtered = SERVERS.filter((server) =>
            server.name.toLowerCase().includes(searchTerm),
          )
          this.renderServerList(filtered)
        }, 300),
      )
    }
    }
    }
    
    // ===================================
    // LABS TAB
    // ===================================
    
    class LabsTab {
    constructor() {
    this.articleList = document.getElementById("articleList")
    this.contentArea = document.getElementById("labsContentArea")
    this.init()
    }
    
    init() {
    if (!this.articleList) return
    
    const sortedArticles = [...RESEARCH_ARTICLES].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    )
    
    this.renderArticleList(sortedArticles)
    this.attachEventListeners()
    }
    
    renderArticleList(articles) {
    this.articleList.innerHTML = articles
      .map((article) => {
        const tags = article.tags
          .map((tag) => `<span class="article-tag">${tag}</span>`)
          .join("")
    
        return `
        <div class="article-item" data-id="${article.id}">
          <div class="article-title">${article.title}</div>
          <div class="article-excerpt">${article.excerpt}</div>
          <div class="article-meta">
            <div>${tags}</div>
            <span><i class="fa-solid fa-user-pen"></i> ${article.author.name} | ${article.date}</span>
          </div>
        </div>
      `
      })
      .join("")
    }
    
    renderArticleDetail(article) {
    const tags = article.tags
      .map((tag) => `<span class="article-tag">${tag}</span>`)
      .join("")
    
    this.contentArea.innerHTML = `
      <div class="article-detail-view">
        <button class="back-btn" id="backToLabsList">
          <i class="fa-solid fa-arrow-left"></i> Back to Research
        </button>
        <h1>${article.title}</h1>
        <div class="article-meta-detail">
          <span><i class="fa-solid fa-user-pen"></i> By ${article.author.name} | Published: ${article.date}</span>
        </div>
        <div>${tags}</div>
        <div style="margin-top: 1.5rem;">${article.content}</div>
      </div>
    `
    
    document.getElementById("backToLabsList")?.addEventListener("click", () => {
      this.contentArea.innerHTML = `
        <div class="server-area labs-article-area">
          <h3>Latest Research</h3>
          <div class="article-list-container" id="articleList"></div>
        </div>
      `
      this.articleList = document.getElementById("articleList") // Re-assign after re-rendering
      this.init()
    })
    }
    
    attachEventListeners() {
    this.contentArea.addEventListener("click", (e) => {
      const item = e.target.closest(".article-item")
      if (item) {
        const articleId = item.dataset.id
        const article = RESEARCH_ARTICLES.find((a) => a.id === articleId)
        if (article) {
          this.renderArticleDetail(article)
        }
      }
    })
    }
    }
    
    // ===================================
    // FULLSCREEN HANDLERS
    // ===================================
    
    class FullscreenHandler {
    constructor(buttonId, iframeId) {
    this.button = document.getElementById(buttonId)
    this.iframe = document.getElementById(iframeId)
    this.init()
    }
    
    init() {
    if (!this.button || !this.iframe) return
    
    this.button.addEventListener("click", () => this.toggleFullscreen())
    
    // Update button text on fullscreen change
    document.addEventListener("fullscreenchange", () => this.updateButton())
    document.addEventListener("webkitfullscreenchange", () =>
      this.updateButton(),
    )
    document.addEventListener("mozfullscreenchange", () => this.updateButton())
    }
    
    toggleFullscreen() {
    if (document.fullscreenElement === this.iframe) {
      document.exitFullscreen()
    } else {
      if (this.iframe.requestFullscreen) {
        this.iframe.requestFullscreen()
      } else if (this.iframe.mozRequestFullScreen) {
        this.iframe.mozRequestFullScreen()
      } else if (this.iframe.webkitRequestFullscreen) {
        this.iframe.webkitRequestFullscreen()
      } else if (this.iframe.msRequestFullscreen) {
        this.iframe.msRequestFullscreen()
      }
    }
    }
    
    updateButton() {
    const isFullscreen = document.fullscreenElement === this.iframe
    this.button.innerHTML = isFullscreen
      ? '<i class="fa-solid fa-compress"></i> Exit Fullscreen'
      : '<i class="fa-solid fa-expand"></i> Fullscreen'
    }
    }
    
    // ===================================
    // CLOAKING
    // ===================================
    
    class CloakingManager {
    constructor() {
    this.openWindowBtn = document.getElementById("openWindowBtn")
    this.init()
    }
    
    init() {
    if (!this.openWindowBtn) return
    
    this.openWindowBtn.addEventListener("click", () =>
      this.openCloakedWindow(),
    )
    }
    
    openCloakedWindow() {
    const siteUrl = "https://codepen.io/Easton-Dean/full/azdByYp"
    const faviconUrl = "https://www.gstatic.com/classroom/favicon.ico"
    
    const newWindow = window.open("about:blank", "_blank")
    if (!newWindow) {
      alert("Popup blocked! Please allow popups for this site.")
      return
    }
    
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <link rel="icon" type="image/x-icon" href="${faviconUrl}">
        <title>Home</title>
        <style>
          html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
          iframe { width: 100%; height: 100%; border: none; }
        </style>
      </head>
      <body>
        <iframe src="${siteUrl}"></iframe>
      </body>
      </html>
    `
    
    newWindow.document.write(html)
    newWindow.document.close()
    }
    }
    
    // ===================================
    // CONTACT FORM WIDGET
    // ===================================
    
    // Encapsulate the contact form logic in a function or class
    function initializeContactForm() {
    // --- Configuration ---
    const FORM_ACTION = "https://formspree.io/mwpvrjow"
    const FORM_TITLE = "How can we help?"
    const FIELDS = [
    {
      type: "email",
      label: "Email:",
      name: "email",
      required: true,
      placeholder: "your@email.com",
    },
    {
      type: "textarea",
      label: "Message:",
      name: "message",
      placeholder: "What's on your mind?",
    },
    { type: "submit", value: "Send Message" },
    ]
    
    // --- Create CSS Styles (Dark Mode Theme) ---
    // These styles are specific to the form widget, and ideally should be in a CSS file.
    // For this self-contained script, inline CSS is acceptable.
    const styles = `
      #vanilla-form-trigger {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--primary-color);
        color: var(--text-primary);
        border: none;
        border-radius: 10px;
        box-shadow: var(--shadow-color);
        transition: all 0.3s ease-in-out;
        padding: 14px 14px;
        font-size: 20px;
        font-family: sans-serif;
        font-weight: bold;
        cursor: pointer;
        z-index: 9998;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #vanilla-form-trigger:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5); /* --shadow-color */
      }
      #vanilla-form-modal {
        position: fixed;
        bottom: 90px; /* Position above the trigger */
        right: 20px;
        width: 300px;
        max-width: 90vw;
        background-color: var(--card-color);
        color: var(--text-primary);
        border-radius: 8px;
        box-shadow: var(--shadow-color);
        z-index: 9999;
        font-family: sans-serif;
        /* Start hidden and animate in */
        opacity: 0;
        transform: translateY(20px);
        visibility: hidden;
        transition: all 0.3s ease-out;
      }
      #vanilla-form-modal.visible {
        opacity: 1;
        transform: translateY(0);
        visibility: visible;
      }
      .form-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background-color: var(--primary-color);
        color: var(--text-primary);
        border-top-left-radius: 8px;
        border-top-right-radius: 8px;
      }
      .form-header h3 {
        margin: 0;
        font-size: 18px;
      }
      .form-close-btn {
        background: none;
        border: none;
        color: var(--text-primary);
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        padding: 0;
        line-height: 1;
      }
      .form-content {
        padding: 16px;
      }
      .form-group {
        margin-bottom: 12px;
      }
      .form-group label {
        display: block;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 4px;
        color: var(--text-secondary);
      }
      .form-group input,
      .form-group textarea {
        width: 100%;
        padding: 8px;
        border: 1px solid var(--border-color);
        border-radius: 4px;
        box-sizing: border-box;
        font-family: sans-serif;
        background-color: var(--bg-color);
        color: var(--text-primary);
      }
      /* Added placeholder styles */
      .form-group input::placeholder,
      .form-group textarea::placeholder {
        color: var(--text-secondary);
        opacity: 0.7;
      }
      .form-group textarea {
        resize: vertical;
        min-height: 80px;
      }
      .form-submit-btn {
        width: 100%;
        padding: 10px;
        background-color: var(--primary-color);
        color: var(--text-primary);
        border: none;
        border-radius: 4px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: background-color 0.2s;
      }
      .form-submit-btn:hover {
        background-color: var(--primary-hover);
      }
      .form-success-message {
        padding: 16px;
        text-align: center;
        display: none; /* Hidden by default */
        color: var(--text-secondary);
      }
      /* Added styles for success H4 */
      .form-success-message h4 {
        margin-top: 0;
        margin-bottom: 8px;
        color: var(--green-color);
      }
    `
    
    // 1. Inject Styles
    const styleSheet = document.createElement("style")
    styleSheet.type = "text/css"
    styleSheet.innerText = styles
    document.head.appendChild(styleSheet)
    
    // 2. Create Trigger Button
    const triggerButton = document.createElement("button")
    triggerButton.id = "vanilla-form-trigger"
    triggerButton.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    `
    document.body.appendChild(triggerButton)
    
    // 3. Create Modal
    const modal = document.createElement("div")
    modal.id = "vanilla-form-modal"
    
    // 4. Create Modal Header
    const modalHeader = document.createElement("div")
    modalHeader.className = "form-header"
    modalHeader.innerHTML = `<h3>${FORM_TITLE}</h3>`
    
    const closeButton = document.createElement("button")
    closeButton.className = "form-close-btn"
    closeButton.innerHTML = "&times;" // '×' symbol
    modalHeader.appendChild(closeButton)
    
    // 5. Create Modal Content (Form)
    const formContent = document.createElement("div")
    formContent.className = "form-content"
    
    const form = document.createElement("form")
    form.action = FORM_ACTION
    form.method = "POST"
    
    // 6. Create Form Fields
    FIELDS.forEach((field) => {
    const group = document.createElement("div")
    group.className = "form-group"
    
    if (field.type === "submit") {
      const submitButton = document.createElement("button")
      submitButton.type = "submit"
      submitButton.className = "form-submit-btn"
      submitButton.innerText = field.value || "Submit"
      group.appendChild(submitButton)
    } else {
      const label = document.createElement("label")
      label.innerText = field.label
      label.htmlFor = field.name
      group.appendChild(label)
    
      let input
      if (field.type === "textarea") {
        input = document.createElement("textarea")
      } else {
        input = document.createElement("input")
        input.type = field.type
      }
    
      input.name = field.name
      input.id = field.name
      input.placeholder = field.placeholder || ""
      input.required = field.required || false
      group.appendChild(input)
    }
    form.appendChild(group)
    })
    
    // 7. Create Success Message
    const successMessage = document.createElement("div")
    successMessage.className = "form-success-message"
    successMessage.innerHTML = "<h4>Thank you!</h4><p>Your message has been sent.</p>"
    
    // 8. Assemble Modal
    formContent.appendChild(form)
    modal.appendChild(modalHeader)
    modal.appendChild(formContent)
    modal.appendChild(successMessage) // Add hidden success message
    document.body.appendChild(modal)
    
    // --- Add Event Listeners ---
    
    // Toggle modal visibility
    triggerButton.addEventListener("click", () => {
    modal.classList.toggle("visible")
    })
    
    closeButton.addEventListener("click", () => {
    modal.classList.remove("visible")
    })
    
    // Handle form submission
    form.addEventListener("submit", async (e) => {
    e.preventDefault() // Stop default page reload
    
    const submitButton = form.querySelector(".form-submit-btn")
    submitButton.disabled = true
    submitButton.innerText = "Sending..."
    
    const formData = new FormData(form)
    
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
    
      if (response.ok) {
        // Show success message, hide form
        form.style.display = "none"
        successMessage.style.display = "block"
        form.reset()
      } else {
        throw new Error("Form submission failed")
      }
    } catch (error) {
      console.error(error)
      alert("There was an error sending your message. Please try again.")
    } finally {
      // Hide modal after 3 seconds on success
      setTimeout(() => {
        modal.classList.remove("visible")
    
        // Reset form view for next time
        // Use a slight delay to avoid 'flashing' the form before modal hides
        setTimeout(() => {
          form.style.display = "block"
          successMessage.style.display = "none"
          submitButton.disabled = false
          submitButton.innerText = "Send Message"
        }, 400) // 400ms > 0.3s transition
      }, 3000)
    }
    })
    }
    
    // ===================================
    // VANILLA DIALOG (WELCOME/NEWS DIALOG)
    // ===================================
    
    /*
    * Vanilla JS Auto-Open Dialog
    * This one file contains all necessary JS and CSS.
    */
    // Encapsulate the dialog logic in an immediately invoked function expression (IIFE)
    // to prevent polluting the global scope, then call the initialization.
    (function () {
    /**
    * Injects the necessary CSS for the dialog into the <head>.
    */
    function injectDialogCSS() {
    const style = document.createElement("style")
    style.textContent = `
            /* Default Light Theme Variables (or fallback if dark-theme is not applied) */
            .dialog-overlay {
                --dialog-bg: #ffffff;
                --dialog-text-primary: #333;
                --dialog-text-secondary: #aaa;
                --dialog-border: #eee;
                --dialog-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
                --dialog-header-bg: transparent;
                --dialog-footer-bg: #f9f9f9;
                --dialog-btn-primary-bg: #007bff;
                --dialog-btn-primary-text: white;
                --dialog-btn-primary-hover-bg: #0056b3;
                --dialog-btn-secondary-bg: #e0e0e0;
                --dialog-btn-secondary-text: #333;
                --dialog-btn-secondary-hover-bg: #c7c7c7;
                --dialog-btn-link-text: #555;
                --dialog-btn-link-hover-text: #000;
                --dialog-overlay-bg: rgba(0, 0, 0, 0.6);
            }
    
            /* Dark Theme Overrides - Will use global theme variables */
            body.dark-theme .dialog-overlay {
                --dialog-bg: var(--card-color);
                --dialog-text-primary: var(--text-primary);
                --dialog-text-secondary: var(--text-secondary);
                --dialog-border: var(--border-color);
                --dialog-shadow: var(--shadow-color);
                --dialog-header-bg: transparent;
                --dialog-footer-bg: var(--bg-color);
                --dialog-btn-primary-bg: var(--primary-color);
                --dialog-btn-primary-text: var(--text-primary);
                --dialog-btn-primary-hover-bg: var(--primary-hover);
                --dialog-btn-secondary-bg: var(--border-color);
                --dialog-btn-secondary-text: var(--text-primary);
                --dialog-btn-secondary-hover-bg: #2d3642; /* Adjust as needed, e.g., slightly lighter border */
                --dialog-btn-link-text: var(--text-secondary);
                --dialog-btn-link-hover-text: var(--text-primary);
                --dialog-overlay-bg: rgba(0, 0, 0, 0.8);
            }
    
    
            .dialog-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: var(--dialog-overlay-bg);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.2s ease-in-out;
            }
    
            .dialog-overlay.open {
                opacity: 1;
            }
    
            .dialog-box {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                background-color: var(--dialog-bg);
                border-radius: 8px;
                box-shadow: var(--dialog-shadow);
                width: 90%;
                max-width: 500px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                transform: scale(0.95);
                transition: transform 0.2s ease-in-out;
            }
    
            .dialog-overlay.open .dialog-box {
                transform: scale(1);
            }
    
            .dialog-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem 1.5rem;
                border-bottom: 1px solid var(--dialog-border);
                background-color: var(--dialog-header-bg);
            }
    
            .dialog-header.draggable {
                cursor: grab;
            }
    
            .dialog-header.is-dragging {
                cursor: grabbing;
            }
    
            .dialog-title {
                font-size: 1.25rem;
                font-weight: 600;
                margin: 0;
                color: var(--dialog-text-primary);
            }
    
            .dialog-close-btn {
                font-family: Arial, sans-serif;
                font-size: 1.75rem;
                font-weight: bold;
                color: var(--dialog-text-secondary);
                background: none;
                border: none;
                cursor: pointer;
                line-height: 1;
                padding: 0 0.25rem;
                transition: color 0.2s;
            }
    
            .dialog-close-btn:hover {
                color: var(--dialog-text-primary);
            }
    
            .dialog-content {
                padding: 1.5rem;
                line-height: 1.6;
                color: var(--dialog-text-primary);
                max-height: 60vh;
                overflow-y: auto;
            }
    
            .dialog-footer {
                display: flex;
                justify-content: flex-end;
                gap: 0.5rem;
                padding: 1rem 1.5rem;
                background-color: var(--dialog-footer-bg);
                border-top: 1px solid var(--dialog-border);
            }
    
            .dialog-footer .dialog-button {
                padding: 0.6rem 1.2rem;
                font-size: 0.9rem;
                font-weight: 600;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
    
            .dialog-footer .btn-primary {
                background-color: var(--dialog-btn-primary-bg);
                color: var(--dialog-btn-primary-text);
            }
            .dialog-footer .btn-primary:hover {
                background-color: var(--dialog-btn-primary-hover-bg);
            }
    
            .dialog-footer .btn-secondary {
                background-color: var(--dialog-btn-secondary-bg);
                color: var(--dialog-btn-secondary-text);
            }
            .dialog-footer .btn-secondary:hover {
                background-color: var(--dialog-btn-secondary-hover-bg);
            }
    
            .dialog-footer .btn-link {
                background: none;
                color: var(--dialog-btn-link-text);
                font-weight: 500;
                text-decoration: underline;
                margin-right: auto; /* Pushes other buttons to the right */
            }
            .dialog-footer .btn-link:hover {
                color: var(--dialog-btn-link-hover-text);
            }
        `
    document.head.appendChild(style)
    }
    
    /**
    * The reusable Dialog class
    */
    class VanillaDialog {
    constructor(options) {
      this.settings = Object.assign(
        {
          title: "ERROR",
          content: "<p>Someting went wrong.</p>",
          buttons: {
            OK: () => this.close(),
          },
          draggable: true,
          closeOnOverlayClick: true,
          showDoNotShowAgain: false, // New setting
          storageKey: "dialogDismissed", // Key for localStorage
        },
        options,
      )
    
      this.overlayEl = null
      this.dialogEl = null
      this.headerEl = null
    
      this.isDragging = false
      this.currentTranslateX = 0
      this.currentTranslateY = 0
      this.offsetX = 0
      this.offsetY = 0
    
      this.boundOnMouseDown = this.onMouseDown.bind(this)
      this.boundOnMouseMove = this.onMouseMove.bind(this)
      this.boundOnMouseUp = this.onMouseUp.bind(this)
      this.boundClose = this.close.bind(this)
    }
    
    _createDOM() {
      this.overlayEl = document.createElement("div")
      this.overlayEl.className = "dialog-overlay"
    
      this.dialogEl = document.createElement("div")
      this.dialogEl.className = "dialog-box"
    
      this.headerEl = document.createElement("div")
      this.headerEl.className = "dialog-header"
    
      const titleEl = document.createElement("h2")
      titleEl.className = "dialog-title"
      titleEl.textContent = this.settings.title
    
      const closeBtn = document.createElement("button")
      closeBtn.className = "dialog-close-btn"
      closeBtn.innerHTML = "&times;"
      closeBtn.addEventListener("click", this.boundClose)
    
      this.headerEl.appendChild(titleEl)
      this.headerEl.appendChild(closeBtn)
    
      const contentEl = document.createElement("div")
      contentEl.className = "dialog-content"
      contentEl.innerHTML = this.settings.content
    
      const footerEl = document.createElement("div")
      footerEl.className = "dialog-footer"
    
      // Add "Do Not Show Again" button if enabled
      if (this.settings.showDoNotShowAgain) {
        const dnsaButton = document.createElement("button")
        dnsaButton.className = "dialog-button btn-link"
        dnsaButton.textContent = "Do not show news again"
        dnsaButton.addEventListener("click", () => {
          localStorage.setItem(this.settings.storageKey, "true")
          this.close()
        })
        footerEl.appendChild(dnsaButton) // Add to footer
      }
    
      // Add standard buttons
      Object.entries(this.settings.buttons).forEach(([text, buttonOptions]) => {
        const button = document.createElement("button")
        button.className = "dialog-button"
    
        // Handle buttonOptions being a function (old style) or an object (new style)
        const action = typeof buttonOptions === "function" ? buttonOptions : buttonOptions.action
        const classList = typeof buttonOptions === "function" ? [] : buttonOptions.classList
    
        if (classList && Array.isArray(classList)) {
          button.classList.add(...classList)
        } else if (text.toLowerCase() === "ok" || text.toLowerCase() === "save") {
          button.classList.add("btn-primary")
        } else {
          button.classList.add("btn-secondary")
        }
    
        button.textContent = text
        button.addEventListener("click", () => {
          if (action() !== false) {
            // Allows action to prevent close by returning false
            this.close()
          }
        })
        footerEl.appendChild(button)
      })
    
      this.dialogEl.appendChild(this.headerEl)
      this.dialogEl.appendChild(contentEl)
      if (footerEl.hasChildNodes()) {
        this.dialogEl.appendChild(footerEl)
      }
      this.overlayEl.appendChild(this.dialogEl)
    
      if (this.settings.draggable) {
        this.headerEl.classList.add("draggable")
        this.headerEl.addEventListener("mousedown", this.boundOnMouseDown)
      }
    
      if (this.settings.closeOnOverlayClick) {
        this.overlayEl.addEventListener("click", (e) => {
          if (e.target === this.overlayEl) {
            this.close()
          }
        })
      }
    }
    
    open() {
      if (!this.overlayEl) {
        this._createDOM()
      }
    
      document.body.appendChild(this.overlayEl)
      document.body.style.overflow = "hidden"
    
      this.dialogEl.style.transform = `translate(${this.currentTranslateX}px, ${this.currentTranslateY}px) scale(0.95)`
    
      requestAnimationFrame(() => {
        this.overlayEl.classList.add("open")
        this.dialogEl.style.transform = `translate(${this.currentTranslateX}px, ${this.currentTranslateY}px) scale(1)`
      })
    }
    
    close() {
      if (!this.overlayEl) return
    
      this.overlayEl.classList.remove("open")
      this.dialogEl.style.transform = `translate(${this.currentTranslateX}px, ${this.currentTranslateY}px) scale(0.95)`
    
      setTimeout(() => {
        if (this.overlayEl) {
          document.body.removeChild(this.overlayEl)
          document.body.style.overflow = ""
          this.overlayEl = null
        }
      }, 200)
    }
    
    onMouseDown(e) {
      if (e.button !== 0) return
      this.isDragging = true
      this.headerEl.classList.add("is-dragging")
      this.offsetX = e.clientX - this.currentTranslateX
      this.offsetY = e.clientY - this.currentTranslateY
      this.dialogEl.style.transition = "none"
      document.addEventListener("mousemove", this.boundOnMouseMove)
      document.addEventListener("mouseup", this.boundOnMouseUp)
    }
    
    onMouseMove(e) {
      if (!this.isDragging) return
      e.preventDefault()
      this.currentTranslateX = e.clientX - this.offsetX
      this.currentTranslateY = e.clientY - this.offsetY
      this.dialogEl.style.transform = `translate(${this.currentTranslateX}px, ${this.currentTranslateY}px) scale(1)`
    }
    
    onMouseUp() {
      this.isDragging = false
      this.headerEl.classList.remove("is-dragging")
      this.dialogEl.style.transition = ""
      document.removeEventListener("mousemove", this.boundOnMouseMove)
      document.removeEventListener("mouseup", this.boundOnMouseUp)
    }
    }
    
    window.VanillaDialog = VanillaDialog // Make it globally accessible for other dialogs
    // --- Auto-Execution for news dialog ---
    document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject the CSS for the dialog
    injectDialogCSS()
    
    // 2. Define the key for localStorage
    const WELCOME_DIALOG_KEY = "welcomeDialogDismissed"
    
    // 3. Check if the user has already dismissed it
    if (localStorage.getItem(WELCOME_DIALOG_KEY) === "true") {
      console.log("News Dialog dismissed. Not showing.")
      return // Don't open the dialog
    }
    
    // 4. If not dismissed, create and open the dialog
    const autoDialog = new VanillaDialog({
      title: "News",
      content: `
                <h2>News</h2><p>UBX v5.0.0 has released. We have replaced the VPN with a web browser and have updated the UBX game store for better functionalty. We have a brand new UI.  We now support GeForce Now. Thanks, UBX Team.</p>
            `,
      draggable: false, // News dialog is not draggable
      showDoNotShowAgain: true, // Enable the button
      storageKey: WELCOME_DIALOG_KEY, // Tell it which key to use
      buttons: {
        "Got it!": {
          classList: ["btn-primary"],
          action: () => {
            console.log("User clicked OK on News Dialog.")
          },
        },
      },
    })
    
    // 5. Open the dialog
    autoDialog.open()
    })
    })() // End of IIFE for VanillaDialog
    
    // ===================================
    // LEGAL DIALOG
    // ===================================
    
    class LegalDialog {
    constructor() {
    this.storageKey = STORAGE_KEYS.HIDE_LEGAL // Use consistent storage key
    this.docRoot = document.documentElement // Correctly reference the root
    this.init()
    }
    
    init() {
    if (localStorage.getItem(this.storageKey) !== "true") {
      this.show()
    }
    }
    
    show() {
    const overlay = document.createElement("div")
    overlay.id = "legal-modal-overlay"
    overlay.classList.add("dialog-overlay") // Reuse dialog overlay styles
    Object.assign(overlay.style, {
      backdropFilter: "blur(10px)",
      animation: "fadeIn 0.3s ease-out forwards",
    })
    
    const dialog = document.createElement("div")
    dialog.classList.add("dialog-box") // Reuse dialog box styles
    Object.assign(dialog.style, {
      maxWidth: "650px",
      maxHeight: "85vh",
      width: "90%",
      animation: "slideUp 0.5s ease-out forwards",
    })
    
    const header = document.createElement("div")
    header.classList.add("dialog-header")
    Object.assign(header.style, {
      background: this.docRoot.style.getPropertyValue("--primary-color"),
      color: "white",
      fontWeight: "bold",
      fontSize: "1.1rem",
      // Remove borderBottom as dialog-header already has it
    })
    const headerTitle = document.createElement("h2")
    headerTitle.classList.add("dialog-title")
    headerTitle.textContent = "Agree to License"
    headerTitle.style.color = "white" // Override to ensure white title on primary color background
    
    const headerAgreeButton = document.createElement("button")
    headerAgreeButton.textContent = "✓ Agree"
    headerAgreeButton.classList.add("dialog-button", "btn-primary") // Use dialog button styles
    Object.assign(headerAgreeButton.style, {
      background: "rgba(255, 255, 255, 0.2)", // Specific style for header button
      border: "1px solid rgba(255, 255, 255, 0.3)",
      color: "white",
      padding: "8px 16px",
      borderRadius: "6px", // Using fixed value instead of `--radius-small` for consistency
      boxShadow: "none", // Override default button shadow
      "&:hover": {
        background: "rgba(255, 255, 255, 0.3)",
      },
    })
    // Add event listeners for hover effects (manual for inline style)
    headerAgreeButton.addEventListener("mouseenter", () => (headerAgreeButton.style.background = "rgba(255, 255, 255, 0.3)"))
    headerAgreeButton.addEventListener("mouseleave", () => (headerAgreeButton.style.background = "rgba(255, 255, 255, 0.2)"))
    
    headerAgreeButton.addEventListener("click", () => {
      localStorage.setItem(this.storageKey, "true")
      document.body.removeChild(overlay)
      document.body.style.overflow = "" // Restore scroll
    })
    header.appendChild(headerTitle)
    header.appendChild(headerAgreeButton)
    
    const content = document.createElement("div")
    content.classList.add("dialog-content") // Reuse dialog content styles
    content.innerHTML = `
          <p>Lorem Group U.S. Proprietary License Agreement
          1. License Grant
          By using or accessing the software provided under this license (the "Software"), you acknowledge that you have read and understood this agreement and agree to be bound by its terms. The Software is owned by Lorem Group U.S. and is provided to you solely for personal use, and no rights are granted to modify, distribute, or sublicense the Software in any way.
          
          2. Restrictions
          You are expressly prohibited from:
          
          Modifying the Software in any manner, including reverse engineering, decompiling, or disassembling the Software for any purpose.
          
          Distributing the Software, whether in original or modified form, to any third party. This includes, but is not limited to, uploading the Software to any server, sharing it in any way, or embedding it in any product or service.
          
          Using the Software without accepting the full terms of this License Agreement. Any use of the Software is contingent on strict adherence to the terms set out in this Agreement. If you do not accept the terms of this License, you are prohibited from using the Software.
          
          Creating derivative works based on the Software, whether for commercial or non-commercial purposes.
          
          Exporting the Software in violation of any applicable laws, regulations, or policies.
          
          4. No License for Commercial Use
          The Software is strictly for personal, non-commercial use only. Any commercial use, including, but not limited to, incorporating the Software into a commercial product, service, or product line, is prohibited. Any violation of this restriction will result in immediate termination of this license.
          
          5. No Warranty
          The Software is provided "as-is," and Lorem Group U.S. makes no warranties, express or implied, regarding the functionality, reliability, or safety of the Software. You assume full responsibility for any risks associated with the use of the Software.
          
          6. Enforcement and Violations
          If you violate any of the terms of this License Agreement, Lorem Group U.S. reserves the right to immediately terminate your license to use the Software and pursue any legal action necessary to enforce its rights. You agree to indemnify Lorem Group U.S. for any damages, costs, or expenses arising out of your breach of this Agreement.
          
          7. Governing Law
          This Agreement shall be governed by and construed in accordance with the laws of the jurisdiction where Lorem Group U.S. is located, without regard to its conflict of law principles. Any legal disputes shall be resolved in the courts located in that jurisdiction.
          
          8. Acceptance
          By downloading, installing, or using the Software, you confirm that you have read and understood this License Agreement and agree to be bound by its terms.
          </p>
          <div style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px;">
              <a target="_blank" style="display: inline-block; padding: 10px 15px; background: var(--border-color); border: 1px solid var(--border-color); border-radius: 6px; text-decoration: none; color: var(--text-secondary); transition: all var(--transition-speed-fast) var(--transition-easing);" href="https://codesurf.my.canva.site/tos">Terms</a>
              <a target="_blank" style="display: inline-block; padding: 10px 15px; background: var(--border-color); border: 1px solid var(--border-color); border-radius: 6px; text-decoration: none; color: var(--text-secondary); transition: all var(--transition-speed-fast) var(--transition-easing);" href="https://mygamely.my.canva.site/privacy">Privacy</a>
              <a target="_blank" style="display: inline-block; padding: 10px 15px; background: var(--border-color); border: 1px solid var(--border-color); border-radius: 6px; text-decoration: none; color: var(--text-secondary); transition: all var(--transition-speed-fast) var(--transition-easing);" href="https://codesurf.my.canva.site/aup">Acceptable Use Policy</a>
              <a target="_blank" style="display: inline-block; padding: 10px 15px; background: var(--border-color); border: 1px solid var(--border-color); border-radius: 6px; text-decoration: none; color: var(--text-secondary); transition: all var(--transition-speed-fast) var(--transition-easing);" href="https://codesurf.my.canva.site/end-user-license-agreement">EULA</a>
          </div>
      `
    const footer = document.createElement("div")
    footer.classList.add("dialog-footer") // Reuse dialog footer styles
    Object.assign(footer.style, {
      background: this.docRoot.style.getPropertyValue("--card-color"),
      textAlign: "right",
    })
    const agreeButton = document.createElement("button")
    agreeButton.textContent = "✓ Agree"
    agreeButton.classList.add("dialog-button", "btn-primary") // Use dialog button styles
    Object.assign(agreeButton.style, {
      boxShadow: "0 4px 15px rgba(0, 122, 255, 0.3)",
      // Hover styles will come from CSS variables via .btn-primary
    })
    
    agreeButton.addEventListener("click", () => {
      localStorage.setItem(this.storageKey, "true")
      document.body.removeChild(overlay)
      document.body.style.overflow = "" // Restore scroll
    })
    footer.appendChild(agreeButton)
    
    dialog.appendChild(header)
    dialog.appendChild(content)
    dialog.appendChild(footer)
    overlay.appendChild(dialog)
    document.body.appendChild(overlay)
    document.body.style.overflow = "hidden" // Prevent scrolling when dialog is open
    overlay.classList.add("open") // Trigger fade-in animation
    }
    }
    
    // ===================================
    // INITIALIZATION
    // ===================================
    
    document.addEventListener("DOMContentLoaded", () => {
    console.log("[v0] Initializing application...")
    
    // --- Theme Variables Injection (moved to global scope if not already present) ---
    // Ensure default/dark theme variables are always available at root level.
    // This block was previously in the VanillaDialog IIFE and is now global.
    const rootStyle = document.createElement("style")
    rootStyle.textContent = `
    :root {
      /* Default/Light Theme */
      --bg-color: #ffffff;
      --card-color: #f0f0f0;
      --sidebar-bg: rgba(240, 240, 240, 0.9);
      --text-primary: #333333;
      --text-secondary: #666666;
      --border-color: #cccccc;
      --primary-color: #007bff;
      --primary-hover: #005ce6;
      --green-color: #28a745;
      --green-color-rgb: 40, 167, 69;
      --shadow-color: rgba(0, 0, 0, 0.1);
      --highlight-color: rgba(0, 122, 255, 0.1);
      --spotlight-color: rgba(0, 122, 255, 0.15);
      --map-filter: none;
      --tab-underline-color: #007aff;
      --radius-small: 4px; /* Added missing radius vars */
      --radius-medium: 8px;
      --transition-speed-fast: 0.2s;
      --transition-easing: ease-in-out;
    }
    
    body.dark-theme { /* Will be applied by ThemeManager */
      --bg-color: #0d1117;
      --card-color: #161b22;
      --sidebar-bg: rgba(22, 27, 34, 0.9);
      --text-primary: #f0f6fc;
      --text-secondary: #8b949e;
      --border-color: #30363d;
      --primary-color: #f5580a;
      --primary-hover: #d74d08;
      --green-color: #2ea043;
      --green-color-rgb: 46, 160, 67;
      --shadow-color: rgba(0, 0, 0, 0.5);
      --highlight-color: rgba(245, 88, 10, 0.15);
      --spotlight-color: rgba(245, 88, 10, 0.2);
      --map-filter: invert(1) hue-rotate(180deg) brightness(90%) contrast(120%);
      --tab-underline-color: #f5580a;
    }
    
    body.liquid-theme { /* Example, ThemeManager handles this dynamically */
      --bg-color: transparent;
      /* other liquid theme properties */
    }
    
    body.custom-theme { /* Example, ThemeManager handles this dynamically */
      /* custom theme properties */
    }
    
    body {
        background-color: var(--bg-color); /* Apply global bg to body */
        color: var(--text-primary); /* Apply global text to body */
        transition: background-color 0.3s ease, color 0.3s ease;
    }
    
    /* Keyframe animations for dialogs */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    `
    document.head.appendChild(rootStyle)
    
    // Initialize core systems
    const tabSystem = new TabSystem()
    const themeManager = new ThemeManager()
    const themeCreator = new ThemeCreator(themeManager)
    
    // Initialize tab modules
    const vpnTab = new VPNTab()
    const labsTab = new LabsTab()
    
    // Initialize utilities
    const gamesFullscreen = new FullscreenHandler("gamesFullscreenBtn", "gamesIframe")
    const bFullscreen = new FullscreenHandler("bFullscreenBtn", "bIframe")
    const chatFullscreen = new FullscreenHandler("chatFullscreenBtn", "chatIframe")
    const cloaking = new CloakingManager() // This class already handles its own button `openWindowBtn`
    
    // Initialize the contact form widget
    initializeContactForm()
    
    // Initialize the legal dialog
    const legalDialog = new LegalDialog()
    
    // Mouse tracking for spotlight and parallax effects
    const docRoot = document.documentElement // Defined here as `const`
    window.addEventListener(
    "mousemove",
    debounce((e) => {
      // Global mouse position for spotlight
      docRoot.style.setProperty("--mouse-x", `${e.clientX}px`)
      docRoot.style.setProperty("--mouse-y", `${e.clientY}px`)
    
      // Parallax effect for reactive elements
      const reactiveElements = document.querySelectorAll(".liquid-glass-reactive")
      reactiveElements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const center_x = rect.left + rect.width / 2
        const center_y = rect.top + rect.height / 2
        const offset_x = (e.clientX - center_x) / center_x // -1 to 1 range
        const offset_y = (e.clientY - center_y) / center_y // -1 to 1 range
    
        el.style.setProperty("--parallax-mouse-x", offset_x)
        el.style.setProperty("--parallax-mouse-y", offset_y)
      })
    }, 16),
    ) // Throttle to roughly 60fps
    
    // Ripple effect position on click (Dynamic position)
    document.body.addEventListener("mousedown", (e) => {
    const rippleParent = e.target.closest(".liquid-glass-ripple")
    if (rippleParent) {
      const rect = rippleParent.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      rippleParent.style.setProperty("--ripple-x", `${x}%`)
      rippleParent.style.setProperty("--ripple-y", `${y}%`)
    }
    })
    
    // The cloaking button functionality moved into the CloakingManager class.
    // No need for a separate event listener here for `openWindowBtn`.
    
    console.log("[UBX] Application initialized successfully")
    })
    // Modal Functions
      function openUploadModal() {
        const uploadModal = document.getElementById('uploadModal');
        if (uploadModal) {
          uploadModal.style.display = 'block';
        }
      }
    
      function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.style.display = 'none';
        }
      }
    (function() {
    const LOCAL_STORAGE_KEY = 'ubxUpdateModalNextShowTime';
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
    const UPDATE_URL = 'https://tiny.cc/loremub'; // The new URL to open
    
    const theme = {
    "--bg-color": "#0d1117",
    "--card-color": "#161b22",
    "--sidebar-bg": "rgba(22, 27, 34, 0.9)",
    "--text-primary": "#f0f6fc",
    "--text-secondary": "#8b949e",
    "--border-color": "#30363d",
    "--primary-color": "#f5580a",
    "--primary-hover": "#d74d08",
    "--green-color": "#2ea043",
    "--green-color-rgb": "46, 160, 67",
    "--shadow-color": "rgba(0, 0, 0, 0.5)",
    "--highlight-color": "rgba(245, 88, 10, 0.15)",
    "--spotlight-color": "rgba(245, 88, 10, 0.2)",
    "--map-filter": "invert(1) hue-rotate(180deg) brightness(90%) contrast(120%)",
    "--tab-underline-color": "#f5580a",
    };
    
    function createModalStyles() {
    const style = document.createElement('style');
    style.id = 'ubx-update-modal-styles';
    style.textContent = `
      .ubx-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: ${theme["--shadow-color"]};
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
      }
    
      .ubx-modal-overlay.active {
        opacity: 1;
        visibility: visible;
      }
    
      .ubx-modal-content {
        background-color: ${theme["--card-color"]};
        color: ${theme["--text-primary"]};
        border-radius: 8px;
        padding: 30px;
        width: 90%;
        max-width: 400px;
        box-shadow: 0 5px 15px ${theme["--shadow-color"]};
        text-align: center;
        transform: translateY(-20px);
        transition: transform 0.3s ease;
        border: 1px solid ${theme["--border-color"]};
      }
    
      .ubx-modal-overlay.active .ubx-modal-content {
        transform: translateY(0);
      }
    
      .ubx-modal-content h2 {
        color: ${theme["--primary-color"]};
        margin-top: 0;
        margin-bottom: 20px;
        font-size: 1.8em;
      }
    
      .ubx-modal-content p {
        color: ${theme["--text-secondary"]};
        margin-bottom: 25px;
        line-height: 1.5;
        font-size: 1.1em;
      }
    
      .ubx-modal-button {
        background-color: ${theme["--primary-color"]};
        color: ${theme["--text-primary"]};
        border: none;
        padding: 12px 25px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 1.1em;
        font-weight: 600;
        transition: background-color 0.2s ease, transform 0.1s ease;
      }
    
      .ubx-modal-button:hover {
        background-color: ${theme["--primary-hover"]};
        transform: translateY(-1px);
      }
    
      .ubx-modal-button:active {
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);
    }
    
    function createModal() {
    // Create overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'ubx-modal-overlay';
    modalOverlay.id = 'ubx-update-modal-overlay';
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'ubx-modal-content';
    
    // Create title
    const title = document.createElement('h2');
    title.textContent = 'UBX Update Available!';
    modalContent.appendChild(title);
    
    // Create message
    const message = document.createElement('p');
    message.textContent = 'A new version of UBX is available. Click below to update.';
    modalContent.appendChild(message);
    
    // Create update button
    const updateButton = document.createElement('button');
    updateButton.className = 'ubx-modal-button';
    updateButton.textContent = 'Update'; // Changed button text
    updateButton.addEventListener('click', () => {
      window.open(UPDATE_URL, '_blank'); // Open in new tab
      // Optionally, you might want to close the modal after the button is clicked
      // modalOverlay.classList.remove('active');
    });
    modalContent.appendChild(updateButton);
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    return modalOverlay;
    }
    
    function showModal(modalElement) {
    modalElement.classList.add('active');
    }
    
    function setNextShowTime() {
    const nextShowTime = Date.now() + TWENTY_FOUR_HOURS_MS;
    localStorage.setItem(LOCAL_STORAGE_KEY, nextShowTime.toString());
    }
    
    function getNextShowTime() {
    const storedTime = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storedTime ? parseInt(storedTime, 10) : 0; // Default to 0 if not set
    }
    
    function init() {
    // Inject styles first
    if (!document.getElementById('ubx-update-modal-styles')) {
      createModalStyles();
    }
    
    const nextShow = getNextShowTime();
    const currentTime = Date.now();
    
    if (currentTime >= nextShow) {
      const modal = createModal();
      showModal(modal);
      setNextShowTime(); // Set the next show time immediately after showing
    }
    }
    
    // Run the initialization when the DOM is fully loaded
    if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    } else {
    init();
    }
    })();
    document.addEventListener("DOMContentLoaded", () => {
    const fullscreenButton = document.getElementById("fullscreen-toggle-btn");
    
    fullscreenButton.addEventListener("click", () => {
    const activePanel = document.querySelector(".tab-panel.active");
    if (!activePanel) {
      console.warn("No active tab panel found for fullscreen.");
      return;
    }
    
    let elementToFullscreen = null;
    
    // Determine which element to fullscreen based on the active tab
    if (
      activePanel.id === "vpn-tab" ||
      activePanel.id === "games-tab" ||
      activePanel.id === "ai-tab" ||
      activePanel.id === "chat-tab"
    ) {
      elementToFullscreen = activePanel.querySelector("iframe");
    } else if (activePanel.id === "labs-tab") {
      // For labs, fullscreen the entire client-container or a specific content area
      elementToFullscreen = activePanel.querySelector(".client-container");
      // If you want only the article content area:
      // elementToFullscreen = activePanel.querySelector("#labsContentArea");
    } else if (activePanel.id === "settings-tab") {
      // For settings, fullscreen the settings-content div
      elementToFullscreen = activePanel.querySelector(".settings-content");
    }
    
    if (elementToFullscreen) {
      if (document.fullscreenElement) {
        // If already in fullscreen, exit
        document.exitFullscreen();
      } else {
        // Request fullscreen for the determined element
        if (elementToFullscreen.requestFullscreen) {
          elementToFullscreen.requestFullscreen();
        } else if (elementToFullscreen.mozRequestFullScreen) {
          /* Firefox */
          elementToFullscreen.mozRequestFullScreen();
        } else if (elementToFullscreen.webkitRequestFullscreen) {
          /* Chrome, Safari and Opera */
          elementToFullscreen.webkitRequestFullscreen();
        } else if (elementToFullscreen.msRequestFullscreen) {
          /* IE/Edge */
          elementToFullscreen.msRequestFullscreen();
        } else {
          console.warn("Fullscreen API not supported by this element or browser.");
        }
      }
    } else {
      console.warn("No suitable element found for fullscreen in the active tab.");
    }
    });
    
    // Update fullscreen button icon when fullscreen state changes
    document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
      fullscreenButton.querySelector("i").className = "fa-solid fa-compress"; // Change to compress icon
    } else {
      fullscreenButton.querySelector("i").className = "fa-solid fa-expand"; // Change to expand icon
    }
    });
    });
    let inFrame;try{inFrame=window!==top}catch(e){inFrame=!0}
if(!localStorage.getItem("ab"))localStorage.setItem("ab",!0);if(!inFrame&&!navigator.userAgent.includes("Firefox")&&localStorage.getItem("ab")==="true"){const popup=open("about:blank","_blank");if(!popup||popup.closed){alert("UBX | Please allow popups for this client.",)}else{const doc=popup.document;const iframe=doc.createElement("iframe");const style=iframe.style;const link=doc.createElement("link");const name=localStorage.getItem("name")||"Home";const icon=localStorage.getItem("icon")||"https://www.gstatic.com/classroom/favicon.ico";doc.title=name;link.rel="icon";link.href=icon;iframe.src=location.href;style.position="fixed";style.top=style.bottom=style.left=style.right=0;style.border=style.outline="none";style.width=style.height="100%";doc.head.appendChild(link);doc.body.appendChild(iframe);const pLink=localStorage.getItem(encodeURI("pLink"))||getRandomUrl();location.replace(pLink);const script=doc.createElement("script");script.textContent=`
      window.onbeforeunload = function (event) {
        const confirmationMessage = 'UBX | Please confirm you are trying to leave the UBX Client.';
        (event || window.event).returnValue = confirmationMessage;
        return confirmationMessage;
      };
    `;doc.head.appendChild(script)}}
function getRandomUrl(){const randomUrls=["https://classroom.google.com",];return randomUrls[randRange(0,randomUrls.length)]}
function randRange(min,max){return Math.floor(Math.random()*(max-min)+min)}