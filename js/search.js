/* ==========================================================================
   Netflix Experience for Lampa — Search Experience Enhancement
   Enhances Lampa's native search overlay with TV-friendly styling & focus.
   ========================================================================== */

NF.Search = {
    init: function () {
        if (!window.Lampa || !Lampa.Listener || typeof Lampa.Listener.follow !== 'function') return;

        Lampa.Listener.follow('activity', function (e) {
            if (!e || !NF.getSetting(NF.KEYS.ENABLED)) return;
            var comp = e.component || (e.object && e.object.component) || '';
            if (e.type === 'active' && comp === 'search') {
                NF.Search.enhanceSearchView();
            }
        });
    },

    enhanceSearchView: function () {
        var $ = window.$;
        if (!$) return;
        var $search = $('.search');
        if (!$search.length) return;
        $search.addClass('nf-search-enhanced');
    }
};
