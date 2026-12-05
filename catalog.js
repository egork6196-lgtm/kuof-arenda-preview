function typeHeroCopy() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = performance.getEntriesByType('navigation')[0];
  if (motion.matches || navigation?.type === 'back_forward' || window.scrollY > 0 ||
      (window.location.hash && window.location.hash !== '#main')) {
    return;
  }

  const lines = document.querySelectorAll('[data-type-line]');
  const originals = [];
  let delay = 60;

  function revealAt(element) {
    element.classList.add('hero-type');
    element.style.setProperty('--type-delay', `${delay}ms`);
  }

  for (const line of lines) {
    const step = Number(line.dataset.typeLine) || 20;
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(...Array.from(line.childNodes, node => node.cloneNode(true)));

    for (const node of Array.from(visual.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        const characters = document.createDocumentFragment();
        for (const character of node.textContent) {
          const glyph = document.createElement('span');
          glyph.textContent = character;
          revealAt(glyph);
          characters.append(glyph);
          delay += step;
        }
        node.replaceWith(characters);
      }
    }

    const original = document.createElement('span');
    original.className = 'sr-only';
    original.append(...line.childNodes);
    line.append(original, visual);
    originals.push({ line, original });
    delay += 80;
  }

  window.setTimeout(() => {
    for (const { line, original } of originals) {
      line.replaceChildren(...original.childNodes);
    }
  }, delay + 100);
}

typeHeroCopy();

// Reusable sliding pill helper for segmented controls (category tabs & view switcher)
function attachSlidingPill(container, itemSelector, getActiveItem, pillClass) {
  if (!container) return { update: () => {} };
  const pill = document.createElement('span');
  pill.className = pillClass;
  pill.setAttribute('aria-hidden', 'true');
  container.prepend(pill);
  container.classList.add('has-pill');

  let initialized = false;
  function update(instant = false) {
    const active = getActiveItem();
    if (!active || container.hidden) return;
    if (instant) container.classList.remove('is-pill-ready');
    const left = active.offsetLeft;
    const top = active.offsetTop;
    const width = active.offsetWidth;
    const height = active.offsetHeight;
    if (!width || !height) return;
    pill.style.width = `${width}px`;
    pill.style.height = `${height}px`;
    pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    if (!initialized || instant) {
      initialized = true;
      requestAnimationFrame(() => container.classList.add('is-pill-ready'));
    }
  }

  window.addEventListener('resize', () => update(true), { passive: true });
  document.fonts?.ready.then(() => update(true));
  return { update };
}

const categorySelect = document.querySelector('[data-category-select]');
const viewSwitch = document.querySelector('[data-view-switch]');
const availabilityMatrix = document.querySelector('[data-availability-matrix]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const categoryNotes = {
  industrial: 'От 62 до 776,3 м² · Грузовые ворота, лифты, высота до 3,42 м и обмерные планы',
  retail: '1-й этаж, отдельный вход с ул. Ленина через крыльцо · Охранная и пожарная сигнализация',
  office: 'Корпус 4, 2-й этаж · Кабинеты от 10,3 до 30,1 м² · Ставка 428 ₽/м² + общая зона 350 ₽/м²',
};

let currentViewMode = 'cards';
let setMatrixFilterExternal;

