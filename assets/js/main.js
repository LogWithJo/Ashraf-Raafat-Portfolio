(() => {
  const config = window.PORTFOLIO_CONFIG;
  const strings = window.PORTFOLIO_CONTENT;
  const root = document.documentElement;
  const body = document.body;
  const themeButton = document.querySelector('.theme-button');
  const languageButton = document.querySelector('.language-button');
  const menuButton = document.querySelector('.menu-button');
  const mobileMenu = document.querySelector('#mobile-menu');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let theme = root.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
  let language = root.lang === 'ar' ? 'ar' : 'en';

  function applyTheme(value, persist = false) {
    theme = value === 'dark' ? 'dark' : 'light';
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-label', theme === 'dark' ? strings[language].themeLight : strings[language].themeLabel);
    if (persist) {
      try { localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Storage may be unavailable. */ }
    }
  }

  function applyLanguage(value, persist = false) {
    language = value === 'ar' ? 'ar' : 'en';
    const copy = strings[language];
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.style.setProperty('--font-body', language === 'ar' ? "'Cairo', sans-serif" : "'Plus Jakarta Sans', sans-serif");
    document.title = copy.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = copy.description;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const valueForKey = copy[element.dataset.i18n];
      if (valueForKey !== undefined) {
        if (element.tagName === 'META') element.content = valueForKey;
        else element.textContent = valueForKey;
      }
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const valueForKey = copy[element.dataset.i18nAria];
      if (valueForKey !== undefined) element.setAttribute('aria-label', valueForKey);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
      const valueForKey = copy[element.dataset.i18nAlt];
      if (valueForKey !== undefined) element.alt = valueForKey;
    });
    languageButton.setAttribute('aria-label', copy.languageLabel);
    themeButton.setAttribute('aria-label', theme === 'dark' ? copy.themeLight : copy.themeLabel);
    if (persist) {
      try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Storage may be unavailable. */ }
    }
  }

  function setConfiguredLink(link, url, label) {
    if (!url) {
      link.hidden = true;
      return;
    }
    link.href = url;
    link.hidden = false;
    if (label) {
      const text = link.querySelector('[data-contact-value]');
      if (text) text.textContent = label;
    }
  }

  if (config) {
    document.querySelectorAll('[data-contact="email"]').forEach((link) => setConfiguredLink(link, config.email ? `mailto:${config.email}` : '', config.email));
    document.querySelectorAll('[data-contact="phone"]').forEach((link) => setConfiguredLink(link, config.phoneInternational ? `tel:${config.phoneInternational}` : '', config.phoneDisplay));
    document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => setConfiguredLink(link, config.whatsappUrl, ''));
    document.querySelectorAll('[data-contact="linkedin"]').forEach((link) => setConfiguredLink(link, config.linkedinUrl, ''));
    document.querySelectorAll('a[download]').forEach((link) => setConfiguredLink(link, config.cvPath, ''));
    const portrait = document.querySelector('.portrait');
    if (portrait && config.photoPath) {
      const image = portrait.querySelector('img');
      image.src = config.photoPath;
      image.addEventListener('load', () => {
        image.hidden = false;
        portrait.querySelector('span').hidden = true;
      }, { once: true });
      image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    }
  }

  applyTheme(theme);
  applyLanguage(language);
  themeButton.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true));
  languageButton.addEventListener('click', () => applyLanguage(language === 'en' ? 'ar' : 'en', true));
  systemTheme.addEventListener?.('change', (event) => {
    let saved = null;
    try { saved = localStorage.getItem('portfolio-theme'); } catch (_) { /* Storage may be unavailable. */ }
    if (!saved) applyTheme(event.matches ? 'dark' : 'light');
  });

  // All content remains visible unless the observer enhancement is available.
  const revealTargets = [...document.querySelectorAll('.section:not(.hero), .impact-band, .content-card, .stat-card')];
  const revealObserverSupported = 'IntersectionObserver' in window && !reduceMotion.matches;
  if (revealObserverSupported) {
    try {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

      revealTargets.forEach((target) => {
        target.dataset.reveal = '';
        revealObserver.observe(target);
      });
      document.querySelectorAll('.cards-grid, .stats-grid').forEach((grid) => {
        [...grid.querySelectorAll('.content-card')].forEach((card, index) => {
          card.style.setProperty('--reveal-delay', `${Math.min(index * 20, 80)}ms`);
        });
      });
      root.classList.add('motion-enhanced');
    } catch (_) {
      revealTargets.forEach((target) => { delete target.dataset.reveal; });
    }
  }

  // Preserve the original final strings and isolate Western digits from RTL copy.
  const statCards = [...document.querySelectorAll('.stat-card strong')];
  const countJobs = statCards.map((element) => {
    const original = element.textContent.trim();
    const parts = original.match(/^([~]?)(\d+)(\+|%|\/yr)?$/);
    if (!parts) return null;
    const [, prefix, number, suffix = ''] = parts;
    const target = Number(number);
    element.replaceChildren();
    if (prefix) {
      const prefixEl = document.createElement('span');
      prefixEl.textContent = prefix;
      element.append(prefixEl);
    }
    const valueEl = document.createElement('span');
    valueEl.className = 'count-value';
    valueEl.textContent = reduceMotion.matches ? number : '0';
    element.append(valueEl);
    if (suffix) {
      const suffixEl = document.createElement('span');
      suffixEl.textContent = suffix;
      element.append(suffixEl);
    }
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (context) {
      context.font = getComputedStyle(element).font;
      element.style.inlineSize = `${Math.ceil(context.measureText(original).width + 2)}px`;
    }
    return { element, valueEl, target, number, original, started: false };
  }).filter(Boolean);

  function runCount(job) {
    if (job.started) return;
    job.started = true;
    if (reduceMotion.matches) {
      job.valueEl.textContent = job.number;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      job.valueEl.textContent = String(Math.round(job.target * eased));
      if (progress < 1) requestAnimationFrame(frame);
      else job.valueEl.textContent = job.number;
    };
    requestAnimationFrame(frame);
  }

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    countJobs.forEach(runCount);
  } else {
    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const job = countJobs.find((item) => item.element === entry.target);
        if (job) runCount(job);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.65 });
    countJobs.forEach((job) => countObserver.observe(job.element));
  }
  reduceMotion.addEventListener?.('change', (event) => {
    if (!event.matches) return;
    root.classList.remove('motion-enhanced');
    revealTargets.forEach((target) => target.classList.add('is-visible'));
    countJobs.forEach((job) => {
      job.started = true;
      job.valueEl.textContent = job.number;
    });
  });

  // Scroll spy uses section visibility and updates both desktop and mobile links.
  const navLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]')];
  const sectionById = new Map([...document.querySelectorAll('main section[id]')].map((section) => [section.id, section]));
  function setCurrentSection(id) {
    navLinks.forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setCurrentSection(visible.target.id);
    }, { rootMargin: '-76px 0px -62% 0px', threshold: [0, 0.15, 0.4, 0.7] });
    sectionById.forEach((section) => navObserver.observe(section));
  }

  function updateHeaderState() {
    document.querySelector('.site-header').classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  function setMenuOpen(open, restoreFocus = false) {
    mobileMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? strings[language].menuClose : strings[language].menuLabel);
    menuButton.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
    const path = menuButton.querySelector('path');
    path.setAttribute('d', open ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16');
    if (open) mobileMenu.querySelector('a')?.focus();
    else if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false, true);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenuOpen(false, true);
  });
  document.addEventListener('pointerdown', (event) => {
    if (menuButton.getAttribute('aria-expanded') !== 'true') return;
    if (!mobileMenu.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false, true);
  });
  languageButton.addEventListener('click', () => {
    menuButton.setAttribute('aria-label', menuButton.classList.contains('is-open') ? strings[language].menuClose : strings[language].menuLabel);
  });
})();
