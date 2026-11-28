/*!
 * Netflix Experience for Lampa v2.2.0
 * Full Netflix-inspired UI/UX plugin for Lampa (Android TV / Smart TV)
 * License: MIT
 * Built from modular source files via build.js (strict ES5 WebView-safe)
 */
(function () {
    'use strict';

    var NF_COMPILED_CSS = ":root{--nf-bg:#0F0F0F;--nf-bg-elevated:#181818;--nf-bg-card:#1C1C1C;--nf-glass:rgba(255,255,255,0.12);--nf-red:#E50914;--nf-text:#FFFFFF;--nf-text-secondary:#A8A8A8;--nf-text-muted:#757575;--nf-match:#46D369;--nf-border-subtle:rgba(255,255,255,0.12);--nf-radius-sm:6px;--nf-radius-md:10px;--nf-radius-pill:999px;--nf-font:'Netflix Sans','Inter','Helvetica Neue','Roboto','Segoe UI',Arial,sans-serif;--nf-ease:cubic-bezier(0.22,1,0.36,1);--nf-dur:200ms;--nf-dur-fast:130ms;--nf-stage-height:47vh;--nf-nav-height:3.7em}body.nf-enabled.nf-anim-low{--nf-dur:110ms;--nf-dur-fast:70ms}body.nf-enabled.nf-anim-off,body.nf-enabled.nf-lite{--nf-dur:0ms;--nf-dur-fast:0ms}html,body.nf-enabled{background-color:var(--nf-bg) !important;background-image:none !important;color:var(--nf-text);font-family:var(--nf-font) !important;-webkit-font-smoothing:antialiased;text-rendering:optimizeSpeed}body.nf-enabled .background{background-color:var(--nf-bg) !important;background-image:none !important}body.nf-enabled .background>*{display:none !important;opacity:0 !important}body.nf-enabled .wrap,body.nf-enabled .wrap__content,body.nf-enabled .activity,body.nf-enabled .activity__body{background-color:transparent !important}body.nf-enabled.nf-topnav-active .wrap{padding-left:0 !important;margin-left:0 !important}body.nf-enabled.nf-topnav-active .wrap__left{width:0 !important;min-width:0 !important;max-width:0 !important;margin:0 !important;padding:0 !important;-webkit-box-flex:0 !important;-ms-flex:0 0 0px !important;flex:0 0 0px !important;overflow:hidden !important;opacity:0;pointer-events:none}body.nf-enabled.nf-topnav-active .wrap__content{margin-left:0 !important;padding-left:0 !important;width:100% !important;max-width:100% !important;-webkit-box-flex:1 !important;-ms-flex:1 1 100% !important;flex:1 1 100% !important;-webkit-transform:none !important;transform:none !important}body.nf-enabled.nf-topnav-active.nf-menu-open .wrap__left{position:fixed !important;top:var(--nf-nav-height);left:0;bottom:0;width:15.5em !important;min-width:15.5em !important;max-width:15.5em !important;margin:0 !important;padding:0.9em 0.7em !important;opacity:1;pointer-events:auto;background:rgba(15,15,15,0.98) !important;border-right:1px solid var(--nf-border-subtle);z-index:60}body.nf-enabled .menu__item{border-radius:var(--nf-radius-sm) !important;color:var(--nf-text-secondary) !important}body.nf-enabled .menu__item.focus,body.nf-enabled .menu__item.traverse,body.nf-enabled .menu__item.hover{background:rgba(255,255,255,0.14) !important;color:var(--nf-text) !important;box-shadow:inset 3px 0 0 var(--nf-red)}body.nf-enabled .head{position:fixed !important;top:0;left:0;right:0;z-index:55;height:var(--nf-nav-height);padding:0 3% !important;background:linear-gradient(180deg,rgba(15,15,15,0.94) 0%,rgba(15,15,15,0.55) 70%,rgba(15,15,15,0) 100%) !important;-webkit-transition:background-color var(--nf-dur) var(--nf-ease);transition:background-color var(--nf-dur) var(--nf-ease)}body.nf-enabled.nf-scrolled .head,body.nf-enabled.nf-lite .head{background:rgba(15,15,15,0.97) !important}body.nf-enabled .head__body{height:100%;width:100%;position:relative !important;display:-webkit-box !important;display:-ms-flexbox !important;display:flex !important;-webkit-box-align:center !important;-ms-flex-align:center !important;align-items:center !important;-webkit-box-pack:justify !important;-ms-flex-pack:justify !important;justify-content:space-between !important;padding:0 !important;overflow:hidden !important}body.nf-enabled .head__body>*{position:static !important}body.nf-enabled.nf-topnav-active .head__logo-icon,body.nf-enabled.nf-topnav-active .head__title,body.nf-enabled.nf-topnav-active .head__split,body.nf-enabled.nf-topnav-active .head__menu-icon,body.nf-enabled.nf-topnav-active .head__action.open--search,body.nf-enabled.nf-topnav-active .head__action.open--feed,body.nf-enabled.nf-topnav-active .head__action.open--broadcast,body.nf-enabled.nf-topnav-active .head__action.full-screen,body.nf-enabled.nf-topnav-active .head__date,body.nf-enabled.nf-topnav-active .head__time>div:not(:first-child),body.nf-enabled.nf-topnav-active .time--full{display:none !important}.nf-topbar{display:-webkit-box !important;display:-ms-flexbox !important;display:flex !important;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-flex:0;-ms-flex:0 1 auto;flex:0 1 auto;min-width:0;margin-right:0.8em}.nf-brand{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;margin-right:1.2em;-ms-flex-negative:0;flex-shrink:0;letter-spacing:0.08em;font-weight:900;font-size:1.32em;color:var(--nf-red);text-transform:uppercase;user-select:none}.nf-brand__badge{display:inline-block;width:0.22em;height:1.02em;background:var(--nf-red);margin-right:0.25em;border-radius:2px}.nf-nav-items{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.09);border-radius:var(--nf-radius-pill);padding:0.18em 0.26em;margin:0}.nf-nav-item{position:relative;padding:0.34em 0.78em;margin:0 0.06em;font-size:0.88em;font-weight:500;color:rgba(255,255,255,0.8);border-radius:var(--nf-radius-pill);cursor:pointer;white-space:nowrap;-ms-flex-negative:0;flex-shrink:0;-webkit-transition:color var(--nf-dur-fast) ease,background-color var(--nf-dur-fast) ease;transition:color var(--nf-dur-fast) ease,background-color var(--nf-dur-fast) ease}.nf-nav-item.nf-nav-active{color:#FFFFFF;font-weight:700;background:rgba(255,255,255,0.15)}.nf-nav-item.nf-nav-active:after{content:'';position:absolute;left:50%;bottom:0.1em;width:14px;height:2.5px;margin-left:-7px;background-color:var(--nf-red);border-radius:2px}.nf-nav-item.focus,.nf-nav-item.hover{color:#0F0F0F !important;background-color:#FFFFFF !important}.nf-nav-item.focus:after{display:none}body.nf-enabled .head__actions{position:static !important;margin-left:auto !important;-ms-flex-negative:0 !important;flex-shrink:0 !important;display:-webkit-box !important;display:-ms-flexbox !important;display:flex !important;-webkit-box-align:center !important;-ms-flex-align:center !important;align-items:center !important}body.nf-enabled .head__action{border-radius:var(--nf-radius-pill) !important;background:transparent !important;color:rgba(255,255,255,0.82) !important;margin-left:0.14em !important;padding:0.3em !important;-ms-flex-negative:0;flex-shrink:0}body.nf-enabled .head__action.focus,body.nf-enabled .head__action.hover{background:#FFFFFF !important;color:#0F0F0F !important}body.nf-enabled .head__time{color:rgba(255,255,255,0.72) !important;font-weight:600;font-size:0.92em;margin-left:0.55em;white-space:nowrap}.nf-hero{position:fixed;top:0;left:0;right:0;height:var(--nf-stage-height);z-index:25;overflow:hidden;background-color:var(--nf-bg);contain:layout style;display:none}body.nf-enabled.nf-home-stage .nf-hero{display:block}body.nf-enabled.nf-home-stage .activity--active .scroll{position:fixed !important;top:var(--nf-stage-height) !important;left:0 !important;right:0 !important;bottom:0 !important;height:calc(100vh - var(--nf-stage-height)) !important;overflow:hidden !important;background-color:var(--nf-bg) !important;z-index:20}body.nf-enabled.nf-home-stage .activity--active .scroll__content{padding-top:0.4em !important}.nf-hero__backdrop-wrap{position:absolute;top:0;left:24%;right:0;bottom:0;overflow:hidden}.nf-hero__backdrop{position:absolute;top:0;left:0;width:100%;height:100%;background-size:cover;background-position:center 20%;background-repeat:no-repeat;opacity:0;-webkit-transition:opacity 380ms ease;transition:opacity 380ms ease}.nf-hero__backdrop.nf-hero__backdrop--visible{opacity:1}.nf-hero__scrim{position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(90deg,#0F0F0F 0%,#0F0F0F 26%,rgba(15,15,15,0.88) 44%,rgba(15,15,15,0.24) 74%,rgba(15,15,15,0.04) 100%),linear-gradient(0deg,#0F0F0F 0%,rgba(15,15,15,0.82) 16%,rgba(15,15,15,0) 48%),linear-gradient(180deg,rgba(15,15,15,0.78) 0%,rgba(15,15,15,0) 24%);pointer-events:none}.nf-hero__content{position:relative;z-index:3;height:100%;padding:4.3em 3.6% 1.6em 3.6%;max-width:44em;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;box-sizing:border-box}.nf-hero__kicker{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;font-size:0.76em;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.72);margin-bottom:0.35em}.nf-hero__kicker-dot{display:inline-block;width:0.26em;height:1.1em;border-radius:1px;background:var(--nf-red);margin-right:0.55em}.nf-hero__title{font-size:2.7em;font-weight:800;line-height:1.06;letter-spacing:-0.02em;color:#FFFFFF;margin:0 0 0.3em 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.nf-hero__meta{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;margin-bottom:0.55em;font-size:0.94em;font-weight:600;color:#DCDCDC}.nf-hero__meta-item{margin-right:0.85em}.nf-hero__match{color:var(--nf-match);font-weight:700}.nf-hero__badge{border:1px solid rgba(255,255,255,0.34);padding:0.06em 0.45em;border-radius:4px;font-size:0.76em;color:#E5E5E5;text-transform:uppercase}.nf-hero__overview{font-size:0.98em;line-height:1.44;color:rgba(255,255,255,0.76);margin:0 0 1em 0;max-width:36em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.nf-hero__actions{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.nf-btn{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;padding:0.58em 1.4em;margin-right:0.7em;border-radius:var(--nf-radius-sm);font-size:0.96em;font-weight:700;border:2px solid transparent;cursor:pointer;-webkit-transition:background-color var(--nf-dur-fast) ease,color var(--nf-dur-fast) ease,-webkit-transform var(--nf-dur-fast) ease;transition:background-color var(--nf-dur-fast) ease,color var(--nf-dur-fast) ease,transform var(--nf-dur-fast) ease}.nf-btn__icon{width:1.1em;height:1.1em;margin-right:0.45em;fill:currentColor}.nf-btn--primary{background-color:#FFFFFF;color:#0F0F0F}.nf-btn--secondary{background-color:rgba(255,255,255,0.14);color:#FFFFFF}.nf-btn--ghost{background-color:rgba(255,255,255,0.08);color:#FFFFFF;padding:0.58em 0.8em}.nf-btn.focus,.nf-btn.hover{-webkit-transform:scale(1.05);transform:scale(1.05);border-color:#FFFFFF}.nf-btn--primary.focus,.nf-btn--primary.hover{background-color:var(--nf-red);color:#FFFFFF}.nf-btn--secondary.focus,.nf-btn--secondary.hover,.nf-btn--ghost.focus,.nf-btn--ghost.hover{background-color:#FFFFFF;color:#0F0F0F}.nf-hero__indicators{position:absolute;right:3.6%;bottom:1.5em;z-index:4;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.nf-hero__dot{width:1em;height:3px;background:rgba(255,255,255,0.25);margin-left:0.35em;border-radius:2px}.nf-hero__dot--active{width:2.2em;background:var(--nf-red)}body.nf-enabled .items-line{margin-bottom:1.4em !important;padding-left:0 !important;contain:layout style}body.nf-enabled .items-line__head{padding:0 3.6% 0.5em 3.6% !important;margin-bottom:0 !important;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:baseline;-ms-flex-align:baseline;align-items:baseline}body.nf-enabled .items-line__title{font-size:1.24em !important;font-weight:700 !important;color:#F2F2F2 !important;letter-spacing:-0.01em}body.nf-enabled .items-line__more{margin-left:0.85em;font-size:0.82em !important;font-weight:600 !important;color:var(--nf-text-secondary) !important;background:transparent !important;border-radius:var(--nf-radius-pill) !important;padding:0.22em 0.65em !important}body.nf-enabled .items-line__more.focus{background:#FFFFFF !important;color:#0F0F0F !important}body.nf-enabled .items-line__body{overflow:visible !important}body.nf-enabled .items-cards{padding:0.4em 3.6% 0.9em 3.6% !important}body.nf-enabled .card{position:relative;margin-right:0.72em !important;border-radius:var(--nf-radius-md) !important;-webkit-transition:-webkit-transform var(--nf-dur) var(--nf-ease);transition:transform var(--nf-dur) var(--nf-ease)}body.nf-enabled .card__view{position:relative;border-radius:var(--nf-radius-md) !important;overflow:hidden !important;background-color:var(--nf-bg-card) !important;box-shadow:0 6px 16px rgba(0,0,0,0.45)}body.nf-enabled .card.focus .card__view:after,body.nf-enabled .card.hover .card__view:after{border:2.5px solid #FFFFFF !important;border-radius:var(--nf-radius-md) !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;box-shadow:0 12px 28px rgba(0,0,0,0.85) !important}body.nf-enabled .card.focus,body.nf-enabled .card.hover{z-index:12;will-change:transform;-webkit-transform:scale(1.07);transform:scale(1.07)}body.nf-enabled.nf-anim-low .card.focus{-webkit-transform:scale(1.04);transform:scale(1.04)}body.nf-enabled.nf-lite .card.focus{will-change:auto;-webkit-transform:none;transform:none}body.nf-enabled .card__img{border-radius:var(--nf-radius-md) !important;background-color:#181818;-webkit-transition:opacity 180ms ease;transition:opacity 180ms ease}body.nf-enabled .card__icons{top:auto !important;bottom:0.55em !important;left:auto !important;right:0.45em !important;opacity:0.72}body.nf-enabled.nf-cards-wide .card{width:17.5em !important}body.nf-enabled.nf-cards-wide .card__view{padding-bottom:56.25% !important}body.nf-enabled.nf-cards-compact .card{width:10.6em !important}body.nf-enabled .card__title{margin-top:0.5em !important;font-size:0.92em !important;font-weight:600 !important;color:rgba(255,255,255,0.86) !important;line-height:1.25 !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}body.nf-enabled .card.focus .card__title{color:#FFFFFF !important}body.nf-enabled .card__age{font-size:0.78em !important;color:var(--nf-text-muted) !important;margin-top:0.1em !important}body.nf-enabled .card__vote{position:absolute;top:0.45em;right:0.45em;bottom:auto !important;left:auto !important;padding:0.16em 0.46em !important;border-radius:4px !important;background:rgba(15,15,15,0.8) !important;color:var(--nf-match) !important;font-size:0.78em !important;font-weight:700 !important;border:1px solid rgba(255,255,255,0.1)}body.nf-enabled .card__type{position:absolute;top:0.45em;left:0.45em;bottom:auto !important;right:auto !important;padding:0.15em 0.45em !important;border-radius:4px !important;background:var(--nf-red) !important;color:#FFFFFF !important;font-size:0.68em !important;font-weight:800 !important;letter-spacing:0.06em;text-transform:uppercase}.nf-card-progress{position:absolute;left:0;right:0;bottom:0;height:3.5px;background:rgba(255,255,255,0.22);z-index:4;pointer-events:none}.nf-card-progress__fill{height:100%;background:var(--nf-red);width:0%}.nf-card-meta{position:absolute;left:0;right:0;bottom:3.5px;padding:1.5em 0.6em 0.45em 0.6em;background:linear-gradient(0deg,rgba(15,15,15,0.94) 0%,rgba(15,15,15,0) 100%);opacity:0;pointer-events:none;-webkit-transition:opacity var(--nf-dur-fast) ease;transition:opacity var(--nf-dur-fast) ease;z-index:3}body.nf-enabled .card.focus .nf-card-meta{opacity:1}.nf-card-meta__line{font-size:0.76em;color:#E5E5E5;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nf-card-meta__match{color:var(--nf-match);margin-right:0.45em}body.nf-enabled .full-start-new,body.nf-enabled .full-start{position:relative;padding:4.8em 3.6% 1.8em 3.6% !important}body.nf-enabled .full-start__background{opacity:0.78 !important}body.nf-enabled .full-start-new:before,body.nf-enabled .full-start:before{content:'';position:fixed;top:0;left:0;right:0;bottom:0;background:linear-gradient(90deg,#0F0F0F 0%,rgba(15,15,15,0.94) 36%,rgba(15,15,15,0.42) 68%,rgba(15,15,15,0.14) 100%),linear-gradient(0deg,#0F0F0F 6%,rgba(15,15,15,0.8) 32%,rgba(15,15,15,0.12) 100%),linear-gradient(180deg,rgba(15,15,15,0.65) 0%,rgba(15,15,15,0) 20%);pointer-events:none;z-index:0}body.nf-enabled .full-start-new__body,body.nf-enabled .full-start__body{position:relative;z-index:2;max-width:52em}@media screen and (min-width:900px){body.nf-enabled .full-start-new__left,body.nf-enabled .full-start__left{display:none !important}body.nf-enabled .full-start-new__right,body.nf-enabled .full-start__right{padding-left:0 !important;margin-left:0 !important;width:100% !important}}body.nf-enabled .full-start-new__title,body.nf-enabled .full-start__title{font-size:3.35em !important;font-weight:800 !important;letter-spacing:-0.025em !important;line-height:1.05 !important;color:#FFFFFF !important;margin-bottom:0.25em !important}body.nf-enabled .full-start-new__tagline{color:rgba(255,255,255,0.68) !important;font-size:1.05em !important;font-style:normal !important;margin-bottom:0.55em !important}body.nf-enabled .full-start-new__details,body.nf-enabled .full-start-new__head{color:rgba(255,255,255,0.78) !important;font-size:0.96em !important;font-weight:600 !important}body.nf-enabled .full-start-new__rate-line{margin:0.7em 0 !important;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap}body.nf-enabled .full-start__rate{background:transparent !important;border:none !important;padding:0 !important;margin-right:1.15em !important;display:-webkit-inline-box !important;display:-ms-inline-flexbox !important;display:inline-flex !important;-webkit-box-align:baseline !important;-ms-flex-align:baseline !important;align-items:baseline !important}body.nf-enabled .full-start__rate>div:first-child{color:#FFFFFF !important;font-weight:800 !important;font-size:1.12em !important;margin-right:0.3em !important;opacity:1 !important;visibility:visible !important}body.nf-enabled .full-start__rate.nf-detail-match>div:first-child{color:var(--nf-match) !important}body.nf-enabled .full-start__rate>div:last-child{color:rgba(255,255,255,0.65) !important;font-size:0.85em !important;font-weight:600 !important}body.nf-enabled .full-start__pg,body.nf-enabled .full-start__status{border:1px solid rgba(255,255,255,0.35) !important;border-radius:4px !important;padding:0.14em 0.52em !important;font-size:0.82em !important;color:rgba(255,255,255,0.85) !important;background:rgba(255,255,255,0.06) !important}body.nf-enabled .full-start-new__reactions{opacity:0.82;margin:0.5em 0 !important;-webkit-transform:scale(0.92);transform:scale(0.92);-webkit-transform-origin:left center;transform-origin:left center}body.nf-enabled .full-start-new__buttons,body.nf-enabled .full-start__buttons{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;margin-top:1.1em !important}body.nf-enabled .full-start__button{border-radius:var(--nf-radius-sm) !important;background:var(--nf-glass) !important;color:#FFFFFF !important;font-weight:700 !important;border:2px solid transparent !important;margin-right:0.65em !important;margin-bottom:0.6em !important;-webkit-transition:background-color var(--nf-dur-fast) ease,color var(--nf-dur-fast) ease,-webkit-transform var(--nf-dur-fast) ease;transition:background-color var(--nf-dur-fast) ease,color var(--nf-dur-fast) ease,transform var(--nf-dur-fast) ease}body.nf-enabled .full-start__button.button--play,body.nf-enabled .full-start__button.nf-primary-cta{background:#FFFFFF !important;color:#0F0F0F !important}body.nf-enabled .full-start__button.button--play svg,body.nf-enabled .full-start__button.nf-primary-cta svg{fill:#0F0F0F !important;color:#0F0F0F !important}body.nf-enabled .full-start__button.focus,body.nf-enabled .full-start__button.hover{background:var(--nf-red) !important;color:#FFFFFF !important;border-color:#FFFFFF !important;-webkit-transform:scale(1.04);transform:scale(1.04)}body.nf-enabled .full-start__button.focus svg,body.nf-enabled .full-start__button.hover svg{fill:#FFFFFF !important;color:#FFFFFF !important}body.nf-enabled .full-descr{position:relative;z-index:2;padding:0 3.6% !important}body.nf-enabled .full-descr__text{color:rgba(255,255,255,0.8) !important;font-size:1.04em !important;line-height:1.55 !important;max-width:48em}body.nf-enabled .full-descr__tag{background:rgba(255,255,255,0.08) !important;border:1px solid rgba(255,255,255,0.14) !important;border-radius:var(--nf-radius-pill) !important;color:#E5E5E5 !important}body.nf-enabled .full-descr__tag.focus{background:#FFFFFF !important;border-color:#FFFFFF !important;color:#0F0F0F !important}body.nf-enabled .full-episode{background:var(--nf-bg-elevated) !important;border-radius:var(--nf-radius-md) !important;border:2px solid transparent !important;overflow:hidden}body.nf-enabled .full-episode.focus,body.nf-enabled .full-episode.hover{background:#242424 !important;border-color:#FFFFFF !important;-webkit-transform:scale(1.03);transform:scale(1.03)}body.nf-enabled .full-episode__num{color:var(--nf-red) !important;font-weight:800 !important}body.nf-enabled .search{background-color:var(--nf-bg) !important}body.nf-enabled .search__input{background:#1A1A1A !important;border:2px solid rgba(255,255,255,0.18) !important;border-radius:var(--nf-radius-md) !important;color:#FFFFFF !important;font-size:1.5em !important;font-weight:600 !important;padding:0.55em 0.95em !important}body.nf-enabled .search__input.focus{border-color:var(--nf-red) !important}body.nf-enabled .search__sources .selector,body.nf-enabled .search__history .selector{background:#1E1E1E !important;border-radius:var(--nf-radius-pill) !important;color:#E5E5E5 !important;border:1px solid rgba(255,255,255,0.1) !important}body.nf-enabled .search__sources .selector.focus,body.nf-enabled .search__history .selector.focus,body.nf-enabled .search__sources .selector.active{background:var(--nf-red) !important;color:#FFFFFF !important;border-color:#FFFFFF !important}body.nf-enabled .simple-keyboard .hg-button{background:#1E1E1E !important;color:#FFFFFF !important;border-radius:var(--nf-radius-sm) !important;border:1px solid rgba(255,255,255,0.08) !important}body.nf-enabled .simple-keyboard .hg-button.focus{background:#FFFFFF !important;color:#0F0F0F !important}body.nf-enabled .settings__content,body.nf-enabled .selectbox__content,body.nf-enabled .modal__content{background:#161616 !important;border-left:1px solid var(--nf-border-subtle)}body.nf-enabled .settings-folder.focus,body.nf-enabled .settings-param.focus,body.nf-enabled .selectbox-item.focus{background:rgba(229,9,20,0.92) !important;color:#FFFFFF !important;border-radius:var(--nf-radius-sm) !important}body.nf-enabled .player-panel__timeline .timeline__line,body.nf-enabled .timeline__line{background-color:var(--nf-red) !important}body.nf-enabled .noty__body{background:#181818 !important;border-left:4px solid var(--nf-red) !important;color:#FFFFFF !important;border-radius:var(--nf-radius-sm) !important}body.nf-enabled.nf-lite *,body.nf-enabled.nf-lite *:before,body.nf-enabled.nf-lite *:after{-webkit-transition:none !important;transition:none !important;text-shadow:none !important}body.nf-enabled.nf-lite .card__view,body.nf-enabled.nf-lite .card.focus .card__view:after,body.nf-enabled.nf-lite .head{box-shadow:none !important}body.nf-enabled.nf-lite .nf-card-meta{display:none !important}body.nf-enabled.nf-lite .nf-btn.focus,body.nf-enabled.nf-lite .nf-nav-item.focus,body.nf-enabled.nf-lite .full-start__button.focus,body.nf-enabled.nf-lite .full-episode.focus{-webkit-transform:none !important;transform:none !important}@media screen and (max-width:768px){:root{--nf-stage-height:40vh;--nf-nav-height:3.4em}.nf-hero__backdrop-wrap{left:0}.nf-nav-item{padding:0.3em 0.55em;font-size:0.82em}.nf-hero__title{font-size:1.85em}}";

// --- js/core.js ---
/* ==========================================================================
   Netflix Experience for Lampa — Core Utilities, State & Safe Lampa Wrappers
   Strict ES5 for Android TV 4.1+ / webOS / Tizen WebView compatibility.
   ========================================================================== */

var NF = {
    VERSION: '2.2.0',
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

// --- js/settings.js ---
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

// --- js/navigation.js ---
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
            { id: 'search', label: NF.t('nf_nav_search', 'Поиск'), action: 'search' }
        ];

        var html = '<div class="nf-topbar">' +
            '<div class="nf-brand" aria-label="Lampa">' +
            '<span class="nf-brand__badge"></span>LAMPA' +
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

// --- js/home.js ---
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
        this.bindLiveCardPreview();
        // Detect if Lampa is ALREADY on the main screen when plugin finishes loading
        this.detectInitialMainActivity();
    },

    detectInitialMainActivity: function () {
        var isMain = false;
        try {
            if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.active === 'function') {
                var act = Lampa.Activity.active();
                if (act && (act.component === 'main' || (act.object && act.object.component === 'main'))) {
                    isMain = true;
                }
            }
        } catch (e) {}
        if (!isMain) {
            var activeEl = document.querySelector('.activity--active');
            if (activeEl && activeEl.querySelector('.items-line') && !activeEl.querySelector('.full-start-new, .full-start, .search')) {
                isMain = true;
            }
        }
        if (isMain) {
            NF.state.currentActivity = 'main';
            this.scheduleContentRefresh();
        }
    },

    bindLiveCardPreview: function () {
        var $ = window.$;
        if (!$) return;
        var $wrap = $('.wrap__content');
        if (!$wrap.length || typeof $wrap.on !== 'function') return;

        var onCardFocus = NF.debounce(function (cardEl) {
            if (NF.state.currentActivity !== 'main') return;
            if (!NF.getSetting(NF.KEYS.ENABLED) || !NF.getSetting(NF.KEYS.HERO_ENABLED) || NF.getSetting(NF.KEYS.LITE_MODE)) return;
            var data = NF.Home.extractCardData(cardEl);
            if (!data || (!data.backdrop_path && !data.poster_path)) return;
            NF.Home.previewFocusedMovie(data);
        }, 200);

        $wrap.on('hover:focus', '.card', function () {
            onCardFocus(this);
        });
    },

    previewFocusedMovie: function (movie) {
        if (!movie) return;
        this.pauseForInteraction();
        if (!this.$hero || !this.$hero.closest('body').length) {
            this.items = [movie].concat(this.items.slice(0, 7));
            this.mountHeroOnMain();
            return;
        }
        // Check if already in items list, else place at index 0
        var idx = -1;
        for (var i = 0; i < this.items.length; i++) {
            if (this.items[i] && String(this.items[i].id) === String(movie.id)) {
                idx = i;
                break;
            }
        }
        if (idx === -1) {
            this.items.unshift(movie);
            if (this.items.length > 8) this.items.pop();
            idx = 0;
        }
        this.renderSlide(idx);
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
                    document.body.classList.remove('nf-home-stage');
                    NF.Home.stopAutoRotate();
                    NF.Home.clearRefreshTimers();
                }
            } else if (e.type === 'pause' || e.type === 'destroy') {
                if (comp === 'main') {
                    document.body.classList.remove('nf-home-stage');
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

        if (!this.items.length) {
            var collected = this.collectCandidatesFromDOM();
            this.items = collected.items;
            this.hasCatalogItems = collected.fromCatalog;
        }
        if (!this.items.length) return;

        var $existing = $('.nf-hero').first();
        if ($existing.length) {
            this.$hero = $existing;
            document.body.classList.add('nf-home-stage');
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

        $(document.body).append($hero);
        document.body.classList.add('nf-home-stage');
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
        document.body.classList.remove('nf-home-stage');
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

// --- js/cards.js ---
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

// --- js/details.js ---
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

// --- js/search.js ---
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

// --- js/init.js ---
/* ==========================================================================
   Netflix Experience for Lampa v2.2.0 — Safe Self-Healing Bootstrap
   ========================================================================== */

NF.registerManifest = function () {
    if (!window.Lampa || !Lampa.Manifest) return;
    var manifest = {
        type: 'other',
        version: NF.VERSION,
        name: 'Netflix Experience',
        description: 'Современный интерфейс Netflix TV (2025/2026) для Lampa',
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

NF.cleanupLegacyVersions = function () {
    try {
        var oldStyle = document.getElementById(NF.STYLE_ID);
        if (oldStyle && oldStyle.parentNode) oldStyle.parentNode.removeChild(oldStyle);
        var oldBars = document.querySelectorAll('.nf-topbar, .nf-hero');
        for (var i = 0; i < oldBars.length; i++) {
            if (oldBars[i].parentNode) oldBars[i].parentNode.removeChild(oldBars[i]);
        }
    } catch (e) {}
};

NF.start = function () {
    if (window.plugin_netflix_v220_ready) return;
    window.plugin_netflix_v220_ready = true;
    window.plugin_netflix_experience_ready = true;

    NF.cleanupLegacyVersions();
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

    if (window.Lampa && Lampa.Noty && typeof Lampa.Noty.show === 'function') {
        try { Lampa.Noty.show('Netflix UI v' + NF.VERSION + ' активен'); } catch (e) {}
    }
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
})();