if (categorySelect) {
  const panels = Array.from(document.querySelectorAll('[data-category-panel]'));
  const categories = Array.from(categorySelect.querySelectorAll('input[name="category"]'));
  const controls = document.querySelector('.listing-controls');
  const buttons = Array.from(controls.querySelectorAll('[data-listing-step]'));
  const thumb = controls.querySelector('[data-listing-thumb]');
  const categoryNote = document.querySelector('[data-category-note]');
  const categoryPill = attachSlidingPill(
    categorySelect,
    'label',
    () => categories.find(input => input.checked)?.closest('label'),
    'category-pill'
  );
  let activePanel;
  let slide;

  function showCategory(selected) {
    if (activePanel?.dataset.categoryPanel !== selected.value) stopSlide();
    selected.checked = true;

    for (const panel of panels) {
      panel.hidden = currentViewMode === 'table' || panel.dataset.categoryPanel !== selected.value;
      if (panel.dataset.categoryPanel === selected.value) activePanel = panel;
    }

    if (categoryNote && categoryNotes[selected.value] && currentViewMode === 'cards') {
      categoryNote.textContent = categoryNotes[selected.value];
    }

    for (const button of buttons) {
      button.setAttribute('aria-controls', activePanel.id);
    }
    categoryPill.update();
    syncControls();
  }

  function setViewMode(mode) {
    currentViewMode = mode === 'table' ? 'table' : 'cards';
    const isTable = currentViewMode === 'table';
    if (availabilityMatrix) availabilityMatrix.hidden = !isTable;
    if (categorySelect) categorySelect.hidden = isTable;
    if (categoryNote) {
      categoryNote.textContent = isTable
        ? 'Все 10 свободных помещений на ул. Ленина, 95 · Наведите на строку для просмотра планировки'
        : (categoryNotes[activePanel?.dataset.categoryPanel] || categoryNotes.industrial);
    }
    for (const panel of panels) {
      panel.hidden = isTable || panel !== activePanel;
    }
    if (isTable) {
      stopSlide();
      controls.hidden = true;
    } else {
      categoryPill.update(true);
      syncControls();
    }
  }

  function carouselPosition() {
    const [first, second] = activePanel.children;
    const stride = second
      ? Math.max(1, second.getBoundingClientRect().left - first.getBoundingClientRect().left)
      : Math.max(1, activePanel.clientWidth);
    const total = activePanel.childElementCount;
    const visible = Math.max(1, Math.floor((activePanel.clientWidth + 8) / stride));
    const lastStart = Math.max(0, total - visible);
    const maxScroll = Math.max(0, activePanel.scrollWidth - activePanel.clientWidth);
    const index = slide?.index ?? (
      maxScroll <= 1
        ? 0
        : Math.max(0, Math.min(lastStart, Math.round(activePanel.scrollLeft / stride)))
    );
    return { stride, total, visible, lastStart, maxScroll, index };
  }

  function syncControls() {
    const { index, total, visible, lastStart, maxScroll } = carouselPosition();
    controls.hidden = maxScroll <= 2;
    buttons[0].setAttribute('aria-disabled', index === 0);
    buttons[1].setAttribute('aria-disabled', index >= lastStart);

    if (thumb && maxScroll > 2) {
      const thumbRatio = Math.min(1, visible / Math.max(1, total));
      const scrollRatio = Math.min(1, Math.max(0, activePanel.scrollLeft / maxScroll));
      const thumbPercent = thumbRatio * 100;
      const travel = (100 - thumbPercent) / Math.max(thumbPercent, 1) * 100;
      thumb.style.width = `${thumbPercent}%`;
      thumb.style.transform = `translateX(${scrollRatio * travel}%)`;
    }
  }

  function stopSlide() {
    if (!slide) return;
    cancelAnimationFrame(slide.frame);
    slide.panel.classList.remove('is-sliding');
    slide = undefined;
  }

  function advanceCarousel(step) {
    const { index, stride, lastStart, maxScroll } = carouselPosition();
    const destination = Math.max(0, Math.min(lastStart, index + step));
    if (destination === index) return;

    const panel = activePanel;
    const from = panel.scrollLeft;
    const to = Math.min(destination * stride, maxScroll);
    stopSlide();

    if (reducedMotion.matches || Math.abs(to - from) < 1) {
      panel.scrollLeft = to;
      syncControls();
      return;
    }

    const duration = Math.min(560, 380 + Math.abs(to - from) * .25);
    const animation = { panel, index: destination, frame: 0 };
    let start;
    slide = animation;
    panel.classList.add('is-sliding');
    syncControls();

    function move(timestamp) {
      start ??= timestamp;
      const time = Math.min((timestamp - start) / duration, 1);
      const progress = time * time * (3 - 2 * time);
      panel.scrollLeft = from + (to - from) * progress;
      if (thumb) syncControls();
      if (time < 1) {
        animation.frame = requestAnimationFrame(move);
      } else {
        stopSlide();
        syncControls();
      }
    }

    animation.frame = requestAnimationFrame(move);
  }

  function showCategoryFromHash() {
    const hash = window.location.hash;
    const mapped = (hash === '#storage' || hash === '#production') ? '#industrial' : hash;
    const category = categories.find(input => `#${input.value}` === mapped);

    if (category) {
      showCategory(category);
      document.getElementById('catalog')?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  const initialCategory = categories.find(input => input.checked) ?? categories[0];

  if (initialCategory) {
    categorySelect.hidden = false;
    showCategory(initialCategory);
    showCategoryFromHash();
    categoryPill.update(true);

    if (viewSwitch) {
      const viewButtons = Array.from(viewSwitch.querySelectorAll('[data-view-mode]'));
      const viewPill = attachSlidingPill(
        viewSwitch,
        '[data-view-mode]',
        () => viewButtons.find(btn => btn.getAttribute('aria-pressed') === 'true'),
        'view-switch__pill'
      );
      viewSwitch.hidden = false;
      viewPill.update(true);

      for (const btn of viewButtons) {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.viewMode;
          if (mode === currentViewMode) return;
          for (const other of viewButtons) {
            other.setAttribute('aria-pressed', String(other === btn));
          }
          viewPill.update();
          setViewMode(mode);
        });
      }
    }

    for (const button of buttons) {
      button.addEventListener('click', () => advanceCarousel(Number(button.dataset.listingStep)));
    }

    for (const panel of panels) {
      panel.addEventListener('scroll', () => {
        if (panel === activePanel && !slide) syncControls();
      }, { passive: true });
      function releaseToGesture() {
        if (slide?.panel !== panel) return;
        stopSlide();
        syncControls();
      }
      panel.addEventListener('pointerdown', releaseToGesture, { passive: true });
      panel.addEventListener('wheel', releaseToGesture, { passive: true });
      panel.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        advanceCarousel(event.key === 'ArrowLeft' ? -1 : 1);
      });
    }

    categorySelect.addEventListener('change', event => {
      if (categories.includes(event.target)) {
        showCategory(event.target);
        window.history.replaceState(window.history.state, '', `#${event.target.value}`);
      }
    });

    window.addEventListener('hashchange', showCategoryFromHash);
    window.addEventListener('resize', () => {
      stopSlide();
      syncControls();
    });
    window.addEventListener('pageshow', () => {
      syncControls();
      categoryPill.update(true);
    });
  }
}

