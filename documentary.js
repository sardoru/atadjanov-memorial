(() => {
  'use strict';
  const root = document.getElementById('documentary');
  if (!root) return;
  const video = root.querySelector('video');
  const direct = root.querySelector('[data-documentary-direct]');
  const pageLink = root.querySelector('[data-documentary-page]');
  const copyBtn = root.querySelector('[data-documentary-copy]');
  const copyLabel = root.querySelector('[data-documentary-copy-label]');
  const status = root.querySelector('[data-documentary-status]');
  const buttons = [...root.querySelectorAll('[data-film-lang]')];
  const editions = {
    en: {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3DNAZXDOkIMfSZFDtMpE2N86TGI/6add1a71-d437-43c5-b408-7859727c3ea9.mp4',
      poster: '/posters/blue-fuel-en.jpg',
      title: 'The Blue Fuel — English documentary',
      path: '/film/en/',
    },
    ru: {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3DNAZXDOkIMfSZFDtMpE2N86TGI/425b85f0-1b2f-4186-aa24-d5176cf108f9.mp4',
      poster: '/posters/blue-fuel-ru.jpg',
      title: 'Голубое топливо — документальный фильм на русском языке',
      path: '/film/ru/',
    },
  };
  const labels = {
    en: {
      kicker: 'The documentary', title: 'The Blue Fuel',
      intro: 'The life and work of Alikhan Rakhmatovich Atadjanov, told through family photographs, archival documents and the history of Uzbekistan’s gas industry.',
      editions: 'Film language', en: 'English · 22 min', ru: 'Русский · 24 мин',
      selectedEn: 'English narration · 22 min · Full documentary', selectedRu: 'Russian narration · 24 min · Full documentary',
      credit: 'A documentary film by Alida & Sardor Umarov.',
      openPage: 'Chapters & synchronized transcript',
      copyLink: 'Copy shareable link',
      copied: 'Link copied',
      directEn: 'Direct video file (EN) ↗', directRu: 'Direct video file (RU) ↗',
      error: 'If the player cannot load the film, open it using the link above.',
    },
    ru: {
      kicker: 'Документальный фильм', title: 'Голубое топливо',
      intro: 'Жизнь и дело Алихана Рахматовича Атаджанова — в семейных фотографиях, архивных документах и истории газовой отрасли Узбекистана.',
      editions: 'Язык фильма', en: 'English · 22 min', ru: 'Русский · 24 мин',
      selectedEn: 'Английская версия · 22 мин · Полный фильм', selectedRu: 'Русская версия · 24 мин · Полный фильм',
      credit: 'Документальный фильм Алиды и Сардора Умаровых.',
      openPage: 'Главы и синхронная стенограмма',
      copyLink: 'Копировать ссылку',
      copied: 'Ссылка скопирована',
      directEn: 'Видеофайл (EN) ↗', directRu: 'Видеофайл (RU) ↗',
      error: 'Если фильм не загружается в проигрывателе, откройте его по ссылке выше.',
    },
    uz: {
      kicker: 'Hujjatli film', title: 'Moviy yoqilg‘i',
      intro: 'Alixon Rahmatovich Atajonovning hayoti va faoliyati: oilaviy suratlar, arxiv hujjatlari va O‘zbekiston gaz sanoati tarixi. Film ingliz va rus tillarida taqdim etiladi.',
      editions: 'Film tili', en: 'English · 22 min', ru: 'Русский · 24 мин',
      selectedEn: 'Ingliz tilidagi to‘liq film · 22 daqiqa', selectedRu: 'Rus tilidagi to‘liq film · 24 daqiqa',
      credit: 'Alida va Sardor Umarovning hujjatli filmi.',
      openPage: 'Boblar va sinxron matn',
      copyLink: 'Film havolasini nusxalash',
      copied: 'Havola nusxalandi',
      directEn: 'Video fayl (EN) ↗', directRu: 'Video fayl (RU) ↗',
      error: 'Film yuklanmasa, uni yuqoridagi havola orqali oching.',
    },
    fr: {
      kicker: 'Le documentaire', title: 'L’Or bleu',
      intro: 'La vie et l’œuvre d’Alikhan Rakhmatovitch Atadjanov, à travers les photographies de famille, les archives et l’histoire de l’industrie gazière ouzbèke. Film disponible en anglais et en russe.',
      editions: 'Langue du film', en: 'English · 22 min', ru: 'Русский · 24 мин',
      selectedEn: 'Version anglaise · 22 min · Film intégral', selectedRu: 'Version russe · 24 min · Film intégral',
      credit: 'Un documentaire d’Alida et Sardor Umarov.',
      openPage: 'Chapitres et transcription synchronisée',
      copyLink: 'Copier le lien du film',
      copied: 'Lien copié',
      directEn: 'Fichier vidéo (EN) ↗', directRu: 'Fichier vidéo (RU) ↗',
      error: 'Si le lecteur ne charge pas le film, ouvrez-le avec le lien ci-dessus.',
    },
    es: {
      kicker: 'El documental', title: 'Combustible azul',
      intro: 'La vida y la obra de Alikhan Rajmátovich Atadjánov, a través de fotografías familiares, documentos de archivo y la historia de la industria gasística de Uzbekistán. Disponible en inglés y ruso.',
      editions: 'Idioma del documental', en: 'English · 22 min', ru: 'Русский · 24 мин',
      selectedEn: 'Versión inglesa · 22 min · Documental completo', selectedRu: 'Versión rusa · 24 min · Documental completo',
      credit: 'Un documental de Alida y Sardor Umarov.',
      openPage: 'Capítulos y transcripción sincronizada',
      copyLink: 'Copiar enlace del documental',
      copied: 'Enlace copiado',
      directEn: 'Archivo de video (EN) ↗', directRu: 'Archivo de video (RU) ↗',
      error: 'Si el reproductor no carga el documental, ábralo con el enlace de arriba.',
    },
  };
  let pageLanguage = 'en';
  let filmLanguage = 'en';
  let copyTimer = 0;

  function fallbackCopy(txt) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
  }

  function renderLabels() {
    const text = labels[pageLanguage] || labels.en;
    root.querySelectorAll('[data-documentary-label]').forEach(el => {
      if (text[el.dataset.documentaryLabel] !== undefined) {
        el.textContent = text[el.dataset.documentaryLabel];
      }
    });
    const edGroup = root.querySelector('[data-documentary-editions]');
    if (edGroup) edGroup.setAttribute('aria-label', text.editions);
    buttons.forEach(button => {
      button.textContent = text[button.dataset.filmLang];
      button.setAttribute('aria-pressed', String(button.dataset.filmLang === filmLanguage));
    });
    const selEl = root.querySelector('[data-documentary-selected]');
    if (selEl) selEl.textContent = filmLanguage === 'ru' ? text.selectedRu : text.selectedEn;
    if (direct) direct.textContent = filmLanguage === 'ru' ? text.directRu : text.directEn;
    if (copyLabel && (!copyBtn || !copyBtn.classList.contains('is-copied'))) {
      copyLabel.textContent = text.copyLink;
    }
    // Also sync hero & nav chapter links and hero watch CTA when film language switches
    document.querySelectorAll('[data-film-chapters-link]').forEach(a => {
      a.href = editions[filmLanguage].path;
      a.hreflang = filmLanguage;
    });
  }
  function selectFilm(lang) {
    filmLanguage = lang === 'ru' ? 'ru' : 'en';
    const edition = editions[filmLanguage];
    video.setAttribute('aria-label', edition.title);
    video.setAttribute('lang', filmLanguage);
    video.setAttribute('poster', edition.poster);
    if (direct) {
      direct.href = edition.src;
      direct.hreflang = filmLanguage;
    }
    if (pageLink) {
      pageLink.href = edition.path;
      pageLink.hreflang = filmLanguage;
    }
    status.textContent = '';
    if (video.getAttribute('src') !== edition.src) {
      video.pause();
      video.setAttribute('src', edition.src);
      video.load();
    }
    renderLabels();
  }
  function syncPageLanguage(lang) {
    pageLanguage = labels[lang] ? lang : 'en';
    selectFilm(pageLanguage === 'ru' ? 'ru' : 'en');
  }
  buttons.forEach(button => button.addEventListener('click', () => selectFilm(button.dataset.filmLang)));
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const url = `${location.origin}${editions[filmLanguage].path}`;
      const done = () => {
        const text = labels[pageLanguage] || labels.en;
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = text.copied;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = (labels[pageLanguage] || labels.en).copyLink;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(done).catch(() => { fallbackCopy(url); done(); });
      } else {
        fallbackCopy(url);
        done();
      }
    });
  }
  document.querySelectorAll('[data-watch-film]').forEach(btn => {
    btn.addEventListener('click', e => {
      const targetLang = btn.dataset.watchFilm;
      if (targetLang === 'en' || targetLang === 'ru') selectFilm(targetLang);
      const sec = document.getElementById('documentary');
      if (sec) {
        e.preventDefault();
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { try { video.play().catch(() => {}); } catch {} }, 420);
      }
    });
  });
  document.addEventListener('site:languagechange', event => syncPageLanguage(event.detail.lang));
  video.addEventListener('error', () => { status.textContent = (labels[pageLanguage] || labels.en).error; });
  syncPageLanguage(document.documentElement.getAttribute('data-lang') || 'en');
})();
