import uiStyles from './ui-styles.css?inline';
import { ICONS } from './icons.js';
import { translations, detectLanguage } from './i18n.js';
import { TelemetryManager } from './telemetry.js';

const ALLOWED_POSITIONS = new Set(['bottom-left', 'bottom-right', 'top-left', 'top-right']);
const DEFAULT_COLOR = '#0056b3';
const DEFAULT_LOGO = 'https://sinjaikab.go.id/sinjai.webp';

function sanitizePosition(raw) {
  const value = String(raw || '').trim();
  return ALLOWED_POSITIONS.has(value) ? value : 'bottom-left';
}

function sanitizeColor(raw) {
  const value = String(raw || '').trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) return value;
  if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(\s*,\s*(0|1|0?\.\d+))?\s*\)$/i.test(value)) return value;
  return DEFAULT_COLOR;
}

function sanitizeLogoUrl(raw) {
  const value = String(raw || '').trim();
  if (!value) return DEFAULT_LOGO;
  if (value.startsWith('/') && !value.startsWith('//')) return value.replace(/"/g, '&quot;');
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href.replace(/"/g, '&quot;');
    }
  } catch {
    // Abaikan URL tidak valid dan pakai logo bawaan
  }
  return DEFAULT_LOGO;
}

export class AccessibilityWidgetElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.isOpen = false;
    this.stateManager = null;
    this.domEffects = null;
    this.telemetry = null;
    this.currentLang = 'id';
    this.position = 'bottom-left';
    this.primaryColor = '#0056b3';
    this.logoUrl = 'https://sinjaikab.go.id/sinjai.webp';
    this._scrollLocked = false;
    this._prevHtmlOverflow = '';
    this._prevBodyOverflow = '';
    this._prevBodyPaddingRight = '';
  }

  disconnectedCallback() {
    this.unlockScroll();
  }

  init(stateManager, domEffects, options = {}) {
    this.stateManager = stateManager;
    this.domEffects = domEffects;
    this.telemetry = new TelemetryManager(options);
    this.position = sanitizePosition(options.position || this.getAttribute('data-position'));
    this.primaryColor = sanitizeColor(options.primaryColor || this.getAttribute('data-color'));
    this.currentLang = detectLanguage(options.lang || this.getAttribute('data-lang'));
    this.logoUrl = sanitizeLogoUrl(options.logo || this.getAttribute('data-logo'));

    this.render();
    this.bindEvents();

    // Track initial pageview
    this.telemetry.trackPageView();

    // Subscribe to state changes
    this.stateManager.subscribe((state) => {
      this.domEffects.applyState(state);
      this.updateUI(state);
    });
  }

  get t() {
    return translations[this.currentLang] || translations.id;
  }

  render() {
    const shadow = this.shadowRoot;
    shadow.innerHTML = `
      <style>
        :host {
          --a11y-primary: ${this.primaryColor};
        }
        ${uiStyles}
      </style>

      <!-- Floating Trigger Button -->
      <button 
        type="button" 
        class="a11y-trigger-btn pos-${this.position}" 
        id="trigger-btn"
        aria-label="${this.t.widgetTitle}"
        aria-haspopup="dialog"
        aria-expanded="false"
      >
        ${ICONS.logo}
        <span class="a11y-badge" id="badge" aria-hidden="true" style="display: none;">0</span>
      </button>

      <!-- Backdrop Overlay -->
      <div class="a11y-backdrop" id="backdrop" aria-hidden="true"></div>

      <!-- Pop-up Modal Window -->
      <div 
        class="a11y-modal modal-pos-${this.position}" 
        id="modal" 
        role="dialog" 
        aria-modal="true" 
        aria-label="${this.t.widgetTitle}"
        aria-hidden="true"
        inert
      >
        <div class="a11y-drag-handle" aria-hidden="true"></div>
        <header class="a11y-header">
          <div class="a11y-title-group">
            <span class="a11y-header-icon">${ICONS.logo}</span>
            <h2 class="a11y-title" id="title-text">${this.t.widgetTitle}</h2>
          </div>
          <div class="a11y-header-actions">
            <button type="button" class="a11y-lang-btn" id="lang-btn" aria-label="${this.t.toggleLang}">
              ${this.currentLang.toUpperCase()}
            </button>
            <button type="button" class="a11y-close-btn" id="close-btn" aria-label="${this.t.close}">
              ${ICONS.close}
            </button>
          </div>
        </header>

        <span class="a11y-sr-only" role="status" aria-live="polite" id="live-status"></span>

        <div class="a11y-body" id="body-grid">
          <!-- Text Size -->
          <button type="button" class="a11y-card-btn" id="btn-text-size">
            <div class="a11y-card-icon">${ICONS.textSize}</div>
            <div class="a11y-card-title">${this.t.features.textSize.title}</div>
            <span class="a11y-card-status" id="status-text-size">Normal</span>
          </button>

          <!-- Contrast -->
          <button type="button" class="a11y-card-btn" id="btn-contrast">
            <div class="a11y-card-icon">${ICONS.contrast}</div>
            <div class="a11y-card-title">${this.t.features.contrast.title}</div>
            <span class="a11y-card-status" id="status-contrast">Normal</span>
          </button>

          <!-- Dyslexia Font -->
          <button type="button" class="a11y-card-btn" id="btn-dyslexia" aria-pressed="false">
            <div class="a11y-card-icon">${ICONS.dyslexia}</div>
            <div class="a11y-card-title">${this.t.features.dyslexiaFont.title}</div>
            <span class="a11y-card-status" id="status-dyslexia">${this.t.features.dyslexiaFont.inactive}</span>
          </button>

          <!-- Text Spacing -->
          <button type="button" class="a11y-card-btn" id="btn-spacing">
            <div class="a11y-card-icon">${ICONS.spacing}</div>
            <div class="a11y-card-title">${this.t.features.textSpacing.title}</div>
            <span class="a11y-card-status" id="status-spacing">Normal</span>
          </button>

          <!-- Highlight Links -->
          <button type="button" class="a11y-card-btn" id="btn-links" aria-pressed="false">
            <div class="a11y-card-icon">${ICONS.links}</div>
            <div class="a11y-card-title">${this.t.features.highlightLinks.title}</div>
            <span class="a11y-card-status" id="status-links">${this.t.features.highlightLinks.inactive}</span>
          </button>

          <!-- Cursor & Guide -->
          <button type="button" class="a11y-card-btn" id="btn-cursor">
            <div class="a11y-card-icon">${ICONS.cursor}</div>
            <div class="a11y-card-title">${this.t.features.cursor.title}</div>
            <span class="a11y-card-status" id="status-cursor">Normal</span>
          </button>

          <!-- Pause Animations -->
          <button type="button" class="a11y-card-btn" id="btn-pause" aria-pressed="false">
            <div class="a11y-card-icon">${ICONS.pause}</div>
            <div class="a11y-card-title">${this.t.features.pauseAnimations.title}</div>
            <span class="a11y-card-status" id="status-pause">${this.t.features.pauseAnimations.inactive}</span>
          </button>
        </div>

        <footer class="a11y-footer">
          <button type="button" class="a11y-reset-btn" id="reset-btn">
            ${ICONS.reset}
            <span>${this.t.reset}</span>
          </button>
          <a 
            href="https://sinjaikab.go.id" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="a11y-credit" 
            id="credit-link"
            title="${this.t.sinjaikabWebTitle}"
            aria-label="${this.t.sinjaikabWebTitle}"
          >
            <img 
              src="${this.logoUrl}" 
              alt="" 
              class="a11y-credit-logo" 
              width="16" 
              height="16" 
              loading="lazy" 
              decoding="async"
            />
            <span>${this.t.sinjaikabWeb}</span>
            ${ICONS.externalLink}
          </a>
        </footer>
      </div>
    `;
  }

  bindEvents() {
    const shadow = this.shadowRoot;
    const triggerBtn = shadow.getElementById('trigger-btn');
    const closeBtn = shadow.getElementById('close-btn');
    const backdrop = shadow.getElementById('backdrop');
    const langBtn = shadow.getElementById('lang-btn');
    const resetBtn = shadow.getElementById('reset-btn');

    triggerBtn.addEventListener('click', () => this.toggleModal());
    closeBtn.addEventListener('click', () => this.closeModal());
    backdrop.addEventListener('click', () => this.closeModal());

    // Language Toggle: render ulang tanpa mengirim telemetri modal_open ganda
    langBtn.addEventListener('click', () => {
      this.currentLang = this.currentLang === 'id' ? 'en' : 'id';
      this.render();
      this.bindEvents();
      this.updateUI(this.stateManager.state);
      this.openModal(false, 'lang-btn');
    });

    // Reset All
    resetBtn.addEventListener('click', () => {
      const hadActive = this.stateManager.getActiveCount() > 0;
      this.stateManager.reset();
      this.announce(hadActive ? this.t.resetDone : this.t.resetAlreadyNormal);
      if (hadActive) {
        this.telemetry?.trackReset();
      }
    });

    // Feature Toggles
    // 1. Text Size (0 -> 1 -> 2 -> 3 -> 0)
    shadow.getElementById('btn-text-size').addEventListener('click', () => {
      const next = (this.stateManager.get('textSize') + 1) % 4;
      this.stateManager.set('textSize', next);
      this.announce(`${this.t.features.textSize.title}: ${this.t.features.textSize.levels[next]}`);
      this.telemetry?.trackFeature('textSize', next);
    });

    // 2. Contrast
    const contrastModes = ['normal', 'dark', 'light', 'invert', 'monochrome'];
    shadow.getElementById('btn-contrast').addEventListener('click', () => {
      const current = this.stateManager.get('contrast');
      const nextIdx = (contrastModes.indexOf(current) + 1) % contrastModes.length;
      const nextMode = contrastModes[nextIdx];
      this.stateManager.set('contrast', nextMode);
      this.announce(`${this.t.features.contrast.title}: ${this.t.features.contrast.modes[nextMode]}`);
      this.telemetry?.trackFeature('contrast', nextMode);
    });

    // 3. Dyslexia Font
    shadow.getElementById('btn-dyslexia').addEventListener('click', () => {
      const next = !this.stateManager.get('dyslexiaFont');
      this.stateManager.set('dyslexiaFont', next);
      this.announce(`${this.t.features.dyslexiaFont.title}: ${next ? this.t.features.dyslexiaFont.active : this.t.features.dyslexiaFont.inactive}`);
      this.telemetry?.trackFeature('dyslexiaFont', next);
    });

    // 4. Text Spacing (0 -> 1 -> 2 -> 0)
    shadow.getElementById('btn-spacing').addEventListener('click', () => {
      const next = (this.stateManager.get('textSpacing') + 1) % 3;
      this.stateManager.set('textSpacing', next);
      this.announce(`${this.t.features.textSpacing.title}: ${this.t.features.textSpacing.levels[next]}`);
      this.telemetry?.trackFeature('textSpacing', next);
    });

    // 5. Highlight Links
    shadow.getElementById('btn-links').addEventListener('click', () => {
      const next = !this.stateManager.get('highlightLinks');
      this.stateManager.set('highlightLinks', next);
      this.announce(`${this.t.features.highlightLinks.title}: ${next ? this.t.features.highlightLinks.active : this.t.features.highlightLinks.inactive}`);
      this.telemetry?.trackFeature('highlightLinks', next);
    });

    // 6. Cursor (normal -> big -> readingGuide -> normal)
    const cursorModes = ['normal', 'big', 'readingGuide'];
    shadow.getElementById('btn-cursor').addEventListener('click', () => {
      const current = this.stateManager.get('cursor');
      const nextIdx = (cursorModes.indexOf(current) + 1) % cursorModes.length;
      const nextMode = cursorModes[nextIdx];
      this.stateManager.set('cursor', nextMode);
      const cursorAnnouncement = nextMode === 'readingGuide'
        ? `${this.t.features.cursor.title}: ${this.t.features.cursor.modes[nextMode]}. ${this.t.readingGuideHint}`
        : `${this.t.features.cursor.title}: ${this.t.features.cursor.modes[nextMode]}`;
      this.announce(cursorAnnouncement);
      this.telemetry?.trackFeature('cursor', nextMode);
    });

    // 7. Pause Animations
    shadow.getElementById('btn-pause').addEventListener('click', () => {
      const next = !this.stateManager.get('pauseAnimations');
      this.stateManager.set('pauseAnimations', next);
      this.announce(`${this.t.features.pauseAnimations.title}: ${next ? this.t.features.pauseAnimations.active : this.t.features.pauseAnimations.inactive}`);
      this.telemetry?.trackFeature('pauseAnimations', next);
    });

    // ESC to close and Tab focus trap
    if (!this._keydownBound) {
      window.addEventListener('keydown', (e) => {
        if (!this.isOpen) return;

        if (e.key === 'Escape') {
          this.closeModal();
          return;
        }

        if (e.key === 'Tab') {
          const shadow = this.shadowRoot;
          const modal = shadow?.getElementById('modal');
          if (!modal) return;

          const focusable = Array.from(modal.querySelectorAll('button:not([disabled]), a[href]:not([tabindex="-1"])'));
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey && shadow.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && shadow.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
      this._keydownBound = true;
    }
  }

  announce(message) {
    const live = this.shadowRoot?.getElementById('live-status');
    if (!live) return;
    if (this._announceTimer) {
      clearTimeout(this._announceTimer);
    }
    live.textContent = '';
    this._announceTimer = setTimeout(() => {
      live.textContent = message;
      this._announceTimer = null;
    }, 10);
  }

  toggleModal() {
    if (this.isOpen) {
      this.closeModal();
    } else {
      this.openModal();
    }
  }

  lockScroll() {
    if (this._scrollLocked) return;
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);
    this._prevHtmlOverflow = html.style.overflow;
    this._prevBodyOverflow = body.style.overflow;
    this._prevBodyPaddingRight = body.style.paddingRight;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      const currentPadding = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
    this._scrollLocked = true;
  }

  unlockScroll() {
    if (!this._scrollLocked) return;
    document.documentElement.style.overflow = this._prevHtmlOverflow || '';
    document.body.style.overflow = this._prevBodyOverflow || '';
    document.body.style.paddingRight = this._prevBodyPaddingRight || '';
    this._scrollLocked = false;
  }

  openModal(trackEvent = true, focusTargetId = 'btn-text-size') {
    this.isOpen = true;
    this.lockScroll();
    if (trackEvent) {
      this.telemetry?.trackModalOpen();
    }
    const shadow = this.shadowRoot;
    const modal = shadow.getElementById('modal');
    modal.classList.add('open');
    modal.removeAttribute('inert');
    modal.setAttribute('aria-hidden', 'false');
    shadow.getElementById('backdrop').classList.add('open');
    shadow.getElementById('trigger-btn').setAttribute('aria-expanded', 'true');
    // Kembalikan fokus ke tombol bahasa saat ganti bahasa, atau ke kartu pertama saat dibuka
    setTimeout(() => {
      const target = shadow.getElementById(focusTargetId);
      target?.focus();
    }, 50);
  }

  closeModal() {
    this.isOpen = false;
    this.unlockScroll();
    const shadow = this.shadowRoot;
    const modal = shadow.getElementById('modal');
    modal.classList.remove('open');
    modal.setAttribute('inert', '');
    modal.setAttribute('aria-hidden', 'true');
    shadow.getElementById('backdrop').classList.remove('open');
    shadow.getElementById('trigger-btn').setAttribute('aria-expanded', 'false');
    shadow.getElementById('trigger-btn').focus();
  }

  updateUI(state) {
    const shadow = this.shadowRoot;
    const t = this.t;

    // 1. Badge count + label pemicu dinamis agar pembaca layar memahami jumlah fitur aktif
    const activeCount = this.stateManager.getActiveCount();
    const badge = shadow.getElementById('badge');
    const triggerBtn = shadow.getElementById('trigger-btn');
    if (badge) {
      badge.textContent = activeCount;
      badge.style.display = activeCount > 0 ? 'flex' : 'none';
    }
    if (triggerBtn) {
      triggerBtn.setAttribute(
        'aria-label',
        activeCount > 0
          ? `${t.widgetTitle}, ${t.activeCount.replace('{count}', String(activeCount))}`
          : t.widgetTitle
      );
    }

    // 2. Text size
    const btnTextSize = shadow.getElementById('btn-text-size');
    const statusTextSize = shadow.getElementById('status-text-size');
    if (btnTextSize && statusTextSize) {
      const active = state.textSize > 0;
      btnTextSize.classList.toggle('active', active);
      statusTextSize.textContent = t.features.textSize.levels[state.textSize] || 'Normal';
    }

    // 3. Contrast
    const btnContrast = shadow.getElementById('btn-contrast');
    const statusContrast = shadow.getElementById('status-contrast');
    if (btnContrast && statusContrast) {
      const active = state.contrast !== 'normal';
      btnContrast.classList.toggle('active', active);
      statusContrast.textContent = t.features.contrast.modes[state.contrast] || 'Normal';
    }

    // 4. Dyslexia Font
    const btnDyslexia = shadow.getElementById('btn-dyslexia');
    const statusDyslexia = shadow.getElementById('status-dyslexia');
    if (btnDyslexia && statusDyslexia) {
      btnDyslexia.classList.toggle('active', state.dyslexiaFont);
      btnDyslexia.setAttribute('aria-pressed', String(Boolean(state.dyslexiaFont)));
      statusDyslexia.textContent = state.dyslexiaFont ? t.features.dyslexiaFont.active : t.features.dyslexiaFont.inactive;
    }

    // 5. Text Spacing
    const btnSpacing = shadow.getElementById('btn-spacing');
    const statusSpacing = shadow.getElementById('status-spacing');
    if (btnSpacing && statusSpacing) {
      const active = state.textSpacing > 0;
      btnSpacing.classList.toggle('active', active);
      statusSpacing.textContent = t.features.textSpacing.levels[state.textSpacing] || 'Normal';
    }

    // 6. Highlight Links
    const btnLinks = shadow.getElementById('btn-links');
    const statusLinks = shadow.getElementById('status-links');
    if (btnLinks && statusLinks) {
      btnLinks.classList.toggle('active', state.highlightLinks);
      btnLinks.setAttribute('aria-pressed', String(Boolean(state.highlightLinks)));
      statusLinks.textContent = state.highlightLinks ? t.features.highlightLinks.active : t.features.highlightLinks.inactive;
    }

    // 7. Cursor
    const btnCursor = shadow.getElementById('btn-cursor');
    const statusCursor = shadow.getElementById('status-cursor');
    if (btnCursor && statusCursor) {
      const active = state.cursor !== 'normal';
      btnCursor.classList.toggle('active', active);
      statusCursor.textContent = t.features.cursor.modes[state.cursor] || 'Normal';
    }

    // 8. Pause Animations
    const btnPause = shadow.getElementById('btn-pause');
    const statusPause = shadow.getElementById('status-pause');
    if (btnPause && statusPause) {
      btnPause.classList.toggle('active', state.pauseAnimations);
      btnPause.setAttribute('aria-pressed', String(Boolean(state.pauseAnimations)));
      statusPause.textContent = state.pauseAnimations ? t.features.pauseAnimations.active : t.features.pauseAnimations.inactive;
    }
  }
}

if (!customElements.get('a11y-widget')) {
  customElements.define('a11y-widget', AccessibilityWidgetElement);
}
