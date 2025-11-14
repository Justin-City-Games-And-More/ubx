function get_cookie(cookie_name) {
    const value = "; " + document.cookie;
    const parts = value.split("; " + cookie_name + "=");
    if (parts.length === 2) return parts.pop().split(";").shift();
}

let dynamicThemeStyle = null;
let particleInterval = null;
let particlesRunning = true;
window.currentParticleOpacity = "0.15";

window.applyTheme = function(themeName) {
    console.log(`Applying theme: ${themeName}`);
    let particlecolor, backgroundValue, opacitychange, hovercolor, navcolor, glow, textcolor, primaryColor, primaryHover, primaryLight, sidebarBg, surface, textPrimary, textSecondary, textTertiary, border, shadow;

    switch (themeName) {
        case "space":
            primaryColor = "#e95420";
            primaryHover = "#cc3a0b";
            primaryLight = "rgba(233, 84, 32, 0.1)";
            backgroundValue = "#121212";
            sidebarBg = "#1a1a1a";
            surface = "#242424";
            textPrimary = "#ffffff";
            textSecondary = "#e0e0e0";
            textTertiary = "#a0a0a0";
            border = "rgba(255, 255, 255, 0.1)";
            shadow = "0 8px 24px rgba(0, 0, 0, 0.2)";

            particlecolor = primaryColor;
            opacitychange = "0.15";
            glow = `0 0 35px 15px ${primaryLight.replace('0.1)', '0.5)')}`;
            break;
            case "npart":
            primaryColor = "#e95420";
            primaryHover = "#cc3a0b";
            primaryLight = "rgba(233, 84, 32, 0.1)";
            backgroundValue = "#121212";
            sidebarBg = "#1a1a1a";
            surface = "#242424";
            textPrimary = "#ffffff";
            textSecondary = "#e0e0e0";
            textTertiary = "#a0a0a0";
            border = "rgba(255, 255, 255, 0.1)";
            shadow = "0 0px 0px rgba(0, 0, 0, 0.2)";

            particlecolor = primaryColor;
            opacitychange = "0.15";
            glow = `0 0 0px 0px ${primaryLight.replace('0.1)', '0.5)')}`;
            break;
case "custom-background":
            primaryColor = "#00bcd4"; 
            primaryHover = "#0097a7";
            primaryLight = "rgba(0, 188, 212, 0.1)";
            backgroundValue = "linear-gradient(145deg, #0f2027, #203a43, #2c5364)";
            sidebarBg = "rgba(255, 255, 255, 0.05)";
            surface = "rgba(255, 255, 255, 0.1)";
            textPrimary = "#ffffff";
            textSecondary = "#e0f7fa";
            textTertiary = "#b0bec5";
            border = "rgba(255, 255, 255, 0.2)";
            shadow = "0 8px 32px rgba(0, 0, 0, 0.3)";

            particlecolor = "#ffffff";
            opacitychange = "0.25";
            glow = "0 0 0px 0px rgba(255, 255, 255, 0.3)";
            break;

        case "ocean":
            primaryColor = "#007bff";
            primaryHover = "#0056b3";
            primaryLight = "rgba(0, 123, 255, 0.1)";
            backgroundValue = "#0a2a4f";
            sidebarBg = "#103d6e";
            surface = "#1a4c80";
            textPrimary = "#ffffff";
            textSecondary = "#e0f0ff";
            textTertiary = "#a0c0e0";
            border = "rgba(255, 255, 255, 0.15)";
            shadow = "0 8px 24px rgba(0, 0, 0, 0.3)";

            particlecolor = "#6fa8dc";
            opacitychange = "0.2";
            glow = "0 0 105px 55px rgba(6, 57, 112, 0.5)";

            break;

        case "fire and ice":
             primaryColor = "#ff4500";
             primaryHover = "#cc3a00";
             primaryLight = "rgba(255, 69, 0, 0.1)";
             backgroundValue = "linear-gradient(135deg, #ff4500 0%, #1e90ff 100%)";
             sidebarBg = "rgba(10, 10, 10, 0.8)";
             surface = "rgba(30, 30, 30, 0.8)";
             textPrimary = "#ffffff";
             textSecondary = "#f0f0f0";
             textTertiary = "#c0c0c0";
             border = "rgba(255, 255, 255, 0.2)";
             shadow = "0 8px 24px rgba(0, 0, 0, 0.4)";

             particlecolor = "#cfe2f3";
             opacitychange = "0.2";
             glow = "0 0 8px 2px rgba(255, 255, 255, 0.6)";
            break;

        case "thanksgiving":
            primaryColor = "#fc9003";
            primaryHover = "#c27002";
            primaryLight = "rgba(252, 144, 3, 0.1)";
            backgroundValue = "#856100";
            sidebarBg = "#6e4f00";
            surface = "#9c7300";
            textPrimary = "#fff8e1";
            textSecondary = "#f5eacb";
            textTertiary = "#d3c8a8";
            border = "rgba(255, 248, 225, 0.15)";
            shadow = "0 8px 24px rgba(40, 30, 10, 0.3)";

            particlecolor = "#870020";
            opacitychange = "0.2";
            glow = "0 0 10px 2px rgba(135, 0, 32, 0.4)";
            break;

        case "beach":
            primaryColor = "#00a8cc";
            primaryHover = "#007a99";
            primaryLight = "rgba(0, 168, 204, 0.1)";
            backgroundValue = "#f5e6cc";
            sidebarBg = "#e1d4b7";
            surface = "#fffaf0";
            textPrimary = "#3b2f1a";
            textSecondary = "#5a4d35";
            textTertiary = "#8a7e65";
            border = "rgba(59, 47, 26, 0.15)";
            shadow = "0 8px 24px rgba(100, 80, 50, 0.2)";

            particlecolor = "#dbd446";
            opacitychange = "0.25";
            glow = "0 0 5px 1px rgba(219, 212, 70, 0.4)";
            break;

        case "liquid glass":
            primaryColor = "#00bcd4"; 
            primaryHover = "#0097a7";
            primaryLight = "rgba(0, 188, 212, 0.1)";
            backgroundValue = "linear-gradient(145deg, #0f2027, #203a43, #2c5364)";
            sidebarBg = "rgba(255, 255, 255, 0.05)";
            surface = "rgba(255, 255, 255, 0.1)";
            textPrimary = "#ffffff";
            textSecondary = "#e0f7fa";
            textTertiary = "#b0bec5";
            border = "rgba(255, 255, 255, 0.2)";
            shadow = "0 8px 32px rgba(0, 0, 0, 0.3)";

            particlecolor = "#ffffff";
            opacitychange = "0.25";
            glow = "0 0 15px 5px rgba(255, 255, 255, 0.3)";
            break;

        case "cotton candy":
            primaryColor = "#ff80d5";
            primaryHover = "#ff4dbf";
            primaryLight = "rgba(255, 128, 213, 0.1)";
            backgroundValue = "#80dfff";
            sidebarBg = "#a0e8ff";
            surface = "#c0f0ff";
            textPrimary = "#800060";
            textSecondary = "#a00080";
            textTertiary = "#c040a0";
            border = "rgba(128, 0, 96, 0.15)";
            shadow = "0 8px 24px rgba(200, 230, 255, 0.3)";

            particlecolor = "#fab3ff";
            opacitychange = "0.25";
            glow = "0 0 15px 5px rgba(250, 179, 255, 0.5)";
            break;

        case "rainforest":
            primaryColor = "#32cd32";
            primaryHover = "#28a428";
            primaryLight = "rgba(50, 205, 50, 0.1)";
            backgroundValue = "#004d00";
            sidebarBg = "#006600";
            surface = "#008000";
            textPrimary = "#e6ffe6";
            textSecondary = "#ccffcc";
            textTertiary = "#99ff99";
            border = "rgba(204, 255, 204, 0.15)";
            shadow = "0 8px 24px rgba(0, 50, 0, 0.3)";

            particlecolor = "#4788ff";
            opacitychange = "0.2";
            glow = "0 0 12px 3px rgba(71, 136, 255, 0.5)";
            break;

        case "patriotic":
            primaryColor = "#b22234";
            primaryHover = "#8f1b2a";
            primaryLight = "rgba(178, 34, 52, 0.1)";
            backgroundValue = "#0a3161";
            sidebarBg = "#1c4a82";
            surface = "#ffffff";
            textPrimary = "#0a3161";
            textSecondary = "#1c4a82";
            textTertiary = "#b22234";
            border = "rgba(10, 49, 97, 0.2)";
            shadow = "0 8px 24px rgba(0, 0, 0, 0.2)";

            particlecolor = "#ff0000";
            opacitychange = "0.3";
            glow = "0 0 5px 2px rgba(255, 255, 255, 0.7)";
            break;

        case "sunshine":
            primaryColor = "#ffcc00";
            primaryHover = "#cca300";
            primaryLight = "rgba(255, 204, 0, 0.15)";
            backgroundValue = "#fffacd";
            sidebarBg = "#fff0a0";
            surface = "#ffffff";
            textPrimary = "#4d3d00";
            textSecondary = "#806600";
            textTertiary = "#b38f00";
            border = "rgba(77, 61, 0, 0.15)";
            shadow = "0 8px 24px rgba(200, 160, 50, 0.2)";

            particlecolor = "#ff4000";
            opacitychange = "0.2";
            glow = "0 0 15px 4px rgba(255, 64, 0, 0.5)";
            break;

        case "halloween":
            primaryColor = "#ff7518";
            primaryHover = "#cc5e13";
            primaryLight = "rgba(255, 117, 24, 0.1)";
            backgroundValue = "#1a1a1a";
            sidebarBg = "#331a00";
            surface = "#4d2800";
            textPrimary = "#ffffff";
            textSecondary = "#ffcc99";
            textTertiary = "#996633";
            border = "rgba(255, 204, 153, 0.1)";
            shadow = "0 8px 24px rgba(0, 0, 0, 0.4)";

            particlecolor = "#ff4000";
            opacitychange = "0.2";
            glow = "0 0 10px 3px rgba(255, 64, 0, 0.6)";
            break;

        case "heavenly light":
            primaryColor = "#ff6347";
            primaryHover = "#d14f3a";
            primaryLight = "rgba(255, 99, 71, 0.1)";
            backgroundValue = "#0d0d0d";
            sidebarBg = "#1f1f1f";
            surface = "#303030";
            textPrimary = "#fff0f0";
            textSecondary = "#ffe0e0";
            textTertiary = "#ffc0c0";
            border = "rgba(255, 224, 224, 0.1)";
            shadow = "0 0 50px rgba(255, 99, 71, 0.3)";

            particlecolor = primaryColor;
            opacitychange = "0.1";
            glow = "0 0 105px 55px rgba(255, 99, 71, 0.5)";
            break;

        default:
             console.warn(`Theme "${themeName}" not found, defaulting to "space".`);
             primaryColor = "#e95420"; backgroundValue = "#121212"; opacitychange = "0.15"; hovercolor = "#2a2a2a"; navcolor = "#1a1a1a"; glow = "0 0 35px 15px rgba(233, 84, 32, 0.5)"; textcolor = "#e0e0e0";

             sidebarBg = "#1a1a1a"; surface = "#242424"; textPrimary = "#ffffff"; textSecondary = "#e0e0e0"; textTertiary = "#a0a0a0"; border = "rgba(255, 255, 255, 0.1)"; shadow = "0 8px 24px rgba(0, 0, 0, 0.2)"; primaryHover = "#cc3a0b"; primaryLight = "rgba(233, 84, 32, 0.1)";
             particlecolor = primaryColor;
             break;
    }

    const root = document.documentElement;
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--primary-hover', primaryHover || primaryColor);
    root.style.setProperty('--primary-light', primaryLight || 'rgba(0,0,0,0.1)');
    root.style.setProperty('--background', backgroundValue);
    root.style.setProperty('--sidebar-bg', sidebarBg || '#1a1a1a');
    root.style.setProperty('--surface', surface || '#242424');
    root.style.setProperty('--text-primary', textPrimary || '#ffffff');
    root.style.setProperty('--text-secondary', textSecondary || '#e0e0e0');
    root.style.setProperty('--text-tertiary', textTertiary || '#a0a0a0');
    root.style.setProperty('--border', border || 'rgba(255, 255, 255, 0.1)');
    root.style.setProperty('--shadow', shadow || '0 8px 24px rgba(0, 0, 0, 0.2)');

    if (!dynamicThemeStyle) {
        dynamicThemeStyle = document.createElement('style');
        dynamicThemeStyle.id = 'dynamic-theme-styles';
        dynamicThemeStyle.type = 'text/css';
        document.head.appendChild(dynamicThemeStyle);
    }

    dynamicThemeStyle.innerHTML = `
        .particle {
            position: absolute;
            width: 0px;
            height: 0px;
            left: 50%;
            top: 50%;
            opacity: 1;
            border-radius: 50%;
            background-color: ${particlecolor};
            box-shadow: ${glow};

        }
        #particlebox {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: -1;
            pointer-events: none;
            background: transparent;
        }

    `;

    window.currentParticleOpacity = opacitychange;

    resetParticleAnimation();
};

