// ===============================================
// UBX Standalone News Dialog Module
// Version: 1.0.0
// Designed to be theme-aware (Light/Dark) and self-contained.
// ===============================================

class UBXNewsDialog {
    constructor(options = {}) {
      // Default settings for the dialog
      this.settings = {
        title: "UBX News!",
        storageKey: "hideUBXNewsDialog", // Unique key for this standalone dialog
        content: `
          <h2>Welcome to UBX v7.0.0!</h2>
          <p>We're thrilled to announce a major update. UBX v7.0.0 has been released, bringing a completely modernized interface and enhanced performance to stop censorship and provide you with seamless, free browsing.</p>
          <p>Our team has worked hard to revamp the entire site, focusing on a cleaner design, smoother navigation, and even more robust anti-censorship capabilities.</p>
          <p>Thank you for being a part of the UBX community! We hope you enjoy the new experience.</p>
          <p>Best regards,<br>The UBX Team</p>
        `,
        buttons: {
          gotIt: {
            text: "Got it!",
            action: () => this.close(), // Default action for "Got it" button
          },
        },
        showDoNotShowAgain: true, // Option to show "Do not show again" checkbox/button
        closeOnOverlayClick: true,
        draggable: false, // News dialog typically not draggable
      };
  
      // Merge provided options
      Object.assign(this.settings, options);
  
      this.overlayEl = null; // HTML element for the entire overlay
      this.dialogEl = null; // HTML element for the dialog box itself
  
      this._isDarkMode = this._checkDarkMode(); // Check theme on instantiation
    }
  
    /**
     * Checks if the application is currently in dark mode based on localStorage.
     * @returns {boolean} True if dark mode is detected, false otherwise.
     */
    _checkDarkMode() {
      return localStorage.getItem("lorem_client_theme") === "dark-theme";
    }
  
