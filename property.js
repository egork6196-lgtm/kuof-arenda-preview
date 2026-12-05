const categories = {
  industrial: {
    name: 'Склады и производство',
    logistics: 'На территории 4 въезда, парковка, грузовые лифты и кран-балка. Заранее сообщите габариты транспорта или оборудования для согласования маршрута.',
  },
  retail: {
    name: 'Торговые',
    logistics: 'Отдельный вход с улицы Ленина через крыльцо. Удобный подъезд и парковка рядом с корпусом.',
  },
  office: {
    name: 'Офисы',
    logistics: 'Корпус 4 расположен на территории ул. Ленина, 95. Перед просмотром уточните, к какому входу удобнее подъехать.',
  },
};

const properties = {
  'prod-776': {
    title: 'Склад и производство · 776,3 м²',
    category: 'industrial',
    type: 'Склад / производство',
    area: '776,3 м²',
    rate: 'Уточняется по телефону',
    short: '1-й этаж · ворота в ангар · высота 3,36 м',
    description: 'Большой производственно-складской зал площадью 751,9 м² (42,70 × 17,97 м) и две отдельные комнаты (10,7 и 13,7 м²). Из зала грузовые ворота ведут в ангар с прямым заездом с улицы. Высота по обмерному плану — 3,36 м.',
    terms: 'Стоимость аренды, срок договора и условия подключения оборудования уточняются по телефону.',
    specs: [
      ['Общая площадь', '776,3 м² (зал 751,9 м² + комнаты 13,7 и 10,7 м²)'],
      ['Этаж', '1-й этаж'],
      ['Высота потолков', '3,36 м (по обмерному плану)'],
      ['Габариты зала', '42,70 × 17,97 м'],
      ['Погрузка и заезд', 'Грузовые ворота в ангар с заездом с улицы'],
      ['Сигнализация', 'Отсутствует'],
    ],
    views: [
      ['assets/lots/prod-776-photo-1.webp', 'Основной зал с колоннами и электрощитом', 'Фотография помещения'],
      ['assets/lots/prod-776-plan.webp', 'Обмерный план · 776,3 м² (1-й этаж)', 'Планировка'],
    ],
  },
  'warehouse-468': {
    title: 'Склад / производство · 468,7 м²',
    category: 'industrial',
    type: 'Склад / производство',
    area: '468,7 м²',
    rate: 'Уточняется по телефону',
    short: '2-й этаж · блоки 388,3 + 80,4 м² · лифт',
    description: 'Крупный складской или производственный блок на 2-м этаже с грузовым лифтом. Состоит из основного зала (388,3 м²) и смежного помещения (80,4 м²), соединённых внутренним проходом. Высота потолков 3,42 м.',
    terms: 'Стоимость и условия аренды уточняются по телефону.',
    specs: [
      ['Общая площадь', '468,7 м² (388,3 м² + 80,4 м²)'],
      ['Этаж', '2-й этаж'],
      ['Высота потолков', '3,42 м'],
      ['Подъём грузов', 'Грузовой лифт'],
      ['Сигнализация', 'Охранная и пожарная по всему складу'],
    ],
    views: [
      ['assets/lots/warehouse-468-photo-1.webp', 'Основной зал 388,3 м² с колоннами и окнами', 'Фотография помещения'],
      ['assets/lots/warehouse-468-photo-2.webp', 'Вид вдоль зала и переход к смежному блоку 80,4 м²', 'Фотография помещения'],
      ['assets/lots/warehouse-468-plan.webp', 'Обмерный план · 468,7 м² (2-й этаж)', 'Планировка'],
    ],
  },
  'prod-384': {
    title: 'Склад / производство · 384,6 м²',
    category: 'industrial',
    type: 'Склад / производство',
    area: '384,6 м²',
    rate: 'Уточняется по телефону',
    short: '3-й этаж · грузовой лифт · зал + 3 комнаты',
    description: 'Светлое помещение под склад или производство на 3-м этаже с грузовым лифтом. В составе основной зал (286,8 м²) с окнами по обеим сторонам и три отдельные комнаты (76,6 м², 12,1 м² и 9,1 м²).',
    terms: 'Условия аренды, возможность зонирования и ставку уточняйте по телефону.',
    specs: [
      ['Общая площадь', '384,6 м² (зал 286,8 м² + 3 комнаты)'],
      ['Этаж', '3-й этаж'],
      ['Подъём грузов', 'Грузовой лифт'],
      ['Габариты', '33,38 × 11,70 м'],
      ['Дополнительные комнаты', '76,6 м², 12,1 м² и 9,1 м²'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/prod-384-photo-2.webp', 'Основной зал с колоннами и окнами', 'Фотография помещения'],
      ['assets/lots/prod-384-photo-3.webp', 'Смежное светлое помещение', 'Фотография помещения'],
      ['assets/lots/prod-384-plan.webp', 'Обмерный план · 384,6 м² (3-й этаж)', 'Планировка'],
    ],
  },
  'warehouse-195': {
    title: 'Склад / производство · 195 м²',
    category: 'industrial',
    type: 'Склад / производство',
    area: '195 м²',
    rate: 'Уточняется по телефону',
    short: 'Корпус 2, 1-й этаж · грузовые ворота · санузел',
    description: 'Склад на 1-м этаже корпуса 2 с собственными грузовыми воротами для удобной погрузки и разгрузки. Внутри предусмотрены отдельный санузел и кладовая. Установлены охранная и пожарная сигнализации.',
    terms: 'Стоимость и условия аренды уточняются по телефону.',
    specs: [
      ['Общая площадь', '195 м² (по актуальному эскизу)'],
      ['Расположение', 'Корпус 2, 1-й этаж'],
      ['Погрузка', 'Грузовые ворота'],
      ['Инфраструктура', 'Отдельный санузел и кладовая'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/warehouse-195-plan.webp', 'Планировка · 195 м² (корпус 2, 1-й этаж)', 'Планировка'],
    ],
  },
  'prod-175': {
    title: 'Склад / офис · 175 м²',
    category: 'industrial',
    type: 'Склад / офис / производство',
    area: '175 м²',
    rate: 'Уточняется по телефону',
    short: 'Корпус 2, 2-й этаж · 2 кабинета и санузел',
    description: 'Светлое помещение с чистой отделкой, подходящее под офис, склад или лёгкое производство. Включает основной зал 153,16 м² с рядом окон, два отдельных кабинета (8,4 и 9,6 м²), собственный санузел и пожарный выход на улицу по наружной лестнице.',
    terms: 'Подходит для офисной, складской или производственной деятельности. Ставка и срок аренды уточняются по телефону.',
    specs: [
      ['Общая площадь', '175 м² (основной зал 153,16 м²)'],
      ['Расположение', 'Корпус 2, 2-й этаж'],
      ['Кабинеты', '2 отдельных кабинета (8,4 и 9,6 м²)'],
      ['Санузел', 'Отдельный санузел внутри (3,84 м²)'],
      ['Выход', 'Пожарный выход на улицу по наружной лестнице'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/prod-175-photo-1.webp', 'Основной зал и входы в кабинеты', 'Фотография помещения'],
      ['assets/lots/prod-175-plan.webp', 'Планировка · 175 м² (корпус 2, 2-й этаж)', 'Планировка'],
    ],
  },
  'warehouse-105': {
    title: 'Склад / производство · 105,2 м²',
    category: 'industrial',
    type: 'Склад / производство',
    area: '105,2 м²',
    rate: 'Уточняется по телефону',
    short: '3-й этаж · высота 3,05 м · сигнализация',
    description: 'Изолированное складское помещение на 3-м этаже со входом с лестничной площадки. Прямоугольный зал 7,36 × 14,51 м, высота потолков по обмерному плану — 3,05 м. Установлены охранная и пожарная сигнализации.',
    terms: 'Стоимость и условия аренды уточняются по телефону.',
    specs: [
      ['Общая площадь', '105,2 м²'],
      ['Этаж', '3-й этаж'],
      ['Высота потолков', '3,05 м (по обмерному плану)'],
      ['Габариты', '7,36 × 14,51 м'],
      ['Вход', 'С лестничной площадки'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/warehouse-105-photo-2.webp', 'Общий вид складского зала', 'Фотография помещения'],
      ['assets/lots/warehouse-105-photo-1.webp', 'Вид вглубь помещения', 'Фотография помещения'],
      ['assets/lots/warehouse-105-photo-3.webp', 'Входная зона и проход в зал', 'Фотография помещения'],
      ['assets/lots/warehouse-105-plan.webp', 'Обмерный план · 105,2 м² (3-й этаж)', 'Планировка'],
    ],
  },
  'warehouse-62': {
    title: 'Склад / производство · 62 м²',
    category: 'industrial',
    type: 'Склад / производство / офис',
    area: '62 м²',
    rate: 'Уточняется по телефону',
    short: '2-й этаж · 2 зоны (22,6 + 39,4 м²) · сигнализация',
    description: 'Универсальное помещение на 2-м этаже под склад, офис или небольшое производство. Состоит из двух смежных комнат: 22,6 м² и 39,4 м². Рядом на лестничной площадке расположен санузел.',
    terms: 'Стоимость, срок аренды и формат использования уточняйте по телефону.',
    specs: [
      ['Общая площадь', '62 м² (22,6 м² и 39,4 м²)'],
      ['Этаж', '2-й этаж'],
      ['Назначение', 'Склад, офис или небольшое производство'],
      ['Санузел', 'Рядом на лестничной площадке'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/warehouse-62-photo-1.webp', 'Переход между двумя зонами помещения', 'Фотография помещения'],
      ['assets/lots/warehouse-62-plan.webp', 'Обмерный план · 62 м² (2-й этаж)', 'Планировка'],
    ],
  },
  'retail-65': {
    title: 'Торговое помещение · 65,6 м²',
    category: 'retail',
    type: 'Торговое помещение',
    area: '65,6 м²',
    rate: 'Уточняется по телефону',
    short: '1-й этаж · вход с ул. Ленина · два зала',
    description: 'Торговое помещение на 1-м этаже с отдельным входом с улицы Ленина через крыльцо. Включает два смежных светлых зала: 34,4 м² и 31,2 м². Ранее в помещении работал магазин. Есть охранная и пожарная сигнализация.',
    terms: 'Стоимость и условия аренды торговой площади уточняйте по телефону.',
    specs: [
      ['Общая площадь', '65,6 м² (залы 34,4 м² и 31,2 м²)'],
      ['Этаж', '1-й этаж'],
      ['Вход', 'Отдельный вход с улицы Ленина через крыльцо'],
      ['Планировка', 'Два смежных зала'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/retail-65-photo-2.webp', 'Основной торговый зал с окном и выходом', 'Фотография помещения'],
      ['assets/lots/retail-65-photo-1.webp', 'Второй зал с ровным освещением', 'Фотография помещения'],
      ['assets/lots/retail-65-photo-3.webp', 'Переход между торговыми залами', 'Фотография помещения'],
      ['assets/lots/retail-65-plan.webp', 'Обмерный план · 65,6 м² (1-й этаж)', 'Планировка'],
    ],
  },
  'retail-29': {
    title: 'Торговое помещение · 29,2 м²',
    category: 'retail',
    type: 'Торговое помещение',
    area: '29,2 м²',
    rate: 'Уточняется по телефону',
    short: '1-й этаж · вход с ул. Ленина · свой санузел',
    description: 'Компактное торговое помещение на 1-м этаже с отдельным входом с улицы Ленина через крыльцо. Внутри расположены основные комнаты (13,8 м², 5,9 м², 5,8 м²) и собственный санузел. Подключены охранная и пожарная сигнализации.',
    terms: 'Стоимость и условия аренды торговой площади уточняйте по телефону.',
    specs: [
      ['Общая площадь', '29,2 м²'],
      ['Этаж', '1-й этаж'],
      ['Вход', 'Отдельный вход с улицы Ленина через крыльцо'],
      ['Санузел', 'Собственный санузел внутри помещения'],
      ['Сигнализация', 'Охранная и пожарная'],
    ],
    views: [
      ['assets/lots/retail-29-plan.webp', 'Обмерный план · 29,2 м² (1-й этаж)', 'Планировка'],
    ],
  },
  'office-k4': {
    title: 'Офисы · 10–30 м²',
    category: 'office',
    type: 'Офисные помещения',
    area: 'От 10,3 до 30,1 м²',
    rate: '428 ₽/м² + общая зона 350 ₽/м²',
    short: 'Корпус 4, 2-й этаж · от 428 ₽/м² · кабинеты с окнами',
    description: 'Изолированные офисные кабинеты на 2-м этаже корпуса 4 площадью от 10,3 до 30,1 м². В каждом кабинете естественное освещение, чистовая отделка и отопление. На этаже расположены два санузла и широкий коридор.',
    terms: 'Ставка аренды: 428 ₽/м² плюс общая зона 350 ₽/м². Уточните свободные номера кабинетов по телефону.',
    specs: [
      ['Диапазон площадей', 'От 10,3 до 30,1 м²'],
      ['Расположение', 'Корпус 4, 2-й этаж'],
      ['Ставка аренды', '428 ₽/м² + общая зона 350 ₽/м²'],
      ['Освещение', 'Окна в каждом кабинете'],
      ['Санузлы', 'Два санузла на этаже'],
    ],
    views: [
      ['assets/lots/office-k4-photo-5.webp', 'Светлый офис с окном и плиточным полом', 'Фотография помещения'],
      ['assets/lots/office-k4-photo-1.webp', 'Кабинет с окном и видом на город', 'Фотография помещения'],
      ['assets/lots/office-k4-photo-4.webp', 'Офисное помещение с жалюзи', 'Фотография помещения'],
      ['assets/lots/office-k4-photo-2.webp', 'Коридор 2-го этажа корпуса 4', 'Фотография помещения'],
      ['assets/lots/office-k4-plan.webp', 'Планировка 2-го этажа · кабинеты 10,3–30,1 м²', 'Планировка'],
    ],
  },
};

const id = new URLSearchParams(window.location.search).get('id');

if (Object.hasOwn(properties, id)) {
  showProperty(id, properties[id]);
} else {
  document.getElementById('property-empty').hidden = false;
}

function showProperty(currentId, property) {
  const category = categories[property.category];
  const pageTitle = `${property.title} — КУОФ`;
  const pageDesc = `${property.title} (${property.type}) в аренду в Каменске-Уральском, ул. Ленина, 95 — КУОФ.`;
  const pageUrl = `https://egork6196-lgtm.github.io/kuof-arenda-preview/property.html?id=${encodeURIComponent(currentId)}`;
  document.title = pageTitle;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  setMeta('meta[name="description"]', 'content', pageDesc);
  setMeta('link[rel="canonical"]', 'href', pageUrl);
  setMeta('meta[property="og:url"]', 'content', pageUrl);
  setMeta('meta[property="og:title"]', 'content', pageTitle);
  setMeta('meta[property="og:description"]', 'content', pageDesc);
  setMeta('meta[name="twitter:title"]', 'content', pageTitle);
  setMeta('meta[name="twitter:description"]', 'content', pageDesc);

  document.getElementById('property-category').textContent = category.name;
  document.getElementById('property-title').textContent = property.title;
  document.getElementById('property-area').textContent = property.area;
  document.getElementById('property-rate').textContent = property.rate;
  document.getElementById('property-description').textContent = property.description;
  document.getElementById('property-terms').textContent = property.terms;
  document.getElementById('property-logistics').textContent = category.logistics;
  document.querySelector('[data-lightbox-title]').textContent = property.title;

  const highlightsEl = document.getElementById('property-highlights');
  if (highlightsEl && property.short) {
    for (const part of property.short.split('·').map(s => s.trim()).filter(Boolean)) {
      const li = document.createElement('li');
      li.textContent = part;
      highlightsEl.append(li);
    }
  }

  for (const link of document.querySelectorAll('[data-return], [data-return-all]')) {
    link.href = `index.html#${property.category}`;
  }
  document.querySelector('.property-back').textContent = `К разделу «${category.name}»`;
  const returnAll = document.querySelector('[data-return-all]');
  if (returnAll) returnAll.textContent = `Все помещения раздела «${category.name}»`;

  const specs = document.getElementById('property-specs');
  for (const [name, value] of property.specs) {
    const row = document.createElement('div');
    row.className = 'property-spec-card';
    const label = document.createElement('dt');
    const val = document.createElement('dd');
    label.textContent = name;
    val.textContent = value;
    row.append(label, val);
    specs.append(row);
  }

  setupGallery(property.views);
  renderRelated(currentId, property.category, category.name);
  setupShareProperty(property);
  initPropertyHeaderProgress();
  document.getElementById('property').hidden = false;
}

function renderRelated(currentId, categoryKey, categoryName) {
  const siblings = Object.entries(properties).filter(
    ([key, item]) => item.category === categoryKey && key !== currentId
  );

  if (!siblings.length) return;

  const section = document.getElementById('property-related');
  const title = document.getElementById('related-title');
  const track = document.getElementById('property-related-grid');
  if (title) title.textContent = `Другие помещения: ${categoryName.toLowerCase()}`;
  if (siblings.length === 1) track.classList.add('is-single');

  for (const [key, item] of siblings) {
    const card = document.createElement('article');
    card.className = 'related-card';

    // Always display the crisp KUOF floor plan as the card cover everywhere
    const media = document.createElement('div');
    media.className = 'related-card__media is-plan';

    const img = document.createElement('img');
    img.src = `assets/lots/${key}-card.webp`;
    img.alt = '';
    img.width = 840;
    img.height = 546;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.append(img);

    const body = document.createElement('div');
    body.className = 'related-card__body';

    const h3 = document.createElement('h3');
    h3.className = 'related-card__title';
    h3.textContent = item.title;

    const summary = document.createElement('p');
    summary.className = 'related-card__summary';
    summary.textContent = item.short;

    const link = document.createElement('a');
    link.className = 'related-card__link';
    link.href = `property.html?id=${encodeURIComponent(key)}`;
    link.innerHTML = '<span>Смотреть карточку</span><span class="icon icon-up-right" aria-hidden="true"></span>';

    body.append(h3, summary, link);
    card.append(media, body);
    track.append(card);
  }

  section.hidden = false;
  setupRelatedCarousel(section, track);
}

function setupRelatedCarousel(section, track) {
  const controls = section.querySelector('[data-related-controls]');
  const progress = section.querySelector('[data-related-progress]');
  const thumb = section.querySelector('[data-related-thumb]');
  const buttons = Array.from(section.querySelectorAll('[data-related-step]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const AUTOPLAY_MS = 2200;
  const FIRST_STEP_MS = 1100;
  let slide;
  let autoTimer;
  let firstTimer;
  let pausedByHover = false;
  let pausedByFocus = false;
  let isVisibleInView = true;

  function metrics() {
    const [first, second] = track.children;
    const stride = second
      ? Math.max(1, second.getBoundingClientRect().left - first.getBoundingClientRect().left)
      : Math.max(1, track.clientWidth);
    const total = track.childElementCount;
    const visible = Math.max(1, Math.floor((track.clientWidth + 8) / stride));
    const lastStart = Math.max(0, total - visible);
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const index = slide?.index ?? (
      maxScroll <= 2
        ? 0
        : Math.max(0, Math.min(lastStart, Math.round(track.scrollLeft / stride)))
    );
    return { stride, total, visible, lastStart, maxScroll, index };
  }

  function sync() {
    const { total, visible, maxScroll } = metrics();
    const canScroll = maxScroll > 4;
    if (controls) controls.hidden = !canScroll;
    if (progress) progress.hidden = !canScroll;

    if (thumb && canScroll) {
      const thumbRatio = Math.min(1, visible / Math.max(1, total));
      const scrollRatio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
      const thumbPercent = thumbRatio * 100;
      const travel = (100 - thumbPercent) / Math.max(thumbPercent, 1) * 100;
      thumb.style.width = `${thumbPercent}%`;
      thumb.style.transform = `translateX(${scrollRatio * travel}%)`;
    }
  }

  function stopSlide() {
    if (!slide) return;
    cancelAnimationFrame(slide.frame);
    track.classList.remove('is-sliding');
    slide = undefined;
  }

  function scrollToIndex(targetIndex) {
    const { stride, lastStart, maxScroll } = metrics();
    if (maxScroll <= 4) return;
    const clamped = ((targetIndex % (lastStart + 1)) + (lastStart + 1)) % (lastStart + 1);
    const from = track.scrollLeft;
    const to = Math.min(clamped * stride, maxScroll);
    stopSlide();

    if (reducedMotion.matches || Math.abs(to - from) < 1) {
      track.scrollLeft = to;
      sync();
      return;
    }

    const duration = Math.min(460, 320 + Math.abs(to - from) * .12);
    const animation = { index: clamped, frame: 0 };
    let start;
    slide = animation;
    track.classList.add('is-sliding');

    function stepFrame(ts) {
      start ??= ts;
      const t = Math.min((ts - start) / duration, 1);
      const ease = t * t * (3 - 2 * t);
      track.scrollLeft = from + (to - from) * ease;
      sync();
      if (t < 1) {
        animation.frame = requestAnimationFrame(stepFrame);
      } else {
        stopSlide();
        sync();
      }
    }

    animation.frame = requestAnimationFrame(stepFrame);
  }

  function advance(step) {
    const { index } = metrics();
    scrollToIndex(index + step);
  }

  function stopAutoplay() {
    if (firstTimer) {
      window.clearTimeout(firstTimer);
      firstTimer = undefined;
    }
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = undefined;
    }
  }

  function startAutoplay({ immediate = false } = {}) {
    stopAutoplay();
    const { maxScroll } = metrics();
    if (reducedMotion.matches || maxScroll <= 4 || pausedByHover || pausedByFocus || !isVisibleInView || document.hidden) {
      return;
    }
    if (immediate) {
      firstTimer = window.setTimeout(() => {
        firstTimer = undefined;
        advance(1);
        autoTimer = window.setInterval(() => advance(1), AUTOPLAY_MS);
      }, FIRST_STEP_MS);
    } else {
      autoTimer = window.setInterval(() => advance(1), AUTOPLAY_MS);
    }
  }

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      advance(Number(btn.dataset.relatedStep));
      startAutoplay();
    });
  }

  track.addEventListener('scroll', () => {
    if (!slide) sync();
  }, { passive: true });

  track.addEventListener('pointerdown', () => {
    if (slide) stopSlide();
    stopAutoplay();
  }, { passive: true });
  track.addEventListener('wheel', event => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      if (slide) stopSlide();
      startAutoplay();
    }
  }, { passive: true });

  track.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    advance(event.key === 'ArrowLeft' ? -1 : 1);
    startAutoplay();
  });

  section.addEventListener('pointerenter', () => {
    pausedByHover = true;
    stopAutoplay();
  });
  section.addEventListener('pointerleave', () => {
    pausedByHover = false;
    startAutoplay();
  });
  section.addEventListener('focusin', () => {
    pausedByFocus = true;
    stopAutoplay();
  });
  section.addEventListener('focusout', event => {
    if (!section.contains(event.relatedTarget)) {
      pausedByFocus = false;
      startAutoplay();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      const wasVisible = isVisibleInView;
      isVisibleInView = Boolean(entries[0]?.isIntersecting);
      if (isVisibleInView) startAutoplay({ immediate: !wasVisible });
      else stopAutoplay();
    }, { threshold: 0.12 });
    io.observe(section);
  }

  window.addEventListener('resize', () => {
    stopSlide();
    sync();
    startAutoplay();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stopAutoplay();
    else startAutoplay();
  });

  requestAnimationFrame(() => {
    sync();
    startAutoplay();
  });
}

