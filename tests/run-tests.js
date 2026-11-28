#!/usr/bin/env node
'use strict';

var assert = require('assert');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var PLUGIN_PATH = path.join(__dirname, '..', 'plugin.js');
var CSS_PATH = path.join(__dirname, '..', 'css', 'netflix.css');
var pluginCode = fs.readFileSync(PLUGIN_PATH, 'utf8');
var cssCode = fs.readFileSync(CSS_PATH, 'utf8');

function createMockEnvironment(opts) {
    opts = opts || {};
    var storage = {};
    var listeners = {};
    var storageListeners = [];
    var controllerListeners = [];
    var settingsComponents = [];
    var settingsParams = [];
    var contentRows = [];
    var activityPushes = [];
    var controllerToggles = [];
    var focusCalls = [];
    var collectionSetCalls = [];
    var playerPlays = [];
    var bgChanges = [];
    var langDict = {};

    function makeElement(tag, classes) {
        var el = {
            nodeType: 1,
            tagName: (tag || 'DIV').toUpperCase(),
            id: '',
            textContent: '',
            innerHTML: '',
            style: {},
            attributes: {},
            children: [],
            parentNode: null,
            card_data: null,
            _classes: (classes || []).slice(),
            get className() { return el._classes.join(' '); },
            set className(val) { el._classes = String(val || '').trim().split(/\s+/).filter(Boolean); },
            _events: {},
            classList: {
                add: function (c) { if (el._classes.indexOf(c) === -1) el._classes.push(c); },
                remove: function (c) { var idx = el._classes.indexOf(c); if (idx !== -1) el._classes.splice(idx, 1); },
                contains: function (c) { return el._classes.indexOf(c) !== -1; }
            },
            setAttribute: function (k, v) { el.attributes[k] = String(v); if (k === 'id') el.id = String(v); },
            getAttribute: function (k) { return el.attributes.hasOwnProperty(k) ? el.attributes[k] : null; },
            appendChild: function (child) {
                child.parentNode = el;
                el.children.push(child);
                return child;
            },
            prependChild: function (child) {
                child.parentNode = el;
                el.children.unshift(child);
                return child;
            },
            remove: function () {
                if (el.parentNode) {
                    var idx = el.parentNode.children.indexOf(el);
                    if (idx !== -1) el.parentNode.children.splice(idx, 1);
                    el.parentNode = null;
                }
            },
            querySelector: function (sel) {
                var all = el.querySelectorAll(sel);
                return all.length ? all[0] : null;
            },
            querySelectorAll: function (sel) {
                var results = [];
                var parts = sel.split(',').map(function (s) { return s.trim(); });
                function matchesOne(node, selector) {
                    if (selector.indexOf(':not([data-nf-enhanced="1"])') !== -1) {
                        if (node.getAttribute('data-nf-enhanced') === '1') return false;
                        selector = selector.replace(':not([data-nf-enhanced="1"])', '');
                    }
                    var attrMatch = selector.match(/\[([^\]=]+)="([^"]+)"\]/);
                    if (attrMatch) {
                        if (node.getAttribute(attrMatch[1]) !== attrMatch[2]) return false;
                        selector = selector.replace(attrMatch[0], '');
                    }
                    var tokens = selector.trim().split(/\s+/);
                    var last = tokens[tokens.length - 1];
                    if (!last) return true;
                    if (last[0] === '.') {
                        var clsList = last.slice(1).split('.');
                        for (var i = 0; i < clsList.length; i++) {
                            if (!node.classList.contains(clsList[i])) return false;
                        }
                        return true;
                    }
                    if (last.indexOf('.') !== -1) {
                        var split = last.split('.');
                        if (node.tagName.toLowerCase() !== split[0].toLowerCase()) return false;
                        return node.classList.contains(split[1]);
                    }
                    return node.tagName.toLowerCase() === last.toLowerCase();
                }
                function walk(node) {
                    for (var i = 0; i < node.children.length; i++) {
                        var ch = node.children[i];
                        for (var p = 0; p < parts.length; p++) {
                            if (matchesOne(ch, parts[p])) {
                                results.push(ch);
                                break;
                            }
                        }
                        walk(ch);
                    }
                }
                walk(el);
                return results;
            }
        };
        return el;
    }

    var docHead = makeElement('head');
    var docBody = makeElement('body');
    var headBar = makeElement('div', ['head']);
    var headBody = makeElement('div', ['head__body']);
    if (!opts.delayHead) {
        headBar.appendChild(headBody);
    }
    var wrap = makeElement('div', ['wrap']);
    var wrapContent = makeElement('div', ['wrap__content']);
    var activity = makeElement('div', ['activity', 'activity--active']);
    var scrollBody = makeElement('div', ['scroll__body']);

    var historyMovies = [
        { id: 901, title: 'Old History Film', original_title: 'Old History Film', overview: 'From history.', release_date: '2020-01-01', vote_average: 7.5, backdrop_path: '/hist.jpg', poster_path: '/hist_p.jpg' }
    ];

    var sampleMovies = [
        { id: 101, title: 'Dune: Part Two', original_title: 'Dune: Part Two', overview: 'Paul Atreides unites with Chani and the Fremen.', release_date: '2024-02-27', vote_average: 8.3, backdrop_path: '/dune_bg.jpg', poster_path: '/dune.jpg' },
        { id: 102, name: 'Stranger Things', original_name: 'Stranger Things', overview: 'When a young boy vanishes, a small town uncovers a mystery.', first_air_date: '2016-07-15', vote_average: 8.6, backdrop_path: '/st_bg.jpg', poster_path: '/st.jpg' }
    ];

    if (!opts.emptyInitialCatalog) {
        for (var m = 0; m < sampleMovies.length; m++) {
            var card = makeElement('div', ['card', 'selector']);
            card.card_data = sampleMovies[m];
            var view = makeElement('div', ['card__view']);
            var img = makeElement('img', ['card__img']);
            view.appendChild(img);
            card.appendChild(view);
            scrollBody.appendChild(card);
        }
    }

    var fullButtons = makeElement('div', ['full-start-new__buttons']);
    var watchTriggerCount = 0;
    var onlineBtn = makeElement('div', ['full-start__button', 'view--online', 'selector']);
    onlineBtn._events['hover:enter'] = [function () { watchTriggerCount++; }];
    fullButtons.appendChild(onlineBtn);
    var rateLine = makeElement('div', ['full-start-new__rate-line']);
    var searchEl = makeElement('div', ['search']);

    activity.appendChild(scrollBody);
    activity.appendChild(fullButtons);
    activity.appendChild(rateLine);
    activity.appendChild(searchEl);
    wrapContent.appendChild(activity);
    wrap.appendChild(wrapContent);
    docBody.appendChild(headBar);
    docBody.appendChild(wrap);

    function createJQ(nodes) {
        var arr = Array.isArray(nodes) ? nodes : (nodes ? [nodes] : []);
        var jq = {
            length: arr.length,
            _nodes: arr,
            0: arr[0],
            first: function () { return createJQ(arr.length ? [arr[0]] : []); },
            each: function (fn) {
                for (var i = 0; i < arr.length; i++) {
                    if (fn.call(arr[i], i, arr[i]) === false) break;
                }
                return jq;
            },
            find: function (sel) {
                var out = [];
                for (var i = 0; i < arr.length; i++) {
                    out = out.concat(arr[i].querySelectorAll(sel));
                }
                return createJQ(out);
            },
            prepend: function (childJq) {
                var items = childJq && childJq._nodes ? childJq._nodes : [childJq];
                for (var i = 0; i < arr.length; i++) {
                    for (var j = items.length - 1; j >= 0; j--) {
                        arr[i].prependChild(items[j]);
                    }
                }
                return jq;
            },
            append: function (childJq) {
                var items = childJq && childJq._nodes ? childJq._nodes : [childJq];
                for (var i = 0; i < arr.length; i++) {
                    for (var j = 0; j < items.length; j++) {
                        arr[i].appendChild(items[j]);
                    }
                }
                return jq;
            },
            remove: function () {
                for (var i = 0; i < arr.length; i++) arr[i].remove();
                return jq;
            },
            addClass: function (c) {
                for (var i = 0; i < arr.length; i++) arr[i].classList.add(c);
                return jq;
            },
            removeClass: function (c) {
                for (var i = 0; i < arr.length; i++) arr[i].classList.remove(c);
                return jq;
            },
            css: function (k, v) {
                for (var i = 0; i < arr.length; i++) arr[i].style[k] = v;
                return jq;
            },
            text: function (val) {
                if (val === undefined) return arr[0] ? arr[0].textContent : '';
                for (var i = 0; i < arr.length; i++) arr[i].textContent = String(val);
                return jq;
            },
            html: function (val) {
                if (val === undefined) return arr[0] ? arr[0].innerHTML : '';
                for (var i = 0; i < arr.length; i++) arr[i].innerHTML = String(val);
                return jq;
            },
            data: function () { return null; },
            closest: function (sel) {
                if (sel === 'body' && arr[0] && arr[0].parentNode) return createJQ([docBody]);
                return createJQ([]);
            },
            on: function (evts, selOrFn, maybeFn) {
                var fn = typeof selOrFn === 'function' ? selOrFn : maybeFn;
                var names = evts.split(/\s+/);
                for (var i = 0; i < arr.length; i++) {
                    for (var n = 0; n < names.length; n++) {
                        arr[i]._events[names[n]] = arr[i]._events[names[n]] || [];
                        arr[i]._events[names[n]].push(fn);
                    }
                }
                return jq;
            },
            trigger: function (evt) {
                for (var i = 0; i < arr.length; i++) {
                    var list = arr[i]._events[evt] || [];
                    for (var j = 0; j < list.length; j++) list[j].call(arr[i], { target: arr[i] });
                }
                return jq;
            }
        };
        return jq;
    }

    function parseHtmlToNode(html) {
        var root = makeElement('div');
        var classMatch = html.match(/class="([^"]+)"/);
        if (classMatch) {
            var cls = classMatch[1].split(/\s+/);
            for (var i = 0; i < cls.length; i++) root.classList.add(cls[i]);
        }
        var routeMatch = html.match(/data-nf-route="([^"]+)"/);
        if (routeMatch) root.setAttribute('data-nf-route', routeMatch[1]);
        root.innerHTML = html;

        if (root.classList.contains('nf-topbar')) {
            root.appendChild(makeElement('div', ['nf-nav-items']));
        }
        if (root.classList.contains('nf-hero')) {
            root.appendChild(makeElement('div', ['nf-hero__backdrop', 'nf-hero__backdrop--a']));
            root.appendChild(makeElement('div', ['nf-hero__backdrop', 'nf-hero__backdrop--b']));
            root.appendChild(makeElement('h1', ['nf-hero__title']));
            root.appendChild(makeElement('div', ['nf-hero__meta']));
            root.appendChild(makeElement('p', ['nf-hero__overview']));
            root.appendChild(makeElement('div', ['nf-hero__indicators']));
            var bPlay = makeElement('div', ['nf-btn', 'selector']); bPlay.setAttribute('data-nf-action', 'play');
            var bInfo = makeElement('div', ['nf-btn', 'selector']); bInfo.setAttribute('data-nf-action', 'info');
            var bNext = makeElement('div', ['nf-btn', 'selector']); bNext.setAttribute('data-nf-action', 'next');
            root.appendChild(bPlay);
            root.appendChild(bInfo);
            root.appendChild(bNext);
        }
        return root;
    }

    function $(sel) {
        if (typeof sel === 'string') {
            if (sel.trim()[0] === '<') return createJQ([parseHtmlToNode(sel)]);
            return createJQ(docBody.querySelectorAll(sel));
        }
        return createJQ(sel);
    }

    var sandbox = {
        console: console,
        Date: Date,
        setTimeout: setTimeout,
        clearTimeout: clearTimeout,
        setInterval: setInterval,
        clearInterval: clearInterval,
        Image: function () {
            var self = this;
            Object.defineProperty(self, 'src', {
                set: function () {
                    setTimeout(function () { if (self.onload) self.onload(); }, 5);
                }
            });
        },
        document: {
            head: docHead,
            body: docBody,
            createElement: function (tag) { return makeElement(tag); },
            getElementById: function (id) {
                var all = docHead.children.concat(docBody.children);
                for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
                return null;
            },
            querySelector: function (sel) { return docBody.querySelector(sel); },
            querySelectorAll: function (sel) { return docBody.querySelectorAll(sel); },
            getElementsByTagName: function (tag) { return tag === 'head' ? [docHead] : []; },
            addEventListener: function () {},
            removeEventListener: function () {}
        },
        $: $,
        appready: true,
        Lampa: {
            Manifest: { plugins: [] },
            Lang: {
                add: function (d) { for (var k in d) langDict[k] = d[k].ru; },
                translate: function (k) { return langDict[k] || k; }
            },
            Storage: {
                get: function (k, def) { return storage.hasOwnProperty(k) ? storage[k] : def; },
                set: function (k, v) {
                    storage[k] = v;
                    for (var i = 0; i < storageListeners.length; i++) storageListeners[i]({ name: k, value: v });
                },
                field: function () { return 'tmdb'; },
                listener: { follow: function (ev, fn) { if (ev === 'change') storageListeners.push(fn); } }
            },
            SettingsApi: {
                addComponent: function (c) { settingsComponents.push(c); },
                addParam: function (p) { settingsParams.push(p); }
            },
            ContentRows: {
                add: function (r) { contentRows.push(r); }
            },
            Listener: {
                follow: function (name, fn) {
                    listeners[name] = listeners[name] || [];
                    listeners[name].push(fn);
                },
                send: function (name, payload) {
                    var list = listeners[name] || [];
                    for (var i = 0; i < list.length; i++) list[i](payload);
                }
            },
            Controller: {
                toggle: function (name) {
                    controllerToggles.push(name);
                    for (var i = 0; i < controllerListeners.length; i++) controllerListeners[i]({ name: name });
                },
                collectionSet: function (el) { collectionSetCalls.push(el); },
                collectionFocus: function (el, container) { focusCalls.push({ el: el, container: container }); },
                listener: { follow: function (ev, fn) { if (ev === 'toggle') controllerListeners.push(fn); } }
            },
            Activity: {
                push: function (obj) { activityPushes.push(obj); }
            },
            Player: {
                play: function (item) { playerPlays.push(item); }
            },
            Favorite: {
                get: function (o) { return o && o.type === 'history' ? historyMovies : []; }
            },
            Utils: {
                hash: function (str) { return 'h_' + str; }
            },
            Timeline: {
                view: function (hash) {
                    return hash === 'h_Dune: Part Two' ? { percent: 42 } : { percent: 0 };
                }
            },
            TMDB: {
                image: function (p) { return 'https://image.tmdb.org/' + p; }
            },
            Background: {
                change: function (url) { bgChanges.push(url); }
            }
        },
        addEventListener: function () {},
        removeEventListener: function () {}
    };
    sandbox.window = sandbox;

    return {
        sandbox: sandbox,
        docBody: docBody,
        headBar: headBar,
        headBody: headBody,
        activity: activity,
        onlineBtn: onlineBtn,
        getWatchTriggerCount: function () { return watchTriggerCount; },
        sampleMovies: sampleMovies,
        settingsComponents: settingsComponents,
        settingsParams: settingsParams,
        contentRows: contentRows,
        activityPushes: activityPushes,
        controllerToggles: controllerToggles,
        focusCalls: focusCalls,
        collectionSetCalls: collectionSetCalls,
        playerPlays: playerPlays
    };
}

