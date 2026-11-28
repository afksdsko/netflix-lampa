/* ==========================================================================
   Netflix Experience for Lampa — Core Utilities, State & Safe Lampa Wrappers
   Strict ES5 for Android TV 4.1+ / webOS / Tizen WebView compatibility.
   ========================================================================== */

var NF = {
    VERSION: '1.1.0',
    ID: 'netflix_experience',
    STYLE_ID: 'nf-lampa-styles',
    KEYS: {
        ENABLED: 'nf_ui_enabled',
        ANIMATION: 'nf_ui_animation',       // 'high' | 'low' | 'off'
        HERO_ENABLED: 'nf_ui_hero_enabled',
        HERO_AUTO: 'nf_ui_hero_auto',
        CARD_STYLE: 'nf_ui_card_style',     // 'poster' | 'wide' | 'compact'
        LITE_MODE: 'nf_ui_lite_mode',
        TOP_NAV: 'nf_ui_top_nav',
        PROGRESS: 'nf_ui_progress_bar'
    },
    DEFAULTS: {
        nf_ui_enabled: true,
        nf_ui_animation: 'high',
        nf_ui_hero_enabled: true,
        nf_ui_hero_auto: true,
        nf_ui_card_style: 'poster',
        nf_ui_lite_mode: false,
        nf_ui_top_nav: true,
        nf_ui_progress_bar: true
    },
    state: {
        initialized: false,
        currentActivity: null,
        pendingWatch: null,                 // { id: number|string, ts: number }
        lastFocusByActivity: {},
        heroTimer: null,
        cleanupFns: []
    },
    imgCache: {
        map: {},
        keys: [],
        max: 60
    }
};

NF.getSetting = function (key) {
    var def = NF.DEFAULTS.hasOwnProperty(key) ? NF.DEFAULTS[key] : false;
    try {
        if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.get === 'function') {
            var val = Lampa.Storage.get(key, def);
            if (val === 'true') return true;
            if (val === 'false') return false;
            return val === undefined || val === null ? def : val;
        }
    } catch (e) {}
    return def;
};

NF.setSetting = function (key, value) {
    try {
        if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.set === 'function') {
            Lampa.Storage.set(key, value);
        }
    } catch (e) {}
};

NF.t = function (key, fallback) {
    try {
        if (window.Lampa && Lampa.Lang && typeof Lampa.Lang.translate === 'function') {
            var res = Lampa.Lang.translate(key);
            if (res && res !== key) return res;
        }
    } catch (e) {}
    return fallback || key;
};

