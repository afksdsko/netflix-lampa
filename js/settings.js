/* ==========================================================================
   Netflix Experience for Lampa — Settings Module (Lampa.SettingsApi)
   ========================================================================== */

NF.Settings = {
    init: function () {
        if (!window.Lampa || !Lampa.SettingsApi) return;

        var iconSvg = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="3" y="2" width="4.2" height="20" rx="0.8" fill="#E50914"/>' +
            '<rect x="16.8" y="2" width="4.2" height="20" rx="0.8" fill="#E50914"/>' +
            '<path d="M7.2 2H11.2L16.8 22H12.8L7.2 2Z" fill="#FF1F2A"/>' +
            '</svg>';

        if (typeof Lampa.SettingsApi.addComponent === 'function') {
            Lampa.SettingsApi.addComponent({
                component: NF.ID,
                name: NF.t('nf_settings_title', 'Netflix UI'),
                icon: iconSvg
            });
        }

        if (typeof Lampa.SettingsApi.addParam !== 'function') return;

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.ENABLED,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.ENABLED]
            },
            field: {
                name: NF.t('nf_opt_enabled', 'Включить интерфейс Netflix'),
                description: NF.t('nf_opt_enabled_desc', 'Полная трансформация оформления Lampa в стиль Netflix')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.TOP_NAV,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.TOP_NAV]
            },
            field: {
                name: NF.t('nf_opt_topnav', 'Верхняя навигация Netflix'),
                description: NF.t('nf_opt_topnav_desc', 'Заменяет боковую панель компактным верхним меню')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.HERO_ENABLED,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.HERO_ENABLED]
            },
            field: {
                name: NF.t('nf_opt_hero', 'Показывать Hero-баннер'),
                description: NF.t('nf_opt_hero_desc', 'Большой кинематографический баннер вверху главной страницы')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.HERO_AUTO,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.HERO_AUTO]
            },
            field: {
                name: NF.t('nf_opt_hero_auto', 'Автосмена Hero-баннера'),
                description: NF.t('nf_opt_hero_auto_desc', 'Автоматически переключать фильмы в баннере каждые 12 секунд')
            },
            onChange: function () {
                if (NF.Home && NF.Home.syncAutoRotate) NF.Home.syncAutoRotate();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.CARD_STYLE,
                type: 'select',
                values: {
                    poster: NF.t('nf_card_poster', 'Постеры (2:3)'),
                    wide: NF.t('nf_card_wide', 'Широкие (16:9)'),
                    compact: NF.t('nf_card_compact', 'Компактные')
                },
                default: NF.DEFAULTS[NF.KEYS.CARD_STYLE]
            },
            field: {
                name: NF.t('nf_opt_cards', 'Стиль карточек'),
                description: NF.t('nf_opt_cards_desc', 'Пропорции карточек фильмов и сериалов в рядах')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.ANIMATION,
                type: 'select',
                values: {
                    high: NF.t('nf_anim_high', 'Полные'),
                    low: NF.t('nf_anim_low', 'Умеренные'),
                    off: NF.t('nf_anim_off', 'Выключены')
                },
                default: NF.DEFAULTS[NF.KEYS.ANIMATION]
            },
            field: {
                name: NF.t('nf_opt_animation', 'Интенсивность анимаций'),
                description: NF.t('nf_opt_animation_desc', 'Снизьте или отключите анимации для слабых TV Box')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.PROGRESS,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.PROGRESS]
            },
            field: {
                name: NF.t('nf_opt_progress', 'Индикатор прогресса просмотра'),
                description: NF.t('nf_opt_progress_desc', 'Красная полоса прогресса внизу просмотренных карточек')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        Lampa.SettingsApi.addParam({
            component: NF.ID,
            param: {
                name: NF.KEYS.LITE_MODE,
                type: 'trigger',
                default: NF.DEFAULTS[NF.KEYS.LITE_MODE]
            },
            field: {
                name: NF.t('nf_opt_lite', 'Облегчённый режим (слабые ТВ)'),
                description: NF.t('nf_opt_lite_desc', 'Отключает тени, фоновые переходы и масштабирование для максимального FPS')
            },
            onChange: function () {
                NF.Settings.onConfigChanged();
            }
        });

        // Also react to Lampa.Storage changes triggered externally or via backup restore
        if (Lampa.Storage && Lampa.Storage.listener && typeof Lampa.Storage.listener.follow === 'function') {
            Lampa.Storage.listener.follow('change', function (e) {
                if (e && e.name && e.name.indexOf('nf_ui_') === 0) {
                    NF.Settings.onConfigChanged();
                }
            });
        }
    },

    onConfigChanged: function () {
        NF.applyBodyClasses();
        if (NF.Navigation && NF.Navigation.syncVisibility) NF.Navigation.syncVisibility();
        if (NF.Home && NF.Home.syncVisibility) NF.Home.syncVisibility();
    }
};
