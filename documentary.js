(() => {
  'use strict';
  const root = document.getElementById('documentary');
  if (!root) return;
  const video = root.querySelector('video');
  const direct = root.querySelector('[data-documentary-direct]');
  const status = root.querySelector('[data-documentary-status]');
  const buttons = [...root.querySelectorAll('[data-film-lang]')];
  const editions = {
    en: {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3DNAZXDOkIMfSZFDtMpE2N86TGI/50c4b9ff-a54f-467c-81ee-fd42f9287060.mp4',
      poster: '/posters/blue-fuel-en.jpg',
      title: 'Blue Fuel — English documentary',
    },
    ru: {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3DNAZXDOkIMfSZFDtMpE2N86TGI/af67f1c4-349d-422e-b8cc-baf021a32cbf.mp4',
      poster: '/posters/blue-fuel-ru.jpg',
      title: 'Голубое топливо — документальный фильм на русском языке',
    },
  };
  const labels = {
    en: {
      kicker: 'The documentary', title: 'Blue Fuel',
      intro: 'The life and work of Alikhan Rakhmatovich Atadjanov, told through family photographs, archival documents and the history of Uzbekistan’s gas industry.',
      editions: 'Film language', en: 'English', ru: 'Русский',
      selectedEn: 'English narration · Full documentary', selectedRu: 'Russian narration · Full documentary',
      credit: 'A documentary film by Alida & Sardor Umarov.',
      directEn: 'Open the English film ↗', directRu: 'Open the Russian film ↗',
      error: 'If the player cannot load the film, open it using the link above.',
    },
    ru: {
      kicker: 'Документальный фильм', title: 'Голубое топливо',
      intro: 'Жизнь и дело Алихана Рахматовича Атаджанова — в семейных фотографиях, архивных документах и истории газовой отрасли Узбекистана.',
      editions: 'Язык фильма', en: 'English', ru: 'Русский',
      selectedEn: 'Английская версия · Полный фильм', selectedRu: 'Русская версия · Полный фильм',
      credit: 'Документальный фильм Алиды и Сардора Умаровых.',
      directEn: 'Открыть фильм на английском ↗', directRu: 'Открыть фильм на русском ↗',
      error: 'Если фильм не загружается в проигрывателе, откройте его по ссылке выше.',
    },
    uz: {
      kicker: 'Hujjatli film', title: 'Moviy yoqilg‘i',
      intro: 'Alixon Rahmatovich Atajonovning hayoti va faoliyati: oilaviy suratlar, arxiv hujjatlari va O‘zbekiston gaz sanoati tarixi. Film ingliz va rus tillarida taqdim etiladi.',
      editions: 'Film tili', en: 'English', ru: 'Русский',
      selectedEn: 'Ingliz tilidagi to‘liq film', selectedRu: 'Rus tilidagi to‘liq film',
      credit: 'Alida va Sardor Umarovning hujjatli filmi.',
      directEn: 'Ingliz tilidagi filmni ochish ↗', directRu: 'Rus tilidagi filmni ochish ↗',
      error: 'Film yuklanmasa, uni yuqoridagi havola orqali oching.',
    },
    fr: {
      kicker: 'Le documentaire', title: 'L’Or bleu',
      intro: 'La vie et l’œuvre d’Alikhan Rakhmatovitch Atadjanov, à travers les photographies de famille, les archives et l’histoire de l’industrie gazière ouzbèke. Film disponible en anglais et en russe.',
      editions: 'Langue du film', en: 'English', ru: 'Русский',
      selectedEn: 'Version anglaise · Film intégral', selectedRu: 'Version russe · Film intégral',
      credit: 'Un documentaire d’Alida et Sardor Umarov.',
      directEn: 'Ouvrir le film en anglais ↗', directRu: 'Ouvrir le film en russe ↗',
      error: 'Si le lecteur ne charge pas le film, ouvrez-le avec le lien ci-dessus.',
    },
    es: {
      kicker: 'El documental', title: 'Combustible azul',
      intro: 'La vida y la obra de Alikhan Rajmátovich Atadjánov, a través de fotografías familiares, documentos de archivo y la historia de la industria gasística de Uzbekistán. Disponible en inglés y ruso.',
      editions: 'Idioma del documental', en: 'English', ru: 'Русский',
      selectedEn: 'Versión inglesa · Documental completo', selectedRu: 'Versión rusa · Documental completo',
      credit: 'Un documental de Alida y Sardor Umarov.',
      directEn: 'Abrir el documental en inglés ↗', directRu: 'Abrir el documental en ruso ↗',
      error: 'Si el reproductor no carga el documental, ábralo con el enlace de arriba.',
    },
  };
  let pageLanguage = 'en';
  let filmLanguage = 'en';
  function renderLabels() {
    const text = labels[pageLanguage] || labels.en;
    root.querySelectorAll('[data-documentary-label]').forEach(el => {
      el.textContent = text[el.dataset.documentaryLabel];
    });
    root.querySelector('[data-documentary-editions]').setAttribute('aria-label', text.editions);
    buttons.forEach(button => {
      button.textContent = text[button.dataset.filmLang];
      button.setAttribute('aria-pressed', String(button.dataset.filmLang === filmLanguage));
    });
    root.querySelector('[data-documentary-selected]').textContent = filmLanguage === 'ru' ? text.selectedRu : text.selectedEn;
    direct.textContent = filmLanguage === 'ru' ? text.directRu : text.directEn;
  }
  function selectFilm(lang) {
    filmLanguage = lang === 'ru' ? 'ru' : 'en';
    const edition = editions[filmLanguage];
    video.setAttribute('aria-label', edition.title);
    video.setAttribute('lang', filmLanguage);
    video.setAttribute('poster', edition.poster);
    direct.href = edition.src;
    direct.hreflang = filmLanguage;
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
  document.addEventListener('site:languagechange', event => syncPageLanguage(event.detail.lang));
  video.addEventListener('error', () => { status.textContent = (labels[pageLanguage] || labels.en).error; });
  syncPageLanguage(document.documentElement.getAttribute('data-lang') || 'en');
})();
