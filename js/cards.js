/* ==========================================================================
   Netflix Experience for Lampa — Content Cards, Progress Bars & Lazy Loading
   Batched with requestAnimationFrame to stay smooth on weak Android TV boxes.
   ========================================================================== */

NF.Cards = {
    observer: null,
    queue: [],
    rafScheduled: false,

    init: function () {
        this.bindMutationObserver();
        this.enhanceVisibleCards();
    },

    enhanceCard: function (cardEl) {
        if (!cardEl || cardEl.getAttribute('data-nf-enhanced') === '1') return;
        if (!NF.getSetting(NF.KEYS.ENABLED)) return;

        cardEl.setAttribute('data-nf-enhanced', '1');

        var view = cardEl.querySelector('.card__view');
        if (!view) return;

        // Native lazy loading on card images for lower memory footprint on Android TV
        var img = view.querySelector('img.card__img');
        if (img && !img.getAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
            img.setAttribute('decoding', 'async');
        }

        var data = cardEl.card_data || null;
        if (!data && window.$) {
            try { data = window.$(cardEl).data('json') || null; } catch (e) {}
        }

        // Watch progress bar from real Lampa.Timeline
        if (NF.getSetting(NF.KEYS.PROGRESS) && data) {
            var percent = NF.getTimelinePercent(data);
            if (percent > 2 && percent < 98 && !view.querySelector('.nf-card-progress')) {
                var bar = document.createElement('div');
                bar.className = 'nf-card-progress';
                var fill = document.createElement('div');
                fill.className = 'nf-card-progress__fill';
                fill.style.width = percent + '%';
                bar.appendChild(fill);
                view.appendChild(bar);
            }
        }

        // Focused metadata ribbon (Match %, Year) — skipped in Lite mode
        if (data && !NF.getSetting(NF.KEYS.LITE_MODE) && !view.querySelector('.nf-card-meta')) {
            var vote = data.vote_average ? parseFloat(data.vote_average) : 0;
            var date = data.release_date || data.first_air_date || '';
            var year = date ? String(date).slice(0, 4) : '';
            if (vote > 0 || year) {
                var meta = document.createElement('div');
                meta.className = 'nf-card-meta';
                var line = document.createElement('div');
                line.className = 'nf-card-meta__line';
                var parts = [];
                if (vote > 0) {
                    var pct = Math.min(99, Math.max(55, Math.round(vote * 10)));
                    parts.push('<span class="nf-card-meta__match">' + pct + '%</span>');
                }
                if (year) {
                    parts.push('<span>' + NF.escapeHtml(year) + '</span>');
                }
                line.innerHTML = parts.join('');
                meta.appendChild(line);
                view.appendChild(meta);
            }
        }
    },

    processQueue: function () {
        this.rafScheduled = false;
        if (!NF.getSetting(NF.KEYS.ENABLED)) {
            this.queue = [];
            return;
        }
        var batchSize = NF.getSetting(NF.KEYS.LITE_MODE) ? 8 : 15;
        var count = Math.min(batchSize, this.queue.length);
        for (var i = 0; i < count; i++) {
            this.enhanceCard(this.queue.shift());
        }
        if (this.queue.length) {
            this.scheduleQueue();
        }
    },

    scheduleQueue: function () {
        if (this.rafScheduled) return;
        this.rafScheduled = true;
        var self = this;
        NF.raf(function () { self.processQueue(); });
    },

    enhanceVisibleCards: function () {
        if (!NF.getSetting(NF.KEYS.ENABLED)) return;
        var cards = document.querySelectorAll('.activity--active .card:not([data-nf-enhanced="1"])');
        if (!cards.length) return;
        var limit = Math.min(cards.length, 40);
        for (var i = 0; i < limit; i++) {
            // Enhance first batch synchronously for instant first paint, queue the rest via rAF
            if (i < 10) {
                this.enhanceCard(cards[i]);
            } else {
                this.queue.push(cards[i]);
            }
        }
        if (this.queue.length) {
            this.scheduleQueue();
        }
    },

    bindMutationObserver: function () {
        if (typeof MutationObserver === 'undefined') return;

        var scan = function () {
            NF.Cards.enhanceVisibleCards();
            if (NF.state.currentActivity === 'main' && NF.Home) {
                if (!NF.Home.hasCatalogItems || !NF.Home.$hero || !NF.Home.$hero.closest('body').length) {
                    NF.Home.refreshFromDOM();
                }
            }
        };

        var debouncedNormal = NF.debounce(scan, 220);
        var debouncedLite = NF.debounce(scan, 400);

        var target = document.querySelector('.wrap__content') || document.body;
        if (!target) return;

        this.observer = new MutationObserver(function (mutations) {
            if (!NF.getSetting(NF.KEYS.ENABLED)) return;
            var hasElement = false;
            for (var i = 0; i < mutations.length; i++) {
                var nodes = mutations[i].addedNodes;
                if (!nodes || !nodes.length) continue;
                for (var j = 0; j < nodes.length; j++) {
                    if (nodes[j].nodeType === 1) {
                        hasElement = true;
                        break;
                    }
                }
                if (hasElement) break;
            }
            if (!hasElement) return;
            if (NF.getSetting(NF.KEYS.LITE_MODE)) debouncedLite();
            else debouncedNormal();
        });

        this.observer.observe(target, { childList: true, subtree: true });

        NF.registerCleanup(function () {
            if (NF.Cards.observer) {
                NF.Cards.observer.disconnect();
                NF.Cards.observer = null;
            }
            NF.Cards.queue = [];
        });
    }
};