function setupGallery(views) {
  const gallery = document.querySelector('[data-gallery]');
  const lightbox = document.querySelector('[data-lightbox]');
  const expand = gallery.querySelector('[data-gallery-expand]');
  const stageExpand = gallery.querySelector('[data-stage-expand]');
  const modeSwitch = gallery.querySelector('[data-gallery-mode-switch]');
  const modePhotoBtn = modeSwitch?.querySelector('[data-gallery-mode="photo"]');
  const modePlanBtn = modeSwitch?.querySelector('[data-gallery-mode="plan"]');
  const thumbStrip = gallery.querySelector('[data-gallery-thumbs]');
  const lightboxStage = lightbox.querySelector('.lightbox-stage');
  const lightboxImg = lightbox.querySelector('[data-gallery-image]');
  const zoomBtn = lightbox.querySelector('[data-lightbox-zoom]');
  const zoomLabel = lightbox.querySelector('[data-lightbox-zoom-label]');
  const surfaces = [gallery, lightbox].map(container => ({
    image: container.querySelector('[data-gallery-image]'),
    caption: container.querySelector('[data-gallery-caption]'),
    kind: container.querySelector('[data-gallery-kind]'),
    count: container.querySelector('[data-gallery-count]'),
  }));

  const isSingle = views.length <= 1;
  if (isSingle) {
    thumbStrip.hidden = true;
    for (const btn of document.querySelectorAll('[data-step], [data-gallery-count]')) {
      btn.hidden = true;
    }
  }

  // Detect floor plan & photo indices for quick "Фото / Планировка" toggle
  const planIndex = views.findIndex(([, , kind]) => kind === 'Планировка');
  const firstPhotoIndex = views.findIndex(([, , kind]) => kind !== 'Планировка');
  const hasBothModes = planIndex !== -1 && firstPhotoIndex !== -1;
  let lastPhotoIndex = firstPhotoIndex !== -1 ? firstPhotoIndex : 0;

  if (modeSwitch && hasBothModes) {
    modeSwitch.hidden = false;
    modeSwitch.addEventListener('click', event => event.stopPropagation());
    modePhotoBtn?.addEventListener('click', event => {
      event.stopPropagation();
      showFrame(lastPhotoIndex);
    });
    modePlanBtn?.addEventListener('click', event => {
      event.stopPropagation();
      showFrame(planIndex);
    });
  }

  // Lightbox ×2 zoom & pan state
  let zoomed = false;
  let panX = 0;
  let panY = 0;
  let dragState = null;
  let justDraggedAt = 0;

  function applyZoomTransform() {
    if (!lightboxImg) return;
    if (!zoomed) {
      lightboxImg.style.transform = '';
      lightboxStage?.classList.remove('is-zoomed', 'is-dragging');
    } else {
      lightboxImg.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(2)`;
      lightboxStage?.classList.add('is-zoomed');
    }
    if (zoomBtn) zoomBtn.setAttribute('aria-pressed', String(zoomed));
    if (zoomLabel) zoomLabel.textContent = zoomed ? 'Сбросить ×1' : 'Увеличить ×2';
  }

  function setZoom(nextZoomed) {
    zoomed = Boolean(nextZoomed);
    if (!zoomed) {
      panX = 0;
      panY = 0;
    }
    applyZoomTransform();
  }

  function clampPan(nextX, nextY) {
    const rect = lightboxStage?.getBoundingClientRect();
    const maxX = rect ? rect.width * 0.48 : 360;
    const maxY = rect ? rect.height * 0.48 : 260;
    return [
      Math.max(-maxX, Math.min(maxX, nextX)),
      Math.max(-maxY, Math.min(maxY, nextY)),
    ];
  }

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => setZoom(!zoomed));
  }

  if (lightboxStage) {
    lightboxStage.addEventListener('pointerdown', event => {
      if (!zoomed || !event.isPrimary) return;
      event.preventDefault();
      dragState = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        baseX: panX,
        baseY: panY,
        moved: false,
      };
      lightboxStage.setPointerCapture(event.pointerId);
      lightboxStage.classList.add('is-dragging');
    });

    lightboxStage.addEventListener('pointermove', event => {
      if (!dragState || event.pointerId !== dragState.id) return;
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragState.moved = true;
      [panX, panY] = clampPan(dragState.baseX + dx, dragState.baseY + dy);
      applyZoomTransform();
    });

    const endDrag = event => {
      if (!dragState || event.pointerId !== dragState.id) return;
      if (dragState.moved) justDraggedAt = Date.now();
      dragState = null;
      lightboxStage.classList.remove('is-dragging');
    };
    lightboxStage.addEventListener('pointerup', endDrag);
    lightboxStage.addEventListener('pointercancel', endDrag);
    lightboxStage.addEventListener('lostpointercapture', endDrag);

    lightboxStage.addEventListener('click', () => {
      if (Date.now() - justDraggedAt < 200 || Date.now() - lastSwipeAt < 250) return;
      setZoom(!zoomed);
    });
  }

  const thumbnails = views.map(([src, caption], index) => {
    const button = document.createElement('button');
    const image = document.createElement('img');
    button.type = 'button';
    button.setAttribute('aria-label', `Кадр ${index + 1}: ${caption}`);
    image.src = src;
    image.alt = '';
    image.width = 1200;
    image.height = 800;
    image.loading = 'lazy';
    image.decoding = 'async';
    button.append(image);
    button.addEventListener('click', () => showFrame(index));
    thumbStrip.append(button);
    return button;
  });

  let current = 0;
  let lastSwipeAt = 0;
  showFrame(current);

  for (const container of [gallery, lightbox]) {
    for (const button of container.querySelectorAll('[data-step]')) {
      button.addEventListener('click', () => showFrame(current + Number(button.dataset.step)));
    }
    container.addEventListener('keydown', event => {
      if (isSingle || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showFrame(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    if (!isSingle) {
      enableSwipe(
        container.querySelector('[data-swipe]'),
        step => {
          lastSwipeAt = Date.now();
          showFrame(current + step);
        },
        () => container === lightbox && zoomed
      );
    }
  }

  if (typeof lightbox.showModal === 'function') {
    const openLightbox = () => {
      if (Date.now() - lastSwipeAt < 250) return;
      setZoom(false);
      lightbox.showModal();
    };
    expand.addEventListener('click', openLightbox);
    stageExpand?.addEventListener('click', event => {
      if (event.target.closest('[data-gallery-mode-switch]')) return;
      openLightbox();
    });
    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
      setZoom(false);
      expand.focus({ preventScroll: true });
    });
  } else {
    expand.hidden = true;
  }

  function showFrame(index) {
    current = (index + views.length) % views.length;
    setZoom(false);
    const [src, caption, kind] = views[current];
    const isPlan = kind === 'Планировка';
    if (!isPlan) lastPhotoIndex = current;
    for (const surface of surfaces) {
      surface.image.src = src;
      surface.image.alt = caption;
      surface.caption.textContent = caption;
      if (surface.kind) surface.kind.textContent = kind || 'Фотография помещения';
      surface.count.textContent = `${current + 1} / ${views.length}`;
    }
    if (hasBothModes) {
      modePhotoBtn?.setAttribute('aria-pressed', String(!isPlan));
      modePlanBtn?.setAttribute('aria-pressed', String(isPlan));
    }
    for (const [position, button] of thumbnails.entries()) {
      if (position === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.append(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
  }
}

function setupCopyPhone() {
  const copyBtn = document.querySelector('[data-copy-phone]');
  if (!copyBtn) return;
  const label = copyBtn.querySelector('[data-copy-label]');
  const status = document.querySelector('[data-copy-status]');
  let timer;

  copyBtn.addEventListener('click', async () => {
    const phone = copyBtn.dataset.copyPhone || '+7 912 285 00 46';
    await copyText(phone);

    copyBtn.classList.add('is-copied');
    if (label) label.textContent = 'Скопировано';
    if (status) status.textContent = `Номер ${phone} скопирован`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      if (label) label.textContent = 'Номер';
      if (status) status.textContent = '';
    }, 2200);
  });
}

function setupShareProperty(property) {
  const shareBtn = document.querySelector('[data-share-property]');
  if (!shareBtn) return;
  const label = shareBtn.querySelector('[data-share-label]');
  const status = document.querySelector('[data-copy-status]');
  let timer;

  shareBtn.addEventListener('click', async () => {
    const url = window.location.href;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${property.title} — КУОФ`,
          text: `${property.title}, ул. Ленина, 95`,
          url,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    await copyText(url);
    shareBtn.classList.add('is-copied');
    if (label) label.textContent = 'Скопировано';
    if (status) status.textContent = 'Ссылка на помещение скопирована';
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      shareBtn.classList.remove('is-copied');
      if (label) label.textContent = 'Поделиться';
      if (status) status.textContent = '';
    }, 2200);
  });
}

