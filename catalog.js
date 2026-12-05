// Liquid-spring sliding pill helper for segmented category tabs
function attachSlidingPill(container, getActiveItem, pillClass) {
  if (!container) return { update: () => {} };
  const pill = document.createElement('span');
  pill.className = pillClass;
  pill.setAttribute('aria-hidden', 'true');
  const gel = document.createElement('span');
  gel.className = `${pillClass}__gel`;
  pill.append(gel);
  container.prepend(pill);
  container.classList.add('has-pill');

  let initialized = false;
  let lastLeft = null;
  let flowTimer;

  function triggerLiquidFlow() {
    if (reducedMotion.matches) return;
    pill.classList.remove('is-flowing');
    void pill.offsetWidth;
    pill.classList.add('is-flowing');
    window.clearTimeout(flowTimer);
    flowTimer = window.setTimeout(() => pill.classList.remove('is-flowing'), 480);
  }

  function update(instant = false) {
    const active = getActiveItem();
    if (!active || container.hidden) return;
    if (instant) container.classList.remove('is-pill-ready');
    const left = active.offsetLeft;
    const top = active.offsetTop;
    const width = active.offsetWidth;
    const height = active.offsetHeight;
    if (!width || !height) return;
    const moved = initialized && !instant && lastLeft !== null && Math.abs(left - lastLeft) > 2;
    lastLeft = left;
    pill.style.width = `${width}px`;
    pill.style.height = `${height}px`;
    pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    if (moved) triggerLiquidFlow();
    if (!initialized || instant) {
      initialized = true;
      requestAnimationFrame(() => container.classList.add('is-pill-ready'));
    }
  }

  // Tactile droplet squish while pointer is pressed on the switcher
  container.addEventListener('pointerdown', () => {
    if (!reducedMotion.matches) container.classList.add('is-pressing');
  }, { passive: true });
  const clearPress = () => container.classList.remove('is-pressing');
  window.addEventListener('pointerup', clearPress, { passive: true });
  window.addEventListener('pointercancel', clearPress, { passive: true });

  window.addEventListener('resize', () => update(true), { passive: true });
  document.fonts?.ready.then(() => update(true));
  return { update };
}

