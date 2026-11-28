#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');

var ROOT = __dirname;
var CSS_PATH = path.join(ROOT, 'css', 'netflix.css');
var JS_FILES = [
    'js/core.js',
    'js/settings.js',
    'js/navigation.js',
    'js/home.js',
    'js/cards.js',
    'js/details.js',
    'js/search.js',
    'js/init.js'
];
var OUT_PATH = path.join(ROOT, 'plugin.js');

function minifyCss(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{}:;,>~+])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim();
}

function checkEs5Safety(code, filename) {
    // Strip strings and comments before checking for ES6+ tokens
    var stripped = code
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/[^\n]*/g, '')
        .replace(/'(?:\\.|[^'\\])*'/g, "''")
        .replace(/"(?:\\.|[^"\\])*"/g, '""');

    var forbidden = [
        { name: 'arrow function (=>)', re: /=>/ },
        { name: 'let declaration', re: /\blet\s+[a-zA-Z_$]/ },
        { name: 'const declaration', re: /\bconst\s+[a-zA-Z_$]/ },
        { name: 'class declaration', re: /\bclass\s+[a-zA-Z_$]/ },
        { name: 'template literal (`)', re: /`/ },
        { name: 'optional chaining (?.)', re: /\?\./ },
        { name: 'nullish coalescing (??)', re: /\?\?/ }
    ];

    var errors = [];
    for (var i = 0; i < forbidden.length; i++) {
        if (forbidden[i].re.test(stripped)) {
            errors.push(filename + ': forbidden ES6+ syntax detected -> ' + forbidden[i].name);
        }
    }
    return errors;
}

function build() {
    var rawCss = fs.readFileSync(CSS_PATH, 'utf8');
    var minCss = minifyCss(rawCss);
    var cssLiteral = JSON.stringify(minCss);

    var chunks = [];
    var es5Errors = [];

    for (var i = 0; i < JS_FILES.length; i++) {
        var rel = JS_FILES[i];
        var full = path.join(ROOT, rel);
        var src = fs.readFileSync(full, 'utf8');
        var errs = checkEs5Safety(src, rel);
        es5Errors = es5Errors.concat(errs);
        chunks.push('// --- ' + rel + ' ---\n' + src.trim());
    }

    if (es5Errors.length) {
        console.error('ES5 Compatibility Check FAILED:\n' + es5Errors.join('\n'));
        process.exit(1);
    }

    var banner = [
        '/*!',
        ' * Netflix Experience for Lampa v1.1.0',
        ' * Full Netflix-inspired UI/UX plugin for Lampa (Android TV / Smart TV)',
        ' * License: MIT',
        ' * Built from modular source files via build.js (strict ES5 WebView-safe)',
        ' */'
    ].join('\n');

    var bundle = banner + '\n' +
        '(function () {\n' +
        "    'use strict';\n\n" +
        '    var NF_COMPILED_CSS = ' + cssLiteral + ';\n\n' +
        chunks.join('\n\n') + '\n' +
        '})();\n';

    fs.writeFileSync(OUT_PATH, bundle, 'utf8');

    // Verify JavaScript syntax parses cleanly
    try {
        new Function(bundle);
    } catch (err) {
        console.error('Syntax validation FAILED:', err.message);
        process.exit(1);
    }

    var kb = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(2);
    console.log('Built plugin.js successfully (' + kb + ' KB, strict ES5 verified).');
}

build();
