/* ==========================================================================
   Netflix Experience for Lampa — Movie & Series Details Page Enhancement
   - Preserves 100% of Lampa's native sources, online plugins, TorrServer & player.
   - Executes real Watch autoplay intent by focusing & triggering Lampa's
     native playback button (hover:enter) once sources finish mounting.
   ========================================================================== */

NF.Details = {
    watchRetryTimer: null,

    init: function () {
        if (!window.Lampa || !Lampa.Listener || typeof Lampa.Listener.follow !== 'function') return;

        Lampa.Listener.follow('full', function (e) {
            if (!e || !NF.getSetting(NF.KEYS.ENABLED)) return;
            // Lampa core spells this event 'complite'; support both defensively
            if (e.type === 'complite' || e.type === 'complete' || e.type === 'build') {
                NF.Details.enhanceFullPage(e);
            } else if (e.type === 'destroy') {
                NF.Details.clearWatchTimer();
            }
        });
    },

    clearWatchTimer: function () {
        if (this.watchRetryTimer) {
            clearTimeout(this.watchRetryTimer);
            this.watchRetryTimer = null;
        }
    },

    findPrimaryWatchButton: function ($root) {
        var $buttons = $root.find('.full-start-new__buttons, .full-start__buttons').first();
        if (!$buttons.length) return null;

        // Priority order matching real Lampa core & community online/torrent plugins
        var selectors = [
            '.button--play',
            '.view--online',
            '.view--lampac',
            '.view--rezka',
            '.view--hdrezka',
            '.view--filmix',
            '.view--torrent',
            '.button--torrent'
        ];

        for (var i = 0; i < selectors.length; i++) {
            var $match = $buttons.find(selectors[i]).first();
            if ($match.length) return $match;
        }

        // Fallback: any plugin-injected .view--* button that is not trailer/bookmark/reaction
        var $allBtns = $buttons.find('.full-start__button');
        var chosen = null;
        $allBtns.each(function () {
            var cls = (this.className || '');
            if (cls.indexOf('view--') !== -1 &&
                cls.indexOf('trailer') === -1 &&
                cls.indexOf('bookmark') === -1 &&
                cls.indexOf('reaction') === -1) {
                chosen = window.$(this);
                return false;
            }
        });
        if (chosen && chosen.length) return chosen;

        return $allBtns.first().length ? $allBtns.first() : null;
    },

    executePendingWatch: function ($root, movie) {
        var pending = NF.state.pendingWatch;
        if (!pending) return;

        // Check TTL (8s) and matching movie ID
        if (Date.now() - pending.ts > 8000) {
            NF.state.pendingWatch = null;
            return;
        }
        if (movie && movie.id && String(pending.id) !== String(movie.id)) {
            return;
        }

        // Consume one-shot intent immediately so pressing BACK never loops!
        NF.state.pendingWatch = null;
        this.clearWatchTimer();

        var attempts = 0;
        var maxAttempts = 6;
        var self = this;

        function tryLaunch() {
            attempts++;
            var $btn = self.findPrimaryWatchButton($root);
            if ($btn && $btn.length) {
                $btn.addClass('nf-primary-cta');
                if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.collectionFocus === 'function') {
                    try { Lampa.Controller.collectionFocus($btn[0], $root[0] || document.body); } catch (e) {}
                }
                // Trigger Lampa's native action event so online/torrent/player opens immediately
                $btn.trigger('hover:enter');
                return;
            }
            if (attempts < maxAttempts) {
                self.watchRetryTimer = setTimeout(tryLaunch, 200);
            } else if (window.Lampa && Lampa.Noty && typeof Lampa.Noty.show === 'function') {
                try { Lampa.Noty.show(NF.t('nf_no_sources', 'Выберите источник просмотра на странице фильма')); } catch (e) {}
            }
        }

        // Small initial delay lets other 'full' listeners (online/torrent plugins) append their buttons first
        this.watchRetryTimer = setTimeout(tryLaunch, 180);
    },

    enhanceFullPage: function (event) {
        var $ = window.$;
        if (!$) return;

        var $root = null;
        try {
            if (event.object && event.object.activity && typeof event.object.activity.render === 'function') {
                $root = event.object.activity.render();
            }
        } catch (err) {}

        if (!$root || !$root.length) {
            $root = $('.activity--active');
        }
        if (!$root || !$root.length) return;

        var movie = (event.data && event.data.movie) ? event.data.movie : null;

        // 1. Highlight the primary Play/Watch button cleanly
        var $primary = this.findPrimaryWatchButton($root);
        if ($primary && $primary.length) {
            $primary.addClass('nf-primary-cta');
        }

        // 2. Inject Netflix Match % badge if movie rating is available
        if (movie && movie.vote_average) {
            var $rateLine = $root.find('.full-start-new__rate-line, .full-start__rate-line').first();
            if ($rateLine.length && !$rateLine.find('.nf-detail-match').length) {
                var vote = parseFloat(movie.vote_average);
                if (vote > 0) {
                    var matchPct = Math.min(99, Math.max(55, Math.round(vote * 10)));
                    var $badge = $('<div class="full-start__rate nf-detail-match"><div>' + matchPct + '%</div><div>' +
                        NF.escapeHtml(NF.t('nf_match', 'совпадение')) + '</div></div>');
                    $rateLine.prepend($badge);
                }
            }
        }

        // 3. Upgrade backdrop resolution cleanly on non-lite devices
        if (movie && movie.backdrop_path && !NF.getSetting(NF.KEYS.LITE_MODE)) {
            var bgUrl = NF.getImageUrl(movie.backdrop_path, 'w1280');
            if (window.Lampa && Lampa.Background && typeof Lampa.Background.change === 'function') {
                NF.preloadImage(bgUrl, function (ok, url) {
                    if (ok) {
                        try { Lampa.Background.change(url); } catch (err) {}
                    }
                });
            }
        }

        // 4. Execute real Watch launch if user came from Hero Banner "Watch" button
        this.executePendingWatch($root, movie);
    }
};
