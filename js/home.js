/* ==========================================================================
   Netflix Experience for Lampa — Home Page Hero Banner & Continue Watching
   - Real Watch CTA launches playback via Lampa.Player or auto-triggers Lampa's
     native playback button on the full page.
   - Async content refresh updates Hero Banner as soon as TMDB/CUB rows load.
   ========================================================================== */

NF.Home = {
    $hero: null,
    items: [],
    hasCatalogItems: false,
    currentIndex: 0,
    activeLayer: 0,
    isUserInteracting: false,
    interactTimeout: null,
    refreshTimers: [],

    init: function () {
        this.registerContinueWatchingRow();
        this.bindActivityEvents();
    },

    registerContinueWatchingRow: function () {
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return;
        try {
            Lampa.ContentRows.add({
                name: 'nf_continue_watching',
                title: NF.t('nf_continue_watching', 'Продолжить просмотр'),
                index: 0,
                screen: ['main'],
                call: function () {
                    if (!NF.getSetting(NF.KEYS.ENABLED)) return;
                    var history = [];
                    try {
                        if (Lampa.Favorite && typeof Lampa.Favorite.get === 'function') {
                            history = Lampa.Favorite.get({ type: 'history' }) || [];
                        }
                    } catch (e) {
                        history = [];
                    }
                    if (!history || !history.length) return;

                    return function (call) {
                        call({
                            results: history.slice(0, 20),
                            title: NF.t('nf_continue_watching', 'Продолжить просмотр')
                        });
                    };
                }
            });
        } catch (e) {}
    },

    bindActivityEvents: function () {
        if (!window.Lampa || !Lampa.Listener || typeof Lampa.Listener.follow !== 'function') return;

        Lampa.Listener.follow('activity', function (e) {
            if (!e) return;
            var comp = e.component || (e.object && e.object.component) || '';
            if (e.type === 'active' || e.type === 'start' || e.type === 'backward') {
                NF.state.currentActivity = comp;
                if (comp === 'main') {
                    NF.Home.scheduleContentRefresh();
                } else {
                    NF.Home.stopAutoRotate();
                    NF.Home.clearRefreshTimers();
                }
            } else if (e.type === 'pause' || e.type === 'destroy') {
                if (comp === 'main') {
                    NF.Home.stopAutoRotate();
                    NF.Home.clearRefreshTimers();
                }
            }
        });

        Lampa.Listener.follow('line', function (e) {
            if (!e || NF.state.currentActivity !== 'main') return;
            if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED)) return;
            var results = (e.data && e.data.results) || e.results ||
                (e.object && e.object.data && e.object.data.results) || null;
            if (results && results.length) {
                NF.Home.ingestCandidates(results, true);
            }
        });
    },

    clearRefreshTimers: function () {
        for (var i = 0; i < this.refreshTimers.length; i++) {
            clearTimeout(this.refreshTimers[i]);
        }
        this.refreshTimers = [];
    },

    scheduleContentRefresh: function () {
        this.clearRefreshTimers();
        var delays = [120, 600, 1500, 3000];
        var self = this;
        for (var i = 0; i < delays.length; i++) {
            (function (ms) {
                var tid = setTimeout(function () {
                    if (NF.state.currentActivity !== 'main') return;
                    if (self.hasCatalogItems && self.items.length >= 6 && self.$hero && self.$hero.closest('body').length) {
                        return;
                    }
                    self.refreshFromDOM();
                }, ms);
                self.refreshTimers.push(tid);
            })(delays[i]);
        }
    },

    extractCardData: function (cardEl) {
        if (!cardEl) return null;
        if (cardEl.card_data) return cardEl.card_data;
        if (window.$) {
            try {
                var d = window.$(cardEl).data('json') || window.$(cardEl).data('card');
                if (d) return d;
            } catch (e) {}
        }
        return null;
    },

    collectCandidatesFromDOM: function () {
        var $ = window.$;
        var catalogFound = [];
        var seen = {};
        if (!$) return { items: [], fromCatalog: false };

        // 1. Collect real cards rendered in active home rows (prefer items with backdrop_path)
        $('.activity--active .card').each(function () {
            if (catalogFound.length >= 8) return false;
            var data = NF.Home.extractCardData(this);
            if (data && (data.backdrop_path || data.poster_path) && !seen[data.id]) {
                seen[data.id] = true;
                catalogFound.push(data);
            }
        });

        if (catalogFound.length) {
            // Sort items with backdrop_path first for best Hero visual quality
            catalogFound.sort(function (a, b) {
                return (b.backdrop_path ? 1 : 0) - (a.backdrop_path ? 1 : 0);
            });
            return { items: catalogFound, fromCatalog: true };
        }

        // 2. Fallback to Lampa.Favorite history while catalog rows are still loading
        var fallback = [];
        if (window.Lampa && Lampa.Favorite && typeof Lampa.Favorite.get === 'function') {
            var hist = Lampa.Favorite.get({ type: 'history' }) || [];
            for (var i = 0; i < hist.length && fallback.length < 6; i++) {
                if (hist[i] && (hist[i].backdrop_path || hist[i].poster_path) && !seen[hist[i].id]) {
                    seen[hist[i].id] = true;
                    fallback.push(hist[i]);
                }
            }
        }
        return { items: fallback, fromCatalog: false };
    },

    refreshFromDOM: function () {
        if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED)) {
            this.removeHero();
            return;
        }
        var collected = this.collectCandidatesFromDOM();
        if (collected.items.length) {
            this.ingestCandidates(collected.items, collected.fromCatalog);
        }
    },

    ingestCandidates: function (results, isCatalog) {
        if (!results || !results.length) return;

        // If Hero previously only had fallback history items and real catalog rows just arrived,
        // upgrade the list cleanly so Hero showcases fresh loaded content!
        var upgradedFromFallback = (!this.hasCatalogItems && isCatalog);
        if (upgradedFromFallback) {
            this.items = [];
            this.hasCatalogItems = true;
        } else if (isCatalog) {
            this.hasCatalogItems = true;
        }

        var seen = {};
        for (var i = 0; i < this.items.length; i++) {
            if (this.items[i] && this.items[i].id) seen[this.items[i].id] = true;
        }

        var added = false;
        for (var j = 0; j < results.length && this.items.length < 8; j++) {
            var item = results[j];
            if (item && (item.backdrop_path || item.poster_path) && !seen[item.id]) {
                seen[item.id] = true;
                this.items.push(item);
                added = true;
            }
        }

        if (!added && !upgradedFromFallback) {
            if (!this.$hero || !this.$hero.closest('body').length) {
                this.mountHeroOnMain();
            }
            return;
        }

        if (!this.$hero || !this.$hero.closest('body').length) {
            this.mountHeroOnMain();
        } else if (upgradedFromFallback && !this.isUserInteracting) {
            this.renderSlide(0);
            this.syncAutoRotate();
        } else if (this.$hero.find('.nf-hero__title').text() === '') {
            this.renderSlide(0);
            this.syncAutoRotate();
        } else {
            this.renderIndicators();
            this.syncAutoRotate();
        }
    },

    mountHeroOnMain: function () {
        var $ = window.$;
        if (!$) return;
        if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED)) {
            this.removeHero();
            return;
        }

        var $scrollBody = $('.activity--active .scroll__body').first();
        if (!$scrollBody.length) return;

        if (!this.items.length) {
            var collected = this.collectCandidatesFromDOM();
            this.items = collected.items;
            this.hasCatalogItems = collected.fromCatalog;
        }
        if (!this.items.length) return;

        var $existing = $scrollBody.find('.nf-hero');
        if ($existing.length) {
            this.$hero = $existing;
            this.syncAutoRotate();
            return;
        }

        var playSvg = '<svg class="nf-btn__icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
        var infoSvg = '<svg class="nf-btn__icon" viewBox="0 0 24 24"><path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>';
        var nextSvg = '<svg class="nf-btn__icon" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';

        var html = '<div class="nf-hero" data-nf-hero="1">' +
            '<div class="nf-hero__backdrop-wrap">' +
            '<div class="nf-hero__backdrop nf-hero__backdrop--a"></div>' +
            '<div class="nf-hero__backdrop nf-hero__backdrop--b"></div>' +
            '</div>' +
            '<div class="nf-hero__scrim"></div>' +
            '<div class="nf-hero__content">' +
            '<div class="nf-hero__kicker"><span class="nf-hero__kicker-dot"></span>' +
            NF.escapeHtml(NF.t('nf_hero_featured', 'Рекомендуем сегодня')) + '</div>' +
            '<h1 class="nf-hero__title"></h1>' +
            '<div class="nf-hero__meta"></div>' +
            '<p class="nf-hero__overview"></p>' +
            '<div class="nf-hero__actions">' +
            '<div class="nf-btn nf-btn--primary selector" data-nf-action="play">' + playSvg +
            '<span>' + NF.escapeHtml(NF.t('nf_btn_play', 'Смотреть')) + '</span></div>' +
            '<div class="nf-btn nf-btn--secondary selector" data-nf-action="info">' + infoSvg +
            '<span>' + NF.escapeHtml(NF.t('nf_btn_info', 'Подробнее')) + '</span></div>' +
            '<div class="nf-btn nf-btn--ghost selector" data-nf-action="next" aria-label="' +
            NF.escapeHtml(NF.t('nf_btn_next', 'Далее')) + '">' + nextSvg + '</div>' +
            '</div>' +
            '</div>' +
            '<div class="nf-hero__indicators"></div>' +
            '</div>';

        var $hero = $(html);

        $hero.find('[data-nf-action="play"]').on('hover:enter click', function () {
            NF.Home.watchCurrentMovie();
        });
        $hero.find('[data-nf-action="info"]').on('hover:enter click', function () {
            NF.Home.openCurrentMovie(false);
        });
        $hero.find('[data-nf-action="next"]').on('hover:enter click', function () {
            NF.Home.pauseForInteraction();
            NF.Home.nextSlide();
        });
        $hero.find('.selector').on('hover:focus', function () {
            NF.Home.pauseForInteraction();
        });

        $scrollBody.prepend($hero);
        this.$hero = $hero;
        this.renderSlide(this.currentIndex);
        this.syncAutoRotate();
    },

    renderSlide: function (index) {
        if (!this.$hero || !this.items.length) return;
        this.currentIndex = ((index % this.items.length) + this.items.length) % this.items.length;
        var movie = this.items[this.currentIndex];
        if (!movie) return;

        var title = movie.title || movie.name || movie.original_title || movie.original_name || '';
        var overview = movie.overview || '';
        var date = movie.release_date || movie.first_air_date || '';
        var year = date ? String(date).slice(0, 4) : '';
        var vote = movie.vote_average ? parseFloat(movie.vote_average) : 0;
        var matchPct = vote > 0 ? Math.min(99, Math.max(55, Math.round(vote * 10))) : 0;
        var isTv = !!(movie.first_air_date || movie.name || movie.number_of_seasons);

        this.$hero.find('.nf-hero__title').text(title);
        this.$hero.find('.nf-hero__overview').text(overview);

        var metaHtml = '';
        if (matchPct) {
            metaHtml += '<span class="nf-hero__meta-item nf-hero__match">' + matchPct + '% ' +
                NF.escapeHtml(NF.t('nf_match', 'совпадение')) + '</span>';
        }
        if (year) {
            metaHtml += '<span class="nf-hero__meta-item">' + NF.escapeHtml(year) + '</span>';
        }
        if (vote > 0) {
            metaHtml += '<span class="nf-hero__meta-item">★ ' + vote.toFixed(1) + '</span>';
        }
        metaHtml += '<span class="nf-hero__meta-item nf-hero__badge">' +
            NF.escapeHtml(isTv ? NF.t('nf_type_tv', 'СЕРИАЛ') : NF.t('nf_type_movie', 'ФИЛЬМ')) + '</span>';

        this.$hero.find('.nf-hero__meta').html(metaHtml);

        var imgSize = NF.getSetting(NF.KEYS.LITE_MODE) ? 'w500' : 'w1280';
        var imgPath = movie.backdrop_path || movie.poster_path || '';
        var imgUrl = NF.getImageUrl(imgPath, imgSize);

        var self = this;
        NF.preloadImage(imgUrl, function (ok, loadedUrl) {
            if (!self.$hero || !ok) return;
            var $a = self.$hero.find('.nf-hero__backdrop--a');
            var $b = self.$hero.find('.nf-hero__backdrop--b');
            if (self.activeLayer === 0) {
                $b.css('background-image', 'url("' + loadedUrl + '")').addClass('nf-hero__backdrop--visible');
                $a.removeClass('nf-hero__backdrop--visible');
                self.activeLayer = 1;
            } else {
                $a.css('background-image', 'url("' + loadedUrl + '")').addClass('nf-hero__backdrop--visible');
                $b.removeClass('nf-hero__backdrop--visible');
                self.activeLayer = 0;
            }
        });

        this.renderIndicators();
    },

    renderIndicators: function () {
        if (!this.$hero) return;
        var html = '';
        for (var i = 0; i < this.items.length; i++) {
            html += '<div class="nf-hero__dot' + (i === this.currentIndex ? ' nf-hero__dot--active' : '') + '"></div>';
        }
        this.$hero.find('.nf-hero__indicators').html(html);
    },

    nextSlide: function () {
        if (this.items.length < 2) return;
        this.renderSlide(this.currentIndex + 1);
    },

    watchCurrentMovie: function () {
        var movie = this.items[this.currentIndex];
        if (!movie || !window.Lampa) return;

        // 1. If the item already has a direct playable stream URL, launch Lampa.Player immediately
        var directUrl = movie.stream_url || movie.file || movie.url || '';
        if (directUrl && /\.(m3u8|mp4|mkv|ts|webm)(\?|$)/i.test(String(directUrl))) {
            if (Lampa.Player && typeof Lampa.Player.play === 'function') {
                Lampa.Player.play({
                    title: movie.title || movie.name || '',
                    url: directUrl,
                    card: movie
                });
                return;
            }
        }

        // 2. Standard Lampa catalog item: open full page and auto-trigger the native Watch button
        NF.state.pendingWatch = {
            id: movie.id,
            ts: Date.now()
        };
        this.openCurrentMovie(true);
    },

    openCurrentMovie: function (autoplayIntent) {
        var movie = this.items[this.currentIndex];
        if (!movie || !window.Lampa || !Lampa.Activity || typeof Lampa.Activity.push !== 'function') return;
        if (!autoplayIntent) {
            NF.state.pendingWatch = null;
        }
        var method = (movie.first_air_date || movie.name) ? 'tv' : 'movie';
        var source = movie.source || ((Lampa.Storage && Lampa.Storage.field) ? Lampa.Storage.field('source') : 'tmdb');
        Lampa.Activity.push({
            url: movie.url || '',
            component: 'full',
            id: movie.id,
            method: method,
            card: movie,
            source: source
        });
    },

    pauseForInteraction: function () {
        this.isUserInteracting = true;
        if (this.interactTimeout) clearTimeout(this.interactTimeout);
        var self = this;
        this.interactTimeout = setTimeout(function () {
            self.isUserInteracting = false;
        }, 20000);
    },

    syncAutoRotate: function () {
        this.stopAutoRotate();
        if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED) || !NF.getSetting(NF.KEYS.HERO_AUTO)) {
            return;
        }
        if (NF.getSetting(NF.KEYS.LITE_MODE)) return;
        if (this.items.length < 2) return;

        var self = this;
        NF.state.heroTimer = setInterval(function () {
            if (NF.state.currentActivity === 'main' && !self.isUserInteracting) {
                self.nextSlide();
            }
        }, 12000);
    },

    stopAutoRotate: function () {
        if (NF.state.heroTimer) {
            clearInterval(NF.state.heroTimer);
            NF.state.heroTimer = null;
        }
    },

    removeHero: function () {
        this.stopAutoRotate();
        this.clearRefreshTimers();
        if (this.$hero) {
            this.$hero.remove();
            this.$hero = null;
        }
    },

    syncVisibility: function () {
        if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED)) {
            this.removeHero();
        } else if (NF.state.currentActivity === 'main') {
            this.refreshFromDOM();
        }
    }
};
