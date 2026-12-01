(() => {
  const STORAGE_KEY = 'booktimbre_legal_lang';
  const SUPPORTED = ['en', 'ko'];

  function getSavedLang() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(value) ? value : null;
    } catch {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }

  function resolveInitialLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.includes(param)) return param;
    return getSavedLang() || 'en';
  }

  function applyLang(lang) {
    const active = SUPPORTED.includes(lang) ? lang : 'en';
    document.documentElement.lang = active;

    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.hidden = el.getAttribute('data-lang') !== active;
    });

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-lang') === active));
    });

    const titleEl = document.querySelector('[data-title-en][data-title-ko]');
    if (titleEl) {
      document.title = titleEl.getAttribute(`data-title-${active}`) || document.title;
    }
  }

  applyLang(resolveInitialLang());

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-set-lang]');
    if (!btn) return;
    const lang = btn.getAttribute('data-set-lang');
    if (!SUPPORTED.includes(lang)) return;
    saveLang(lang);
    applyLang(lang);
  });
})();