NF.registerTranslations = function () {
    if (!window.Lampa || !Lampa.Lang || typeof Lampa.Lang.add !== 'function') return;
    Lampa.Lang.add({
        nf_settings_title: { ru: 'Netflix UI', uk: 'Netflix UI', en: 'Netflix UI' },
        nf_opt_enabled: {
            ru: 'Включить интерфейс Netflix',
            uk: 'Увімкнути інтерфейс Netflix',
            en: 'Enable Netflix Interface'
        },
        nf_opt_enabled_desc: {
            ru: 'Полная трансформация оформления Lampa в стиль Netflix',
            uk: 'Повна трансформація інтерфейсу Lampa у стилі Netflix',
            en: 'Transform Lampa UI into a Netflix-inspired experience'
        },
        nf_opt_animation: {
            ru: 'Интенсивность анимаций',
            uk: 'Інтенсивність анімацій',
            en: 'Animation Intensity'
        },
        nf_opt_animation_desc: {
            ru: 'Снизьте или отключите анимации для слабых TV Box',
            uk: 'Зменште або вимкніть анімації для слабких TV Box',
            en: 'Reduce or disable animations for low-end TV boxes'
        },
        nf_anim_high: { ru: 'Полные', uk: 'Повні', en: 'Full' },
        nf_anim_low: { ru: 'Умеренные', uk: 'Помірні', en: 'Reduced' },
        nf_anim_off: { ru: 'Выключены', uk: 'Вимкнені', en: 'Off' },
        nf_opt_hero: {
            ru: 'Показывать Hero-баннер',
            uk: 'Показувати Hero-банер',
            en: 'Show Hero Banner'
        },
        nf_opt_hero_desc: {
            ru: 'Большой кинематографический баннер вверху главной страницы',
            uk: 'Великий кінематографічний банер угорі головної сторінки',
            en: 'Cinematic featured billboard at the top of the home screen'
        },
        nf_opt_hero_auto: {
            ru: 'Автосмена Hero-баннера',
            uk: 'Автозміна Hero-банера',
            en: 'Auto-rotate Hero Banner'
        },
        nf_opt_hero_auto_desc: {
            ru: 'Автоматически переключать фильмы в баннере каждые 12 секунд',
            uk: 'Автоматично перемикати фільми в банері кожні 12 секунд',
            en: 'Automatically cycle featured titles every 12 seconds'
        },
        nf_opt_cards: {
            ru: 'Стиль карточек',
            uk: 'Стиль карток',
            en: 'Card Style'
        },
        nf_opt_cards_desc: {
            ru: 'Пропорции карточек фильмов и сериалов в рядах',
            uk: 'Пропорції карток фільмів та серіалів у рядах',
            en: 'Aspect ratio and size of content cards in rows'
        },
        nf_card_poster: { ru: 'Постеры (2:3)', uk: 'Постери (2:3)', en: 'Posters (2:3)' },
        nf_card_wide: { ru: 'Широкие (16:9)', uk: 'Широкі (16:9)', en: 'Wide (16:9)' },
        nf_card_compact: { ru: 'Компактные', uk: 'Компактні', en: 'Compact' },
        nf_opt_topnav: {
            ru: 'Верхняя навигация Netflix',
            uk: 'Верхня навігація Netflix',
            en: 'Netflix Top Navigation'
        },
        nf_opt_topnav_desc: {
            ru: 'Заменяет боковую панель компактным верхним меню',
            uk: 'Замінює бічну панель компактним верхнім меню',
            en: 'Replaces the side rail with a sleek top navigation bar'
        },
        nf_opt_progress: {
            ru: 'Индикатор прогресса просмотра',
            uk: 'Індикатор прогресу перегляду',
            en: 'Watch Progress Bar'
        },
        nf_opt_progress_desc: {
            ru: 'Красная полоса прогресса внизу просмотренных карточек',
            uk: 'Червона смуга прогресу внизу переглянутих карток',
            en: 'Red progress bar on partially watched titles'
        },
        nf_opt_lite: {
            ru: 'Облегчённый режим (слабые ТВ)',
            uk: 'Полегшений режим (слабкі ТВ)',
            en: 'Lite Performance Mode'
        },
        nf_opt_lite_desc: {
            ru: 'Отключает тени, фоновые переходы и масштабирование для максимального FPS',
            uk: 'Вимикає тіні, фонові переходи та масштабування для максимального FPS',
            en: 'Disables shadows, backdrop fades and scaling for max FPS'
        },
        nf_nav_home: { ru: 'Главная', uk: 'Головна', en: 'Home' },
        nf_nav_movies: { ru: 'Фильмы', uk: 'Фільми', en: 'Movies' },
        nf_nav_tv: { ru: 'Сериалы', uk: 'Серіали', en: 'TV Shows' },
        nf_nav_mylist: { ru: 'Мой список', uk: 'Мій список', en: 'My List' },
        nf_nav_search: { ru: 'Поиск', uk: 'Пошук', en: 'Search' },
        nf_nav_menu: { ru: 'Разделы', uk: 'Розділи', en: 'Browse' },
        nf_btn_play: { ru: 'Смотреть', uk: 'Дивитись', en: 'Play' },
        nf_btn_info: { ru: 'Подробнее', uk: 'Детальніше', en: 'More Info' },
        nf_btn_next: { ru: 'Далее', uk: 'Далі', en: 'Next' },
        nf_hero_featured: { ru: 'Рекомендуем сегодня', uk: 'Рекомендуємо сьогодні', en: 'Featured Today' },
        nf_continue_watching: { ru: 'Продолжить просмотр', uk: 'Продовжити перегляд', en: 'Continue Watching' },
        nf_match: { ru: 'совпадение', uk: 'збіг', en: 'Match' },
        nf_type_tv: { ru: 'СЕРИАЛ', uk: 'СЕРІАЛ', en: 'SERIES' },
        nf_type_movie: { ru: 'ФИЛЬМ', uk: 'ФІЛЬМ', en: 'FILM' },
        nf_no_sources: {
            ru: 'Выберите источник просмотра на странице фильма',
            uk: 'Виберіть джерело перегляду на сторінці фільму',
            en: 'Select a playback source on the movie page'
        }
    });
};

NF.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

NF.debounce = function (fn, delay) {
    var timer = null;
    return function () {
        var ctx = this;
        var args = arguments;
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
            timer = null;
            fn.apply(ctx, args);
        }, delay);
    };
};

