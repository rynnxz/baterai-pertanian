(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const printBtn = document.getElementById('print-btn');
  const printBtnMobile = document.getElementById('print-btn-mobile');
  const tocOpenBtn = document.getElementById('toc-open');
  const tocCloseBtn = document.getElementById('toc-close');
  const tocDrawer = document.getElementById('toc-drawer');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      const isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.textContent = isDark ? 'Terang' : 'Gelap';
      themeBtn.setAttribute('aria-label', isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    }
  }

  const savedTheme = localStorage.getItem('materi-theme');
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (systemDark ? 'dark' : 'light'));

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('materi-theme', next);
      applyTheme(next);
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (printBtnMobile) {
    printBtnMobile.addEventListener('click', () => {
      closeDrawer(false);
      window.print();
    });
  }

  function openDrawer() {
    if (!tocDrawer || !tocOpenBtn) return;
    tocDrawer.hidden = false;
    tocOpenBtn.setAttribute('aria-expanded', 'true');
    if (tocCloseBtn) tocCloseBtn.focus();
  }

  function closeDrawer(returnFocus) {
    if (!tocDrawer || !tocOpenBtn) return;
    tocDrawer.hidden = true;
    tocOpenBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) tocOpenBtn.focus();
  }

  if (tocOpenBtn) tocOpenBtn.addEventListener('click', openDrawer);
  if (tocCloseBtn) tocCloseBtn.addEventListener('click', () => closeDrawer(true));
  if (tocDrawer) {
    tocDrawer.addEventListener('click', (e) => {
      if (e.target === tocDrawer) closeDrawer(true);
    });
    tocDrawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && tocDrawer && !tocDrawer.hidden) {
      closeDrawer(true);
    }
  });

  // Active section spy for desktop and mobile TOC links
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  const sectionIds = Array.from(new Set(tocLinks.map((a) => a.getAttribute('href').slice(1))));
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  function setActiveToc(id) {
    tocLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Interactive farm-equipment battery selector tabs
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tab) {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((p) => {
      p.hidden = p.id !== targetId;
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        activateTab(next);
        next.focus();
      }
    });
  });

  // Glossary filter with explicit empty state
  const glossaryInput = document.getElementById('glossary-filter');
  const glossaryItems = Array.from(document.querySelectorAll('.glossary-item'));
  const glossaryEmpty = document.getElementById('glossary-empty');
  const glossaryReset = document.getElementById('glossary-reset');
  const glossaryCount = document.getElementById('glossary-count');

  function filterGlossary() {
    if (!glossaryInput) return;
    const q = glossaryInput.value.trim().toLowerCase();
    let shown = 0;
    glossaryItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (glossaryEmpty) glossaryEmpty.hidden = shown > 0;
    if (glossaryCount) {
      glossaryCount.textContent = q
        ? `Menampilkan ${shown} dari ${glossaryItems.length} istilah.`
        : `${glossaryItems.length} istilah teknis.`;
    }
  }

  if (glossaryInput) {
    glossaryInput.addEventListener('input', filterGlossary);
  }
  if (glossaryReset && glossaryInput) {
    glossaryReset.addEventListener('click', () => {
      glossaryInput.value = '';
      filterGlossary();
      glossaryInput.focus();
    });
  }

  // Brief highlight on clicked citation target
  document.querySelectorAll('.cite a[href^="#ref-"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.ref-highlight').forEach((el) => el.classList.remove('ref-highlight'));
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) target.classList.add('ref-highlight');
    });
  });
})();