// Smooth in-card media slider (KUOF floor plan + interior photo previews)
function initCardSliders() {
  for (const visual of document.querySelectorAll('.listing-card__visual[data-card-slides]')) {
    const extraSrcs = visual.dataset.cardSlides
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const coverImg = visual.querySelector(':scope > img');
    if (!coverImg || !extraSrcs.length) continue;

    const card = visual.closest('.listing-card');
    const cardTitle = card?.querySelector('h3')?.textContent?.trim() || 'Помещение';

    const track = document.createElement('div');
    track.className = 'card-slider__track';

    const firstSlide = document.createElement('div');
    firstSlide.className = 'card-slider__slide is-plan';
    firstSlide.append(coverImg);
    track.append(firstSlide);

    const extraImgs = extraSrcs.map((src, i) => {
      const slide = document.createElement('div');
      slide.className = 'card-slider__slide';
      const img = document.createElement('img');
      img.src = src;
      img.width = 840;
      img.height = 525;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `${cardTitle} — фото ${i + 1}`;
      slide.append(img);
      track.append(slide);
      return img;
    });

    visual.prepend(track);

    const total = 1 + extraImgs.length;
    let current = 0;
    let preloaded = false;

    function preloadPhotos() {
      if (preloaded) return;
      preloaded = true;
      for (const img of extraImgs) {
        img.loading = 'eager';
      }
    }

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'card-slider__arrow card-slider__arrow--prev';
    prevBtn.setAttribute('aria-label', `Предыдущий кадр: ${cardTitle}`);
    prevBtn.innerHTML = '<span aria-hidden="true"></span>';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'card-slider__arrow card-slider__arrow--next';
    nextBtn.setAttribute('aria-label', `Следующий кадр: ${cardTitle}`);
    nextBtn.innerHTML = '<span aria-hidden="true"></span>';

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'card-slider__dots';
    const dots = Array.from({ length: total }, (_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'card-slider__dot';
      dot.setAttribute('aria-label', idx === 0 ? `Планировка: ${cardTitle}` : `Фото ${idx}: ${cardTitle}`);
      if (idx === 0) dot.setAttribute('aria-current', 'true');
      dot.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        goTo(idx);
      });
      dotsWrap.append(dot);
      return dot;
    });

    visual.append(prevBtn, nextBtn, dotsWrap);

    function goTo(index) {
      preloadPhotos();
      current = ((index % total) + total) % total;
      track.style.transform = `translate3d(${-current * 100}%, 0, 0)`;
      for (let i = 0; i < dots.length; i++) {
        if (i === current) dots[i].setAttribute('aria-current', 'true');
        else dots[i].removeAttribute('aria-current');
      }
    }

    prevBtn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      goTo(current - 1);
    });

    nextBtn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      goTo(current + 1);
    });

    card?.addEventListener('pointerenter', preloadPhotos, { once: true, passive: true });
    card?.addEventListener('focusin', preloadPhotos, { once: true });
  }
}