function runAllTests() {
    // Static CSS perf check: unfocused .card must NOT carry will-change: transform
    var baseCardBlock = cssCode.match(/body\.nf-enabled \.card\s*\{[^}]*\}/);
    assert.ok(baseCardBlock && baseCardBlock[0].indexOf('will-change') === -1, 'Base .card must not use will-change (GPU OOM risk on weak TVs)');

    // Suite A: Main flow + Real Watch launch + Focus restoration
    var env = createMockEnvironment();
    vm.runInContext(pluginCode, vm.createContext(env.sandbox));

    assert.strictEqual(env.sandbox.plugin_netflix_experience_ready, true);
    assert.strictEqual(env.settingsParams.length, 8);
    assert.strictEqual(env.docBody.querySelectorAll('.nf-nav-item').length, 6);

    // Card progress bar check
    var cards = env.docBody.querySelectorAll('.card');
    assert.strictEqual(cards[0].querySelector('.nf-card-progress__fill').style.width, '42%');

    // Trigger main activity -> Hero mounts -> Click Watch -> Full page auto-triggers hover:enter on .view--online!
    env.sandbox.Lampa.Listener.send('activity', { type: 'active', component: 'main' });

    setTimeout(function () {
        try {
            var hero = env.docBody.querySelector('.nf-hero');
            assert.ok(hero, 'Hero banner mounted');
            assert.strictEqual(hero.querySelector('.nf-hero__title').textContent, 'Dune: Part Two');

            // Click Watch on Hero
            env.sandbox.$(hero.querySelector('[data-nf-action="play"]')).trigger('hover:enter');
            assert.strictEqual(env.activityPushes[env.activityPushes.length - 1].component, 'full');

            // Simulate Lampa loading full page and firing 'complite'
            env.sandbox.Lampa.Listener.send('full', {
                type: 'complite',
                data: { movie: env.sampleMovies[0] },
                object: { activity: { render: function () { return env.sandbox.$(env.activity); } } }
            });

            setTimeout(function () {
                try {
                    assert.strictEqual(env.getWatchTriggerCount(), 1, 'Watch button must auto-trigger native Lampa playback button once');

                    // Re-firing full (simulating Back/re-enter) must NOT re-trigger autoplay!
                    env.sandbox.Lampa.Listener.send('full', {
                        type: 'complite',
                        data: { movie: env.sampleMovies[0] },
                        object: { activity: { render: function () { return env.sandbox.$(env.activity); } } }
                    });

                    setTimeout(function () {
                        try {
                            assert.strictEqual(env.getWatchTriggerCount(), 1, 'Pending watch must be one-shot (no Back loop)');

                            // Test head controller D-pad focus sync
                            var prevFocusCount = env.focusCalls.length;
                            env.sandbox.Lampa.Controller.toggle('head');
                            assert.ok(env.collectionSetCalls.length >= 1, 'Toggling head must sync collectionSet');
                            assert.ok(env.focusCalls.length > prevFocusCount, 'Toggling head must focus active nav item');

                            // Test focus restoration on backward navigation
                            var beforeBack = env.focusCalls.length;
                            env.sandbox.Lampa.Listener.send('activity', { type: 'backward', component: 'main' });
                            assert.ok(env.focusCalls.length > beforeBack, 'Backward navigation must restore focus when none active');

                            // Suite B: Delayed .head__body + Async Hero content upgrade from fallback history to live catalog
                            var env2 = createMockEnvironment({ delayHead: true, emptyInitialCatalog: true });
                            vm.runInContext(pluginCode, vm.createContext(env2.sandbox));

                            // Initially .head__body is absent, so topbar is not mounted yet
                            assert.strictEqual(env2.docBody.querySelectorAll('.nf-nav-item').length, 0);

                            // Simulate Lampa mounting .head__body 80ms later
                            setTimeout(function () {
                                env2.headBar.appendChild(env2.headBody);
                            }, 80);

                            // Activate main while catalog is empty -> Hero uses history fallback
                            env2.sandbox.Lampa.Listener.send('activity', { type: 'active', component: 'main' });

                            setTimeout(function () {
                                try {
                                    // Topbar should now be mounted via retry!
                                    assert.strictEqual(env2.docBody.querySelectorAll('.nf-nav-item').length, 6, 'Delayed .head__body must reliably mount top navigation');
                                    var hero2 = env2.docBody.querySelector('.nf-hero');
                                    assert.ok(hero2, 'Hero mounted with history fallback');
                                    assert.strictEqual(hero2.querySelector('.nf-hero__title').textContent, 'Old History Film');

                                    // Now simulate async TMDB line arrival!
                                    env2.sandbox.Lampa.Listener.send('line', {
                                        data: { results: env2.sampleMovies }
                                    });
                                    assert.strictEqual(hero2.querySelector('.nf-hero__title').textContent, 'Dune: Part Two', 'Hero must upgrade automatically once async catalog content loads');

                                    console.log('ALL 16 AUTOMATED TEST SUITES PASSED (Watch, Delayed TopNav, Async Hero, TV Perf, D-Pad Focus).');
                                    process.exit(0);
                                } catch (e) {
                                    console.error('SUITE B FAILED:', e.stack || e.message);
                                    process.exit(1);
                                }
                            }, 320);
                        } catch (e) {
                            console.error('SUITE A2 FAILED:', e.stack || e.message);
                            process.exit(1);
                        }
                    }, 240);
                } catch (e) {
                    console.error('SUITE A1 FAILED:', e.stack || e.message);
                    process.exit(1);
                }
            }, 260);
        } catch (e) {
            console.error('SUITE A FAILED:', e.stack || e.message);
            process.exit(1);
        }
    }, 180);
}

runAllTests();
