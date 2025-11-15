// ===============================================
// UBX Standalone Legal Dialog Module
// Version: 1.0.0
// Designed to be theme-aware (Light/Dark) and self-contained.
// ===============================================

class UBXLegalDialog {
    constructor(options = {}) {
      // Default settings for the dialog
      this.settings = {
        title: "UBX License Agreement",
        storageKey: "hideUBXLegalDialog", // Unique key for this standalone dialog
        content: `
          <p><strong>Lorem Group U.S. Proprietary License Agreement</strong></p>
          <p>By using or accessing the software provided under this license (the "Software"), you acknowledge that you have read and understood this agreement and agree to be bound by its terms. The Software is owned by Lorem Group U.S. and is provided to you solely for personal use, and no rights are granted to modify, distribute, or sublicense the Software in any way.</p>
          
          <p><strong>1. Restrictions</strong></p>
          <ul>
              <li>Modifying the Software in any manner, including reverse engineering, decompiling, or disassembling the Software for any purpose.</li>
              <li>Distributing the Software, whether in original or modified form, to any third party.</li>
              <li>Using the Software without accepting the full terms of this License Agreement.</li>
              <li>Creating derivative works based on the Software.</li>
              <li>Exporting the Software in violation of any applicable laws.</li>
          </ul>
          
          <p><strong>2. No License for Commercial Use</strong></p>
          <p>The Software is strictly for personal, non-commercial use only. Any commercial use is prohibited. Violation will result in immediate termination of this license.</p>
          
          <p><strong>3. No Warranty</strong></p>
          <p>The Software is provided "as-is," and Lorem Group U.S. makes no warranties. You assume full responsibility for any risks.</p>
          
          <p><strong>4. Enforcement and Violations</strong></p>
          <p>Lorem Group U.S. reserves the right to immediately terminate your license and pursue legal action for any violations. You agree to indemnify Lorem Group U.S. for any damages, costs, or expenses arising from your breach.</p>
          
          <p><strong>5. Governing Law</strong></p>
          <p>This Agreement shall be governed by the laws of the jurisdiction where Lorem Group U.S. is located.</p>
          
          <p><strong>6. Acceptance</strong></p>
          <p>By downloading, installing, or using the Software, you confirm you have read and understood this License Agreement and agree to be bound by its terms.</p>
          
          <div class="legal-links">
              <a target="_blank" href="https://codesurf.my.canva.site/tos">Terms</a>
              <a target="_blank" href="https://mygamely.my.canva.site/privacy">Privacy</a>
              <a target="_blank" href="https://codesurf.my.canva.site/aup">AUP</a>
              <a target="_blank" href="https://codesurf.my.canva.site/end-user-license-agreement">EULA</a>
          </div>
        `,
        buttons: {
          agree: {
            text: "I Agree",
            action: () => {
              localStorage.setItem(this.settings.storageKey, "true");
              this.close();
            },
          },
        },
        // You can add more customizable options here if needed, like draggable etc.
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
      if (document.getElementById("ubx-legal-dialog-styles")) {
        return; // Styles already injected
      }
  
      const style = document.createElement("style");
      style.id = "ubx-legal-dialog-styles";
      style.textContent = `
        /* Common Variables */
        :root {
            --ubx-legal-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            --ubx-legal-radius: 8px;
            --ubx-legal-transition: 0.2s ease-in-out;
            --ubx-legal-shadow-strength: 0.25;
        }
  
        /* Light Theme Defaults */
        .ubx-legal-dialog-overlay {
            --ubx-legal-overlay-bg: rgba(0, 0, 0, 0.6);
            --ubx-legal-bg-color: #ffffff;
            --ubx-legal-card-color: #f0f0f0; /* For header/footer areas */
            --ubx-legal-text-primary: #333333;
            --ubx-legal-text-secondary: #666666;
            --ubx-legal-border-color: #e0e0e0;
            --ubx-legal-primary-color: #007bff;
            --ubx-legal-primary-hover: #005ce6;
            --ubx-legal-shadow-color: rgba(0, 0, 0, var(--ubx-legal-shadow-strength));
        }
  
        /* Dark Theme Overrides (applies if .dark-theme is on body) */
        body.dark-theme .ubx-legal-dialog-overlay {
            --ubx-legal-overlay-bg: rgba(0, 0, 0, 0.8);
            --ubx-legal-bg-color: #1a1a2e; /* UBX Dark background */
            --ubx-legal-card-color: #2a2a44; /* UBX Dark card color */
            --ubx-legal-text-primary: #e0e0f0;
            --ubx-legal-text-secondary: #a0a0c0;
            --ubx-legal-border-color: #3b3b5c;
            --ubx-legal-primary-color: #bb86fc; /* UBX Dark primary orange/purple */
            --ubx-legal-primary-hover: #9c27b0;
            --ubx-legal-shadow-color: rgba(0, 0, 0, calc(var(--ubx-legal-shadow-strength) * 1.5)); /* Stronger shadow in dark theme */
        }
  
  
        /* Dialog Overlay */
        .ubx-legal-dialog-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: var(--ubx-legal-overlay-bg);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 99999; /* Very high z-index to ensure visibility */
            opacity: 0;
            visibility: hidden;
            transition: opacity var(--ubx-legal-transition), visibility var(--ubx-legal-transition);
            font-family: var(--ubx-legal-font);
        }
        .ubx-legal-dialog-overlay.open {
            opacity: 1;
            visibility: visible;
        }
  
        /* Dialog Box */
        .ubx-legal-dialog-box {
            background-color: var(--ubx-legal-bg-color);
            border-radius: var(--ubx-legal-radius);
            box-shadow: 0 10px 40px var(--ubx-legal-shadow-color);
            width: 90%;
            max-width: 700px; /* Wider for legal text */
            display: flex;
            flex-direction: column;
            overflow: hidden;
            transform: translateY(20px) scale(0.98);
            transition: transform var(--ubx-legal-transition);
            border: 1px solid var(--ubx-legal-border-color);
            color: var(--ubx-legal-text-primary);
        }
        .ubx-legal-dialog-overlay.open .ubx-legal-dialog-box {
            transform: translateY(0) scale(1);
        }
  
        /* Header */
        .ubx-legal-dialog-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.2rem 1.8rem;
            background-color: var(--ubx-legal-card-color); /* Use card color for header */
            border-bottom: 1px solid var(--ubx-legal-border-color);
        }
        .ubx-legal-dialog-title {
            font-size: 1.6rem;
            font-weight: bold;
            margin: 0;
            color: var(--ubx-legal-primary-color);
        }
        /* Close button can be added if needed, but legal dialogs often only have "I Agree" */
  
        /* Content */
        .ubx-legal-dialog-content {
            padding: 1.5rem 1.8rem;
            line-height: 1.7;
            max-height: 70vh; /* Allow plenty of scroll space */
            overflow-y: auto;
            font-size: 0.95rem;
        }
        .ubx-legal-dialog-content p {
            margin-bottom: 1em;
            color: var(--ubx-legal-text-primary);
        }
        .ubx-legal-dialog-content strong {
            color: var(--ubx-legal-text-primary);
        }
        .ubx-legal-dialog-content ul {
            margin-left: 1.5rem;
            margin-bottom: 1em;
            list-style-type: disc;
        }
        .ubx-legal-dialog-content ul li {
            margin-bottom: 0.5em;
            color: var(--ubx-legal-text-secondary);
        }
        .ubx-legal-dialog-content .legal-links {
            margin-top: 1.5rem;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            justify-content: center;
        }
        .ubx-legal-dialog-content .legal-links a {
            display: inline-block;
            padding: 0.6rem 1rem;
            background-color: var(--ubx-legal-border-color);
            color: var(--ubx-legal-text-secondary);
            text-decoration: none;
            border-radius: var(--ubx-legal-radius);
            transition: background-color var(--ubx-legal-transition), color var(--ubx-legal-transition);
            font-size: 0.9em;
        }
        .ubx-legal-dialog-content .legal-links a:hover {
            background-color: var(--ubx-legal-primary-hover);
            color: var(--ubx-legal-text-primary);
        }
  
  
        /* Footer */
        .ubx-legal-dialog-footer {
            display: flex;
            justify-content: flex-end;
            padding: 1rem 1.8rem;
            background-color: var(--ubx-legal-card-color); /* Consistent with header */
            border-top: 1px solid var(--ubx-legal-border-color);
        }
  
        /* Buttons */
        .ubx-legal-dialog-button {
            padding: 0.8rem 1.5rem;
            font-size: 1rem;
            font-weight: bold;
            border: none;
            border-radius: var(--ubx-legal-radius);
            cursor: pointer;
            transition: all var(--ubx-legal-transition);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .ubx-legal-dialog-button.primary {
            background-color: var(--ubx-legal-primary-color);
            color: var(--ubx-legal-text-primary); /* Often white or light in dark themes */
        }
        .ubx-legal-dialog-button.primary:hover {
            background-color: var(--ubx-legal-primary-hover);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        .ubx-legal-dialog-button.primary:active {
            transform: translateY(0);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
  
        /* Prevent background scrolling when dialog is open */
        .ubx-legal-dialog-no-scroll {
          overflow: hidden !important;
        }
  
        /* Basic responsive adjustments */
        @media (max-width: 600px) {
            .ubx-legal-dialog-box {
                max-width: 95%;
                margin: 10px; /* Small margin on mobile */
            }
            .ubx-legal-dialog-header,
            .ubx-legal-dialog-footer {
                padding: 0.8rem 1rem;
            }
            .ubx-legal-dialog-title {
                font-size: 1.3rem;
            }
            .ubx-legal-dialog-content {
                padding: 1rem;
            }
            .ubx-legal-dialog-button {
                padding: 0.6rem 1rem;
                font-size: 0.9rem;
            }
        }
      `;
      document.head.appendChild(style);
    }
  
    /**
     * Creates the DOM structure for the legal dialog.
     */
    _createDOM() {
      // 1. Overlay
      this.overlayEl = document.createElement("div");
      this.overlayEl.className = "ubx-legal-dialog-overlay";
      // Apply dark theme class if detected
      if (this._isDarkMode) {
        document.body.classList.add("dark-theme"); // Ensure body has dark-theme for CSS variables
      }
  
      // 2. Dialog Box
      this.dialogEl = document.createElement("div");
      this.dialogEl.className = "ubx-legal-dialog-box";
  
      // 3. Header
      const headerEl = document.createElement("div");
      headerEl.className = "ubx-legal-dialog-header";
      const titleEl = document.createElement("h2");
      titleEl.className = "ubx-legal-dialog-title";
      titleEl.textContent = this.settings.title;
      headerEl.appendChild(titleEl);
      this.dialogEl.appendChild(headerEl);
  
      // 4. Content
      const contentEl = document.createElement("div");
      contentEl.className = "ubx-legal-dialog-content";
      contentEl.innerHTML = this.settings.content;
      this.dialogEl.appendChild(contentEl);
  
      // 5. Footer & Buttons
      const footerEl = document.createElement("div");
      footerEl.className = "ubx-legal-dialog-footer";
  
      // Add 'I Agree' button
      const agreeButton = document.createElement("button");
      agreeButton.className = "ubx-legal-dialog-button primary";
      agreeButton.textContent = this.settings.buttons.agree.text;
      agreeButton.addEventListener("click", this.settings.buttons.agree.action);
      footerEl.appendChild(agreeButton);
  
      this.dialogEl.appendChild(footerEl);
      this.overlayEl.appendChild(this.dialogEl);
    }
  
    /**
     * Initializes and shows the legal dialog if it hasn't been dismissed before.
     */
    init() {
      if (localStorage.getItem(this.settings.storageKey) !== "true") {
        this.show();
      }
    }
  
    /**
     * Shows the legal dialog.
     */
    show() {
      this._injectCSS(); // Ensure CSS is present
  
      if (!this.overlayEl) {
        this._createDOM(); // Create DOM elements if not already present
      }
  
      document.body.appendChild(this.overlayEl);
      document.body.classList.add("ubx-legal-dialog-no-scroll"); // Prevent background scrolling
  
      // Trigger opening animation
      requestAnimationFrame(() => {
        this.overlayEl.classList.add("open");
      });
    }
  
    /**
     * Closes the legal dialog.
     */
    close() {
      if (!this.overlayEl) return;
  
      this.overlayEl.classList.remove("open");
      document.body.classList.remove("ubx-legal-dialog-no-scroll");
  
      // Remove from DOM after transition
      setTimeout(() => {
        if (document.body.contains(this.overlayEl)) {
          document.body.removeChild(this.overlayEl);
        }
        this.overlayEl = null; // Reset for next show
      }, 200); // Match CSS transition duration
    }
  }
  
  // Immediately instantiate and initialize the legal dialog when this module loads.
  // This is the common pattern for "auto-opening" a dialog on page load.
  document.addEventListener("DOMContentLoaded", () => {
    new UBXLegalDialog().init();
  });
  
  // Optionally, if you want to expose the class for manual instantiation later,
  // you can do so, but for a "self-opening" legal dialog, it's often not needed.
  // window.UBXLegalDialog = UBXLegalDialog;