const categorySelect = document.querySelector('[data-category-select]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (categorySelect) {
  const panels = Array.from(document.querySelectorAll('[data-category-panel]'));
  const categories = Array.from(categorySelect.querySelectorAll('input[name="category"]'));
  const controls = document.querySelector('.listing-controls');
  const buttons = Array.from(controls.querySelectorAll('[data-listing-step]'));
  const thumb = controls.querySelector('[data-listing-thumb]');
  const categoryPill = attachSlidingPill(
    categorySelect,
    () => categories.find(input => input.checked)?.closest('label'),
    'category-pill'
  );
  let activePanel;
  let slide;

  function showCategory(selected) {
    if (activePanel?.dataset.categoryPanel !== selected.value) stopSlide();
    selected.checked = true;

    for (const panel of panels) {
      panel.hidden = panel.dataset.categoryPanel !== selected.value;
      if (!panel.hidden) activePanel = panel;
    }

    for (const button of buttons) {
      button.setAttribute('aria-controls', activePanel.id);
    }
    categoryPill.update();
    syncControls();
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

    // Quick format jump links in Dark Stage Hero
    for (const link of document.querySelectorAll('[data-jump-category]')) {
      link.addEventListener('click', event => {
        const target = categories.find(input => input.value === link.dataset.jumpCategory);
        if (!target) return;
        event.preventDefault();
        showCategory(target);
        window.history.replaceState(window.history.state, '', `#${target.value}`);
        document.getElementById('catalog')?.scrollIntoView({
          behavior: reducedMotion.matches ? 'instant' : 'smooth',
        });
      });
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
        if (event.detail > 0) dot.blur();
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
      if (event.detail > 0) prevBtn.blur();
    });

    nextBtn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      goTo(current + 1);
      if (event.detail > 0) nextBtn.blur();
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

// Live floating header + 2-stage GPU-composited Dark Stage Hero (zero layout reads during scroll)
function initLiveHeaderAndParallax() {
  const header = document.querySelector('[data-site-header]');
  const progressBar = document.querySelector('[data-header-progress]');
  const logoImg = header?.querySelector('.brand img[data-logo-light]');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  const sections = navLinks
    .map(link => ({ link, el: document.getElementById(link.dataset.navSection), top: 0 }))
    .filter(item => item.el);
  const heroStage = document.querySelector('[data-hero-stage]');
  const heroImage = document.querySelector('.hero-image');
  const scrollCue = document.querySelector('[data-hero-scroll-cue]');
  const desktopQuery = window.matchMedia('(min-width: 1021px)');
  const STAGE_TRAVEL = 340;
  let ticking = false;

  // Pre-decode dark logo so swapping at scrollY > 12 never hitches
  if (logoImg?.dataset.logoDark) {
    const preloadDark = new Image();
    preloadDark.src = logoImg.dataset.logoDark;
  }

  // Cached layout measurements (updated ONLY on load, resize, and category switch — never during scroll)
  let maxScroll = 1;
  let viewHeight = window.innerHeight || 900;
  let maxInsetX = 24;
  let isChoreographed = false;

  // Dirty-check state to eliminate redundant DOM/style writes every frame
  let lastIsScrolled = null;
  let lastActiveId = undefined;
  let lastHeroP = -1;
  let lastRatio = -1;

  function measureLayout() {
    const doc = document.documentElement;
    viewHeight = window.innerHeight || 900;
    const vw = doc.clientWidth || window.innerWidth;
    maxScroll = Math.max(1, doc.scrollHeight - viewHeight);
    const minSideGap = Math.max(12, Math.min(28, vw * 0.02));
    const targetWidth = Math.min(1720, vw - 2 * minSideGap);
    maxInsetX = Math.max(0, (vw - targetWidth) / 2);

    if (heroStage) {
      heroStage.style.setProperty('--hero-max-inset-x', `${maxInsetX.toFixed(1)}px`);
    }

    for (const item of sections) {
      item.top = item.el.offsetTop;
    }
    lastHeroP = -1;
    lastRatio = -1;
  }

  function syncChoreographyMode() {
    if (!heroStage) return;
    isChoreographed = desktopQuery.matches && !reducedMotion.matches;
    heroStage.classList.toggle('is-choreographed', isChoreographed);
    if (!isChoreographed) {
      heroStage.classList.remove('is-revealed');
      heroStage.style.removeProperty('--hero-p');
      heroStage.style.removeProperty('--hero-inset-x');
      heroStage.style.removeProperty('--hero-max-inset-x');
      heroStage.style.removeProperty('--hero-reveal');
      heroStage.style.removeProperty('--hero-strip-o');
      heroStage.style.removeProperty('--hero-cue-o');
      if (heroImage) heroImage.style.transform = '';
    }
    measureLayout();
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function updateOnScroll() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const isScrolled = scrollY > 12;

    if (isScrolled !== lastIsScrolled) {
      lastIsScrolled = isScrolled;
      if (header) header.classList.toggle('is-scrolled', isScrolled);
      if (logoImg) {
        const targetSrc = isScrolled ? logoImg.dataset.logoDark : logoImg.dataset.logoLight;
        if (targetSrc && logoImg.getAttribute('src') !== targetSrc) {
          logoImg.setAttribute('src', targetSrc);
        }
      }
    }

    const ratio = Math.round(Math.min(1, Math.max(0, scrollY / maxScroll)) * 2000) / 2000;
    if (progressBar && ratio !== lastRatio) {
      lastRatio = ratio;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (sections.length) {
      const probe = scrollY + viewHeight * 0.32;
      let activeId = null;
      if (scrollY >= maxScroll - 40) {
        activeId = sections[sections.length - 1].el.id;
      } else {
        for (const item of sections) {
          if (item.top <= probe) activeId = item.el.id;
        }
      }
      if (activeId !== lastActiveId) {
        lastActiveId = activeId;
        for (const item of sections) {
          item.link.classList.toggle('is-active', item.el.id === activeId);
        }
      }
    }

    if (heroStage && isChoreographed) {
      const p = Math.min(1, Math.max(0, scrollY / STAGE_TRAVEL));
      if (p !== lastHeroP) {
        lastHeroP = p;
        const reveal = smoothstep(0.08, 0.86, p);
        const stripOpacity = smoothstep(0.14, 0.82, p);
        const cueOpacity = 1 - smoothstep(0.0, 0.32, p);
        const insetX = maxInsetX * p;

        heroStage.style.setProperty('--hero-p', p.toFixed(4));
        heroStage.style.setProperty('--hero-inset-x', `${insetX.toFixed(1)}px`);
        heroStage.style.setProperty('--hero-reveal', reveal.toFixed(4));
        heroStage.style.setProperty('--hero-strip-o', stripOpacity.toFixed(4));
        heroStage.style.setProperty('--hero-cue-o', cueOpacity.toFixed(4));
        heroStage.classList.toggle('is-revealed', p > 0.32);

        if (heroImage) {
          const scale = 1.04 - 0.04 * p;
          const shift = p * 12;
          heroImage.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
      }
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  let resizeTimer = 0;
  function handleResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measureLayout();
      requestTick();
    }, 80);
  }

  scrollCue?.addEventListener('click', () => {
    window.scrollTo({ top: STAGE_TRAVEL, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  // Re-measure cached document height if category switches change layout height
  document.querySelectorAll('input[name="category"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      requestAnimationFrame(() => {
        measureLayout();
        requestTick();
      });
    });
  });

  syncChoreographyMode();
  desktopQuery.addEventListener('change', () => {
    syncChoreographyMode();
    requestTick();
  });
  reducedMotion.addEventListener('change', () => {
    syncChoreographyMode();
    requestTick();
  });
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('load', () => {
    measureLayout();
    requestTick();
  }, { once: true });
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

// Footer format links switch active catalog category smoothly
document.querySelectorAll('[data-footer-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    const cat = link.dataset.footerCat;
    const radio = document.querySelector(`input[name="category"][value="${cat}"]`);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
});
