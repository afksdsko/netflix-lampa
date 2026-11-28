/* ==========================================================================
   Netflix Experience for Lampa — Safe Bootstrap & Manifest Registration
   ========================================================================== */

NF.registerManifest = function () {
    if (!window.Lampa || !Lampa.Manifest) return;
    var manifest = {
        type: 'other',
        version: NF.VERSION,
        name: 'Netflix Experience',
        description: 'Полноценный интерфейс в стиле Netflix для Lampa (Android TV / Smart TV)',
        component: NF.ID
    };
    try {
        if (Array.isArray(Lampa.Manifest.plugins)) {
            Lampa.Manifest.plugins.push(manifest);
        } else {
            Lampa.Manifest.plugins = manifest;
        }
    } catch (e) {}
};

NF.start = function () {
    if (window.plugin_netflix_experience_ready) return;
    window.plugin_netflix_experience_ready = true;

    NF.registerManifest();
    NF.registerTranslations();
    NF.injectStyles(NF_COMPILED_CSS);
    NF.applyBodyClasses();

    NF.Settings.init();
    NF.Navigation.init();
    NF.Home.init();
    NF.Cards.init();
    NF.Details.init();
    NF.Search.init();

    NF.state.initialized = true;
};

if (window.appready) {
    NF.start();
} else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
    Lampa.Listener.follow('app', function (e) {
        if (e && e.type === 'ready') {
            NF.start();
        }
    });
}
