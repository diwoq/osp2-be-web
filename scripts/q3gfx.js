// Q3GFX: colored nickname maker for OSP2-BE.
// Text codes follow OSP2-BE (code/cgame/cg_ospdrawstring.c):
//   ^0-^9            palette colors (g_color_table)
//   ^a-^z            OSP hue wheel letters (b, f, n, x are effects, so they are not colors)
//   ^xRRGGBB         shadow color; the next ^n / ^b / ^B also makes it the text color
//   ^b ^B            fast / slow fading, ^f ^F  text shown in the 1st / 2nd half of a second
//   ^N               stops the effect, ^^ prints ^
// Fonts use the OSP2 .cfg format (img / fnt / per-char metrics) from /assets/q3gfx2.
(function() {
    'use strict';

    var FONT_PATH = '/assets/q3gfx2/';
    var MAX_LEN = 35;
    var FALLBACK_FONT = 'bigchars';

    // [name as in OSP2-BE, cfg file name]
    var FONTS = [
        ['id', 'bigchars'], ['idblock', 'numbers'], ['sansman', 'sansman'], ['m1rage', 'm1rage'],
        ['elite_emoji', 'elite_emoji'], ['diablo', 'diablo'], ['eternal', 'eternal'], ['qlnumbers', 'qlnumbers'],
        ['elite', 'Elite'], ['elitebigchars', 'EliteBigchars'], ['eliteeternal', 'EliteEternal'],
        ['bigcharseliteeternal', 'BigcharsEliteEternal'], ['elitestoropia', 'EliteStoropia'],
        ['bigcharselitestoropia', 'BigcharsEliteStoropia'], ['bigcharseliteorbitron', 'BigcharsEliteOrbitron'],
        ['eliteorbitron', 'EliteOrbitron'], ['q4snumbers', 'q4snumbers'], ['q4mnumbers', 'q4mnumbers'],
        ['conthrax', 'conthrax'], ['qlhandelgothic', 'qlhandelgothic'], ['quakeworld', 'quakeworld'],
        ['quakeworld_numbers', 'quakeworld_numbers'], ['odyssey', 'odyssey'], ['verdana', 'verdana']
    ];

    var SYMBOLS = [1, 2, 3, 4, 7, 8, 9, 11, 14, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 29, 30, 31, 127];
    var PALETTE_LETTERS = 'acdeghijklmopqrstuvwyz';
    var EFFECT_CHARS = 'bBfFnNxX';
    // Random nicks are built from two halves, e.g. RailWolf, GibLord
    var NAME_HEADS = ['Rail', 'Frag', 'Gib', 'Rocket', 'Plasma', 'Shaft', 'Quad', 'Strafe', 'Lava', 'Void', 'Pixel',
        'Turbo', 'Hyper', 'Dark', 'Neon', 'Toxic', 'Iron', 'Ghost', 'Storm', 'Blood', 'Ice', 'Mega', 'Nitro', 'Shadow'];
    var NAME_TAILS = ['god', 'master', 'lord', 'zilla', 'king', 'bot', 'fox', 'wolf', 'ninja', 'boy', 'Man', 'X',
        'er', 'ster', 'Fury', 'Hawk', 'Snake', 'Dog', 'Rat', 'Monk', 'Kid', 'Byte', '99', '3000'];
    var BACKGROUNDS = { dark: '#15171c', grey: '#7a7a7a', light: '#dcdcdc' };

    var STRINGS = {
        en: {
            title: 'Nickname Maker', subtitle: 'Nickname generator',
            hint: 'Select part of the nick in the field or on the preview: colors and effects apply to it. Without a selection the code goes to the cursor.',
            dragHint: 'Drag over the letters to select them',
            copy: 'Copy', copied: 'Copied',
            color: 'Color', applyText: 'Color text', applyShadow: 'Color shadow',
            palette: 'Palette', paletteOsp: 'OSP colors',
            gradient: 'Gradient', swap: 'Swap', stopHint: 'Click an end to take the picker color.',
            byPalette: 'Palette', byHex: 'Hex', gradShadow: 'Color the shadow too',
            applyGradient: 'Apply gradient',
            effects: 'Effects',
            fast: 'Fast fading', fastSub: 'fades out fully',
            slow: 'Soft fading', slowSub: 'never fully fades',
            layer1: 'Frame 1', layer1Sub: '1st half of a second',
            layer2: 'Frame 2', layer2Sub: '2nd half of a second',
            stop: 'No effect', stopSub: 'end the effect',
            symbols: 'Symbols', font: 'Font', proportional: 'Proportional',
            randomNick: 'Random nick', randomColor: 'Random color', clear: 'Remove all codes',
            tooLong: 'Too long: the game cuts the nick after 35 characters', background: 'Background'
        },
        ru: {
            title: 'Nickname Maker', subtitle: 'Генератор ников',
            hint: 'Выдели часть ника в поле или на превью: цвет и эффекты применятся к ней. Без выделения код встанет в позицию курсора.',
            dragHint: 'Протяни мышью по буквам, чтобы выделить',
            copy: 'Копировать', copied: 'Скопировано',
            color: 'Цвет', applyText: 'Покрасить текст', applyShadow: 'Покрасить тень',
            palette: 'Палитра', paletteOsp: 'Цвета OSP',
            gradient: 'Градиент', swap: 'Поменять местами', stopHint: 'Клик по краю берёт цвет из пипетки.',
            byPalette: 'Палитра', byHex: 'Hex', gradShadow: 'Красить и тень',
            applyGradient: 'Применить градиент',
            effects: 'Эффекты',
            fast: 'Мерцание', fastSub: 'гаснет до нуля',
            slow: 'Мягкое мерцание', slowSub: 'не гаснет полностью',
            layer1: 'Кадр 1', layer1Sub: '1-я половина секунды',
            layer2: 'Кадр 2', layer2Sub: '2-я половина секунды',
            stop: 'Без эффекта', stopSub: 'сбросить эффект',
            symbols: 'Символы', font: 'Шрифт', proportional: 'Пропорциональный',
            randomNick: 'Случайный ник', randomColor: 'Случайный цвет', clear: 'Убрать все коды',
            tooLong: 'Слишком длинный: игра обрежет ник после 35 символов', background: 'Фон'
        }
    };
    var T = STRINGS[/^\/ru\//.test(location.pathname) ? 'ru' : 'en'];

    // ====================
    //   Colors

    var COLOR_TABLE = [
        [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0.2, 0.2, 1],
        [0, 1, 1], [1, 0, 1], [1, 1, 1], [1, 0.5, 0], [0.5, 0.5, 0.5]
    ];

    // CG_OSPColorFromNumber for letters: a-w are a hue wheel, x/y/z fixed
    function letterColor(ch) {
        var n = ch.toLowerCase().charCodeAt(0) - 97 + 10;
        if (n === 33) return [1, 0, 0.26795];
        if (n === 34) return [1, 1, 1];
        if (n === 35) return [0.5, 0.5, 0.5];
        var t = (360 * n - 3600) / 24, s60 = Math.PI / 3, r, g, b;
        if (t <= 120) {
            t = Math.PI * t / 180; b = 0;
            r = (Math.cos(t) / Math.cos(s60 - t) + 1) / 3; g = 1 - r;
        } else if (t <= 240) {
            t = Math.PI * (t - 120) / 180; r = 0;
            g = (Math.cos(t) / Math.cos(s60 - t) + 1) / 3; b = 1 - g;
        } else {
            t = Math.PI * (t - 240) / 180; g = 0;
            b = (Math.cos(t) / Math.cos(s60 - t) + 1) / 3; r = 1 - b;
        }
        return [r, g, b];
    }

    function codeColor(ch) {
        if (ch >= '0' && ch <= '9') return COLOR_TABLE[ch.charCodeAt(0) - 48];
        return letterColor(ch);
    }

    function isPaletteChar(ch) {
        return /[0-9a-zA-Z]/.test(ch) && EFFECT_CHARS.indexOf(ch) < 0;
    }

    function isHex6(s) {
        return /^[0-9a-fA-F]{6}$/.test(s);
    }

    function hexToRgb(hex) {
        return [parseInt(hex.substr(0, 2), 16) / 255, parseInt(hex.substr(2, 2), 16) / 255, parseInt(hex.substr(4, 2), 16) / 255];
    }

    function rgbToHex(c) {
        return c.map(function(v) {
            var h = Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16);
            return h.length < 2 ? '0' + h : h;
        }).join('');
    }

    function css(c, a) {
        return 'rgba(' + Math.round(c[0] * 255) + ',' + Math.round(c[1] * 255) + ',' + Math.round(c[2] * 255) + ',' + (a === undefined ? 1 : a) + ')';
    }

    function hsvToRgb(h, s, v) {
        var i = Math.floor(h / 60) % 6, f = h / 60 - Math.floor(h / 60);
        var p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
        return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i];
    }

    function rgbToHsv(c) {
        var r = c[0], g = c[1], b = c[2], max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0;
        if (d) {
            if (max === r) h = 60 * (((g - b) / d) % 6);
            else if (max === g) h = 60 * ((b - r) / d + 2);
            else h = 60 * ((r - g) / d + 4);
        }
        return [(h + 360) % 360, max ? d / max : 0, max];
    }

    // ====================
    //   Parser (same rules as ospstr_build_commands)

    function parseNick(src, time) {
        var out = [], color = [1, 1, 1], shadow = [0, 0, 0], alpha = 1, back = null, i = 0, b;
        while (i < src.length) {
            var c = src[i], n = src[i + 1];
            if (c === '^' && n && n !== '^') {
                if (n === 'f' || n === 'F') {
                    i += 2;
                    var hideNow = n === 'f' ? (time & 0x3ff) >= 512 : (time & 0x3ff) < 512;
                    var stopper = n === 'f' ? 'F' : 'f';
                    if (hideNow) {
                        while (i < src.length && !(src[i] === '^' && (src[i + 1] === 'N' || src[i + 1] === stopper))) i++;
                    }
                    continue;
                }
                if (n === 'b' || n === 'B') {
                    if (back) color = back;
                    b = time & 0x7ff;
                    if (b > 1024) b = ~b & 0x7ff;
                    alpha = n === 'b' ? b / 1024 : b / 1463 + 0.3;
                    i += 2;
                    continue;
                }
                if (n === 'n' || n === 'N') {
                    alpha = 1;
                    if (back) color = back;
                    i += 2;
                    continue;
                }
                if ((n === 'x' || n === 'X') && isHex6(src.substr(i + 2, 6))) {
                    back = shadow = hexToRgb(src.substr(i + 2, 6));
                    i += 8;
                    continue;
                }
                if (isPaletteChar(n)) color = codeColor(n);
                i += 2;
                continue;
            }
            out.push({ ch: c, index: i, color: color, shadow: shadow, alpha: Math.min(1, alpha) });
            i++;
        }
        return out;
    }

    function hasAnimation(src) {
        return /\^[bBfF]/.test(src);
    }

    // Tokenizer for the highlighted editor and code edits: [{text, code: bool}]
    function tokenize(src) {
        var tokens = [], i = 0;
        while (i < src.length) {
            if (src[i] === '^' && i + 1 < src.length && src[i + 1] !== '^') {
                var len = ((src[i + 1] === 'x' || src[i + 1] === 'X') && isHex6(src.substr(i + 2, 6))) ? 8 : 2;
                tokens.push({ text: src.substr(i, len), code: true, at: i });
                i += len;
            } else {
                tokens.push({ text: src[i], code: false, at: i });
                i++;
            }
        }
        return tokens;
    }

    // ====================
    //   Nick model
    //
    // A nick is kept as a list of letters, each with its text color and shadow color,
    // plus effect codes (^b ^B ^f ^F ^N) between them. Edits change the letters and
    // serialize() writes the codes back, simulating the game state as it goes:
    //   ^c          text color, shadow untouched
    //   ^xRRGGBB    shadow color only (it also becomes the "back" color)
    //   ^n ^b ^B    text color = back color, if ^x was used before
    // So a hex text color is ^xTEXT^n (shadow becomes TEXT too) and, to keep another
    // shadow, ^xTEXT^n^xSHADOW.

    var DEFAULT_TEXT = 'ffffff', DEFAULT_SHADOW = '000000';
    var PALETTE_BY_HEX = {};
    ('0123456789' + PALETTE_LETTERS).split('').forEach(function(ch) {
        var h = rgbToHex(codeColor(ch));
        if (!PALETTE_BY_HEX[h]) PALETTE_BY_HEX[h] = ch;
    });

    function buildModel(src) {
        var items = [], color = { hex: DEFAULT_TEXT, code: null }, shadow = DEFAULT_SHADOW, back = null;
        var fade = null, afterX = false;
        tokenize(src).forEach(function(t) {
            if (!t.code) {
                items.push({ ch: t.text, at: t.at, color: color, shadow: shadow });
                afterX = false;
                return;
            }
            var c = t.text[1];
            if (t.text.length === 8) {
                back = shadow = t.text.substr(2).toLowerCase();
                afterX = true;
                return;
            }
            if (c === 'n' || c === 'N') {
                if (back) color = { hex: back, code: null };
                // ^n right after ^x is part of a hex color; keep it only when it ends a fade
                if (fade || !afterX) items.push({ fx: '^N' });
                fade = null;
            } else if (c === 'b' || c === 'B') {
                if (back) color = { hex: back, code: null };
                items.push({ fx: t.text });
                fade = c;
            } else if (c === 'f' || c === 'F') {
                items.push({ fx: t.text });
            } else if (isPaletteChar(c)) {
                color = { hex: rgbToHex(codeColor(c)), code: c };
            }
            afterX = false;
        });
        return items;
    }

    function serialize(items) {
        var out = '', color = DEFAULT_TEXT, shadow = DEFAULT_SHADOW, back = null, fade = null, pre = [], pos = [];
        items.forEach(function(it) {
            if (it.fx) {
                var f = it.fx[1];
                out += it.fx;
                if ('nNbB'.indexOf(f) >= 0 && back) color = back;
                if (f === 'b' || f === 'B') fade = f;
                if (f === 'n' || f === 'N') fade = null;
                return;
            }
            pre.push(out.length);
            if (it.ch !== ' ') {
                var wantC = it.color.hex, wantS = it.shadow;
                var code = it.color.code || PALETTE_BY_HEX[wantC];
                if (color !== wantC) {
                    if (code) {
                        out += '^' + code;
                    } else {
                        // ^n would stop a fade, so inside one the fade code itself applies the color
                        out += '^x' + wantC + (fade ? '^' + fade : '^n');
                        shadow = back = wantC;
                    }
                    color = wantC;
                }
                if (shadow !== wantS) {
                    out += '^x' + wantS;
                    shadow = back = wantS;
                }
            }
            pos.push(out.length);
            out += it.ch;
        });
        return { text: out, pre: pre, pos: pos };
    }

    // Indices (in the letter list) of the letters whose source position is in [s, e)
    function lettersIn(items, s, e) {
        var k = -1, list = [];
        items.forEach(function(it) {
            if (it.fx) return;
            k++;
            if (it.at >= s && it.at < e) list.push(k);
        });
        return list;
    }

    function stripAllCodes(s) {
        return tokenize(s).filter(function(t) { return !t.code; }).map(function(t) { return t.text; }).join('');
    }

    // ====================
    //   Fonts

    var fontCache = {};

    function loadImage(path) {
        return new Promise(function(resolve) {
            if (/\.tga$/i.test(path) && typeof TGA !== 'undefined') {
                fetch(path).then(function(r) { return r.ok ? r.arrayBuffer() : null; }).then(function(buf) {
                    if (!buf) return resolve(null);
                    try {
                        var tga = new TGA();
                        tga.load(new Uint8Array(buf));
                        resolve(tga.getCanvas());
                    } catch (e) { resolve(null); }
                }).catch(function() { resolve(null); });
                return;
            }
            var img = new Image();
            img.onload = function() { resolve(img); };
            img.onerror = function() { resolve(null); };
            img.src = path;
        });
    }

    function loadFont(file) {
        if (fontCache[file]) return fontCache[file];
        fontCache[file] = fetch(FONT_PATH + file + '.cfg').then(function(r) {
            if (!r.ok) throw new Error('font ' + file);
            return r.text();
        }).then(function(text) {
            var font = { name: file, metrics: [], images: [] }, imgs = [], fw = 0, fh = 0, cw = 0, ch = 0, inMetrics = false;
            text.split('\n').forEach(function(line) {
                line = line.trim();
                if (!line || line.indexOf('//') === 0) return;
                var tk = line.split(/\s+/);
                if (tk[0] === 'img' && tk.length >= 3) {
                    imgs.push({ path: FONT_PATH + tk[1].replace(/"/g, '').replace(/^gfx\/2d\//, ''), threshold: parseInt(tk[2], 10) || 0 });
                } else if (tk[0] === 'fnt' && tk.length >= 5) {
                    fw = +tk[1]; fh = +tk[2]; cw = +tk[3]; ch = +tk[4]; inMetrics = true;
                } else if (inMetrics && tk.length >= 7) {
                    var code = (tk[0][0] === "'" && tk[0].length === 3) ? tk[0].charCodeAt(1) : parseInt(tk[0], 10);
                    if (!(code >= 0 && code < 256)) return;
                    var x0 = +tk[1], y0 = +tk[2], x1 = +tk[3], w = +tk[4], s1 = +tk[5], s2 = +tk[6];
                    font.metrics[code] = {
                        mono: [x0 / fw, y0 / fh, (x0 + cw) / fw, (y0 + ch) / fh],
                        prop: [(x0 + x1) / fw, y0 / fh, (x0 + x1 + w) / fw, (y0 + ch) / fh],
                        width: w / cw, space1: s1 / cw, space2: (s2 + w) / cw
                    };
                }
            });
            imgs.sort(function(a, b) { return a.threshold - b.threshold; });
            // The biggest image is enough for a web preview
            return loadImage(imgs[imgs.length - 1].path).then(function(img) {
                if (!img) throw new Error('font image ' + file);
                font.image = img;
                return font;
            });
        });
        fontCache[file].catch(function() { delete fontCache[file]; });
        return fontCache[file];
    }

    function hasGlyph(font, code) {
        var m = font && font.metrics[code];
        return !!m && m.mono[2] > m.mono[0];
    }

    // ====================
    //   Renderer

    var tint = document.createElement('canvas'), tintCtx = tint.getContext('2d');

    function drawGlyph(ctx, img, src, x, y, w, h, color, alpha) {
        var sw = Math.max(1, Math.ceil(w)), sh = Math.max(1, Math.ceil(h));
        if (tint.width < sw) tint.width = sw;
        if (tint.height < sh) tint.height = sh;
        tintCtx.globalCompositeOperation = 'copy';
        tintCtx.drawImage(img, src[0] * img.width, src[1] * img.height, (src[2] - src[0]) * img.width, (src[3] - src[1]) * img.height, 0, 0, w, h);
        tintCtx.globalCompositeOperation = 'source-in';
        tintCtx.fillStyle = css(color);
        tintCtx.fillRect(0, 0, sw, sh);
        ctx.globalAlpha = alpha;
        ctx.drawImage(tint, 0, 0, sw, sh, x, y, sw, sh);
        ctx.globalAlpha = 1;
    }

    function advanceOf(font, code, cw, proportional) {
        var m = font.metrics[code];
        if (!m) return cw;
        return proportional ? (m.space1 + m.space2) * cw : cw;
    }

    // ====================
    //   UI helpers

    function el(tag, attrs, children) {
        var e = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function(k) {
            if (k === 'class') e.className = attrs[k];
            else if (k === 'text') e.textContent = attrs[k];
            else if (k.indexOf('on') === 0) e.addEventListener(k.substring(2), attrs[k]);
            else e.setAttribute(k, attrs[k]);
        });
        (children || []).forEach(function(c) { if (c) e.appendChild(c); });
        return e;
    }

    function injectStyles() {
        if (document.getElementById('q3gfx-styles')) return;
        var s = document.createElement('style');
        s.id = 'q3gfx-styles';
        s.textContent = [
            '.nm{--nm-line:rgba(255,255,255,.1);--nm-line2:rgba(255,255,255,.18);--nm-acc:#6366f1;--nm-field:#0c0d10;display:grid;grid-template-columns:minmax(0,1fr) 272px;gap:18px;color:var(--text-color,#e6e6e6);font-size:.85rem;line-height:1.4}',
            '@media (max-width:860px){.nm{grid-template-columns:minmax(0,1fr)}}',
            '.nm *{box-sizing:border-box}',
            '.nm-main,.nm-side{display:flex;flex-direction:column;gap:12px;min-width:0}',
            '.nm-card{background:rgba(255,255,255,.03);border:1px solid var(--nm-line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px}',
            '.nm-h1{font-size:1.25rem;text-transform:uppercase;letter-spacing:.1em;margin:0 0 4px;font-weight:700}',
            '.nm-h1 span{color:#818cf8}',
            '.nm-subtitle{font-size:.8rem;color:rgba(255,255,255,.7);margin:0}',
            '.nm-title{font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;opacity:.55;margin:0}',
            '.nm-sub{font-size:.7rem;opacity:.5;margin:2px 0 -4px}',
            '.nm-note{font-size:.72rem;opacity:.5;margin:0}',
            '.nm-hint{font-size:.74rem;opacity:.5;margin:-4px 0 0}',
            '.nm-label{font-size:.75rem;opacity:.6}',
            '.nm-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
            '.nm-spacer{flex:1}',
            '.nm-preview{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--nm-line)}',
            '.nm-canvas{display:block;width:100%;height:190px;cursor:text;touch-action:none}',
            '.nm-preview-hint{position:absolute;left:12px;bottom:8px;font-size:.7rem;opacity:.35;pointer-events:none}',
            '.nm-bgs{display:flex;gap:6px;padding:0 4px}',
            '.nm-bg{width:18px;height:18px;border-radius:50%;border:2px solid var(--nm-line2);cursor:pointer;padding:0}',
            '.nm-bg.on{border-color:var(--nm-acc);box-shadow:0 0 0 2px rgba(99,102,241,.25)}',
            '.nm-editor{position:relative;height:46px;border:1px solid var(--nm-line2);border-radius:10px;background:var(--nm-field);overflow:hidden}',
            '.nm-editor:focus-within{border-color:var(--nm-acc)}',
            '.nm-editor.bad{border-color:#ff5555}',
            '.nm-hl,.nm-input{position:absolute;top:0;left:0;bottom:0;right:84px;margin:0;border:0;padding:0 14px;font:500 15px/46px Consolas,"Courier New",monospace;letter-spacing:0;white-space:pre}',
            '.nm-hl{pointer-events:none;overflow:hidden;color:#fff}',
            '.nm-hl .c{color:rgba(255,255,255,.3)}',
            '.nm-hl .sel{background:rgba(99,102,241,.35)}',
            '.nm-input{width:auto;background:transparent;color:transparent;caret-color:#fff;outline:none}',
            '.nm-input::selection{background:rgba(99,102,241,.35);color:transparent}',
            '.nm-meter{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:64px;display:flex;flex-direction:column;align-items:flex-end;gap:4px;font:12px Consolas,monospace;opacity:.75}',
            '.nm-bar{width:100%;height:3px;border-radius:2px;background:var(--nm-line);overflow:hidden}',
            '.nm-bar span{display:block;height:100%;background:var(--nm-acc);transition:width .15s}',
            '.nm-meter.bad{color:#ff7777;opacity:1}.nm-meter.bad .nm-bar span{background:#ff5555}',
            '.nm-out{display:flex;gap:8px;align-items:stretch}',
            '.nm-cmd::-webkit-scrollbar{display:none}',
            '.nm-cmd{flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;white-space:nowrap;font:13px/20px Consolas,monospace;background:rgba(255,255,255,.04);border:1px solid var(--nm-line);border-radius:10px;padding:9px 12px;cursor:text;user-select:text;-webkit-user-select:text}',
            '.nm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:rgba(255,255,255,.05);color:inherit;border:1px solid var(--nm-line2);border-radius:8px;padding:7px 12px;font-size:.8rem;cursor:pointer;white-space:nowrap;transition:background .12s,border-color .12s}',
            '.nm-btn:hover{background:rgba(255,255,255,.1)}',
            '.nm-icon-btn{padding:7px 9px}',
            '.nm-ico{display:inline-flex}',
            '.nm-btn.primary{background:#4f46e5;border-color:#4f46e5;color:#fff}.nm-btn.primary:hover{background:#6366f1}',
            '.nm-wide{width:100%;padding:9px 12px}',
            '.nm-apply{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
            '#q3gfxModal .donation-modal-content{scrollbar-width:none;-ms-overflow-style:none}',
            '#q3gfxModal .donation-modal-content::-webkit-scrollbar{display:none}',
            '.nm-row{display:flex;gap:8px;align-items:center}',
            '.nm-seg{display:flex;padding:3px;gap:3px;background:var(--nm-field);border:1px solid var(--nm-line);border-radius:9px}',
            '.nm-seg button{flex:1;background:none;border:0;border-radius:6px;color:inherit;padding:6px 8px;font-size:.8rem;cursor:pointer;opacity:.7}',
            '.nm-seg button.on{background:rgba(255,255,255,.12);opacity:1}',
            '.nm-switch{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:.8rem;user-select:none}',
            '.nm-switch-input{position:absolute;opacity:0;pointer-events:none}',
            '.nm-switch-track{position:relative;width:30px;height:18px;border-radius:9px;background:rgba(255,255,255,.18);transition:background .15s;flex:none}',
            '.nm-switch-track::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s}',
            '.nm-switch-input:checked+.nm-switch-track{background:var(--nm-acc)}',
            '.nm-switch-input:checked+.nm-switch-track::after{transform:translateX(12px)}',
            '.nm-switch-input:focus-visible+.nm-switch-track{outline:2px solid var(--nm-acc);outline-offset:2px}',
            '.nm-sv{position:relative;height:140px;border-radius:8px;cursor:crosshair;touch-action:none}',
            '.nm-sv canvas{width:100%;height:100%;display:block;border-radius:8px}',
            '.nm-knob{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.5),0 1px 4px rgba(0,0,0,.5);pointer-events:none}',
            '.nm-hue{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:6px;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);outline:none;margin:0}',
            '.nm-hue::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid rgba(0,0,0,.5);cursor:pointer}',
            '.nm-hue::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid rgba(0,0,0,.5);cursor:pointer}',
            '.nm-swatch{width:34px;height:34px;border-radius:8px;border:1px solid var(--nm-line2);flex:none}',
            '.nm-hex{flex:1;min-width:0;height:34px;background:var(--nm-field);border:1px solid var(--nm-line2);border-radius:8px;color:inherit;font:13px Consolas,monospace;padding:0 10px}',
            '.nm-hex:focus{outline:none;border-color:var(--nm-acc)}',
            '.nm-pal{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}',
            '.nm-pal + .nm-sub + .nm-pal{grid-template-columns:repeat(11,1fr)}',
            '.nm-pal button{aspect-ratio:1;border-radius:6px;border:1px solid rgba(255,255,255,.12);cursor:pointer;padding:0;transition:transform .1s}',
            '.nm-pal button:hover{transform:scale(1.15);border-color:#fff}',
            '.nm-stop{width:30px;height:30px;flex:none;border-radius:8px;border:2px solid rgba(255,255,255,.3);cursor:pointer;padding:0}',
            '.nm-stop:hover{border-color:#fff}',
            '.nm-grad{height:12px;border-radius:6px;flex:1}',
            '.nm-select{background:var(--nm-field);color:inherit;border:1px solid var(--nm-line2);border-radius:8px;padding:6px 8px;font-size:.8rem}',
            '.nm-font{min-width:150px}',
            '.nm-fx-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}',
            '@media (max-width:700px){.nm-fx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
            '.nm-fx{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;background:rgba(255,255,255,.04);border:1px solid var(--nm-line);border-radius:10px;padding:6px 6px 7px;color:inherit;cursor:pointer;transition:background .12s,border-color .12s}',
            '.nm-fx:hover{background:rgba(255,255,255,.09);border-color:var(--nm-line2)}',
            '.nm-fx-demo{flex:none;width:100%;height:24px;border-radius:8px;background:#15171c;display:flex;align-items:center;justify-content:center;font:700 12px Arial Black,Impact,sans-serif;color:#ffd400;text-shadow:2px 2px 0 #000}',
            '.nm-fx-text{display:flex;flex-direction:column;align-items:center;min-width:0;gap:2px}',
            '.nm-fx-title{font-size:.74rem}',
            '.nm-fx-sub{font-size:.64rem;opacity:.5}',
            '.a-none{color:#bbb}',
            '.a-fast{animation:nmFast 2.048s linear infinite}',
            '.a-slow{animation:nmSlow 2.048s linear infinite}',
            '.a-l1{animation:nmL1 1.024s steps(1) infinite}',
            '.a-l2{animation:nmL2 1.024s steps(1) infinite}',
            '@keyframes nmFast{0%,100%{color:rgba(255,212,0,0);text-shadow:none}50%{color:#ffd400;text-shadow:2px 2px 0 #000}}',
            '@keyframes nmSlow{0%,100%{opacity:.3}50%{opacity:1}}',
            '@keyframes nmL1{0%{opacity:1}50%{opacity:0}}',
            '@keyframes nmL2{0%{opacity:0}50%{opacity:1}}',
            '.nm-syms{display:flex;flex-wrap:wrap;gap:5px}',
            '.nm-syms canvas{width:30px;height:30px;background:rgba(255,255,255,.05);border-radius:6px;cursor:pointer}',
            '.nm-syms canvas:hover{background:rgba(255,255,255,.14)}'
        ].join('\n');
        document.head.appendChild(s);
    }

    // ====================
    //   App

    function Q3GFX_Initialize(params) {
        injectStyles();
        var root = document.getElementById(params.containerId);
        root.innerHTML = '';

        var state = {
            font: null, fallback: null, fontFile: 'bigchars', proportional: true, bg: 'dark',
            pick: { h: 0, s: 0.8, v: 1 },
            gradFrom: [1, 0, 0], gradTo: [0, 0.6, 1], gradMode: 'palette', gradShadow: false,
            // Shadow toggle per gradient mode: a hex color tints the shadow anyway, so it is on for hex
            gradShadowByMode: { palette: false, hex: true },
            boxes: [], dragFrom: null, animating: false
        };

        function changed() {
            if (window.ChangeTracker) window.ChangeTracker.markChanges('q3gfx');
        }

        // ---------- icons
        function icon(name) {
            var paths = {
                dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
                eraser: '<path d="M19 20H8.5l-4.2-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4L12 20"/><path d="M18 13.3 10.7 6"/>',
                copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
                swap: '<path d="M7 4 3 8l4 4"/><path d="M3 8h13"/><path d="m17 20 4-4-4-4"/><path d="M21 16H8"/>'
            };
            var span = document.createElement('span');
            span.className = 'nm-ico';
            span.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
            return span;
        }

        function iconButton(name, title, handler, text) {
            var b = el('button', { class: 'nm-btn nm-icon-btn', type: 'button', title: title, 'aria-label': title }, [icon(name), text ? el('span', { text: text }) : null]);
            b.addEventListener('click', handler);
            return b;
        }

        function toggle(label, checked, onChange) {
            var box = el('input', { type: 'checkbox', class: 'nm-switch-input' });
            box.checked = checked;
            box.addEventListener('change', function() { onChange(box.checked); });
            return { label: el('label', { class: 'nm-switch' }, [box, el('span', { class: 'nm-switch-track' }), el('span', { text: label })]), box: box };
        }

        // ---------- toolbar over the preview
        var fontSelect = el('select', { class: 'nm-select nm-font', 'aria-label': T.font }, FONTS.map(function(f) {
            return el('option', { value: f[1], text: f[0] });
        }));
        fontSelect.value = state.fontFile;
        fontSelect.addEventListener('change', function() { setFont(fontSelect.value); changed(); });
        var prop = toggle(T.proportional, true, function(on) { state.proportional = on; render(); });

        var canvas = el('canvas', { class: 'nm-canvas' });
        var bgButtons = Object.keys(BACKGROUNDS).map(function(key) {
            var b = el('button', { class: 'nm-bg' + (key === state.bg ? ' on' : ''), type: 'button', title: T.background, 'aria-label': T.background, style: 'background:' + BACKGROUNDS[key] });
            b.addEventListener('click', function() {
                state.bg = key;
                bgButtons.forEach(function(x) { x.classList.toggle('on', x === b); });
                render();
            });
            return b;
        });

        var toolbar = el('div', { class: 'nm-toolbar' }, [
            el('span', { class: 'nm-label', text: T.font }), fontSelect, prop.label,
            el('div', { class: 'nm-spacer' }),
            el('div', { class: 'nm-bgs' }, bgButtons),
            iconButton('dice', T.randomNick, function() { randomNick(); }),
            iconButton('eraser', T.clear, function() { setValue(stripAllCodes(input.value)); })
        ]);
        var preview = el('div', { class: 'nm-preview' }, [canvas, el('span', { class: 'nm-preview-hint', text: T.dragHint })]);

        // ---------- editor
        var hl = el('div', { class: 'nm-hl', 'aria-hidden': 'true' });
        var input = el('input', { class: 'nm-input', type: 'text', spellcheck: 'false', autocomplete: 'off', 'aria-label': 'Nickname' });
        input.value = params.nickname || '';
        var barFill = el('span');
        var count = el('span', { class: 'nm-count' });
        var meter = el('div', { class: 'nm-meter' }, [count, el('div', { class: 'nm-bar' }, [barFill])]);
        var editor = el('div', { class: 'nm-editor' }, [hl, input, meter]);

        var cmd = el('code', { class: 'nm-cmd' });
        var copyBtn = el('button', { class: 'nm-btn primary nm-icon-btn', type: 'button' }, [icon('copy'), el('span', { text: T.copy })]);
        function copy() {
            var text = cmd.textContent;
            (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(function() {
                var r = document.createRange(); r.selectNodeContents(cmd);
                var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
                document.execCommand('copy');
            }).then(function() {
                copyBtn.lastChild.textContent = T.copied;
                setTimeout(function() { copyBtn.lastChild.textContent = T.copy; }, 1200);
            });
        }
        copyBtn.addEventListener('click', copy);

        // ---------- effects: tiles with a live sample
        function effectTile(code, title, sub, anim) {
            var b = el('button', { class: 'nm-fx', type: 'button', title: title + ' (' + code + ')' }, [
                el('span', { class: 'nm-fx-demo' }, [el('span', { class: anim, text: 'Aa' })]),
                el('span', { class: 'nm-fx-text' }, [el('span', { class: 'nm-fx-title', text: title }), el('span', { class: 'nm-fx-sub', text: sub })])
            ]);
            b.addEventListener('click', function() { applyEffect(code); });
            return b;
        }
        var effectsCard = el('div', { class: 'nm-card' }, [
            el('p', { class: 'nm-title', text: T.effects }),
            el('div', { class: 'nm-fx-grid' }, [
                effectTile('^b', T.fast, T.fastSub, 'a-fast'),
                effectTile('^B', T.slow, T.slowSub, 'a-slow'),
                effectTile('^f', T.layer1, T.layer1Sub, 'a-l1'),
                effectTile('^F', T.layer2, T.layer2Sub, 'a-l2'),
                effectTile('^N', T.stop, T.stopSub, 'a-none')
            ])
        ]);

        // ---------- symbols
        var syms = el('div', { class: 'nm-syms' });
        var symButtons = SYMBOLS.map(function(code) {
            var c = el('canvas', { width: 40, height: 40, title: T.symbols + ' ' + code });
            c.addEventListener('click', function() { insertAtCursor(String.fromCharCode(code)); });
            syms.appendChild(c);
            return { canvas: c, code: code };
        });
        var symbolsCard = el('div', { class: 'nm-card' }, [el('p', { class: 'nm-title', text: T.symbols }), syms]);

        var title = el('h1', { class: 'nm-h1' }, [el('span', { text: 'Q3GFX2' }), document.createTextNode(' ' + T.title)]);
        var main = el('div', { class: 'nm-main' }, [
            el('div', { class: 'nm-head' }, [title, el('p', { class: 'nm-subtitle', text: T.subtitle })]),
            toolbar, preview, editor,
            el('div', { class: 'nm-out' }, [cmd, copyBtn]),
            el('p', { class: 'nm-hint', text: T.hint }),
            effectsCard, symbolsCard
        ]);

        // ---------- side: color picker
        var sv = el('canvas', { width: 240, height: 140 });
        var knob = el('div', { class: 'nm-knob' });
        var svBox = el('div', { class: 'nm-sv' }, [sv, knob]);
        var hue = el('input', { class: 'nm-hue', type: 'range', min: '0', max: '359', step: '1', 'aria-label': 'Hue' });
        var swatch = el('div', { class: 'nm-swatch' });
        var hex = el('input', { class: 'nm-hex', type: 'text', maxlength: '7', spellcheck: 'false', 'aria-label': 'Hex' });
        var applyTextBtn = el('button', { class: 'nm-btn primary', type: 'button', text: T.applyText });
        var applyShadowBtn = el('button', { class: 'nm-btn', type: 'button', text: T.applyShadow });

        function pickRgb() { return hsvToRgb(state.pick.h, state.pick.s, state.pick.v); }

        function drawSV() {
            var c = sv.getContext('2d'), w = sv.width, h = sv.height;
            c.fillStyle = css(hsvToRgb(state.pick.h, 1, 1));
            c.fillRect(0, 0, w, h);
            var g1 = c.createLinearGradient(0, 0, w, 0);
            g1.addColorStop(0, '#fff'); g1.addColorStop(1, 'rgba(255,255,255,0)');
            c.fillStyle = g1; c.fillRect(0, 0, w, h);
            var g2 = c.createLinearGradient(0, 0, 0, h);
            g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, '#000');
            c.fillStyle = g2; c.fillRect(0, 0, w, h);
        }

        function syncPicker(fromHex) {
            var rgb = pickRgb();
            drawSV();
            knob.style.left = (state.pick.s * 100) + '%';
            knob.style.top = ((1 - state.pick.v) * 100) + '%';
            knob.style.background = css(rgb);
            hue.value = Math.round(state.pick.h);
            swatch.style.background = css(rgb);
            if (!fromHex) hex.value = '#' + rgbToHex(rgb);
        }

        function setPick(rgb) {
            var hsv = rgbToHsv(rgb);
            state.pick = { h: hsv[0], s: hsv[1], v: hsv[2] };
            syncPicker();
        }

        function svFromEvent(e) {
            var r = svBox.getBoundingClientRect();
            state.pick.s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
            state.pick.v = 1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
            syncPicker();
        }
        svBox.addEventListener('pointerdown', function(e) { svBox.setPointerCapture(e.pointerId); svFromEvent(e); });
        svBox.addEventListener('pointermove', function(e) { if (e.buttons) svFromEvent(e); });
        hue.addEventListener('input', function() { state.pick.h = +hue.value; syncPicker(); });
        hex.addEventListener('input', function() {
            var v = hex.value.replace('#', '');
            if (/^[0-9a-fA-F]{3}$/.test(v)) v = v.replace(/./g, '$&$&');
            if (isHex6(v)) {
                var hsv = rgbToHsv(hexToRgb(v));
                state.pick = { h: hsv[0], s: hsv[1], v: hsv[2] };
                syncPicker(true);
            }
        });
        hex.addEventListener('keydown', function(e) { if (e.key === 'Enter') applyTextBtn.click(); });

        applyTextBtn.addEventListener('click', function() { applyTextColor({ hex: rgbToHex(pickRgb()), code: null }); });
        applyShadowBtn.addEventListener('click', function() { applyShadow(rgbToHex(pickRgb())); });
        var randomColorBtn = iconButton('dice', T.randomColor, function() {
            setPick(hsvToRgb(Math.random() * 360, 0.6 + Math.random() * 0.4, 0.75 + Math.random() * 0.25));
        });

        var pickerCard = el('div', { class: 'nm-card' }, [
            el('p', { class: 'nm-title', text: T.color }),
            svBox, hue,
            el('div', { class: 'nm-row' }, [swatch, hex, randomColorBtn]),
            el('div', { class: 'nm-apply' }, [applyTextBtn, applyShadowBtn])
        ]);

        // ---------- side: palette
        function paletteGroup(chars) {
            var g = el('div', { class: 'nm-pal' });
            chars.split('').forEach(function(ch) {
                var c = codeColor(ch);
                var b = el('button', { type: 'button', title: '^' + ch, 'aria-label': '^' + ch, style: 'background:' + css(c) });
                b.addEventListener('click', function() { applyTextColor({ hex: rgbToHex(c), code: ch }); });
                g.appendChild(b);
            });
            return g;
        }
        var paletteCard = el('div', { class: 'nm-card' }, [
            el('p', { class: 'nm-title', text: T.palette }),
            paletteGroup('0123456789'),
            el('p', { class: 'nm-sub', text: T.paletteOsp }),
            paletteGroup(PALETTE_LETTERS)
        ]);

        // ---------- side: gradient
        var stopFrom = el('button', { class: 'nm-stop', type: 'button', title: T.stopHint });
        var stopTo = el('button', { class: 'nm-stop', type: 'button', title: T.stopHint });
        var gradBar = el('div', { class: 'nm-grad' });
        var modePal = el('button', { type: 'button', class: 'on', text: T.byPalette });
        var modeHex = el('button', { type: 'button', text: T.byHex });
        var gradBtn = el('button', { class: 'nm-btn primary nm-wide', type: 'button', text: T.applyGradient });

        function syncGradient() {
            stopFrom.style.background = css(state.gradFrom);
            stopTo.style.background = css(state.gradTo);
            var stops = [];
            for (var i = 0; i <= 8; i++) stops.push(css(lerp(state.gradFrom, state.gradTo, i / 8)));
            gradBar.style.background = 'linear-gradient(to right,' + stops.join(',') + ')';
            modePal.classList.toggle('on', state.gradMode === 'palette');
            modeHex.classList.toggle('on', state.gradMode === 'hex');
        }
        stopFrom.addEventListener('click', function() { state.gradFrom = pickRgb(); syncGradient(); });
        stopTo.addEventListener('click', function() { state.gradTo = pickRgb(); syncGradient(); });
        function setGradMode(mode) {
            state.gradMode = mode;
            state.gradShadow = gradShadow.box.checked = state.gradShadowByMode[mode];
            syncGradient();
        }
        modePal.addEventListener('click', function() { setGradMode('palette'); });
        modeHex.addEventListener('click', function() { setGradMode('hex'); });
        var gradShadow = toggle(T.gradShadow, false, function(on) {
            state.gradShadow = state.gradShadowByMode[state.gradMode] = on;
            syncGradient();
        });
        gradBtn.addEventListener('click', applyGradient);

        var gradientCard = el('div', { class: 'nm-card' }, [
            el('p', { class: 'nm-title', text: T.gradient }),
            el('div', { class: 'nm-row' }, [
                stopFrom, gradBar, stopTo,
                iconButton('swap', T.swap, function() {
                    var t = state.gradFrom; state.gradFrom = state.gradTo; state.gradTo = t; syncGradient();
                })
            ]),
            el('div', { class: 'nm-seg', style: 'margin-top:10px' }, [modePal, modeHex]),
            el('div', { style: 'margin-top:10px' }, [gradShadow.label]),
            gradBtn
        ]);

        var side = el('div', { class: 'nm-side' }, [pickerCard, paletteCard, gradientCard]);
        root.appendChild(el('div', { class: 'nm' }, [main, side]));

        // ====================
        //   Editing

        function selection() {
            return { s: input.selectionStart, e: input.selectionEnd };
        }

        function setValue(v, selStart, selEnd) {
            input.value = v;
            if (selStart !== undefined) {
                input.focus();
                input.setSelectionRange(selStart, selEnd === undefined ? selStart : selEnd);
            }
            update();
            changed();
        }

        function insertAtCursor(text) {
            var s = selection(), v = input.value;
            setValue(v.slice(0, s.s) + text + v.slice(s.e), s.s + text.length);
        }

        // Runs fn(letters, selectedIndices, items) on the model of the nick, writes it back
        // and selects the edited letters. Returns false when nothing is selected.
        function editSelection(fn) {
            var s = selection(), v = input.value;
            if (s.s === s.e) return false;
            var items = buildModel(v), letters = items.filter(function(it) { return !it.fx; });
            var sel = lettersIn(items, s.s, s.e);
            if (!sel.length) return false;
            fn(letters, sel, items);
            var r = serialize(items), last = sel[sel.length - 1];
            setValue(r.text, r.pre[sel[0]], r.pos[last] + 1);
            return true;
        }

        function applyTextColor(color) {
            var ok = editSelection(function(letters, sel) {
                sel.forEach(function(k) { letters[k].color = color; });
            });
            if (!ok) insertAtCursor(color.code ? '^' + color.code : '^x' + color.hex + '^n');
        }

        function applyShadow(hex6) {
            var ok = editSelection(function(letters, sel) {
                sel.forEach(function(k) { letters[k].shadow = hex6; });
            });
            if (!ok) insertAtCursor('^x' + hex6);
        }

        function applyEffect(code) {
            if (code === '^N') return insertAtCursor(code);
            var ok = editSelection(function(letters, sel, items) {
                var first = items.indexOf(letters[sel[0]]);
                items.splice(first, 0, { fx: code });
                var last = items.indexOf(letters[sel[sel.length - 1]]);
                if (sel[sel.length - 1] < letters.length - 1) items.splice(last + 1, 0, { fx: '^N' });
            });
            if (!ok) insertAtCursor(code);
        }

        // Interpolates in HSV so the middle of a gradient stays saturated
        function lerp(a, b, t) {
            var ha = rgbToHsv(a), hb = rgbToHsv(b), dh = hb[0] - ha[0];
            if (ha[1] < 0.05) ha[0] = hb[0];
            if (hb[1] < 0.05) { hb[0] = ha[0]; dh = 0; }
            dh = hb[0] - ha[0];
            if (dh > 180) dh -= 360;
            if (dh < -180) dh += 360;
            return hsvToRgb((ha[0] + dh * t + 360) % 360, ha[1] + (hb[1] - ha[1]) * t, ha[2] + (hb[2] - ha[2]) * t);
        }

        // Saturated colors are matched by hue (the letter palette is dim in the game,
        // so RGB distance would drift to greys); greys and whites by RGB distance
        function nearestPaletteCode(c) {
            var best = '7', bestD = 1e9, hsv = rgbToHsv(c), byHue = hsv[1] > 0.3 && hsv[2] > 0.15;
            ('123456789' + PALETTE_LETTERS).split('').forEach(function(ch) {
                var p = codeColor(ch), d;
                if (byHue) {
                    var ph = rgbToHsv(p);
                    if (ph[1] < 0.3) return;
                    d = Math.abs(ph[0] - hsv[0]);
                    d = Math.min(d, 360 - d);
                } else {
                    d = Math.pow(p[0] - c[0], 2) + Math.pow(p[1] - c[1], 2) + Math.pow(p[2] - c[2], 2);
                }
                if (d < bestD) { bestD = d; best = ch; }
            });
            return '^' + best;
        }

        // Gradient over the selection (or the whole nick)
        function applyGradient() {
            if (input.selectionStart === input.selectionEnd) input.setSelectionRange(0, input.value.length);
            editSelection(function(letters, sel) {
                var visible = sel.filter(function(k) { return letters[k].ch !== ' '; });
                visible.forEach(function(k, i) {
                    var c = lerp(state.gradFrom, state.gradTo, visible.length > 1 ? i / (visible.length - 1) : 0);
                    var color = state.gradMode === 'hex'
                        ? { hex: rgbToHex(c), code: null }
                        : { hex: rgbToHex(codeColor(nearestPaletteCode(c).substr(1))), code: nearestPaletteCode(c).substr(1) };
                    letters[k].color = color;
                    if (state.gradShadow) letters[k].shadow = color.hex;
                });
            });
        }

        function randomNick() {
            var current = stripAllCodes(input.value), plain;
            do {
                plain = NAME_HEADS[Math.floor(Math.random() * NAME_HEADS.length)] + NAME_TAILS[Math.floor(Math.random() * NAME_TAILS.length)];
            } while (plain === current);
            var codes = '123456789' + PALETTE_LETTERS;
            var segments = Math.max(1, Math.min(plain.length, Math.floor((MAX_LEN - plain.length) / 2)));
            var cuts = [0], pos = [];
            for (var i = 1; i < plain.length; i++) pos.push(i);
            for (var c = 1; c < segments && pos.length; c++) cuts.push(pos.splice(Math.floor(Math.random() * pos.length), 1)[0]);
            cuts.sort(function(a, b) { return a - b; });
            var out = '', last = '';
            cuts.forEach(function(start, j) {
                var code;
                do { code = codes[Math.floor(Math.random() * codes.length)]; } while (code === last);
                last = code;
                out += '^' + code + plain.substring(start, j + 1 < cuts.length ? cuts[j + 1] : plain.length);
            });
            setValue(out, out.length);
        }

        // ====================
        //   View

        function renderHighlight() {
            var v = input.value, s = input.selectionStart, e = input.selectionEnd, html = '';
            var colors = {};
            parseNick(v, 0).forEach(function(g) { colors[g.index] = g.color; });
            tokenize(v).forEach(function(t) {
                var text = t.text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
                var cls = t.code ? 'c' : '';
                var style = (!t.code && colors[t.at]) ? ' style="color:' + css(colors[t.at]) + '"' : '';
                var selected = document.activeElement !== input && s !== e && t.at >= s && t.at < e;
                html += '<span class="' + cls + (selected ? ' sel' : '') + '"' + style + '>' + (text.charCodeAt(0) < 32 ? '·' : text) + '</span>';
            });
            hl.innerHTML = html;
            hl.scrollLeft = input.scrollLeft;
        }

        function update() {
            var v = input.value;
            var len = v.length;
            count.textContent = len + ' / ' + MAX_LEN;
            barFill.style.width = Math.min(100, len / MAX_LEN * 100) + '%';
            meter.classList.toggle('bad', len > MAX_LEN);
            meter.title = len > MAX_LEN ? T.tooLong : '';
            editor.classList.toggle('bad', len > MAX_LEN || /[%\\;"]/.test(v));
            cmd.textContent = '\\name "' + v.replace(/[\u0080-￿]/g, '.') + '"';
            renderHighlight();
            render();
            if (hasAnimation(v) && !state.animating) {
                state.animating = true;
                requestAnimationFrame(tick);
            }
        }

        function tick() {
            if (!hasAnimation(input.value) || !root.isConnected) { state.animating = false; return; }
            render();
            requestAnimationFrame(tick);
        }

        function render() {
            var dpr = window.devicePixelRatio || 1;
            var w = canvas.clientWidth || 600, h = canvas.clientHeight || 170;
            if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
            }
            var ctx = canvas.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.fillStyle = BACKGROUNDS[state.bg];
            ctx.fillRect(0, 0, w, h);
            state.boxes = [];
            var font = state.font;
            if (!font) return;

            var glyphs = parseNick(input.value, performance.now());
            var size = 56;
            var measure = function(sz) {
                return glyphs.reduce(function(sum, g) { return sum + advanceOf(fontFor(g.ch), g.ch.charCodeAt(0) & 255, sz, state.proportional); }, 0);
            };
            var total = measure(size);
            if (total > w * 0.92) { size = size * w * 0.92 / total; total = measure(size); }
            var x = (w - total) / 2, y = (h - size) / 2, off = Math.max(1, size / 10);
            var selS = input.selectionStart, selE = input.selectionEnd;

            // Shadow pass, then text pass (like the game)
            [0, 1].forEach(function(pass) {
                var ax = x;
                glyphs.forEach(function(g) {
                    var code = g.ch.charCodeAt(0) & 255, f = fontFor(g.ch), m = f.metrics[code];
                    var adv = advanceOf(f, code, size, state.proportional);
                    if (m && g.ch !== ' ') {
                        var gw = state.proportional ? m.width * size : size;
                        var tc = state.proportional ? m.prop : m.mono;
                        if (pass === 0) drawGlyph(ctx, f.image, tc, ax + off, y + off, gw, size, g.shadow, g.alpha);
                        else drawGlyph(ctx, f.image, tc, ax, y, gw, size, g.color, g.alpha);
                    }
                    if (pass === 1) {
                        state.boxes.push({ x0: ax, x1: ax + adv, index: g.index });
                        if (selS !== selE && g.index >= selS && g.index < selE) {
                            ctx.fillStyle = 'rgba(99,102,241,0.9)';
                            ctx.fillRect(ax, y + size + 6, Math.max(2, adv - 1), 3);
                        }
                    }
                    ax += adv;
                });
            });

            // Cursor of the field, when it has no selection
            if (selS === selE && document.activeElement === input) {
                var cx = x + total;
                for (var i = 0; i < state.boxes.length; i++) {
                    if (state.boxes[i].index >= selS) { cx = state.boxes[i].x0; break; }
                }
                ctx.fillStyle = 'rgba(129,140,248,0.95)';
                ctx.fillRect(Math.round(cx) - 1, y - 4, 2, size + 8);
            }
        }

        function fontFor(ch) {
            var code = ch.charCodeAt(0) & 255;
            return (hasGlyph(state.font, code) || !state.fallback) ? state.font : state.fallback;
        }

        function drawSymbols() {
            symButtons.forEach(function(b) {
                var c = b.canvas.getContext('2d'), f = hasGlyph(state.font, b.code) ? state.font : state.fallback;
                c.clearRect(0, 0, 40, 40);
                if (!f || !hasGlyph(f, b.code)) return;
                drawGlyph(c, f.image, f.metrics[b.code].mono, 4, 4, 32, 32, [1, 1, 1], 1);
            });
        }

        function setFont(file) {
            state.fontFile = file;
            loadFont(file).then(function(font) {
                if (state.fontFile !== file) return;
                state.font = font;
                drawSymbols();
                render();
            }).catch(function() {});
        }

        // Canvas selection: drag over letters to select them in the field
        function boxIndexAt(clientX) {
            var r = canvas.getBoundingClientRect(), x = clientX - r.left, boxes = state.boxes, best = 0;
            for (var i = 0; i < boxes.length; i++) if (x >= boxes[i].x0) best = i;
            return best;
        }
        // Source position of the gap nearest to clientX: right before a letter (after its codes)
        function caretAt(clientX) {
            var r = canvas.getBoundingClientRect(), x = clientX - r.left, boxes = state.boxes;
            for (var i = 0; i < boxes.length; i++) {
                if (x < (boxes[i].x0 + boxes[i].x1) / 2) return boxes[i].index;
            }
            return input.value.length;
        }
        // A click puts the cursor between letters, a drag selects them
        canvas.addEventListener('pointerdown', function(e) {
            if (!state.boxes.length) return;
            canvas.setPointerCapture(e.pointerId);
            state.pressX = e.clientX;
            state.dragFrom = null;
            e.preventDefault();
        });
        canvas.addEventListener('pointermove', function(e) {
            if (state.pressX === null || state.pressX === undefined) return;
            if (state.dragFrom === null) {
                if (Math.abs(e.clientX - state.pressX) < 4) return;
                state.dragFrom = boxIndexAt(state.pressX);
            }
            selectBoxes(state.dragFrom, boxIndexAt(e.clientX));
        });
        canvas.addEventListener('pointerup', function(e) {
            if (state.pressX !== null && state.pressX !== undefined && state.dragFrom === null) {
                var pos = caretAt(e.clientX);
                input.focus();
                input.setSelectionRange(pos, pos);
                renderHighlight();
                render();
            }
            state.pressX = null;
            state.dragFrom = null;
        });
        function selectBoxes(a, b) {
            var lo = Math.min(a, b), hi = Math.max(a, b), boxes = state.boxes;
            var start = boxes[lo].index;
            var end = boxes[hi].index + (input.value[boxes[hi].index] === '^' ? 2 : 1);
            // Pull color codes right before the first letter into the selection
            while (start >= 2 && input.value[start - 2] === '^' && isPaletteChar(input.value[start - 1])) start -= 2;
            input.setSelectionRange(start, end);
            renderHighlight();
            render();
        }

        // ====================
        //   Wiring

        input.addEventListener('input', function() { update(); changed(); });
        ['select', 'keyup', 'mouseup', 'focus', 'blur'].forEach(function(ev) {
            input.addEventListener(ev, function() { renderHighlight(); render(); });
        });
        input.addEventListener('scroll', function() { hl.scrollLeft = input.scrollLeft; });
        document.addEventListener('selectionchange', function() {
            if (document.activeElement === input) { hl.scrollLeft = input.scrollLeft; render(); }
        });
        window.addEventListener('resize', render);

        setPick([1, 0.2, 0.2]);
        syncGradient();
        update();
        loadFont(FALLBACK_FONT).then(function(f) {
            state.fallback = f;
            if (!state.font && state.fontFile === FALLBACK_FONT) state.font = f;
            drawSymbols();
            render();
        }).catch(function() {});
        setFont(state.fontFile);

        return { render: render, input: input };
    }

    window.Q3GFX_Initialize = Q3GFX_Initialize;
})();
