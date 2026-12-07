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

  // Render local KaTeX equations without touching single-$ currency figures
  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
      strict: false,
      trust: (context) => context.command === '\\htmlClass',
    });
  }

  // Interactive mini battery calculator (pure vanilla JS)
  const calcForm = document.getElementById('battery-calc-form');
  if (calcForm) {
    const fields = {
      v: document.getElementById('calc-v'),
      ah: document.getElementById('calc-ah'),
      dod: document.getElementById('calc-dod'),
      eta: document.getElementById('calc-eta'),
      power: document.getElementById('calc-power'),
      icharge: document.getElementById('calc-icharge'),
      factor: document.getElementById('calc-factor'),
    };
    const errorBox = document.getElementById('calc-error');
    const errorText = document.getElementById('calc-error-text');
    const outNom = document.getElementById('out-enom');
    const outNomSub = document.getElementById('out-enom-sub');
    const outUse = document.getElementById('out-euse');
    const outUseSub = document.getElementById('out-euse-sub');
    const outRun = document.getElementById('out-runtime');
    const outRunSub = document.getElementById('out-runtime-sub');
    const outChg = document.getElementById('out-charge');
    const outChgSub = document.getElementById('out-charge-sub');

    const numFmt = new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    function parseNum(input) {
      if (!input) return NaN;
      const raw = String(input.value).trim().replace(',', '.');
      if (raw === '') return NaN;
      return Number(raw);
    }

    function clearOutputs() {
      [outNom, outUse, outRun, outChg].forEach((el) => {
        if (el) el.textContent = '-';
      });
      [outNomSub, outUseSub, outRunSub, outChgSub].forEach((el) => {
        if (el) el.textContent = 'Perbaiki input di atas';
      });
    }

    function calculateBattery() {
      Object.values(fields).forEach((el) => {
        if (el) el.removeAttribute('aria-invalid');
      });

      const v = parseNum(fields.v);
      const ah = parseNum(fields.ah);
      const dod = parseNum(fields.dod);
      const eta = parseNum(fields.eta);
      const power = parseNum(fields.power);
      const icharge = parseNum(fields.icharge);
      const factor = parseNum(fields.factor);

      const problems = [];
      function flag(el, msg) {
        if (el) el.setAttribute('aria-invalid', 'true');
        problems.push(msg);
      }

      if (!Number.isFinite(v) || v <= 0) flag(fields.v, 'Tegangan (V) harus angka lebih besar dari 0.');
      if (!Number.isFinite(ah) || ah <= 0) flag(fields.ah, 'Kapasitas (Ah) harus angka lebih besar dari 0.');
      if (!Number.isFinite(dod) || dod <= 0 || dod > 100) flag(fields.dod, 'DoD (%) harus di antara 1 sampai 100.');
      if (!Number.isFinite(eta) || eta <= 0 || eta > 100) flag(fields.eta, 'Efisiensi (%) harus di antara 1 sampai 100.');
      if (!Number.isFinite(power) || power <= 0) flag(fields.power, 'Daya beban (W) harus angka lebih besar dari 0.');
      if (!Number.isFinite(icharge) || icharge <= 0) flag(fields.icharge, 'Arus cas (A) harus angka lebih besar dari 0.');
      if (!Number.isFinite(factor) || factor < 1 || factor > 2.5) flag(fields.factor, 'Faktor rugi cas harus antara 1,0 sampai 2,5.');

      if (problems.length > 0) {
        if (errorBox) errorBox.hidden = false;
        if (errorText) errorText.textContent = problems[0];
        clearOutputs();
        return;
      }

      if (errorBox) errorBox.hidden = true;

      const dodFrac = dod / 100;
      const etaFrac = eta / 100;
      const eNom = v * ah;
      const eUse = eNom * dodFrac * etaFrac;
      const runtimeH = eUse / power;
      const ahUsed = ah * dodFrac;
      const tChargeIdeal = ahUsed / icharge;
      const tChargeReal = tChargeIdeal * factor;
      const loadCurrent = power / (v * etaFrac);
      const loadCrate = loadCurrent / ah;

      if (outNom) outNom.textContent = `${numFmt.format(eNom)} Wh`;
      if (outNomSub) outNomSub.textContent = `Setara ${numFmt.format(eNom / 1000)} kWh`;

      if (outUse) outUse.textContent = `${numFmt.format(eUse)} Wh`;
      if (outUseSub) outUseSub.textContent = `${numFmt.format(ahUsed)} Ah terpakai (DoD ${dod}%)`;

      if (outRun) {
        outRun.textContent = runtimeH >= 1
          ? `${numFmt.format(runtimeH)} jam`
          : `${numFmt.format(runtimeH * 60)} menit`;
      }
      if (outRunSub) {
        outRunSub.textContent = `Arus beban ~${numFmt.format(loadCurrent)} A (${numFmt.format(loadCrate)}C)`;
      }

      if (outChg) outChg.textContent = `${numFmt.format(tChargeReal)} jam`;
      if (outChgSub) {
        outChgSub.textContent = `Ideal ${numFmt.format(tChargeIdeal)} jam x faktor ${numFmt.format(factor)}`;
      }
    }

    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateBattery();
    });

    Object.values(fields).forEach((el) => {
      if (el) el.addEventListener('input', calculateBattery);
    });

    const presets = {
      pompa: { v: '12', ah: '100', dod: '50', eta: '85', power: '60', icharge: '10', factor: '1.2' },
      lfp: { v: '24', ah: '110', dod: '80', eta: '90', power: '120', icharge: '20', factor: '1.1' },
      drone: { v: '51.8', ah: '30', dod: '80', eta: '90', power: '6000', icharge: '120', factor: '1.1' },
    };

    document.querySelectorAll('[data-calc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-calc-preset');
        const p = presets[key];
        if (!p) return;
        Object.keys(p).forEach((k) => {
          if (fields[k]) fields[k].value = p[k];
        });
        calculateBattery();
      });
    });

    const resetBtn = document.getElementById('calc-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const p = presets.pompa;
        Object.keys(p).forEach((k) => {
          if (fields[k]) fields[k].value = p[k];
        });
        calculateBattery();
      });
    }

    calculateBattery();
  }
})();
