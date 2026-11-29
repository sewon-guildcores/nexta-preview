/* NEXTA meishi maker: layout, preview SVG and print PDF generator.
   Works in the browser (window.NextaMeishi) and in node (module.exports).
   All layout numbers are millimetres taken from the approved SVG (97 x 61 mm, 3 mm bleed). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NextaMeishi = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var W = 97, H = 61, BLEED = 3;
  var SAFE_RIGHT = W - BLEED - 3; // text must stay 3 mm inside the trim edge
  var K = 72 / 25.4; // mm to pt

  var LOGO = 'M9660 5718 c-474 -434 -1271 -1213 -1594 -1558 -740 -788 -1101 -1258 -2169 -2825 -83 -121 -234 -341 -336 -490 -360 -526 -572 -838 -569 -840 8 -8 439 380 758 683 262 248 806 789 993 987 385 407 676 752 1034 1230 317 423 495 677 1485 2115 300 436 580 851 576 855 -1 1 -82 -69 -178 -157z M5900 4525 c0 -2 78 -122 174 -267 160 -243 421 -641 659 -1009 54 -83 101 -149 104 -146 2 3 107 146 233 319 189 259 226 316 218 331 -5 10 -122 189 -260 398 l-250 379 -439 0 c-242 0 -439 -2 -439 -5z M12895 4113 c-120 -275 -248 -562 -615 -1383 -43 -96 -167 -373 -275 -615 -158 -352 -281 -629 -352 -793 -4 -10 82 -12 428 -10 l434 3 136 323 c75 178 141 328 146 333 5 5 267 8 643 7 l634 -3 140 -333 140 -332 438 0 c300 0 438 3 438 11 0 5 -29 76 -64 157 -488 1124 -640 1476 -1031 2387 l-240 560 -430 3 -431 2 -139 -317z m710 -943 c138 -323 245 -584 245 -595 0 -3 -180 -5 -400 -5 -241 0 -400 4 -400 9 0 5 54 137 121 293 287 673 278 653 284 646 2 -2 70 -158 150 -348z M24 4406 c-19 -14 -19 -44 -23 -1549 l-3 -1534 32 -7 c18 -3 171 -6 341 -6 307 0 308 0 323 22 14 20 16 123 16 915 0 491 3 893 8 893 4 0 63 -78 132 -172 69 -95 157 -215 196 -268 39 -52 252 -345 474 -650 222 -305 434 -597 472 -647 l68 -93 359 0 359 0 6 23 c3 12 9 712 12 1555 l7 1532 -356 0 c-196 0 -358 -3 -360 -7 -3 -5 -8 -428 -12 -940 -4 -513 -10 -933 -14 -932 -3 0 -87 113 -186 251 -99 138 -255 355 -346 482 -323 450 -626 873 -725 1008 l-99 138 -331 0 c-269 0 -334 -3 -350 -14z M3280 2865 l0 -1555 1185 0 1185 0 0 300 0 300 -785 0 -785 0 0 325 0 325 680 0 680 0 -2 308 -3 307 -677 3 -678 2 0 325 0 325 795 0 795 0 0 295 0 295 -1195 0 -1195 0 0 -1555z M9170 4105 l0 -315 488 -2 487 -3 3 -1238 2 -1237 433 2 432 3 3 1235 3 1235 520 3 519 2 0 315 0 315 -1445 0 -1445 0 0 -315z M7990 2592 c-52 -70 -159 -214 -236 -320 l-142 -193 91 -142 c50 -78 153 -239 230 -357 77 -118 158 -245 181 -282 l41 -67 448 -1 447 0 -48 78 c-87 138 -422 661 -587 917 -295 457 -320 495 -325 495 -3 0 -48 -58 -100 -128z';
  var ICON_TEL = 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z';
  var ICON_MAIL = 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 8.2L4.3 7H4v1.5l8 6.4 8-6.4V7h-.3z';
  var ICON_SCALE = 0.07917;

  var RGB = { navy: '#142e38', gray: '#526c76', line: '#b9c4c8', white: '#ffffff' };
  var CMYK = {
    navy: [0.85, 0.60, 0.50, 0.60],
    gray: [0.65, 0.40, 0.40, 0.25],
    line: [0.30, 0.18, 0.18, 0],
    white: [0, 0, 0, 0]
  };

  var LOGO_FRONT = { tx: 13.776, ty: 25.426, s: 0.013098 };
  var LOGO_BACK = { tx: 32.542, ty: 21.839, s: 0.020956 };
  var DIVIDER = { x: 37.75, y1: 15, y2: 46, w: 0.12 };
  var TAG = 'CREATE & ENTERTAINMENT';
  var COMPANY = 'NEXTA株式会社';

  var DEFAULTS = {
    role: '代表取締役', sei: '山田', mei: '太郎', roman: 'TARO YAMADA',
    addr1: '〒106-0032 東京都港区六本木2丁目1番19号', addr2: 'S-Building 3階',
    tel: '090-0000-0000', mail: 'name@nexta.ltd'
  };

  function frontLines(v) {
    return [
      { field: null, parts: [TAG], x: 23.75, y: 35.35, size: 1.341, weight: 700, ls: 0.08, color: 'navy', anchor: 'middle' },
      { field: 'role', parts: [v.role], x: 41.75, y: 15.36, size: 2.117, weight: 500, ls: 0.04, color: 'navy' },
      { field: 'name', parts: [v.sei, v.mei], gap: 1.5, x: 41.75, y: 21.78, size: 4.233, weight: 700, ls: 0.17, color: 'navy' },
      { field: 'roman', parts: [v.roman], x: 41.75, y: 26.63, size: 2.117, weight: 500, ls: 0.1, color: 'gray' },
      { field: null, parts: [COMPANY], x: 41.75, y: 33.46, size: 2.328, weight: 700, ls: 0.05, color: 'navy' },
      { field: 'addr1', parts: [v.addr1], x: 41.75, y: 36.85, size: 2.117, weight: 500, ls: 0, color: 'navy' },
      { field: 'addr2', parts: [v.addr2], x: 41.75, y: 40.24, size: 2.117, weight: 500, ls: 0, color: 'navy' },
      { field: 'tel', parts: [v.tel], x: 44.75, y: 43.63, size: 2.117, weight: 500, ls: 0, color: 'navy', icon: ICON_TEL, iconX: 41.75, iconY: 41.94 },
      { field: 'mail', parts: [v.mail], x: 44.75, y: 47.02, size: 2.117, weight: 500, ls: 0, color: 'navy', icon: ICON_MAIL, iconX: 41.75, iconY: 45.33 }
    ];
  }
  function backLines() {
    return [
      { field: null, parts: [TAG], x: 48.5, y: 38.50, size: 2.117, weight: 700, ls: 0.17, color: 'white', anchor: 'middle' }
    ];
  }

  function clean(v) {
    var o = {};
    Object.keys(DEFAULTS).forEach(function (k) {
      o[k] = String(v && v[k] != null ? v[k] : '').replace(/\s+/g, ' ').trim();
    });
    o.roman = o.roman.toUpperCase();
    return o;
  }

  // Latin letters and digits go to Manrope, everything Manrope lacks goes to Zen Kaku Gothic New.
  function segment(text, m, z) {
    var runs = [], missing = [];
    Array.from(text).forEach(function (ch) {
      var cp = ch.codePointAt(0);
      var f = m.set.has(cp) ? m : z;
      if (f === z && !z.set.has(cp)) missing.push(ch);
      var last = runs[runs.length - 1];
      if (last && last.f === f) { last.text += ch; last.n += 1; }
      else runs.push({ f: f, text: ch, n: 1 });
    });
    return { runs: runs, missing: missing };
  }

  // Returns positioned runs (mm) and the right edge of the line.
  function layoutLine(line, fonts) {
    var m = fonts['m' + line.weight], z = fonts['z' + line.weight];
    var sizePt = line.size * K;
    var runs = [], missing = [], x = 0, first = true;
    line.parts.forEach(function (part) {
      if (!part) return;
      if (!first && line.gap) x += line.gap;
      first = false;
      var seg = segment(part, m, z);
      missing = missing.concat(seg.missing);
      seg.runs.forEach(function (r) {
        var w = r.f.font.widthOfTextAtSize(r.text, sizePt) / K + r.n * line.ls;
        runs.push({ font: r.f.font, text: r.text, dx: x });
        x += w;
      });
    });
    var x0 = line.anchor === 'middle' ? line.x - x / 2 : line.x;
    return { runs: runs, x0: x0, width: x, right: x0 + x - (runs.length ? line.ls : 0), missing: missing };
  }

  // fontkit writes the subset glyf table with 2-byte offsets but copies odd-length glyphs as they are,
  // which drops glyphs (seen with Zen Kaku Gothic New). Pad every glyph to an even length.
  function fixSubsetter(font) {
    var sub = font.embedder && font.embedder.subset;
    var proto = sub && Object.getPrototypeOf(sub);
    if (!proto || typeof proto._addGlyph !== 'function' || proto._nextaPadded) return;
    var orig = proto._addGlyph;
    proto._addGlyph = function (gid) {
      var index = orig.call(this, gid);
      var buf = this.glyf[index];
      if (buf && buf.length % 2 === 1) {
        var B = buf.constructor, padded;
        if (typeof B.concat === 'function' && typeof B.alloc === 'function') padded = B.concat([buf, B.alloc(1)]);
        else { padded = new Uint8Array(buf.length + 1); padded.set(buf); }
        this.glyf[index] = padded;
        this.offset += 1;
        // glyphs added after this one in the same call were placed before the pad byte was known
        for (var i = index + 1; i < this.loca.offsets.length; i++) this.loca.offsets[i] += 1;
      }
      return index;
    };
    proto._nextaPadded = true;
  }

  function loadFonts(PDFLib, fontkit, bytes, doc) {
    doc.registerFontkit(fontkit);
    var out = {};
    return ['m500', 'm700', 'z500', 'z700'].reduce(function (p, key) {
      return p.then(function () {
        return doc.embedFont(bytes[key], { subset: true, features: { liga: false } });
      }).then(function (font) {
        fixSubsetter(font);
        out[key] = { font: font, set: new Set(font.getCharacterSet()) };
      });
    }, Promise.resolve()).then(function () { return out; });
  }

  // Measuring context used by the page for warnings.
  function createMeasurer(PDFLib, fontkit, bytes) {
    return PDFLib.PDFDocument.create().then(function (doc) {
      return loadFonts(PDFLib, fontkit, bytes, doc);
    });
  }

  // { field: message } for lines that pass the safe area or use characters the fonts lack.
  function check(values, fonts) {
    var v = clean(values), out = {};
    frontLines(v).forEach(function (line) {
      if (!line.field) return;
      var l = layoutLine(line, fonts);
      if (l.missing.length) {
        out[line.field] = '印刷用フォントにない文字があります：' + Array.from(new Set(l.missing)).join(' ');
      } else if (l.right > SAFE_RIGHT + 0.005) {
        out[line.field] = '文字が右端の安全ライン（仕上がりから3mm内側）を ' + (Math.ceil((l.right - SAFE_RIGHT) * 10) / 10).toFixed(1) + 'mm はみ出しています。短くしてください。';
      }
    });
    return out;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function svgLogo(p, fill) {
    return '<g transform="translate(' + p.tx + ',' + p.ty + ') scale(' + p.s + ')"><g transform="translate(0,588) scale(0.1,-0.1)" fill="' + fill + '"><path d="' + LOGO + '"/></g></g>';
  }
  function svgText(line, family) {
    var body = '', first = true;
    line.parts.forEach(function (part) {
      if (!part) return;
      body += first ? esc(part) : '<tspan dx="' + (line.gap || 0) + '">' + esc(part) + '</tspan>';
      first = false;
    });
    if (!body) return '';
    return '<text x="' + line.x + '" y="' + line.y + '"' + (line.anchor ? ' text-anchor="middle"' : '') +
      ' font-family="' + family + '" font-size="' + line.size + '" font-weight="' + line.weight + '"' +
      ' letter-spacing="' + line.ls + '" fill="' + RGB[line.color] + '">' + body + '</text>';
  }

  // Preview SVG. The trim line is drawn only here, never in the PDF.
  function buildSvg(side, values, opts) {
    var v = clean(values), o = opts || {};
    var family = o.fontFamily || "Manrope, 'Zen Kaku Gothic New', sans-serif";
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (side === 'front' ? '名刺 表面' : '名刺 裏面') + '">';
    if (side === 'front') {
      s += '<rect width="' + W + '" height="' + H + '" fill="#ffffff"/>' + svgLogo(LOGO_FRONT, RGB.navy);
      s += '<line x1="' + DIVIDER.x + '" y1="' + DIVIDER.y1 + '" x2="' + DIVIDER.x + '" y2="' + DIVIDER.y2 + '" stroke="' + RGB.line + '" stroke-width="' + DIVIDER.w + '"/>';
      frontLines(v).forEach(function (line) {
        var t = svgText(line, family);
        if (t && line.icon) s += '<path d="' + line.icon + '" fill="' + RGB.navy + '" transform="translate(' + line.iconX + ',' + line.iconY + ') scale(' + ICON_SCALE + ')"/>';
        s += t;
      });
    } else {
      s += '<rect width="' + W + '" height="' + H + '" fill="' + RGB.navy + '"/>' + svgLogo(LOGO_BACK, RGB.white);
      backLines().forEach(function (line) { s += svgText(line, family); });
    }
    if (o.trim) {
      s += '<rect x="' + BLEED + '" y="' + BLEED + '" width="' + (W - 2 * BLEED) + '" height="' + (H - 2 * BLEED) + '" fill="none" stroke="' +
        (side === 'front' ? '#142e38' : '#ffffff') + '" stroke-opacity="0.35" stroke-width="0.12" stroke-dasharray="0.8 0.6"/>';
    }
    return s + '</svg>';
  }

  function fileName(values) {
    var v = clean(values);
    return '名刺_' + (v.sei + v.mei).replace(/[\\/:*?"<>|\s]/g, '') + '_入稿用_97x61mm_CMYK.pdf';
  }

  // 2-page print PDF: 97 x 61 mm, TrimBox 3 mm inset, CMYK fills, subset fonts.
  function generatePdf(PDFLib, fontkit, bytes, values) {
    var v = clean(values);
    var ink = function (name) { var c = CMYK[name]; return PDFLib.cmyk(c[0], c[1], c[2], c[3]); };
    var doc, fonts;

    function newPage() {
      var page = doc.addPage([W * K, H * K]);
      page.setBleedBox(0, 0, W * K, H * K);
      page.setTrimBox(BLEED * K, BLEED * K, (W - 2 * BLEED) * K, (H - 2 * BLEED) * K);
      return page;
    }
    function drawLogo(page, p, color) {
      // The logo path is y-up; drawSvgPath flips y, so flip once more around it.
      var a = 0.1 * p.s * K;
      page.pushOperators(
        PDFLib.pushGraphicsState(),
        PDFLib.concatTransformationMatrix(a, 0, 0, -a, p.tx * K, (H - (p.ty + 588 * p.s)) * K)
      );
      page.drawSvgPath(LOGO, { x: 0, y: 0, scale: 1, color: color, borderWidth: 0 });
      page.pushOperators(PDFLib.popGraphicsState());
    }
    function drawLine(page, line) {
      var l = layoutLine(line, fonts);
      if (!l.runs.length) return;
      if (line.icon) {
        page.drawSvgPath(line.icon, { x: line.iconX * K, y: (H - line.iconY) * K, scale: ICON_SCALE * K, color: ink('navy'), borderWidth: 0 });
      }
      page.pushOperators(PDFLib.setCharacterSpacing(line.ls * K));
      l.runs.forEach(function (r) {
        page.drawText(r.text, { x: (l.x0 + r.dx) * K, y: (H - line.y) * K, size: line.size * K, font: r.font, color: ink(line.color) });
      });
      page.pushOperators(PDFLib.setCharacterSpacing(0));
    }

    return PDFLib.PDFDocument.create().then(function (d) {
      doc = d;
      return loadFonts(PDFLib, fontkit, bytes, doc);
    }).then(function (f) {
      fonts = f;
      doc.setTitle('NEXTA 名刺 ' + v.sei + v.mei);
      doc.setCreator('NEXTA 名刺メーカー');

      var front = newPage();
      drawLogo(front, LOGO_FRONT, ink('navy'));
      front.drawLine({
        start: { x: DIVIDER.x * K, y: (H - DIVIDER.y1) * K }, end: { x: DIVIDER.x * K, y: (H - DIVIDER.y2) * K },
        thickness: DIVIDER.w * K, color: ink('line')
      });
      frontLines(v).forEach(function (line) { drawLine(front, line); });

      var back = newPage();
      back.drawRectangle({ x: 0, y: 0, width: W * K, height: H * K, color: ink('navy'), borderWidth: 0 });
      drawLogo(back, LOGO_BACK, ink('white'));
      backLines().forEach(function (line) { drawLine(back, line); });

      return doc.save();
    });
  }

  return {
    DEFAULTS: DEFAULTS, SAFE_RIGHT: SAFE_RIGHT,
    clean: clean, check: check, buildSvg: buildSvg, fileName: fileName,
    createMeasurer: createMeasurer, generatePdf: generatePdf
  };
});