    /**
     * Injects the necessary CSS for the dialog into the <head>.
     * This CSS uses internal variables for standalone operation,
     * with overrides for dark mode.
     */
    _injectCSS() {
      if (document.getElementById("ubx-news-dialog-styles")) {
        return; // Styles already injected
      }
  
      const style = document.createElement("style");
      style.id = "ubx-news-dialog-styles";
      style.textContent = `
        /* Common Variables */
        :root {
            --ubx-news-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            --ubx-news-radius: 8px;
            --ubx-news-transition: 0.2s ease-in-out;
            --ubx-news-shadow-strength: 0.25;
        }
  
        /* Light Theme Defaults */
        .ubx-news-dialog-overlay {
            --ubx-news-overlay-bg: rgba(0, 0, 0, 0.6);
            --ubx-news-bg-color: #ffffff;
            --ubx-news-card-color: #f0f0f0; /* For header/footer areas */
            --ubx-news-text-primary: #333333;
            --ubx-news-text-secondary: #666666;
            --ubx-news-border-color: #e0e0e0;
            --ubx-news-primary-color: #007bff;
            --ubx-news-primary-hover: #005ce6;
            --ubx-news-shadow-color: rgba(0, 0, 0, var(--ubx-news-shadow-strength));
            --ubx-news-link-color: #007bff;
        }
  
        /* Dark Theme Overrides (applies if .dark-theme is on body) */
        body.dark-theme .ubx-news-dialog-overlay {
            --ubx-news-overlay-bg: rgba(0, 0, 0, 0.8);
            --ubx-news-bg-color: #1a1a2e; /* UBX Dark background */
            --ubx-news-card-color: #2a2a44; /* UBX Dark card color */
            --ubx-news-text-primary: #e0e0f0;
            --ubx-news-text-secondary: #a0a0c0;
            --ubx-news-border-color: #3b3b5c;
            --ubx-news-primary-color: #f5580a; /* UBX Dark primary orange */
            --ubx-news-primary-hover: #d74d08;
            --ubx-news-shadow-color: rgba(0, 0, 0, calc(var(--ubx-news-shadow-strength) * 1.5)); /* Stronger shadow in dark theme */
            --ubx-news-link-color: var(--ubx-news-primary-color);
        }
  
  
        /* Dialog Overlay */
        .ubx-news-dialog-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: var(--ubx-news-overlay-bg);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 99998; /* Lower than legal, higher than app */
            opacity: 0;
            visibility: hidden;
            transition: opacity var(--ubx-news-transition), visibility var(--ubx-news-transition);
            font-family: var(--ubx-news-font);
        }
        .ubx-news-dialog-overlay.open {
            opacity: 1;
            visibility: visible;
        }
  
        /* Dialog Box */
        .ubx-news-dialog-box {
            background-color: var(--ubx-news-bg-color);
            border-radius: var(--ubx-news-radius);
            box-shadow: 0 10px 40px var(--ubx-news-shadow-color);
            width: 90%;
            max-width: 550px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            transform: translateY(20px) scale(0.98);
            transition: transform var(--ubx-news-transition);
            border: 1px solid var(--ubx-news-border-color);
            color: var(--ubx-news-text-primary);
        }
        .ubx-news-dialog-overlay.open .ubx-news-dialog-box {
            transform: translateY(0) scale(1);
        }
  
        /* Header */
        .ubx-news-dialog-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.2rem 1.8rem;
            background-color: var(--ubx-news-card-color);
            border-bottom: 1px solid var(--ubx-news-border-color);
        }
        .ubx-news-dialog-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin: 0;
            color: var(--ubx-news-primary-color);
        }
        .ubx-news-dialog-close-btn {
            font-family: Arial, sans-serif;
            font-size: 1.8rem;
            font-weight: bold;
            color: var(--ubx-news-text-secondary);
            background: none;
            border: none;
            cursor: pointer;
            line-height: 1;
            padding: 0 0.25rem;
            transition: color var(--ubx-news-transition);
        }
        .ubx-news-dialog-close-btn:hover {
            color: var(--ubx-news-primary-color);
        }
  
        /* Content */
        .ubx-news-dialog-content {
            padding: 1.8rem;
            line-height: 1.7;
            max-height: 60vh;
            overflow-y: auto;
            font-size: 0.95rem;
        }
        .ubx-news-dialog-content h2 {
            font-size: 1.6rem;
            color: var(--ubx-news-primary-color);
            margin-bottom: 0.8em;
            font-weight: bold;
        }
        .ubx-news-dialog-content p {
            margin-bottom: 1em;
            color: var(--ubx-news-text-primary);
        }
        .ubx-news-dialog-content a {
            color: var(--ubx-news-link-color);
            text-decoration: underline;
            transition: color var(--ubx-news-transition);
        }
        .ubx-news-dialog-content a:hover {
            color: var(--ubx-news-primary-hover);
            text-decoration: none;
        }
  
        /* Footer */
        .ubx-news-dialog-footer {
            display: flex;
            justify-content: flex-end; /* Default button to right */
            gap: 0.8rem;
            padding: 1rem 1.8rem;
            background-color: var(--ubx-news-card-color);
            border-top: 1px solid var(--ubx-news-border-color);
        }
  
        /* Buttons */
        .ubx-news-dialog-button {
            padding: 0.8rem 1.5rem;
            font-size: 1rem;
            font-weight: bold;
            border: none;
            border-radius: var(--ubx-news-radius);
            cursor: pointer;
            transition: all var(--ubx-news-transition);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .ubx-news-dialog-button.primary {
            background-color: var(--ubx-news-primary-color);
            color: var(--ubx-news-text-primary);
        }
        .ubx-news-dialog-button.primary:hover {
            background-color: var(--ubx-news-primary-hover);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        .ubx-news-dialog-button.primary:active {
            transform: translateY(0);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .ubx-news-dialog-button.link { /* Style for "Do not show again" */
            background: none;
            color: var(--ubx-news-text-secondary);
            font-weight: normal;
            text-decoration: underline;
            margin-right: auto; /* Push to left */
            box-shadow: none;
        }
        .ubx-news-dialog-button.link:hover {
            color: var(--ubx-news-primary-color);
            text-decoration: none;
        }
  
        /* Prevent background scrolling when dialog is open */
        .ubx-news-dialog-no-scroll {
          overflow: hidden !important;
        }
  
        /* Basic responsive adjustments */
        @media (max-width: 600px) {
            .ubx-news-dialog-box {
                max-width: 95%;
                margin: 10px;
            }
            .ubx-news-dialog-header,
            .ubx-news-dialog-footer {
                padding: 0.8rem 1rem;
            }
            .ubx-news-dialog-title {
                font-size: 1.3rem;
            }
            .ubx-news-dialog-content {
                padding: 1rem;
            }
            .ubx-news-dialog-button {
                padding: 0.6rem 1rem;
                font-size: 0.9rem;
            }
        }
      `;
      document.head.appendChild(style);
    }
  
