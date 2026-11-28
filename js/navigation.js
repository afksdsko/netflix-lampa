/* ==========================================================================
   Netflix Experience for Lampa — Reliable Top Navigation & Android TV Focus
   Handles delayed .head__body mounting, D-pad focus sync & focus restoration.
   ========================================================================== */

NF.Navigation = {
    $bar: null,
    activeRoute: 'main',
    items: [],
    mountRetries: 0,
    mountTimer: null,
    headObserver: null,

    init: function () {
        this.ensureTopBar();
        this.bindControllerEvents();
        this.bindFocusMemory();
        this.bindScrollMonitor();
    },

    ensureTopBar: function () {
        var $ = window.$;
        if (!$) return false;

        var $headBody = $('.head__body');
        if ($headBody.length) {
            this.stopMountWatchers();
            // If already mounted inside current .head__body, just sync visibility
            if ($headBody.find('.nf-topbar').length) {
                this.$bar = $headBody.find('.nf-topbar').first();
                this.syncVisibility();
                return true;
            }
            this.buildTopBar($headBody);
            this.syncVisibility();
            return true;
        }

        // .head__body not yet rendered by Lampa — attach bounded retry + MutationObserver
        if (!this.mountTimer && this.mountRetries < 20) {
            var self = this;
            this.mountTimer = setTimeout(function () {
                self.mountTimer = null;
                self.mountRetries++;
                self.ensureTopBar();
            }, 150);
        }

        if (!this.headObserver && typeof MutationObserver !== 'undefined' && document.body) {
            var selfObs = this;
            this.headObserver = new MutationObserver(function () {
                if (document.querySelector('.head__body')) {
                    selfObs.ensureTopBar();
                }
            });
            this.headObserver.observe(document.body, { childList: true, subtree: true });
            NF.registerCleanup(function () { selfObs.stopMountWatchers(); });
        }
        return false;
    },

    stopMountWatchers: function () {
        if (this.mountTimer) {
            clearTimeout(this.mountTimer);
            this.mountTimer = null;
        }
        if (this.headObserver) {
            try { this.headObserver.disconnect(); } catch (e) {}
            this.headObserver = null;
        }
    },

    buildTopBar: function ($headBody) {
        var $ = window.$;
        if (!$ || !$headBody || !$headBody.length) return;

        $headBody.find('.nf-topbar').remove();

        var navDefs = [
            { id: 'main', label: NF.t('nf_nav_home', 'Главная'), action: 'main' },
            { id: 'movie', label: NF.t('nf_nav_movies', 'Фильмы'), action: 'movie' },
            { id: 'tv', label: NF.t('nf_nav_tv', 'Сериалы'), action: 'tv' },
            { id: 'favorite', label: NF.t('nf_nav_mylist', 'Мой список'), action: 'favorite' },
            { id: 'search', label: NF.t('nf_nav_search', 'Поиск'), action: 'search' },
            { id: 'menu', label: NF.t('nf_nav_menu', 'Разделы'), action: 'menu' }
        ];

        var html = '<div class="nf-topbar">' +
            '<div class="nf-brand" aria-label="Lampa Stream">' +
            '<span class="nf-brand__badge"></span>LAMPA' +
            '<span class="nf-brand__sub">STREAM</span>' +
            '</div>' +
            '<div class="nf-nav-items" role="navigation"></div>' +
            '</div>';

        var $bar = $(html);
        var $list = $bar.find('.nf-nav-items');
        this.items = [];

        for (var i = 0; i < navDefs.length; i++) {
            (function (def) {
                var $item = $('<div class="nf-nav-item selector" data-nf-route="' + def.id + '">' +
                    NF.escapeHtml(def.label) + '</div>');

                $item.on('hover:enter click', function () {
                    NF.Navigation.navigate(def.action);
                });

                $list.append($item);
                NF.Navigation.items.push($item);
            })(navDefs[i]);
        }

        $headBody.prepend($bar);
        this.$bar = $bar;
        this.setActive(this.activeRoute || 'main');
    },

    syncVisibility: function () {
        if (!this.$bar) return;
        var show = NF.getSetting(NF.KEYS.ENABLED) && NF.getSetting(NF.KEYS.TOP_NAV);
        this.$bar.css('display', show ? '' : 'none');
    },

    setActive: function (routeId) {
        this.activeRoute = routeId || 'main';
        if (!this.$bar) return;
        this.$bar.find('.nf-nav-item').removeClass('nf-nav-active');
        this.$bar.find('.nf-nav-item[data-nf-route="' + this.activeRoute + '"]').addClass('nf-nav-active');
    },

    focusTopBar: function () {
        if (!this.$bar || !NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.TOP_NAV)) return;
        if (!window.Lampa || !Lampa.Controller) return;
        var headEl = document.querySelector('.head');
        var target = this.$bar.find('.nf-nav-item.nf-nav-active')[0] || this.$bar.find('.nf-nav-item')[0];
        if (headEl && typeof Lampa.Controller.collectionSet === 'function') {
            try { Lampa.Controller.collectionSet(headEl); } catch (e) {}
        }
        if (target && typeof Lampa.Controller.collectionFocus === 'function') {
            try { Lampa.Controller.collectionFocus(target, headEl || document.body); } catch (e) {}
        }
    },

    navigate: function (action) {
        if (!window.Lampa) return;
        var source = (Lampa.Storage && Lampa.Storage.field) ? Lampa.Storage.field('source') : 'tmdb';

        if (action === 'menu') {
            document.body.classList.add('nf-menu-open');
            if (Lampa.Controller && typeof Lampa.Controller.toggle === 'function') {
                Lampa.Controller.toggle('menu');
            }
            return;
        }

        if (action === 'search') {
            if (Lampa.Search && typeof Lampa.Search.open === 'function') {
                Lampa.Search.open();
            } else if (Lampa.Activity && typeof Lampa.Activity.push === 'function') {
                Lampa.Activity.push({
                    url: '',
                    title: NF.t('nf_nav_search', 'Поиск'),
                    component: 'search',
                    page: 1
                });
            }
            return;
        }

        if (!Lampa.Activity || typeof Lampa.Activity.push !== 'function') return;

        if (action === 'main') {
            Lampa.Activity.push({
                url: '',
                title: NF.t('nf_nav_home', 'Главная'),
                component: 'main',
                source: source,
                page: 1
            });
        } else if (action === 'movie') {
            Lampa.Activity.push({
                url: 'movie',
                title: NF.t('nf_nav_movies', 'Фильмы'),
                component: 'category',
                source: source,
                page: 1
            });
        } else if (action === 'tv') {
            Lampa.Activity.push({
                url: 'tv',
                title: NF.t('nf_nav_tv', 'Сериалы'),
                component: 'category',
                source: source,
                page: 1
            });
        } else if (action === 'favorite') {
            Lampa.Activity.push({
                url: '',
                title: NF.t('nf_nav_mylist', 'Мой список'),
                component: 'favorite',
                page: 1
            });
        }
    },

    bindControllerEvents: function () {
        if (!window.Lampa) return;

        if (Lampa.Controller && Lampa.Controller.listener && typeof Lampa.Controller.listener.follow === 'function') {
            Lampa.Controller.listener.follow('toggle', function (e) {
                if (!e || !e.name) return;
                if (e.name === 'menu') {
                    document.body.classList.add('nf-menu-open');
                } else {
                    document.body.classList.remove('nf-menu-open');
                }
                if (e.name === 'head') {
                    NF.Navigation.ensureTopBar();
                    NF.Navigation.focusTopBar();
                }
            });
        }

        if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
            Lampa.Listener.follow('activity', function (e) {
                if (!e) return;
                var comp = e.component || (e.object && e.object.component) || '';
                var url = (e.object && e.object.url) || '';
                if (e.type === 'active' || e.type === 'backward') {
                    NF.Navigation.ensureTopBar();
                    if (comp === 'main') NF.Navigation.setActive('main');
                    else if (comp === 'favorite' || comp === 'bookmarks') NF.Navigation.setActive('favorite');
                    else if (comp === 'search') NF.Navigation.setActive('search');
                    else if (comp === 'category' && url === 'movie') NF.Navigation.setActive('movie');
                    else if (comp === 'category' && url === 'tv') NF.Navigation.setActive('tv');

                    if (e.type === 'backward') {
                        NF.Navigation.restoreFocus(comp);
                    }
                }
            });
        }
    },

    bindFocusMemory: function () {
        var $ = window.$;
        if (!$) return;
        var $wrap = $('.wrap__content');
        if (!$wrap.length || typeof $wrap.on !== 'function') return;

        var onFocus = function (ev) {
            if (!NF.state.currentActivity) return;
            var target = (ev && ev.target) ? ev.target : this;
            if (target && target.classList && target.classList.contains('selector')) {
                NF.state.lastFocusByActivity[NF.state.currentActivity] = target;
            }
        };
        $wrap.on('hover:focus', '.selector', onFocus);
    },

    restoreFocus: function (componentName) {
        if (!NF.getSetting(NF.KEYS.ENABLED)) return;
        var activeEl = document.querySelector('.activity--active');
        if (!activeEl) return;
        // If Lampa already restored a focused element inside active activity, leave it intact
        if (activeEl.querySelector('.focus')) return;

        var saved = componentName ? NF.state.lastFocusByActivity[componentName] : null;
        var target = (saved && saved.parentNode) ? saved : activeEl.querySelector('.card.selector, .nf-btn.selector, .selector');
        if (target && window.Lampa && Lampa.Controller && typeof Lampa.Controller.collectionFocus === 'function') {
            try { Lampa.Controller.collectionFocus(target, activeEl); } catch (e) {}
        }
    },

    bindScrollMonitor: function () {
        var checkScroll = NF.throttle(function () {
            if (!NF.getSetting(NF.KEYS.ENABLED) || NF.getSetting(NF.KEYS.LITE_MODE)) {
                document.body.classList.remove('nf-scrolled');
                return;
            }
            NF.raf(function () {
                var activeScroll = document.querySelector('.activity--active .scroll__body');
                if (!activeScroll) {
                    document.body.classList.remove('nf-scrolled');
                    return;
                }
                var transform = activeScroll.style.transform || activeScroll.style.webkitTransform || '';
                var scrolled = false;
                if (transform) {
                    var match = transform.match(/translate3d\([^,]+,\s*(-?\d+(?:\.\d+)?)/) ||
                        transform.match(/translateY\((-?\d+(?:\.\d+)?)/);
                    if (match && parseFloat(match[1]) < -35) scrolled = true;
                } else if (activeScroll.scrollTop > 35) {
                    scrolled = true;
                }
                if (scrolled) document.body.classList.add('nf-scrolled');
                else document.body.classList.remove('nf-scrolled');
            });
        }, 120);

        var onKey = function (ev) {
            var code = ev && (ev.keyCode || ev.which);
            // Only re-check scroll on Up/Down/PageUp/PageDown keys to avoid overhead on Left/Right
            if (!code || code === 38 || code === 40 || code === 33 || code === 34) {
                checkScroll();
            }
        };
        var onWheel = function () { checkScroll(); };

        document.addEventListener('keydown', onKey, true);
        window.addEventListener('wheel', onWheel, { passive: true });
        NF.registerCleanup(function () {
            document.removeEventListener('keydown', onKey, true);
            window.removeEventListener('wheel', onWheel);
        });
    }
};