function initPropertyHeaderProgress() {
  const header = document.querySelector('[data-site-header]');
  const progressBar = document.querySelector('[data-header-progress]');
  const logoImg = header?.querySelector('.brand img[data-logo-light]');
  if (!header && !progressBar) return;
  if (logoImg?.dataset.logoLight) {
    const preloadLight = new Image();
    preloadLight.src = logoImg.dataset.logoLight;
  }

  let ticking = false;
  let maxScroll = 1;
  let lastIsScrolled = null;
  let lastRatio = -1;

  function measure() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    lastRatio = -1;
  }

  function update() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const isScrolled = scrollY > 12;

    if (isScrolled !== lastIsScrolled) {
      lastIsScrolled = isScrolled;
      if (header) header.classList.toggle('is-scrolled', isScrolled);
      if (logoImg) {
        // Inverted header on property page: dark logo at top (light header) -> white logo on scroll (dark floating header)
        const targetSrc = isScrolled ? logoImg.dataset.logoLight : logoImg.dataset.logoDark;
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
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  let resizeTimer = 0;
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { measure(); requestTick(); }, 80);
  }, { passive: true });
  window.addEventListener('load', () => { measure(); requestTick(); }, { once: true });
  measure();
  update();
}

function enableSwipe(stage, move, isBlocked = () => false) {
  let start;
  stage.addEventListener('pointerdown', event => {
    if (isBlocked() || !event.isPrimary || event.pointerType === 'mouse') return;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    start = undefined;
    if (!isBlocked() && Math.abs(x) >= 45 && Math.abs(x) > 1.35 * Math.abs(y)) move(x > 0 ? -1 : 1);
  });
  stage.addEventListener('lostpointercapture', event => {
    if (start?.id === event.pointerId) start = undefined;
  });
}