    /**
     * Creates the DOM structure for the news dialog.
     */
    _createDOM() {
      // 1. Overlay
      this.overlayEl = document.createElement("div");
      this.overlayEl.className = "ubx-news-dialog-overlay";
      // Apply dark theme class to body if detected for CSS variables
      if (this._isDarkMode) {
        document.body.classList.add("dark-theme");
      }
  
      // 2. Dialog Box
      this.dialogEl = document.createElement("div");
      this.dialogEl.className = "ubx-news-dialog-box";
  
      // 3. Header
      const headerEl = document.createElement("div");
      headerEl.className = "ubx-news-dialog-header";
      const titleEl = document.createElement("h2");
      titleEl.className = "ubx-news-dialog-title";
      titleEl.textContent = this.settings.title;
      headerEl.appendChild(titleEl);
      const closeBtn = document.createElement("button");
      closeBtn.className = "ubx-news-dialog-close-btn";
      closeBtn.innerHTML = "&times;"; // '×' symbol
      closeBtn.addEventListener("click", () => this.close());
      headerEl.appendChild(closeBtn);
      this.dialogEl.appendChild(headerEl);
  
      // 4. Content
      const contentEl = document.createElement("div");
      contentEl.className = "ubx-news-dialog-content";
      contentEl.innerHTML = this.settings.content;
      this.dialogEl.appendChild(contentEl);
  
      // 5. Footer & Buttons
      const footerEl = document.createElement("div");
      footerEl.className = "ubx-news-dialog-footer";
  
      // Add "Do not show again" button if enabled
      if (this.settings.showDoNotShowAgain) {
        const dnsaButton = document.createElement("button");
        dnsaButton.className = "ubx-news-dialog-button link";
        dnsaButton.textContent = "Do not show news again";
        dnsaButton.addEventListener("click", () => {
          localStorage.setItem(this.settings.storageKey, "true");
          this.close();
        });
        footerEl.appendChild(dnsaButton); // Added to the left of other buttons
      }
  
      // Add main action button (e.g., "Got it!")
      const actionButton = document.createElement("button");
      actionButton.className = "ubx-news-dialog-button primary";
      actionButton.textContent = this.settings.buttons.gotIt.text;
      actionButton.addEventListener("click", this.settings.buttons.gotIt.action);
      footerEl.appendChild(actionButton);
  
      this.dialogEl.appendChild(footerEl);
      this.overlayEl.appendChild(this.dialogEl);
    }
  
    /**
     * Initializes and shows the news dialog if it hasn't been dismissed before.
     */
    init() {
      if (localStorage.getItem(this.settings.storageKey) !== "true") {
        this.show();
      }
    }
  
    /**
     * Shows the news dialog.
     */
    show() {
      this._injectCSS(); // Ensure CSS is present
  
      if (!this.overlayEl) {
        this._createDOM(); // Create DOM elements if not already present
      }
  
      document.body.appendChild(this.overlayEl);
      document.body.classList.add("ubx-news-dialog-no-scroll"); // Prevent background scrolling
  
      // Trigger opening animation
      requestAnimationFrame(() => {
        this.overlayEl.classList.add("open");
      });
    }
  
    /**
     * Closes the news dialog.
     */
    close() {
      if (!this.overlayEl) return;
  
      this.overlayEl.classList.remove("open");
      document.body.classList.remove("ubx-news-dialog-no-scroll");
  
      // Remove from DOM after transition
      setTimeout(() => {
        if (document.body.contains(this.overlayEl)) {
          document.body.removeChild(this.overlayEl);
        }
        this.overlayEl = null; // Reset for next show
      }, 200); // Match CSS transition duration
    }
  }
  
  // Immediately instantiate and initialize the news dialog when this module loads.
  document.addEventListener("DOMContentLoaded", () => {
    new UBXNewsDialog().init();
  });
  
  // Optionally, expose the class if you need to manually trigger news dialogs later
  // window.UBXNewsDialog = UBXNewsDialog;