initCardSliders();

// Touch / coarse-pointer summary toggle (desktop hover handled purely by CSS)
const cardToggles = Array.from(document.querySelectorAll('.listing-card__toggle'));
for (const toggle of cardToggles) {
  const card = toggle.closest('.listing-card');
  toggle.hidden = false;

  toggle.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
    for (const other of cardToggles) {
      if (other !== toggle) other.setAttribute('aria-expanded', 'false');
    }
    toggle.setAttribute('aria-expanded', String(willOpen));
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Staggered card reveal ("лесенкой") on first scroll into catalog
const catalog = document.querySelector('.catalog');

if (catalog && !reducedMotion.matches && 'IntersectionObserver' in window) {
  let revealingPanel;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting && !entry.target.hidden);
    if (!visible) return;

    observer.disconnect();
    catalog.classList.remove('is-awaiting-reveal');
    revealingPanel = visible.target;
    revealingPanel.classList.add('is-revealing');
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  function finishReveal() {
    observer.disconnect();
    catalog.classList.remove('is-awaiting-reveal');
    revealingPanel?.classList.remove('is-revealing');
    revealingPanel = null;
  }

  function finishIfPanelChanged() {
    if (revealingPanel?.hidden) finishReveal();
  }

  catalog.classList.add('is-awaiting-reveal');
  for (const panel of catalog.querySelectorAll('[data-category-panel]')) {
    observer.observe(panel);
  }

  categorySelect?.addEventListener('change', finishIfPanelChanged);
  window.addEventListener('hashchange', finishIfPanelChanged);
  reducedMotion.addEventListener('change', finishReveal, { once: true });

  catalog.addEventListener('focusin', event => {
    if (event.target.closest('.listing-card')) finishReveal();
  });

  catalog.addEventListener('animationend', event => {
    if (revealingPanel && event.animationName === 'listing-reveal' &&
        event.target === revealingPanel.lastElementChild) {
      finishReveal();
    }
  });
}

// One-click phone copy in contacts
const copyBtn = document.querySelector('[data-copy-phone]');
if (copyBtn) {
  const label = copyBtn.querySelector('[data-copy-label]');
  const status = document.querySelector('[data-copy-status]');
  let timer;

  copyBtn.addEventListener('click', async () => {
    const phone = copyBtn.dataset.copyPhone || '+7 912 285 00 46';
    try {
      await navigator.clipboard.writeText(phone);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = phone;
      tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.append(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }

    copyBtn.classList.add('is-copied');
    if (label) label.textContent = 'Скопировано';
    if (status) status.textContent = `Номер ${phone} скопирован`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      if (label) label.textContent = 'Скопировать';
      if (status) status.textContent = '';
    }, 2200);
  });
}