function resetParticleAnimation() {

    if (particleInterval) {
        clearInterval(particleInterval);
        particleInterval = null;
    }

    const particleBox = document.getElementById('particlebox');
    if (particleBox) {
        particleBox.innerHTML = '';
    } else {
        console.error("Particlebox element not found for clearing.");
        return;
    }

    if (particlesRunning && window.location.pathname !== "/" && window.location.pathname !== "/chat") {
         particleInterval = setInterval(() => {
             if (!particlesRunning) {
                 clearInterval(particleInterval);
                 return;
             }
             createParticle();
         }, 100);
    }
}

function createParticle() {
    const particleBox = document.getElementById('particlebox');
    if (!particleBox) return;

    const particle = document.createElement("div");
    particle.className = "particle";
    particleBox.appendChild(particle);

    const x = Math.floor(Math.random() * window.innerWidth);
    const y = Math.floor(Math.random() * window.innerHeight);
    const speed = Math.floor(Math.random() * 4000) + 3000;
    const size = Math.floor(Math.random() * 15) + 5;

    if (typeof $ !== 'undefined') {

        $(particle).animate(
            {
                left: x + "px",
                top: y + "px",
                opacity: window.currentParticleOpacity,
                height: size + "px",
                width: size + "px"
            },
            speed,
            "linear",
            function () {
                $(this).remove();
            }
        );
    } else {

        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.height = '0px';
        particle.style.width = '0px';
        particle.animate([

            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(${x - window.innerWidth/2}px, ${y - window.innerHeight/2}px) scale(1)`, opacity: window.currentParticleOpacity, height: size + "px", width: size + "px" }
        ], {

            duration: speed,
            easing: 'linear',
            fill: 'forwards'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

document.addEventListener('DOMContentLoaded', () => {

    if (!document.getElementById('particlebox')) {
        const pBox = document.createElement('div');
        pBox.id = 'particlebox';
        document.body.insertBefore(pBox, document.body.firstChild);
        console.log("Particlebox created.");
    }

    const currentTheme = get_cookie('theme') || 'space';
    window.applyTheme(currentTheme);
    if (!get_cookie('theme')) {
         document.cookie = `theme=${currentTheme}; expires=Thu, 18 Dec 9013 12:00:00 UTC; path=/`;
    }

    if (window.location.pathname === "/home.html") {
        const form = document.getElementById("searchbox");
        if (form) {
            form.addEventListener("submit", () => {
                console.log("Stopping particles due to form submission.");
                particlesRunning = false;
                resetParticleAnimation();
            });
        }
    }
});
(function() {
    'use strict';

    const CONFIG = {
        STORAGE_KEY: 'gamelyCustomBackground',
        THEME_COOKIE: 'theme',
        CUSTOM_THEME_NAME: 'custom-background'
    };

    const utils = {
        getCookie: function(name) {
            const value = "; " + document.cookie;
            const parts = value.split("; " + name + "=");
            if (parts.length === 2) return parts.pop().split(";").shift();
            return undefined;
        },

        setCookie: function(name, value) {
            document.cookie = `${name}=${value}; expires=Thu, 18 Dec 9013 12:00:00 UTC; path=/`;
        },

        isBase64: function(str) {
            if (!str || str.length === 0) return false;
            try {
                return btoa(atob(str)) === str;
            } catch (err) {
                return false;
            }
        },

        isValidUrl: function(str) {
            try {
                new URL(str);
                return true;
            } catch {
                return false;
            }
        },

        updateStatus: function(message, type = '') {
            const statusEl = document.getElementById('customBgStatus');
            if (statusEl) {
                statusEl.textContent = message;
                statusEl.style.color = type === 'error' ? '#ef476f' : 
                                     type === 'success' ? '#06d6a0' : 
                                     type === 'info' ? '#ffd60a' : 'var(--text-tertiary)';
            }
        },

        updateOpacityDisplay: function(value) {
            const display = document.getElementById('opacityDisplay');
            if (display) {
                display.textContent = Math.round(value * 100) + '%';
            }
        }
    };

    const backgroundManager = {
        currentStyleId: 'gamely-custom-bg-style',
        previewStyleId: 'gamely-custom-bg-preview',

        apply: function(imageData, opacity = 1, size = 'cover') {
            this.remove();

            if (!imageData) return;

            let backgroundImage;
            if (utils.isBase64(imageData)) {

                const mimeType = this.detectMimeType(imageData);
                backgroundImage = `data:${mimeType};base64,${imageData}`;
            } else if (utils.isValidUrl(imageData)) {

                backgroundImage = imageData;
            } else if (imageData.startsWith('data:')) {

                backgroundImage = imageData;
            } else {
                utils.updateStatus('Invalid image data format', 'error');
                return false;
            }

            const style = document.createElement('style');
            style.id = this.currentStyleId;
            style.innerHTML = `
                body::before {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: url('${backgroundImage}');
                    background-size: ${size};
                    background-position: center;
                    background-repeat: no-repeat;
                    background-attachment: fixed;
                    opacity: ${opacity};
                    z-index: -2;
                    pointer-events: none;
                }
                #particlebox {
                    opacity: 0.3 !important;
                }
            `;

            document.head.appendChild(style);

            this.saveSettings({
                imageData: imageData,
                opacity: opacity,
                size: size,
                timestamp: Date.now()
            });

            utils.setCookie(CONFIG.THEME_COOKIE, CONFIG.CUSTOM_THEME_NAME);

            this.updateThemeSelection();

            return true;
        },

        preview: function(imageData, opacity = 1, size = 'cover') {
            this.removePreview();

            if (!imageData) return;

            let backgroundImage;
            if (utils.isBase64(imageData)) {
                const mimeType = this.detectMimeType(imageData);
                backgroundImage = `data:${mimeType};base64,${imageData}`;
            } else if (utils.isValidUrl(imageData)) {
                backgroundImage = imageData;
            } else if (imageData.startsWith('data:')) {
                backgroundImage = imageData;
            } else {
                return false;
            }

            const style = document.createElement('style');
            style.id = this.previewStyleId;
            style.innerHTML = `
                body::after {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: url('${backgroundImage}');
                    background-size: ${size};
                    background-position: center;
                    background-repeat: no-repeat;
                    background-attachment: fixed;
                    opacity: ${opacity};
                    z-index: -1;
                    border: 3px solid var(--primary);
                    box-sizing: border-box;
                    pointer-events: none;
                }
            `;

            document.head.appendChild(style);

            setTimeout(() => {
                this.removePreview();
                utils.updateStatus('Preview ended', 'info');
            }, 5000);

            return true;
        },

        remove: function() {
            const existingStyle = document.getElementById(this.currentStyleId);
            if (existingStyle) {
                existingStyle.remove();
            }

            const particleBox = document.getElementById('particlebox');
            if (particleBox) {
                particleBox.style.opacity = '';
            }

            localStorage.removeItem(CONFIG.STORAGE_KEY);

            this.clearForm();
            this.updateThemeSelection(false);
        },

        removePreview: function() {
            const previewStyle = document.getElementById(this.previewStyleId);
            if (previewStyle) {
                previewStyle.remove();
            }
        },

        detectMimeType: function(base64Data) {

            const header = base64Data.substring(0, 10);
            if (header.startsWith('/9j/')) return 'image/jpeg';
            if (header.startsWith('iVBORw0KGgo')) return 'image/png';
            if (header.startsWith('R0lGODlh')) return 'image/gif';
            if (header.startsWith('UklGR')) return 'image/webp';
            return 'image/jpeg'; 
        },

        saveSettings: function(settings) {
            localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(settings));
        },

        loadSettings: function() {
            const saved = localStorage.getItem(CONFIG.STORAGE_KEY);
            if (saved) {
                try {
                    return JSON.parse(saved);
                } catch (e) {
                    console.error('Error loading custom background settings:', e);
                }
            }
            return null;
        },

        updateThemeSelection: function(isActive = true) {

            document.querySelectorAll('.theme-option').forEach(opt => {
                opt.classList.remove('active');
            });

            this.ensureCustomThemeOption();

            if (isActive) {
                const customOption = document.querySelector('.theme-option[data-theme="' + CONFIG.CUSTOM_THEME_NAME + '"]');
                if (customOption) {
                    customOption.classList.add('active');
                }
            }
        },

        ensureCustomThemeOption: function() {
            const themeGrid = document.querySelector('.theme-grid');
            if (!themeGrid) return;

            if (document.querySelector('.theme-option[data-theme="' + CONFIG.CUSTOM_THEME_NAME + '"]')) {
                return;
            }

            const customOption = document.createElement('div');
            customOption.className = 'theme-option';
            customOption.setAttribute('data-theme', CONFIG.CUSTOM_THEME_NAME);
            customOption.innerHTML = `
                <div class="theme-preview" style="background: linear-gradient(45deg, #333, #666); position: relative;">
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 10px;">IMG</div>
                </div>
                <span>Custom</span>
            `;

            themeGrid.appendChild(customOption);
        },

        clearForm: function() {
            const input = document.getElementById('customBgInput');
            const opacity = document.getElementById('bgOpacity');
            const size = document.getElementById('bgSize');

            if (input) input.value = '';
            if (opacity) {
                opacity.value = 1;
                utils.updateOpacityDisplay(1);
            }
            if (size) size.value = 'cover';

            utils.updateStatus('');
        },

        loadFormFromSettings: function(settings) {
            if (!settings) return;

            const input = document.getElementById('customBgInput');
            const opacity = document.getElementById('bgOpacity');
            const size = document.getElementById('bgSize');

            if (input) input.value = settings.imageData || '';
            if (opacity) {
                opacity.value = settings.opacity || 1;
                utils.updateOpacityDisplay(settings.opacity || 1);
            }
            if (size) size.value = settings.size || 'cover';
        }
    };

    const eventHandlers = {
        init: function() {
            this.bindEvents();
            this.loadSavedBackground();
        },

        bindEvents: function() {

            document.addEventListener('click', (e) => {
                if (e.target.id === 'applyCustomBg') {
                    this.handleApply();
                }
            });

            document.addEventListener('click', (e) => {
                if (e.target.id === 'previewCustomBg') {
                    this.handlePreview();
                }
            });

            document.addEventListener('click', (e) => {
                if (e.target.id === 'removeCustomBg') {
                    this.handleRemove();
                }
            });

            document.addEventListener('input', (e) => {
                if (e.target.id === 'bgOpacity') {
                    utils.updateOpacityDisplay(e.target.value);
                }
            });

            document.addEventListener('click', (e) => {
                const themeOption = e.target.closest('.theme-option');
                if (themeOption && themeOption.dataset.theme !== CONFIG.CUSTOM_THEME_NAME) {
                    backgroundManager.remove();
                    backgroundManager.removePreview();
                }
            });
        },

        handleApply: function() {
            const input = document.getElementById('customBgInput');
            const opacity = document.getElementById('bgOpacity');
            const size = document.getElementById('bgSize');

            const imageData = input ? input.value.trim() : '';
            const opacityValue = opacity ? parseFloat(opacity.value) : 1;
            const sizeValue = size ? size.value : 'cover';

            if (!imageData) {
                utils.updateStatus('Please enter image data', 'error');
                return;
            }

            utils.updateStatus('Applying background...', 'info');

            if (backgroundManager.apply(imageData, opacityValue, sizeValue)) {
                utils.updateStatus('Background applied successfully!', 'success');
            } else {
                utils.updateStatus('Failed to apply background', 'error');
            }
        },

        handlePreview: function() {
            const input = document.getElementById('customBgInput');
            const opacity = document.getElementById('bgOpacity');
            const size = document.getElementById('bgSize');

            const imageData = input ? input.value.trim() : '';
            const opacityValue = opacity ? parseFloat(opacity.value) : 1;
            const sizeValue = size ? size.value : 'cover';

            if (!imageData) {
                utils.updateStatus('Please enter image data to preview', 'error');
                return;
            }

            if (backgroundManager.preview(imageData, opacityValue, sizeValue)) {
                utils.updateStatus('Preview active for 5 seconds...', 'info');
            } else {
                utils.updateStatus('Failed to preview background', 'error');
            }
        },

        handleRemove: function() {
            backgroundManager.remove();
            utils.updateStatus('Background removed', 'success');
        },

        loadSavedBackground: function() {
            const currentTheme = utils.getCookie(CONFIG.THEME_COOKIE);
            const savedSettings = backgroundManager.loadSettings();

            if (currentTheme === CONFIG.CUSTOM_THEME_NAME && savedSettings) {
                backgroundManager.loadFormFromSettings(savedSettings);
                backgroundManager.apply(savedSettings.imageData, savedSettings.opacity, savedSettings.size);
                utils.updateStatus('Custom background loaded', 'success');
            }
        }
    };

    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                eventHandlers.init();
            });
        } else {
            eventHandlers.init();
        }
    }

    init();

    window.GamelyCustomBackground = {
        apply: backgroundManager.apply.bind(backgroundManager),
        remove: backgroundManager.remove.bind(backgroundManager),
        preview: backgroundManager.preview.bind(backgroundManager)
    };

})();