NF.throttle = function (fn, limit) {
    var lastRun = 0;
    var timer = null;
    return function () {
        var ctx = this;
        var args = arguments;
        var now = Date.now();
        var remaining = limit - (now - lastRun);
        if (remaining <= 0) {
            if (timer) { clearTimeout(timer); timer = null; }
            lastRun = now;
            fn.apply(ctx, args);
        } else if (!timer) {
            timer = setTimeout(function () {
                timer = null;
                lastRun = Date.now();
                fn.apply(ctx, args);
            }, remaining);
        }
    };
};

NF.raf = function (fn) {
    if (typeof window.requestAnimationFrame === 'function') {
        return window.requestAnimationFrame(fn);
    }
    return setTimeout(fn, 16);
};

NF.getImageUrl = function (path, size) {
    if (!path) return '';
    if (path.indexOf('http://') === 0 || path.indexOf('https://') === 0) return path;
    var s = size || 'w780';
    try {
        if (window.Lampa && Lampa.TMDB && typeof Lampa.TMDB.image === 'function') {
            return Lampa.TMDB.image('t/p/' + s + path);
        }
    } catch (e) {}
    return 'https://image.tmdb.org/t/p/' + s + path;
};

NF.trimImageCache = function () {
    var limit = NF.getSetting(NF.KEYS.LITE_MODE) ? 20 : NF.imgCache.max;
    while (NF.imgCache.keys.length > limit) {
        var oldest = NF.imgCache.keys.shift();
        delete NF.imgCache.map[oldest];
    }
};

NF.preloadImage = function (url, callback) {
    if (!url) {
        if (callback) callback(false);
        return;
    }
    if (NF.imgCache.map[url]) {
        if (callback) callback(true, url);
        return;
    }
    var img = new Image();
    img.onload = function () {
        if (!NF.imgCache.map[url]) {
            NF.imgCache.map[url] = true;
            NF.imgCache.keys.push(url);
            NF.trimImageCache();
        }
        if (callback) callback(true, url);
    };
    img.onerror = function () {
        if (callback) callback(false, url);
    };
    img.src = url;
};

NF.getTimelinePercent = function (movie) {
    if (!movie) return 0;
    try {
        if (window.Lampa && Lampa.Timeline && Lampa.Utils && typeof Lampa.Utils.hash === 'function') {
            var title = movie.original_title || movie.original_name || movie.title || movie.name || '';
            if (!title) return 0;
            var hash = Lampa.Utils.hash(title);
            var view = Lampa.Timeline.view(hash);
            if (view && typeof view.percent === 'number' && view.percent > 0) {
                return Math.min(100, Math.max(0, Math.round(view.percent)));
            }
        }
    } catch (e) {}
    return 0;
};

NF.applyBodyClasses = function () {
    var body = document.body;
    if (!body) return;
    var enabled = NF.getSetting(NF.KEYS.ENABLED);
    var anim = NF.getSetting(NF.KEYS.ANIMATION);
    var cardStyle = NF.getSetting(NF.KEYS.CARD_STYLE);
    var lite = NF.getSetting(NF.KEYS.LITE_MODE);
    var topNav = NF.getSetting(NF.KEYS.TOP_NAV);

    var removeClasses = [
        'nf-enabled', 'nf-lite', 'nf-topnav-active', 'nf-scrolled',
        'nf-anim-high', 'nf-anim-low', 'nf-anim-off',
        'nf-cards-poster', 'nf-cards-wide', 'nf-cards-compact'
    ];
    for (var i = 0; i < removeClasses.length; i++) {
        body.classList.remove(removeClasses[i]);
    }

    if (!enabled) return;

    body.classList.add('nf-enabled');
    if (lite) {
        body.classList.add('nf-lite');
        NF.trimImageCache();
    }
    if (topNav) body.classList.add('nf-topnav-active');
    body.classList.add('nf-anim-' + (anim || 'high'));
    body.classList.add('nf-cards-' + (cardStyle || 'poster'));
};

NF.injectStyles = function (cssText) {
    var existing = document.getElementById(NF.STYLE_ID);
    if (existing) {
        existing.textContent = cssText;
        return;
    }
    var style = document.createElement('style');
    style.id = NF.STYLE_ID;
    style.type = 'text/css';
    style.textContent = cssText;
    (document.head || document.getElementsByTagName('head')[0]).appendChild(style);
};

NF.registerCleanup = function (fn) {
    if (typeof fn === 'function') NF.state.cleanupFns.push(fn);
};

NF.destroy = function () {
    if (NF.state.heroTimer) {
        clearInterval(NF.state.heroTimer);
        NF.state.heroTimer = null;
    }
    for (var i = 0; i < NF.state.cleanupFns.length; i++) {
        try { NF.state.cleanupFns[i](); } catch (e) {}
    }
    NF.state.cleanupFns = [];
};