// Availability Matrix: category filtering, area sorting, and desktop hover floor-plan preview
function initAvailabilityMatrix() {
  if (!availabilityMatrix) return;
  const list = availabilityMatrix.querySelector('[data-matrix-list]');
  const rows = Array.from(list.querySelectorAll('.matrix-row'));
  const filterButtons = Array.from(availabilityMatrix.querySelectorAll('[data-matrix-filter]'));
  const sortButton = availabilityMatrix.querySelector('[data-matrix-sort]');
  const sortLabel = availabilityMatrix.querySelector('[data-matrix-sort-label]');
  const preview = availabilityMatrix.querySelector('[data-matrix-preview]');
  const previewImg = preview?.querySelector('img');
  const previewMeta = preview?.querySelector('[data-matrix-preview-meta]');
  let activeFilter = 'all';
  let sortDir = 'desc';

  function applyFilterAndSort() {
    const sorted = rows.slice().sort((a, b) => {
      const diff = Number(a.dataset.area || 0) - Number(b.dataset.area || 0);
      return sortDir === 'desc' ? -diff : diff;
    });
    for (const row of sorted) {
      row.hidden = activeFilter !== 'all' && row.dataset.category !== activeFilter;
      list.append(row);
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.matrixFilter || 'all';
      for (const other of filterButtons) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      applyFilterAndSort();
    });
  }

  if (sortButton) {
    sortButton.addEventListener('click', () => {
      sortDir = sortDir === 'desc' ? 'asc' : 'desc';
      sortButton.dataset.matrixSort = sortDir;
      if (sortLabel) sortLabel.textContent = sortDir === 'desc' ? 'по убыванию ↓' : 'по возрастанию ↑';
      applyFilterAndSort();
    });
  }

  // Floating floor-plan preview on fine-pointer desktop devices
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (preview && previewImg) {
    let visible = false;

    function positionPreview(clientX, clientY) {
      const previewW = 288;
      const previewH = 226;
      const pad = 18;
      let x = clientX + 22;
      let y = clientY - previewH * 0.55;
      if (x + previewW + pad > window.innerWidth) x = clientX - previewW - 22;
      if (x < pad) x = pad;
      if (y < 96) y = 96;
      if (y + previewH + pad > window.innerHeight) y = window.innerHeight - previewH - pad;
      preview.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) scale(1)`;
    }

    function showPreview(row, event) {
      if (!finePointer.matches) return;
      const src = row.dataset.preview;
      if (!src) return;
      if (previewImg.getAttribute('src') !== src) previewImg.src = src;
      if (previewMeta) previewMeta.textContent = row.dataset.previewMeta || '';
      positionPreview(event.clientX, event.clientY);
      if (!visible) {
        visible = true;
        preview.classList.add('is-visible');
      }
    }

    function hidePreview() {
      if (!visible) return;
      visible = false;
      preview.classList.remove('is-visible');
    }

    for (const row of rows) {
      row.addEventListener('pointerenter', event => showPreview(row, event));
      row.addEventListener('pointermove', event => {
        if (visible && finePointer.matches) positionPreview(event.clientX, event.clientY);
      }, { passive: true });
      row.addEventListener('pointerleave', hidePreview);
    }
    window.addEventListener('scroll', hidePreview, { passive: true });
  }
}

initAvailabilityMatrix();

// Live header: scroll progress hairline, elevated shadow, ScrollSpy, and subtle Hero parallax
function initLiveHeaderAndParallax() {
  const header = document.querySelector('[data-site-header]');
  const progressBar = document.querySelector('[data-header-progress]');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  const sections = navLinks
    .map(link => ({ link, el: document.getElementById(link.dataset.navSection) }))
    .filter(item => item.el);
  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image');

  if (heroImage && !reducedMotion.matches) {
    heroImage.classList.add('has-parallax');
  }

  let ticking = false;

  function updateOnScroll() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (header) header.classList.toggle('is-scrolled', scrollY > 12);
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    // ScrollSpy active nav link
    if (sections.length) {
      const probe = scrollY + window.innerHeight * 0.32;
      let activeId = null;
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        activeId = sections[sections.length - 1].el.id;
      } else {
        for (const item of sections) {
          if (item.el.offsetTop <= probe) activeId = item.el.id;
        }
      }
      for (const item of sections) {
        item.link.classList.toggle('is-active', item.el.id === activeId);
      }
    }

    // Subtle Hero parallax (GPU translate3d only, disabled on reduced motion)
    if (hero && heroImage && !reducedMotion.matches) {
      const heroHeight = hero.offsetHeight || 700;
      if (scrollY <= heroHeight + 120) {
        const shift = Math.min(38, scrollY * 0.085);
        heroImage.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      }
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && heroImage) {
      heroImage.classList.remove('has-parallax');
      heroImage.style.transform = '';
    } else if (heroImage) {
      heroImage.classList.add('has-parallax');
      requestTick();
    }
  });
  updateOnScroll();
}

initLiveHeaderAndParallax();

// Staggered editorial reveal for Territory section
function initTerritoryReveal() {
  const siteInfo = document.querySelector('.site-info');
  if (!siteInfo || reducedMotion.matches || !('IntersectionObserver' in window)) return;

  siteInfo.classList.add('is-awaiting-reveal');
  const io = new IntersectionObserver(entries => {
    if (!entries[0]?.isIntersecting) return;
    io.disconnect();
    siteInfo.classList.remove('is-awaiting-reveal');
    siteInfo.classList.add('is-revealing');
  }, { threshold: 0.14 });
  io.observe(siteInfo);
}

initTerritoryReveal();
