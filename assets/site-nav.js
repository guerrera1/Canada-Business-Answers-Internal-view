// Shared header and top navigation tweaks that need to reach inside GCDS shadow roots.
(() => {
  const sheet = css => {
    const s = new CSSStyleSheet();
    s.replaceSync(css);
    return s;
  };
  // GCDS underlines top-nav links by default; show the underline on hover only.
  const topNavLinkSheet = sheet('.gcds-nav-link--topnav:not(:hover) { text-decoration-line: none; }');
  // Dropdown triggers underline on hover; an atomic inline box keeps the chevron glyph out of the underline.
  const chevronSheet = sheet('.gcds-icon { display: inline-block; }');
  // Make the brand row full width to match the top nav, with the signature and language toggle on one row.
  const headerSheet = sheet(`
    .brand__container { max-width: none; width: calc(100% - 3rem); grid-template-areas: "signature toggle"; grid-template-columns: 1fr auto; align-items: center; }
    .brand__toggle { justify-self: end; margin: 0; padding: 0; }
    .gcds-header__brand { padding-block: 1rem; }
  `);

  const adopt = async (el, styles) => {
    await customElements.whenDefined(el.localName);
    await el.componentOnReady?.();
    const root = el.shadowRoot;
    if (root && !root.adoptedStyleSheets.includes(styles)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, styles];
  };

  document.querySelectorAll('gcds-top-nav gcds-nav-link').forEach(el => adopt(el, topNavLinkSheet));
  document.querySelectorAll('gcds-top-nav gcds-nav-group').forEach(async group => {
    await customElements.whenDefined('gcds-nav-group');
    await group.componentOnReady?.();
    const icon = group.shadowRoot?.querySelector('gcds-icon');
    if (icon) adopt(icon, chevronSheet);
  });

  const header = document.querySelector('gcds-header');
  const banner = document.querySelector('.prototype-banner');
  if (header || banner) {
    if (header) adopt(header, headerSheet);
    // Pages size their layout below the header (and top banner, if present) with --header-height.
    const updateHeaderHeight = () => {
      const bannerHeight = banner ? banner.offsetHeight : 0;
      const headerHeight = header ? header.offsetHeight : 0;
      document.documentElement.style.setProperty('--prototype-banner-height', `${bannerHeight}px`);
      document.documentElement.style.setProperty('--header-height', `${bannerHeight + headerHeight}px`);
    };
    const ro = new ResizeObserver(updateHeaderHeight);
    if (header) ro.observe(header);
    if (banner) ro.observe(banner);
    updateHeaderHeight();
  }
})();
