// VibeLink SF Symbol component.
// Renders Apple SF Symbols from assets/icons/sf-symbols/<name>.svg by exact symbol name.
// Rules: .claude/skills/ios-iconography/SKILL.md
//
//   <script type="module" src="assets/icons/sf-symbol.js"></script>
//   <link rel="stylesheet" href="assets/icons/sf-symbol.css">
//   <sf-symbol name="house" context="tab" selected></sf-symbol>   -> house.fill
//   <sf-symbol name="chevron.left" context="nav"></sf-symbol>
//
// A missing asset is never substituted. The slot stays empty, and the exact
// filename is reported via console.warn, window.SFSymbols.missing and an
// "sf-symbol-missing" event. Visible [SF: name] labels only appear in debug
// mode (<html data-sf-debug> or the element's `debug` attribute).

const ASSET_DIR = new URL('./sf-symbols/', import.meta.url);

// Symbols that Apple ships with a `.fill` variant. Selected state uses the fill
// variant only for these; the rest stay outline, as iOS does.
const HAS_FILL = new Set([
  'house', 'person', 'person.2', 'message', 'bell', 'camera', 'photo',
  'gearshape', 'location', 'phone', 'checkmark.circle', 'square.and.arrow.up',
]);

const cache = new Map();
const missing = new Set();

function resolveName(name, selected) {
  if (name.endsWith('.fill')) return name;
  return selected && HAS_FILL.has(name) ? `${name}.fill` : name;
}

function load(name) {
  if (!cache.has(name)) {
    const url = new URL(`${name}.svg`, ASSET_DIR);
    cache.set(name, fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml');
      const svg = doc.documentElement;
      if (svg.nodeName !== 'svg') throw new Error('not an svg');
      return svg;
    }).catch(() => {
      if (!missing.has(name)) {
        missing.add(name);
        console.warn(`[sf-symbol] Missing asset: assets/icons/sf-symbols/${name}.svg`);
        window.dispatchEvent(new CustomEvent('sf-symbol-missing', { detail: { name, file: `${name}.svg` } }));
      }
      return null;
    }));
  }
  return cache.get(name);
}

function prepare(source) {
  const svg = source.cloneNode(true);
  // Keep the native aspect ratio: height comes from the context size and width
  // follows the viewBox, so the glyph is never forced into a square.
  if (!svg.hasAttribute('viewBox')) {
    const w = parseFloat(svg.getAttribute('width'));
    const h = parseFloat(svg.getAttribute('height'));
    if (w && h) svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  }
  svg.removeAttribute('width');
  svg.removeAttribute('height');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  // Monochrome: paint the glyph with the surrounding text color.
  svg.querySelectorAll('[fill]:not([fill="none"])').forEach((el) => el.setAttribute('fill', 'currentColor'));
  svg.querySelectorAll('[stroke]:not([stroke="none"])').forEach((el) => el.setAttribute('stroke', 'currentColor'));
  if (!svg.hasAttribute('fill')) svg.setAttribute('fill', 'currentColor');
  return svg;
}

class SFSymbol extends HTMLElement {
  static observedAttributes = ['name', 'selected', 'label', 'debug'];

  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }

  async render() {
    const base = this.getAttribute('name');
    if (!base) return;
    const name = resolveName(base, this.hasAttribute('selected'));
    const token = (this._token = Symbol());

    const label = this.getAttribute('label');
    if (label) {
      this.setAttribute('role', 'img');
      this.setAttribute('aria-label', label);
    } else {
      this.removeAttribute('role');
      this.setAttribute('aria-hidden', 'true');
    }
    this.dataset.symbol = name;

    const source = await load(name);
    if (token !== this._token) return;

    if (source) {
      delete this.dataset.missing;
      this.replaceChildren(prepare(source));
    } else {
      this.dataset.missing = '';
      const debug = this.hasAttribute('debug') || document.documentElement.hasAttribute('data-sf-debug');
      this.replaceChildren(debug ? Object.assign(document.createElement('span'), {
        className: 'sf-symbol-debug', textContent: `[SF: ${name}]`,
      }) : '');
    }
  }
}

if (!customElements.get('sf-symbol')) customElements.define('sf-symbol', SFSymbol);

window.SFSymbols = {
  resolveName,
  hasFill: (name) => HAS_FILL.has(name),
  // Files requested this session that could not be loaded, e.g. ["xmark.svg"].
  get missing() { return [...missing].map((n) => `${n}.svg`); },
};
