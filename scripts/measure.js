/* max-design in-page measurements.
 *
 * Measures a rendered page instead of judging it by eye: text contrast from
 * computed colors, tap target sizes, horizontal overflow and its cause, clipped
 * text, text cut off by the screen edge, text that overlaps other text, columns
 * too narrow for their words, content hidden under a fixed bar, text sizes,
 * typefaces named but never loaded, links that go nowhere, phone links that dial
 * a different number from the one shown, labels that spill out of their button,
 * pinned bars that cannot pin, drawings cut down to a sliver,
 * missing labels and alt text, zoom blocking, motion without a reduced-motion
 * rule, placeholder content, and a few counts that hint at a generated look.
 *
 * Use it one of two ways:
 *   1. scripts/render_check.py injects it into a local HTML file and prints
 *      the findings (preferred).
 *   2. With a browser tool, paste this whole file into the page's JavaScript
 *      console or eval; it returns the report object, and
 *      JSON.stringify(window.__maxDesignReport) gives it as text.
 *
 * Severity: P0 = breaks use, P1 = fails a gate, P2 = polish.
 */
(function () {
  function measure() {
    var W = window.innerWidth, H = window.innerHeight;
    var flags = [], info = {};
    function flag(sev, check, detail) { flags.push({ sev: sev, check: check, detail: detail }); }
    // Entrance animations and transitions are measured in their end state: a panel caught in
    // the first frame of its fade-in would read as invisible text. Endless animations cannot
    // be finished and stay running; animations tied to scroll keep their place.
    function settle() {
      if (!document.getAnimations) return;
      document.getAnimations().forEach(function (a) {
        if (a.timeline && a.timeline !== document.timeline) return;
        try { a.finish(); } catch (e) {}
      });
    }
    settle();
    function cs(el) { return window.getComputedStyle(el); }
    function visible(el) {
      // closed <details>, content-visibility: hidden and display: none subtrees are not drawn
      if (el.checkVisibility && !el.checkVisibility()) return false;
      var s = cs(el);
      if (s.display === 'none' || s.visibility !== 'visible' || parseFloat(s.opacity) === 0) return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }
    function label(el) {
      var t = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('placeholder') ||
               el.getAttribute('title') || el.getAttribute('name') || el.tagName.toLowerCase());
      t = String(t).replace(/\s+/g, ' ').trim();
      return t.length > 32 ? t.slice(0, 31) + '…' : t;
    }

    // ---- color helpers -------------------------------------------------
    var cv = document.createElement('canvas'); cv.width = cv.height = 1;
    var cx = cv.getContext('2d', { willReadFrequently: true }), cache = {};
    function rgba(str) {
      if (cache[str]) return cache[str];
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = str; cx.fillRect(0, 0, 1, 1);
      var d = cx.getImageData(0, 0, 1, 1).data;
      return (cache[str] = [d[0], d[1], d[2], d[3] / 255]);
    }
    function over(top, bottom) {
      var a = top[3];
      return [top[0] * a + bottom[0] * (1 - a), top[1] * a + bottom[1] * (1 - a),
              top[2] * a + bottom[2] * (1 - a), 1];
    }
    function lum(c) {
      function f(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
      return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
    }
    function ratio(a, b) {
      var l1 = lum(a), l2 = lum(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }
    function hex(c) {
      return '#' + [0, 1, 2].map(function (i) {
        return ('0' + Math.round(c[i]).toString(16)).slice(-2);
      }).join('').toUpperCase();
    }
    var rootScheme = cs(document.documentElement).colorScheme || '';
    var darkPref = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var canvasBase = (darkPref && /dark/.test(rootScheme)) ? [18, 18, 18, 1] : [255, 255, 255, 1];

    // Ground actually painted behind an element's text; null if an image or gradient is
    // involved. First ask the browser what is stacked at the text's position, which sees
    // sibling and positioned layers as well as ancestors; fall back to the ancestors.
    var hitStyle = null;
    var probe = document.createRange();
    function stackGround(el) {
      if (!document.elementsFromPoint) return undefined;
      var node = null;
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && /\S/.test(el.childNodes[i].nodeValue)) { node = el.childNodes[i]; break; }
      }
      if (!node) return undefined;
      probe.selectNodeContents(node);
      var rs = probe.getClientRects();
      if (!rs.length) return undefined;
      var r = rs[0], mid = r.top + r.height / 2;
      if (mid < 0 || mid >= H) {
        window.scrollTo({ top: Math.max(0, mid + (window.scrollY || 0) - H / 2), behavior: 'instant' });
        rs = probe.getClientRects();
        if (!rs.length) return undefined;
        r = rs[0]; mid = r.top + r.height / 2;
      }
      var x = r.left + Math.min(r.width / 2, 24);
      if (x < 0 || x >= W || mid < 0 || mid >= H) return undefined;
      var stack = document.elementsFromPoint(x, mid), at = stack.indexOf(el);
      if (at < 0) return undefined;
      var layers = [];
      for (var k = at; k < stack.length; k++) {
        var e = stack[k], s = cs(e), behind = k > at && !e.contains(el);
        if (behind && /^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(e.tagName)) return null;
        if (behind && window.SVGElement && e instanceof window.SVGElement && e.tagName.toLowerCase() !== 'svg') {
          // a drawn shape behind the text: a flat fill is a measurable ground, a gradient is not
          var tag = e.tagName.toLowerCase();
          if (tag === 'image') return null;
          if (tag === 'text' || tag === 'tspan' || tag === 'foreignobject') continue;
          var f = s.fill;
          if (!f || f === 'none') continue;
          if (f.indexOf('url(') === 0) return null;
          var fc = rgba(f), fo = parseFloat(s.fillOpacity), eo = parseFloat(s.opacity);
          fc = [fc[0], fc[1], fc[2], fc[3] * (isNaN(fo) ? 1 : fo) * (isNaN(eo) ? 1 : eo)];
          if (fc[3] > 0) { layers.push(fc); if (fc[3] >= 0.999) break; }
          continue;
        }
        if (s.backgroundImage && s.backgroundImage !== 'none') return null;
        var c = rgba(s.backgroundColor);
        if (c[3] > 0) {
          c = [c[0], c[1], c[2], c[3] * (behind ? parseFloat(s.opacity) : 1)];
          layers.push(c);
          if (c[3] >= 0.999) break;
        }
      }
      var base = canvasBase;
      for (var j = layers.length - 1; j >= 0; j--) base = over(layers[j], base);
      return base;
    }
    function background(el) {
      var g = stackGround(el);
      return g === undefined ? ancestorGround(el) : g;
    }
    function ancestorGround(el) {
      var layers = [], node = el;
      while (node && node.nodeType === 1) {
        var s = cs(node);
        if (s.backgroundImage && s.backgroundImage !== 'none') return null;
        var c = rgba(s.backgroundColor);
        if (c[3] > 0) { layers.push(c); if (c[3] >= 0.999) break; }
        node = node.parentElement;
      }
      var base = canvasBase;
      for (var i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
      return base;
    }
    function opacityChain(el) {
      var o = 1;
      for (var n = el; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(cs(n).opacity);
      return o;
    }

    // a column squeezed to zero width still shows its words when they overflow it
    function paintsAnyway(p, node) {
      if (p.checkVisibility && !p.checkVisibility()) return false;
      var s = cs(p);
      if (s.display === 'none' || s.visibility !== 'visible' || parseFloat(s.opacity) === 0) return false;
      var rg = document.createRange(); rg.selectNodeContents(node);
      var r = rg.getBoundingClientRect();
      return r.width > 1 && r.height > 1 && !!shownPart(r, p);
    }
    // ---- text: contrast, sizes, clipping ---------------------------------
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var seen = new Set(), textEls = [], n, guard = 0;
    while ((n = walker.nextNode()) && guard++ < 4000) {
      if (!/\S/.test(n.nodeValue)) continue;
      var p = n.parentElement;
      if (!p || seen.has(p) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(p.tagName)) continue;
      seen.add(p);
      if (visible(p) || paintsAnyway(p, n)) textEls.push(p);
    }
    var fails = {}, unmeasured = 0, sizes = {}, families = {}, weights = {}, textColors = {};
    var smallChars = 0, totalChars = 0, sizeList = [], centered = 0, startY = window.scrollY || 0;
    textEls.forEach(function (el) {
      var s = cs(el), fs = parseFloat(s.fontSize), wt = parseInt(s.fontWeight, 10) || 400;
      var chars = 0;
      el.childNodes.forEach(function (c) { if (c.nodeType === 3) chars += c.nodeValue.trim().length; });
      totalChars += chars;
      var key = Math.round(fs * 2) / 2;
      sizes[key] = (sizes[key] || 0) + chars;
      sizeList.push([fs, chars]);
      var famName = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      families[famName.toLowerCase()] = famName;
      weights[wt] = 1;
      if (fs < 11) smallChars += chars;
      if (s.textAlign === 'center') centered += chars;
      var bg = background(el);
      if (el.closest('[disabled],[aria-disabled="true"]')) return; // disabled controls are exempt
      if (!bg) { unmeasured++; return; }
      var fg = rgba(s.color); fg = [fg[0], fg[1], fg[2], fg[3] * opacityChain(el)];
      var shown = over(fg, bg);
      textColors[hex(shown)] = 1;
      var large = fs >= 24 || (fs >= 18.66 && wt >= 700);
      var need = large ? 3 : 4.5, r = ratio(shown, bg);
      if (r < need - 0.005) {
        var k = hex(shown) + ' on ' + hex(bg) + (large ? ' (large)' : '');
        if (!fails[k]) fails[k] = { r: r, need: need, n: 0, sample: label(el), large: large };
        fails[k].n++;
      }
      var clipX = /hidden|clip/.test(s.overflowX), clipY = /hidden|clip/.test(s.overflowY);
      if ((clipX && el.scrollWidth > el.clientWidth + 1) || (clipY && el.scrollHeight > el.clientHeight + 1)) {
        var meant = s.textOverflow === 'ellipsis' || (s.webkitLineClamp && s.webkitLineClamp !== 'none');
        flag(meant ? 'P2' : 'P0', meant ? 'truncated' : 'clipped text', '"' + label(el) + '"');
      }
    });
    window.scrollTo({ top: startY, behavior: 'instant' }); // stackGround may have scrolled
    Object.keys(fails).sort(function (a, b) { return fails[a].r - fails[b].r; }).slice(0, 10)
      .forEach(function (k) {
        var f = fails[k];
        flag(f.r < 3 && !f.large ? 'P0' : 'P1', 'contrast',
             f.r.toFixed(2) + ':1 (needs ' + f.need + ') ' + k + ' "' + f.sample + '" x' + f.n);
      });
    if (unmeasured) flag('P2', 'contrast not measurable',
      unmeasured + ' text blocks sit on an image or gradient; check them by eye or with contrast.py');
    if (smallChars) flag('P1', 'small text', smallChars + ' characters under 11px');

    // ---- tap targets ------------------------------------------------------
    var sel = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],' +
      '[role=link],[role=tab],[role=switch],[role=checkbox],[role=radio],[role=menuitem],' +
      '[onclick],[tabindex]:not([tabindex="-1"])';
    var small = [];
    // Real hit area: a small control may be extended by a pseudo-element or padding the box
    // does not show. Ask the browser what a tap 22px either side of the centre would reach.
    function hitSize(el, r) {
      if (!document.elementFromPoint) return r;
      var cy = r.top + r.height / 2;
      if (cy < 30 || cy > H - 30) {
        window.scrollTo({ top: Math.max(0, cy + (window.scrollY || 0) - H / 2), behavior: 'instant' });
        r = el.getBoundingClientRect(); cy = r.top + r.height / 2;
      }
      var cx = r.left + r.width / 2, w = r.width, h = r.height;
      function mine(x, y) {
        if (x < 0 || y < 0 || x >= W || y >= H) return false;
        var at = document.elementFromPoint(x, y);
        return !!at && (at === el || el.contains(at));
      }
      if (hitStyle) hitStyle.disabled = true; // judge the page's own hit-testing
      if (h < 43.5 && mine(cx, cy - 21.5) && mine(cx, cy + 21.5)) h = 44;
      if (w < 43.5 && mine(cx - 21.5, cy) && mine(cx + 21.5, cy)) w = 44;
      if (hitStyle) hitStyle.disabled = false;
      return { width: w, height: h };
    }
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      if (!visible(el) || el.disabled) return;
      if (el.parentElement && el.parentElement.closest(sel) && !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
      var s = cs(el);
      if (el.tagName === 'A' && /^inline/.test(s.display)) {
        var par = el.parentElement;
        if (par && (par.innerText || '').length - (el.innerText || '').length > 20) return; // link in a sentence
      }
      var r = el.getBoundingClientRect();
      if (/^(checkbox|radio)$/.test(el.type || '') || /^(switch|checkbox|radio)$/.test(el.getAttribute('role') || '')) {
        var lab = el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]'));
        if (lab) r = lab.getBoundingClientRect();
      }
      if (Math.min(r.width, r.height) < 43.5) r = hitSize(el, r);
      var m = Math.min(r.width, r.height);
      if (m < 43.5) small.push({ m: m, t: Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + label(el) + '"' });
    });
    window.scrollTo({ top: startY, behavior: 'instant' }); // hitSize may have scrolled
    small.sort(function (a, b) { return a.m - b.m; });
    small.slice(0, 8).forEach(function (x) { flag(x.m < 24 ? 'P0' : 'P1', 'tap target', x.t + ' (needs 44)'); });
    if (small.length > 8) flag('P1', 'tap target', (small.length - 8) + ' more under 44');

    // ---- layout -----------------------------------------------------------
    var docW = document.documentElement.scrollWidth;
    // a name the author can find in the source: tag.class, or for a bare tag its text and parent
    function who(el) {
      function short(e) {
        var c = e.className && e.className.baseVal === undefined ? String(e.className).split(/\s+/)[0] : '';
        return e.tagName.toLowerCase() + (e.id ? '#' + e.id : c ? '.' + c : '');
      }
      var n = short(el);
      if (n.indexOf('.') !== -1 || n.indexOf('#') !== -1) return n;
      var txt = (el.innerText || '').replace(/\s+/g, ' ').trim();
      return n + (txt ? ' "' + (txt.length > 18 ? txt.slice(0, 17) + '…' : txt) + '"' : '') +
        (el.parentElement && el.parentElement !== document.body ? ' in ' + short(el.parentElement) : '');
    }
    if (docW > W + 1) {
      var wide = [];
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
        var r = el.getBoundingClientRect();
        if (r.right > W + 1 && r.width > 0) {
          for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
            if (/auto|scroll|hidden|clip/.test(cs(a).overflowX)) return;
          }
          wide.push([Math.round(r.right), who(el), el]);
        }
      });
      wide.sort(function (a, b) { return b[0] - a[0]; });
      // tell the cause from what it stretched: the cause cannot shrink to fit even at min-content.
      // A parent of such an element cannot shrink either, so keep only the deepest ones.
      var stiff = wide.slice(0, 80).filter(function (x) {
        var el = x[2];
        if (!el.style || /auto|scroll|hidden|clip/.test(cs(el).overflowX)) return false;
        var old = el.style.width, left = Math.max(0, el.getBoundingClientRect().left);
        el.style.width = 'min-content';
        var mc = el.getBoundingClientRect().width;
        el.style.width = old;
        return left + mc > W + 1;
      });
      stiff = stiff.filter(function (x) {
        return !stiff.some(function (y) { return y[2] !== x[2] && x[2].contains(y[2]); });
      });
      if (stiff.length) wide = stiff;
      var hint = '';
      if (!wide.length) {   // nothing crosses the edge in the open: name what does inside a clipped parent
        var inner = [];
        Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
          var r = el.getBoundingClientRect(), mr = parseFloat(cs(el).marginRight) || 0;
          if (r.width > 0 && r.right + mr > W + 1) inner.push([Math.round(r.right + mr), who(el)]);
        });
        inner.sort(function (a, b) { return b[0] - a[0]; });
        hint = inner.length
          ? '; widest boxes (inside a clipped or scrolling parent, or by their margin): ' +
            inner.slice(0, 3).map(function (x) { return x[1] + ' ' + x[0] + 'px'; }).join(', ')
          : '; no element box crosses the edge, so look at padding, min-width or width on body and the outer wrappers';
      }
      var ovHead = 'page is ' + docW + 'px wide in a ' + W + 'px viewport';
      var ovTail = ' (usual causes: a fixed width, a grid or flex child without min-width: 0, a row that cannot wrap, a long unbroken word, very large type)';
      flag('P0', 'horizontal overflow', ovHead +
        (wide.length ? (stiff.length ? '; cannot shrink to fit: ' : '; reaches ') + wide.slice(0, 3).map(function (x) { return x[1] + ' ' + x[0] + 'px'; }).join(', ') : hint) +
        ovTail);
      var ovFlag = flags[flags.length - 1];
    }
    // Find what makes the page too wide by showing one part at a time: the part that still
    // overflows with its siblings hidden holds the cause. Boxes that cross the edge are often
    // only pushed there (a column widened by a long word in another column), so position alone
    // names the wrong element. Runs last, because hiding and showing restarts animations.
    function overflowCause() {
      var hidden = [], tests = 0, more = false;
      function over() { return document.documentElement.scrollWidth > W + 1; }
      function hide(el) {
        hidden.push([el, el.getAttribute('style')]);
        el.style.setProperty('display', 'none', 'important');
      }
      function restore(n) {
        while (hidden.length > n) {
          var h = hidden.pop();
          if (h[1] === null) h[0].removeAttribute('style'); else h[0].setAttribute('style', h[1]);
        }
      }
      function kidsOf(node) {
        return Array.prototype.filter.call(node.children, function (k) {
          return !/^(SCRIPT|STYLE|LINK|META|TEMPLATE|NOSCRIPT|BR|WBR)$/i.test(k.tagName) && k.style &&
            cs(k).display !== 'none';
        });
      }
      var node = document.body, why = '';
      try {
        for (var depth = 0; depth < 16; depth++) {
          var kids = kidsOf(node);
          if (!kids.length) { why = 'its own content is too wide: a long word, large type or a fixed width'; break; }
          if (kids.length > 60 || tests > 500) break;
          var mark = hidden.length;
          kids.forEach(hide); tests++;
          var own = over();
          restore(mark);
          if (own) { why = 'its own text, padding, width or a ::before or ::after decoration is too wide'; break; }
          var alone = [];
          for (var i = 0; i < kids.length; i++) {
            kids.forEach(function (k, j) { if (j !== i) hide(k); });
            tests++;
            if (over()) alone.push(kids[i]);
            restore(mark);
          }
          if (!alone.length) {
            why = 'its children together are too wide: a row that cannot wrap, or columns that cannot shrink';
            break;
          }
          if (alone.length > 1) more = true;
          kids.forEach(function (k) { if (k !== alone[0]) hide(k); });   // stay inside this one
          node = alone[0];
        }
      } catch (e) { why = ''; }
      restore(0);
      if (!why) return null;
      return who(node) + ' (' + why + ')' + (more ? '; there is at least one more cause after this one' : '');
    }
    Array.prototype.forEach.call(document.querySelectorAll('p,li,dd,blockquote'), function (el) {
      var t = (el.innerText || '').trim();
      if (t.length < 160 || !visible(el)) return;
      var s = cs(el), lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.2;
      var lines = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
      var cpl = Math.round(t.length / lines);
      if (cpl > 90) flag('P2', 'line length', cpl + ' characters per line (aim for 45 to 75) "' + label(el) + '"');
    });

    // ---- text over text, and content under fixed bars ---------------------
    function pinned(el) {
      for (var a = el; a && a.nodeType === 1; a = a.parentElement) {
        var pos = cs(a).position;
        if (pos === 'fixed' || pos === 'sticky') return a;
      }
      return null;
    }
    function shownPart(r, el) { // the part of r that ancestors do not clip, or null
      var x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom;
      for (var a = el; a && a !== document.documentElement; a = a.parentElement) {
        var s = cs(a);
        if (a === document.body || (s.overflowX === 'visible' && s.overflowY === 'visible')) continue;
        var c = a.getBoundingClientRect();
        if (s.overflowX !== 'visible') { x0 = Math.max(x0, c.left); x1 = Math.min(x1, c.right); }
        if (s.overflowY !== 'visible') { y0 = Math.max(y0, c.top); y1 = Math.min(y1, c.bottom); }
        if (x1 - x0 < 2 || y1 - y0 < 2) return null;
      }
      return [x0, y0, x1, y1];
    }
    var inkCtx = null;
    try { inkCtx = document.createElement('canvas').getContext('2d'); } catch (e) {}
    function tilted(el) {   // rotated or skewed text: its box says nothing exact about its letters
      for (var a = el; a && a.nodeType === 1; a = a.parentElement) {
        var m = /^matrix\(([^)]+)\)/.exec(cs(a).transform || '');
        if (m) { var p = m[1].split(','); if (Math.abs(parseFloat(p[1])) > 0.01 || Math.abs(parseFloat(p[2])) > 0.01) return true; }
        else if (/^matrix3d/.test(cs(a).transform || '')) return true;
      }
      return false;
    }
    function letterBand(el, raw) {   // top and bottom of the letters inside one line's box
      var top = raw[0], bottom = raw[1], h = bottom - top;
      if (tilted(el)) return [top, bottom];
      var s = cs(el), fsz = parseFloat(s.fontSize) || 16;
      if (inkCtx) {
        try {
          inkCtx.font = s.fontStyle + ' ' + s.fontWeight + ' ' + fsz + 'px ' + s.fontFamily;
          var t = raw[2].replace(/\s+/g, ' ').trim().slice(0, 120);
          if (s.textTransform === 'uppercase') t = t.toUpperCase();
          else if (s.textTransform === 'lowercase') t = t.toLowerCase();
          var m = inkCtx.measureText(t), fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent;
          if (fa > 0 && m.actualBoundingBoxAscent > 0) {
            var base = top + (h - (fa + fd)) / 2 + fa;
            return [base - m.actualBoundingBoxAscent, base + Math.max(0, m.actualBoundingBoxDescent)];
          }
        } catch (e) {}
      }
      var cut = Math.max(0, (h - 0.72 * fsz) / 2);
      return [top + cut, bottom - cut];
    }
    var range = document.createRange(), boxes = [], sy = window.scrollY || 0;
    var tb = [Infinity, Infinity, -Infinity, -Infinity];
    textEls.slice(0, 400).forEach(function (el) {
      if (opacityChain(el) < 0.05) return;
      var rects = [], raws = [];
      el.childNodes.forEach(function (c) {
        if (c.nodeType !== 3 || !/\S/.test(c.nodeValue)) return;
        range.selectNodeContents(c);
        var rs = range.getClientRects();
        for (var i = 0; i < rs.length && rects.length < 12; i++) {
          var part = shownPart(rs[i], el);
          if (part) { rects.push(part); raws.push([rs[i].top, rs[i].bottom, c.nodeValue]); }
        }
      });
      if (!rects.length) return;
      var pin = pinned(el);
      // a status bar or home indicator drawn in a phone mock-up is marked data-system: it is
      // the system's, so it does not count as content for margins and safe areas
      if (el.closest && el.closest('[data-system]')) return;
      rects.forEach(function (r, k) {
        // margins are judged by where the letters are: a line's box also holds the font's empty
        // space above and below, which in display sizes crosses an edge the letters stay clear of
        var band = letterBand(el, raws[k]);
        var top = Math.max(r[1], band[0]), bottom = Math.min(r[3], band[1]);
        if (bottom - top < 1) { top = r[1]; bottom = r[3]; }
        tb[0] = Math.min(tb[0], r[0]); tb[1] = Math.min(tb[1], top + sy);
        tb[2] = Math.max(tb[2], r[2]); tb[3] = Math.max(tb[3], bottom + sy);
      });
      // the band the letters really fill (baseline to capital height, about 0.72 em): line boxes
      // are taller than the ink, so tight display leading overlaps boxes without touching ink
      var inkH = 0.72 * parseFloat(cs(el).fontSize), ink = rects.map(function (r) {
        var cut = Math.max(0, (r[3] - r[1] - inkH) / 2);
        return [r[0], r[1] + cut, r[2], r[3] - cut];
      });
      boxes.push({ el: el, rects: rects, ink: ink, pin: pin });
    });
    function hiddenBehind(a, b, x, y) { // true when an opaque layer separates the two
      if (x < 0 || y < 0 || x > W || y > H || !document.elementsFromPoint) return false;
      var stack = document.elementsFromPoint(x, y), ia = stack.indexOf(a), ib = stack.indexOf(b);
      if (ia < 0 || ib < 0) return false;
      var lower = ia > ib ? a : b;
      for (var i = 0; i < Math.max(ia, ib); i++) {
        var e = stack[i];
        if (e === lower || e.contains(lower)) continue;
        var s = cs(e);
        if (rgba(s.backgroundColor)[3] > 0.9 || (s.backgroundImage && s.backgroundImage !== 'none')) return true;
      }
      return false;
    }
    var overlaps = [];
    for (var i = 0; i < boxes.length && overlaps.length < 6; i++) {
      for (var j = i + 1; j < boxes.length && overlaps.length < 6; j++) {
        var A = boxes[i], B = boxes[j];
        if (A.pin !== B.pin || A.el.contains(B.el) || B.el.contains(A.el)) continue;
        var hit = null;
        A.ink.some(function (ra) {
          return B.ink.some(function (rb) {
            var w = Math.min(ra[2], rb[2]) - Math.max(ra[0], rb[0]);
            var h = Math.min(ra[3], rb[3]) - Math.max(ra[1], rb[1]);
            if (w < 3 || h < 3) return false;
            var smaller = Math.min((ra[2] - ra[0]) * (ra[3] - ra[1]), (rb[2] - rb[0]) * (rb[3] - rb[1]));
            // two texts side by side where one runs into the other: each sticks out past the
            // other on one side, which a stack of lines in one column never does
            var staggered = (ra[0] < rb[0] - 4 && ra[2] < rb[2] - 4) || (rb[0] < ra[0] - 4 && rb[2] < ra[2] - 4);
            if (w * h < 0.3 * smaller && !(staggered && w >= 8 && h >= 4)) return false;
            hit = [Math.max(ra[0], rb[0]) + w / 2, Math.max(ra[1], rb[1]) + h / 2];
            return true;
          });
        });
        if (hit && !hiddenBehind(A.el, B.el, hit[0], hit[1])) overlaps.push('"' + label(A.el) + '" and "' + label(B.el) + '"');
      }
    }
    overlaps.slice(0, 5).forEach(function (o) { flag('P0', 'overlapping text', o + ' are drawn on top of each other'); });

    // ---- short labels side by side with no gap (chart ticks, column heads) -----
    var labs = [], touching = [];
    function rotated(el) { return /rotate/.test(el.getAttribute('transform') || '') || cs(el).transform !== 'none'; }
    Array.prototype.forEach.call(document.querySelectorAll('svg text'), function (t) {
      var r = t.getBoundingClientRect(), s = (t.textContent || '').trim();
      if (s.length < 2 || r.width < 2 || !visible(t) || rotated(t) || opacityChain(t) < 0.05) return;
      labs.push({ r: r, s: s, fs: parseFloat(cs(t).fontSize) || 12, group: t.ownerSVGElement });
    });
    textEls.slice(0, 400).forEach(function (el) {
      if (window.SVGElement && el instanceof window.SVGElement) return;
      // the element's own words: a tab's label sits beside its icon inside one element
      var own = null, s = '';
      el.childNodes.forEach(function (c) {
        if (c.nodeType === 3 && /\S/.test(c.nodeValue)) { if (!own) own = c; s += c.nodeValue; }
        else if (c.nodeType === 1 && /\S/.test(c.textContent || '')) s += ' '.repeat(99);   // words in a child too
      });
      s = s.trim();
      if (!own || s.length < 2 || s.length > 40 || /^inline/.test(cs(el).display) || rotated(el)) return;
      var lr = document.createRange(); lr.selectNodeContents(own);   // the text itself, not its padded box
      var tr = lr.getBoundingClientRect();
      if (tr.width < 2) return;
      // tight leading: the font's own box overhangs the line above and below, but the letters
      // do not, so a display heading is compared by its line, not by its font box
      var llh = parseFloat(cs(el).lineHeight), one = lr.getClientRects()[0];
      var trim = (llh && one && one.height > llh + 1) ? (one.height - llh) / 2 : 0;
      if (trim) tr = { top: tr.top + trim, bottom: tr.bottom - trim, left: tr.left, right: tr.right,
                       width: tr.width, height: tr.height - 2 * trim };
      labs.push({ r: tr, s: s, fs: parseFloat(cs(el).fontSize) || 12, group: el.parentElement });
    });
    for (var li = 0; li < labs.length && touching.length < 3; li++) {
      for (var lj = li + 1; lj < labs.length && touching.length < 3; lj++) {
        var p = labs[li], q = labs[lj];
        // the same parent, or parents that are neighbours (tab items, day columns)
        if (p.group !== q.group && !(p.group && q.group && p.group.parentElement &&
            p.group.parentElement === q.group.parentElement && p.group.parentElement !== document.body)) continue;
        var vo = Math.min(p.r.bottom, q.r.bottom) - Math.max(p.r.top, q.r.top);
        if (vo < 0.6 * Math.min(p.r.height, q.r.height)) continue;
        var gap = Math.max(p.r.left, q.r.left) - Math.min(p.r.right, q.r.right);
        if (gap < 0.25 * Math.min(p.fs, q.fs)) touching.push('"' + p.s.slice(0, 14) + '" and "' + q.s.slice(0, 14) + '"');
      }
    }
    if (touching.length) flag('P1', 'labels collide', touching.join(', ') +
      ' touch or overlap; show fewer labels at this width, shorten them or stagger them');

    var docH = document.documentElement.scrollHeight, firstTop = Infinity, lastBottom = -Infinity;
    boxes.forEach(function (b) {
      if (b.pin) return;
      b.rects.forEach(function (r) { firstTop = Math.min(firstTop, r[1] + sy); lastBottom = Math.max(lastBottom, r[3] + sy); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
      if (cs(el).position !== 'fixed' || !visible(el)) return;
      var r = el.getBoundingClientRect();
      if (r.width < W * 0.5 || r.height > H * 0.4 || r.height < 24) return;
      if (r.bottom >= H - 32 && r.top > H * 0.5) {
        var under = lastBottom - (docH - (H - r.top));
        if (under > 4) flag('P1', 'covered content', 'the last ' + Math.round(under) + 'px of content end under the fixed bottom bar; add at least ' + Math.round(H - r.top) + 'px of bottom padding to the scrolling content');
      } else if (r.top <= 32 && r.bottom < H * 0.5) {
        var over2 = r.bottom - firstTop;
        if (over2 > 4) flag('P1', 'covered content', 'the first ' + Math.round(over2) + 'px of content start under the fixed top bar; add top padding of at least ' + Math.round(r.bottom) + 'px');
      }
    });

    // ---- near-miss alignment of repeated items in a row ---------------------
    var nearMiss = [];
    Array.prototype.forEach.call(document.querySelectorAll('body *'), function (box) {
      if (nearMiss.length >= 3 || box.children.length < 3 || box.children.length > 24) return;
      if (window.SVGElement && box instanceof window.SVGElement) return; // shapes in a drawing are placed freely
      var kids = Array.prototype.filter.call(box.children, visible);
      if (kids.length < 3) return;
      var sig = kids[0].tagName + '.' + (kids[0].getAttribute('class') || '');
      if (!kids.every(function (k) { return k.tagName + '.' + (k.getAttribute('class') || '') === sig; })) return;
      var rs = kids.map(function (k) { return k.getBoundingClientRect(); });
      var row = rs.filter(function (r) { return Math.abs(r.top - rs[0].top) < 28 && r.left !== rs[0].left || r === rs[0]; });
      if (row.length < 3) return;
      function spread(f) { var v = row.map(f); return Math.max.apply(null, v) - Math.min.apply(null, v); }
      var top = spread(function (r) { return r.top; }), mid = spread(function (r) { return r.top + r.height / 2; }),
          bot = spread(function (r) { return r.bottom; });
      if (top >= 3 && mid >= 3 && bot >= 3) {
        nearMiss.push(box.tagName.toLowerCase() + (box.className && box.className.baseVal === undefined && box.className ? '.' + String(box.className).split(/\s+/)[0] : '') +
          ' items start at y ' + row.slice(0, 4).map(function (r) { return Math.round(r.top + sy); }).join(', '));
      }
    });
    // the same for the first text line inside repeated items (a heading sitting higher in one card)
    Array.prototype.forEach.call(document.querySelectorAll('body *'), function (box) {
      if (nearMiss.length >= 3 || box.children.length < 3 || box.children.length > 24) return;
      if (window.SVGElement && box instanceof window.SVGElement) return; // shapes in a drawing are placed freely
      var kids = Array.prototype.filter.call(box.children, visible);
      if (kids.length < 3) return;
      var sig = kids[0].tagName + '.' + (kids[0].getAttribute('class') || '');
      if (!kids.every(function (k) { return k.tagName + '.' + (k.getAttribute('class') || '') === sig; })) return;
      var rs = kids.map(function (k) { return k.getBoundingClientRect(); });
      if (!rs.every(function (r) { return Math.abs(r.top - rs[0].top) < 2; }) || rs[1].left === rs[0].left) return;
      var firsts = kids.map(function (k) {
        var h = k.querySelector('h1,h2,h3,h4,h5,h6,strong,b,p,span,a');
        return h && visible(h) ? h.getBoundingClientRect().top : null;
      });
      if (firsts.some(function (v) { return v === null; })) return;
      var d = Math.max.apply(null, firsts) - Math.min.apply(null, firsts);
      if (d >= 3 && d <= 24) nearMiss.push(box.tagName.toLowerCase() + ' items: first text line starts at y ' +
        firsts.slice(0, 4).map(function (v) { return Math.round(v + sy); }).join(', '));
    });
    nearMiss.forEach(function (m) { flag('P2', 'near-miss alignment', m + '; make them line up or differ on purpose'); });

    // ---- text crossing a drawing ----------------------------------------------
    // A drawn shape (SVG) or picture that crosses a line of text is invisible to the text
    // checks above. Probe a few points along each visible line.
    if (document.elementsFromPoint) {
      var crossed = [], shapeSel = 'path,circle,ellipse,rect,polygon,polyline,line,use,img,canvas,video';
      textEls.slice(0, 200).forEach(function (el) {
        if (crossed.length >= 3 || (window.SVGElement && el instanceof window.SVGElement)) return;
        var tr = document.createRange(), done = false;
        el.childNodes.forEach(function (c) {
          if (done || c.nodeType !== 3 || !/\S/.test(c.nodeValue)) return;
          tr.selectNodeContents(c);
          var rs = tr.getClientRects();
          for (var i = 0; i < rs.length && i < 4 && !done; i++) {
            var r = rs[i], y = r.top + r.height / 2;
            if (y < 0 || y >= H || r.width < 8) continue;
            [r.left + 3, r.left + r.width / 2, r.right - 3].forEach(function (x) {
              if (done || x < 0 || x >= W) return;
              var stack = document.elementsFromPoint(x, y);
              if (stack.indexOf(el) === -1) return;
              for (var k = 0; k < stack.length; k++) {
                var e = stack[k];
                if (e === el || e.contains(el)) {
                  // the text has its own opaque plate above whatever is behind it: nothing crosses
                  if (rgba(cs(e).backgroundColor)[3] >= 0.9) return;
                  continue;
                }
                if (el.contains(e) || !e.matches(shapeSel)) continue;
                // a pinned bar's icon over text that scrolls under the bar is not a crossing:
                // the "hidden under a fixed bar" check covers what the bar covers at rest
                if (pinned(e) !== pinned(el)) continue;
                var es = cs(e), ref = /^url\(["']?#([^"')]+)/.exec(es.fill || ''), grad = ref && document.getElementById(ref[1]);
                // a glow or wash behind the text is atmosphere, not an object crossing it
                if (parseFloat(es.opacity) < 0.35 || parseFloat(es.fillOpacity) < 0.35 || /blur/.test(es.filter || '') ||
                    (grad && /radialGradient/i.test(grad.tagName))) continue;
                var b = e.getBoundingClientRect();
                if (b.width * b.height > W * H * 0.5) continue; // a full-size ground, not an object
                if (b.left <= r.left && b.right >= r.right && b.top <= r.top && b.bottom >= r.bottom) continue; // text sits fully on it
                done = true; crossed.push('"' + label(el) + '"'); return;
              }
            });
          }
        });
      });
      if (crossed.length) flag('P1', 'text crosses a drawing', crossed.join(', ') +
        ' runs across the edge of a drawn shape or picture; move one of them or put the text fully on or off it');
    }

    // ---- a number split from its unit across two lines -----------------------
    var UNIT = /(\d[\d.,]*)(\s+)(seconds?|secs?|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?|yrs?|km|kg|mg|ml|cm|mm|kcal|cal|gb|mb|tb|px|pt|percent|per cent|miles?|steps|reps|sets|words|pages|people|guests|nights?|items?|lessons?|times|am|pm)\b/gi;
    var splits = [], nr = document.createRange();
    textEls.slice(0, 400).forEach(function (el) {
      if (splits.length >= 3) return;
      el.childNodes.forEach(function (c) {
        if (c.nodeType !== 3 || splits.length >= 3) return;
        var s = c.nodeValue, m;
        UNIT.lastIndex = 0;
        while ((m = UNIT.exec(s)) && splits.length < 3) {
          if (/\u00a0|\u202f/.test(m[2])) continue;
          var a = m.index + m[1].length - 1, b = m.index + m[1].length + m[2].length;
          nr.setStart(c, a); nr.setEnd(c, a + 1);
          var ra = nr.getBoundingClientRect();
          nr.setStart(c, b); nr.setEnd(c, b + 1);
          var rb = nr.getBoundingClientRect();
          if (ra.height && rb.height && rb.top > ra.top + ra.height * 0.6) splits.push(m[1] + ' ' + m[3]);
        }
      });
    });
    if (splits.length) flag('P2', 'number split from its unit', '"' + splits.join('", "') +
      '" breaks across two lines between the number and its unit; join them with a non-breaking space (&nbsp;)');

    // ---- headline line breaks ------------------------------------------------
    // ---- text cut off by the screen edge --------------------------------------
    // overflow-x: hidden or clip on the page hides a row that is too wide instead of fixing it:
    // no sideways scroll appears, so the overflow check passes, but the words run off the screen
    // and cannot be reached. Scrollers, moving strips and off-screen drawers are left alone.
    var cutOff = [], cr = document.createRange();
    function edgeExempt(el) {   // true when crossing the edge is by design or can be scrolled to
      if (opacityChain(el) < 0.05 || (el.closest && el.closest('[aria-hidden="true"],[data-system]'))) return true;
      var moved = false;
      for (var a = el; a && a.nodeType === 1; a = a.parentElement) {
        var s = cs(a), page = a === document.body || a === document.documentElement;
        if (!page && /auto|scroll/.test(s.overflowX)) return true;            // a sideways scroller
        if (s.animationName !== 'none') return true;                          // a moving strip
        if (s.textOverflow === 'ellipsis' || (s.webkitLineClamp && s.webkitLineClamp !== 'none')) return true;
        if (s.transform !== 'none') moved = true;
        else if (moved && !page && /hidden|clip/.test(s.overflowX)) return true;   // a track inside a window
      }
      return false;
    }
    if (document.documentElement.scrollWidth <= W + 1) {
      textEls.slice(0, 400).forEach(function (el) {
        if (cutOff.length >= 4 || (window.SVGElement && el instanceof window.SVGElement) || edgeExempt(el)) return;
        var fsz = parseFloat(cs(el).fontSize) || 16, worst = 0;
        el.childNodes.forEach(function (c) {
          if (c.nodeType !== 3 || !/\S/.test(c.nodeValue)) return;
          cr.selectNodeContents(c);
          var rs = cr.getClientRects();
          for (var i = 0; i < rs.length && i < 12; i++) {
            var r = rs[i];
            if (r.width < 2 || r.left > W - 4 || r.right < 4) continue;   // wholly off screen: a drawer, not a cut
            worst = Math.max(worst, r.right - W, -r.left);
          }
        });
        if (worst > Math.max(4, 0.3 * fsz)) cutOff.push('"' + label(el) + '"');
      });
      Array.prototype.forEach.call(document.querySelectorAll('a[href],button,[role="button"],input,select,textarea'), function (el) {
        if (cutOff.length >= 4 || !visible(el) || edgeExempt(el)) return;
        var r = el.getBoundingClientRect();
        if (r.left > W - 4 || r.right < 4) return;
        if (Math.max(r.right - W, -r.left) > 8) {
          var name = '"' + label(el) + '"';
          if (cutOff.indexOf(name) === -1) cutOff.push(name);
        }
      });
    }
    if (cutOff.length) flag('P0', 'cut off at the edge', cutOff.join(', ') +
      ' run past the edge of the screen and are cut off, with no way to scroll to them (the page hides sideways overflow instead of fitting); ' +
      'let the row wrap or stack, give flex and grid children min-width: 0, and size text so it fits');

    // ---- a label that spills out of its control --------------------------------
    // A button with a fixed height or width keeps its drawn shape when the text grows (large
    // text sizes, a longer translation), and the words end up half on it and half off.
    var spills = [], sr = document.createRange();
    Array.prototype.forEach.call(document.querySelectorAll('button,a[href],[role="button"],input[type="submit"]'), function (el) {
      if (spills.length >= 3 || !visible(el) || tilted(el)) return;
      var s = cs(el);
      if (s.display === 'inline' || !(rgba(s.backgroundColor)[3] > 0.1 || (s.backgroundImage && s.backgroundImage !== 'none') ||
          parseFloat(s.borderTopWidth) > 0)) return;
      var b = el.getBoundingClientRect(), worst = 0, tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, seen = 0;
      // a pill's round ends cut the corners off a label that wraps to several lines
      var rv = s.borderTopLeftRadius || '0', rad = /%/.test(rv) ? parseFloat(rv) / 100 * Math.min(b.width, b.height) : parseFloat(rv) || 0;
      rad = Math.min(rad, b.width / 2, b.height / 2);
      function pastCorner(x, y) {
        var cx = x < b.left + rad ? b.left + rad : x > b.right - rad ? b.right - rad : null;
        var cy = y < b.top + rad ? b.top + rad : y > b.bottom - rad ? b.bottom - rad : null;
        if (cx === null || cy === null) return 0;
        return Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) - rad;
      }
      while ((n = tw.nextNode()) && seen++ < 24) {
        var pe = n.parentElement;
        if (!/\S/.test(n.nodeValue) || !pe || !visible(pe)) continue;
        var out = false;
        for (var a = pe; a && a !== el; a = a.parentElement) if (/absolute|fixed/.test(cs(a).position)) out = true;
        if (out) continue;   // a badge or tooltip placed outside on purpose
        sr.selectNodeContents(n);
        var rs = sr.getClientRects(), fsz = parseFloat(cs(pe).fontSize) || 16;
        for (var i = 0; i < rs.length && i < 8; i++) {
          var r = rs[i];
          if (r.width < 2 || r.height < 2) continue;
          var cut = Math.max(0, (r.height - 0.72 * fsz) / 2);
          worst = Math.max(worst, b.top - (r.top + cut), (r.bottom - cut) - b.bottom, b.left - r.left, r.right - b.right);
          if (rad > 8) worst = Math.max(worst, pastCorner(r.left + 2, r.top + cut + 2), pastCorner(r.right - 2, r.top + cut + 2),
            pastCorner(r.left + 2, r.bottom - cut - 2), pastCorner(r.right - 2, r.bottom - cut - 2));
        }
      }
      if (worst > 3) spills.push('"' + label(el) + '"');
    });
    if (spills.length) flag('P1', 'label spills out of its control', spills.join(', ') +
      ': the words reach past the shape drawn behind them (a fixed height or width, or round ends cutting the corners of a wrapped label); ' +
      'let the control grow with its text (min-height and padding, never a fixed size) and ease the corner radius when the label wraps');

    // ---- a drawing of which only a sliver shows -----------------------------------
    var slivers = [];
    Array.prototype.forEach.call(document.querySelectorAll('svg,img,canvas'), function (el) {
      if (slivers.length >= 3 || !visible(el) || opacityChain(el) < 0.1) return;
      if (el.parentElement && el.parentElement.closest('svg')) return;
      var r = el.getBoundingClientRect();
      if (r.width < 48 || r.height < 48 || pinned(el)) return;
      var p = shownPart({ left: r.left, top: r.top, right: r.right, bottom: r.bottom }, el.parentElement || el);
      if (!p) return;
      var x0 = Math.max(p[0], 0), x1 = Math.min(p[2], W);
      if (x1 - x0 < 2 || (p[0] >= 0 && p[2] <= W && p[2] - p[0] >= r.width - 1)) return;   // off screen, or whole
      var part = (x1 - x0) / r.width;
      if (part > 0.03 && part < 0.35) slivers.push(who(el) + ' (' + Math.round(part * 100) + '% of its width shows)');
    });
    if (slivers.length) flag('P2', 'only a sliver shows', slivers.join(', ') +
      ': a drawing cut down to a strip at the edge reads as a mistake at this width; bring it in whole, crop it large on purpose, or hide it here');

    // ---- pinning that another rule cancels ---------------------------------------
    // A rule asks for position: sticky or fixed, and a more specific rule (often a blanket
    // ".screen > *" that lifts content above a decoration) sets another position: the bar is
    // silently not pinned. Changing it on purpose with the same selector is left alone.
    var lostPin = [], posBySel = {}, pinRules = [];
    function eachRule(list, fn) {
      for (var i = 0; list && i < list.length; i++) {
        var r = list[i];
        if (r.selectorText && r.style) fn(r);
        else if (r.media && r.cssRules) { if (window.matchMedia(r.media.mediaText).matches) eachRule(r.cssRules, fn); }
        else if (r.cssRules) eachRule(r.cssRules, fn);
      }
    }
    Array.prototype.forEach.call(document.styleSheets, function (sh) {
      var rules = null;
      try { rules = sh.cssRules; } catch (e) {}
      eachRule(rules, function (r) {
        var p = r.style.position;
        if (!p) return;
        (posBySel[r.selectorText] = posBySel[r.selectorText] || {})[p] = 1;
        if (p === 'sticky' || p === 'fixed') pinRules.push(r);
      });
    });
    pinRules.forEach(function (r) {
      var els = [];
      try { els = document.querySelectorAll(r.selectorText); } catch (e) {}
      Array.prototype.forEach.call(els, function (el) {
        if (lostPin.length >= 3 || !visible(el)) return;
        var got = cs(el).position;
        if (got === 'sticky' || got === 'fixed' || posBySel[r.selectorText][got]) return;
        var n = who(el) + ' (asks for ' + r.style.position + ', gets ' + got + ')';
        if (lostPin.indexOf(n) === -1) lostPin.push(n);
      });
    });
    if (lostPin.length) flag('P1', 'pinning cancelled', lostPin.join(', ') +
      ': a more specific rule sets another position, so it is not pinned and scrolls away with the page; ' +
      'take position out of that rule or exclude this element from it');

    // ---- a sticky bar that cannot stick -----------------------------------------
    // position: sticky holds to the nearest ancestor that scrolls. An ancestor with overflow
    // hidden (or overflow-x hidden, which turns overflow-y into auto) becomes that ancestor
    // without scrolling, so the bar just sits at the end of the page and scrolls away.
    var cannotStick = [];
    if (document.documentElement.scrollHeight > H + 8) {
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
        if (cannotStick.length >= 3) return;
        var s = cs(el);
        if (s.position !== 'sticky' || (s.top === 'auto' && s.bottom === 'auto') || !visible(el)) return;
        for (var a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
          var as = cs(a), box = /hidden|auto|scroll/;
          if (!box.test(as.overflowY) && !box.test(as.overflowX)) continue;
          if (!(a.scrollHeight > a.clientHeight + 1 && /auto|scroll/.test(as.overflowY)))
            cannotStick.push(who(el) + ' inside ' + who(a));
          break;
        }
      });
    }
    if (cannotStick.length) flag('P1', 'sticky bar cannot stick', cannotStick.join(', ') +
      ': the outer element hides overflow, so the bar holds to it and not to the screen, and scrolls away with the page; ' +
      'use overflow: clip there (or remove it), or pin the bar with position: fixed');

    // ---- columns too narrow for their words ----------------------------------
    // Seen most at large text sizes: a title beside a fixed-width neighbour wraps to one word
    // a line, and a big headline with overflow-wrap breaks inside a word.
    var bigText = (parseFloat(cs(document.documentElement).fontSize) || 16) >= 24;
    function linesIn(rng) {
      var rs = Array.prototype.filter.call(rng.getClientRects(), function (r) { return r.width > 1 && r.height > 1; });
      rs.sort(function (p, q) { return p.top - q.top; });
      var lines = [];
      rs.forEach(function (r) {
        var last = lines[lines.length - 1];
        if (last && r.top + r.height / 2 < last.bottom) last.bottom = Math.max(last.bottom, r.bottom);
        else lines.push({ bottom: r.bottom });
      });
      return lines.length;
    }
    var narrow = [], brokenW = [], wr = document.createRange();
    textEls.slice(0, 300).forEach(function (el) {
      if (window.SVGElement && el instanceof window.SVGElement) return;
      if (opacityChain(el) < 0.05 || rotated(el)) return;
      var fsz = parseFloat(cs(el).fontSize) || 16;
      var words = (el.innerText || '').trim().split(/\s+/).filter(function (w) { return /[A-Za-z\u00C0-\u024F0-9]/.test(w); });
      if (fsz < 28 && words.length >= 3 && narrow.length < 3) {
        wr.selectNodeContents(el);
        var n = linesIn(wr);
        if (n >= 3 && words.length / n <= 1.34) narrow.push('"' + label(el) + '" (' + words.length + ' words on ' + n + ' lines)');
      }
      if (brokenW.length < 3) {
        el.childNodes.forEach(function (c) {
          if (c.nodeType !== 3 || brokenW.length >= 3) return;
          var re = /[A-Za-z\u00C0-\u024F0-9]{2,}/g, m, guard2 = 0;
          while ((m = re.exec(c.nodeValue)) && guard2++ < 40 && brokenW.length < 3) {
            // an email address, a web address or a file name has to break somewhere: not a fault
            var v = c.nodeValue, s0 = m.index, e0 = m.index + m[0].length;
            while (s0 > 0 && !/\s/.test(v.charAt(s0 - 1))) s0--;
            while (e0 < v.length && !/\s/.test(v.charAt(e0))) e0++;
            var token = v.slice(s0, e0);
            if (/[@\/\\]|\w\.\w/.test(token)) continue;
            wr.setStart(c, m.index); wr.setEnd(c, m.index + m[0].length);
            if (linesIn(wr) > 1 && brokenW.indexOf(m[0]) === -1) brokenW.push(m[0]);
          }
        });
      }
    });
    if (narrow.length) flag(bigText ? 'P2' : 'P1', 'column too narrow', narrow.join(', ') +
      ' wrap to about one word a line; let the text take the full row (stack the neighbour under it at this size) or shorten it');
    if (brokenW.length) flag(bigText ? 'P2' : 'P1', 'word broken', '"' + brokenW.join('", "') +
      '" break in the middle of the word; size the text so its longest word fits (clamp with a smaller minimum) instead of letting it break');

    var breaks = 0, hr = document.createRange();
    Array.prototype.forEach.call(document.querySelectorAll('h1,h2,[role=heading]'), function (h) {
      if (breaks >= 2 || !visible(h) || parseFloat(cs(h).fontSize) < 28) return;
      hr.selectNodeContents(h);
      var rs = Array.prototype.filter.call(hr.getClientRects(), function (r) { return r.width > 1 && r.height > 1; });
      rs.sort(function (p, q) { return p.top - q.top; });
      var lines = [];
      rs.forEach(function (r) {
        var last = lines[lines.length - 1];
        if (last && r.top + r.height / 2 < last.bottom) {
          last.left = Math.min(last.left, r.left); last.right = Math.max(last.right, r.right);
          last.bottom = Math.max(last.bottom, r.bottom);
        } else lines.push({ left: r.left, right: r.right, bottom: r.bottom });
      });
      if (lines.length < 2) return;
      var widths = lines.map(function (l) { return l.right - l.left; });
      var widest = Math.max.apply(null, widths), end = widths[widths.length - 1];
      if (end < widest * 0.28) {
        breaks++;
        flag('P2', 'headline break', '"' + label(h) + '" ends with a short word alone on its last line; ' +
          'rebalance it (text-wrap: balance, a different width, or a non-breaking space)');
      } else if (lines.length >= (W >= 900 ? 4 : 6)) {
        breaks++;
        flag('P2', 'headline break', '"' + label(h) + '" runs to ' + lines.length + ' lines at this width; ' +
          'widen its column or reduce its size so it reads in ' + (W >= 900 ? '2 or 3' : 'fewer') + ' lines');
      }
    });

    // ---- names, labels, document -----------------------------------------
    var noAlt = document.querySelectorAll('img:not([alt])').length;
    if (noAlt) flag('P1', 'images', noAlt + ' without alt text (use alt="" if decorative)');
    var unl = [];
    Array.prototype.forEach.call(document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea'), function (el) {
      if (!visible(el)) return;
      var ok = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.closest('label') ||
        (el.id && document.querySelector('label[for="' + el.id + '"]'));
      if (!ok) unl.push(label(el));
    });
    if (unl.length) flag('P1', 'form labels', unl.length + ' fields without a label: ' + unl.slice(0, 4).join(', '));
    var unnamed = 0;
    Array.prototype.forEach.call(document.querySelectorAll('button,a[href],[role=button]'), function (el) {
      if (!visible(el)) return;
      var name = (el.innerText || '').trim() || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') ||
        el.getAttribute('title') || (el.querySelector('img[alt]:not([alt=""])') ? 'x' : '') ||
        (el.querySelector('svg title') ? 'x' : '');
      if (!name) unnamed++;
    });
    if (unnamed) flag('P1', 'accessible names', unnamed + ' buttons or links with no text or aria-label');
    if (!document.documentElement.getAttribute('lang')) flag('P2', 'document', 'html element has no lang attribute');
    var vp = document.querySelector('meta[name=viewport]');
    if (!vp) flag('P1', 'viewport', 'no viewport meta tag, so phones render a zoomed-out desktop page');
    else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\D|$)/.test(vp.content)) flag('P1', 'viewport', 'zoom is disabled');

    // ---- stylesheets: motion, focus ----------------------------------------
    var hasMotion = false, hasReduce = false, killsOutline = false, hasFocusVisible = false, hasDark = false;
    function scan(rules) {
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        if (r.media && r.cssRules) {
          var mt = r.media.mediaText || '';
          if (/prefers-reduced-motion/.test(mt)) hasReduce = true;
          if (/prefers-color-scheme:\s*dark/.test(mt)) hasDark = true;
          scan(r.cssRules); continue;
        }
        if (r.cssRules && !r.style) { scan(r.cssRules); continue; }
        if (r.type === 7 || (r.constructor && r.constructor.name === 'CSSKeyframesRule')) { hasMotion = true; continue; }
        if (r.cssText && r.cssText.indexOf('light-dark(') !== -1) hasDark = true;
        if (!r.style) continue;
        var st = r.selectorText || '';
        if ((r.style.transitionDuration && !/^0s?$/.test(r.style.transitionDuration)) ||
            (r.style.animationName && r.style.animationName !== 'none')) hasMotion = true;
        if (/:focus-visible/.test(st)) hasFocusVisible = true;
        if (/:focus(?!-)/.test(st) && /^(none|0|0px)/.test(r.style.outlineStyle === 'none' ? 'none' : (r.style.outline || ''))) killsOutline = true;
        else if (/^(\*|button|a|input|select|textarea)/.test(st) && (r.style.outlineStyle === 'none' || /^(none|0)/.test(r.style.outline || ''))) killsOutline = true;
      }
    }
    Array.prototype.forEach.call(document.styleSheets, function (sh) { try { scan(sh.cssRules); } catch (e) {} });
    if (hasMotion && !hasReduce) flag('P1', 'motion', 'animations or transitions exist but no prefers-reduced-motion rule');
    if (killsOutline && !hasFocusVisible) flag('P1', 'focus', 'focus outline removed with no :focus-visible replacement');

    // ---- content and look ---------------------------------------------------
    var bodyText = document.body.innerText || '';
    // ---- typefaces named but never loaded -------------------------------------
    // A family in the CSS renders only if the device has it or the page loads it. Named and not
    // loaded, every device shows a different fallback and the chosen voice is lost.
    var GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|inherit|initial|unset|-apple-system|blinkmacsystemfont|-webkit-.*)$/;
    var OSFONT = new RegExp('^(arial( black| narrow)?|helvetica( neue)?|times( new roman)?|georgia|verdana|tahoma|trebuchet ms|' +
      'courier( new)?|impact|segoe ui( variable)?( text| display)?|segoe print|roboto( mono| slab| flex)?|noto (sans|serif)( [a-z ]+)?|' +
      'ubuntu( mono)?|cantarell|sf pro( text| display| rounded)?|sf mono|sf compact( [a-z]+)?|san francisco|new york|menlo|monaco|' +
      'consolas|avenir( next)?( condensed)?|futura|gill sans|optima|palatino( linotype)?|book antiqua|baskerville|didot|bodoni 72|' +
      'hoefler text|iowan old style|charter|american typewriter|rockwell|copperplate|chalkboard( se)?|marker felt|comic sans ms|' +
      'lucida (grande|sans unicode|console|sans)|cambria|calibri|candara|constantia|corbel|franklin gothic medium|century gothic|' +
      'garamond|snell roundhand|bradley hand|zapfino|papyrus|brush script mt|apple chancery|apple color emoji|segoe ui emoji|' +
      'noto color emoji|dejavu (sans|serif|sans mono)|liberation (sans|serif|mono)|droid (sans|serif)( mono)?|pingfang (sc|tc|hk)|' +
      'hiragino (sans|kaku gothic pron?|mincho pron?)|yu gothic( ui)?|meiryo|microsoft yahei|simsun|malgun gothic|' +
      'apple sd gothic neo|geeza pro|sf arabic|kohinoor [a-z]+|thonburi|helvetica neue [a-z ]+|system|sans|mono)$');
    function installed(fam) {
      var c = cv.getContext('2d'), s = 'mmmmmmmmlliWQ@#0123456789 Hamburgefonstiv', hit = false;
      ['monospace', 'serif', 'sans-serif'].forEach(function (base) {
        c.font = '72px ' + base; var w0 = c.measureText(s).width;
        c.font = '72px "' + fam.replace(/"/g, '') + '", ' + base;
        if (Math.abs(c.measureText(s).width - w0) > 0.5) hit = true;
      });
      return hit;
    }
    var declared = {}, notLoaded = [], failedLoad = [];
    if (document.fonts && document.fonts.forEach) document.fonts.forEach(function (f) {
      var n = String(f.family).replace(/["']/g, '').trim().toLowerCase();
      (declared[n] = declared[n] || []).push(f.status);
    });
    Object.keys(families).forEach(function (fam) {
      if (!fam || GENERIC.test(fam)) return;
      var st = declared[fam];
      if (st) {
        if (st.indexOf('loaded') === -1 && st.indexOf('loading') === -1) failedLoad.push(families[fam] === 1 ? fam : families[fam]);
      } else if (!OSFONT.test(fam) && !installed(fam)) notLoaded.push(families[fam] === 1 ? fam : families[fam]);
    });
    if (notLoaded.length) flag('P1', 'typeface not loaded', '"' + notLoaded.slice(0, 4).join('", "') +
      '" ' + (notLoaded.length > 1 ? 'are' : 'is') + ' named first in the font stack but never loaded (no @font-face rule or font link), ' +
      'so every device shows a different fallback; load the font, or choose system faces on purpose');
    if (failedLoad.length) flag('P2', 'typeface did not load here', '"' + failedLoad.slice(0, 4).join('", "') +
      '" ' + (failedLoad.length > 1 ? 'are' : 'is') + ' declared but the font file did not load in this check (no network, or a wrong address); ' +
      'open the page with network access and confirm the face shows');

    // ---- links that go nowhere, phone links that dial another number -----------
    var noTarget = [], emptyLinks = 0, emptySample = '', telBad = [], standIn = [];
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (!visible(a)) return;
      var h = (a.getAttribute('href') || '').trim();
      if (h === '' || h === '#' || /^javascript:/i.test(h)) { emptyLinks++; if (!emptySample) emptySample = label(a); return; }
      if (h.charAt(0) === '#') {
        var id = h.slice(1);
        try { id = decodeURIComponent(id); } catch (e) {}
        if (!document.getElementById(id) && !document.getElementsByName(id).length && noTarget.length < 4)
          noTarget.push('"' + label(a) + '" (' + h + ')');
        return;
      }
      if (/^tel:/i.test(h)) {
        var d1 = h.replace(/\D/g, '').replace(/^0+/, ''), d2 = (a.innerText || '').replace(/\D/g, '').replace(/^0+/, '');
        var said = '"' + label(a) + '" dials ' + h.slice(4);
        if (d2.length >= 6 && d1.slice(-d2.length) !== d2 && d2.slice(-d1.length) !== d1 && telBad.length < 3 &&
            telBad.indexOf(said) === -1) telBad.push(said);
        return;
      }
      var host = (h.match(/^https?:\/\/([^\/?#:]+)/i) || [])[1];
      if (host && /(^|\.)(example|test|invalid)$|(^|\.)example\.(com|org|net)$/i.test(host) && standIn.length < 3 &&
          standIn.indexOf('"' + label(a) + '" (' + host + ')') === -1) standIn.push('"' + label(a) + '" (' + host + ')');
    });
    if (noTarget.length) flag('P1', 'link to nothing', noTarget.join(', ') +
      ': no part of the page has that id; give the target the id or change the link');
    if (telBad.length) flag('P1', 'phone link dials another number', telBad.join(', ') +
      '; the number in the link must be the number shown');
    if (standIn.length) flag('P2', 'stand-in link', standIn.join(', ') +
      ': that address does not exist; list it under To replace, and give people a working route beside it (the phone number, a form)');
    if (emptyLinks) flag('P2', 'links with no destination', emptyLinks + (emptyLinks > 1 ? ' links go' : ' link goes') +
      ' nowhere (href="#"), for example "' + emptySample + '"; point each at its section or screen, or make it a button if it acts in place');

    var ph = bodyText.match(/lorem ipsum|dolor sit amet|john doe|jane doe|your (title|text|name) here|placeholder text/i);
    if (ph) flag('P2', 'placeholder content', '"' + ph[0] + '" found; use realistic content');
    var emoji = 0;
    try {
      var re = new RegExp('\\p{Extended_Pictographic}', 'gu');
      Array.prototype.forEach.call(document.querySelectorAll('button,a,nav,h1,h2,h3,[role=button],[role=tab]'), function (el) {
        var mm = (el.innerText || '').match(re); if (mm) emoji += mm.length;
      });
    } catch (e) {}
    if (emoji) flag('P2', 'emoji as icons', emoji + ' emoji inside buttons, links, navigation or headings');
    var grad = 0, blur = 0, shadow = 0, purple = 0;
    Array.prototype.forEach.call(document.querySelectorAll('body, body *'), function (el) {
      var s = cs(el);
      if (/gradient/.test(s.backgroundImage)) {
        grad++;
        var cols = s.backgroundImage.match(/rgba?\([^)]+\)|oklch\([^)]+\)|#[0-9a-f]{3,8}/gi) || [];
        cols.forEach(function (c) { var v = rgba(c); if (v[2] > 150 && v[2] > v[1] * 1.25 && v[0] > 70) purple++; });
      }
      if ((s.backdropFilter && s.backdropFilter !== 'none') || (s.webkitBackdropFilter && s.webkitBackdropFilter !== 'none')) blur++;
      if (s.boxShadow && s.boxShadow !== 'none') shadow++;
    });
    if (purple >= 2) flag('P2', 'generated look', 'purple or violet gradient used; make sure it comes from the brief, not from habit');

    var sizeKeys = Object.keys(sizes).map(Number).sort(function (a, b) { return a - b; });
    var fams = Object.keys(families);
    if (sizeKeys.length > 8) flag('P2', 'type scale', sizeKeys.length + ' text sizes in use (aim for 6 or fewer)');
    if (fams.length > 3) flag('P2', 'typefaces', fams.length + ' font families in use');
    sizeList.sort(function (a, b) { return a[0] - b[0]; });
    var acc = 0, median = 0;
    for (var i = 0; i < sizeList.length; i++) { acc += sizeList[i][1]; if (acc >= totalChars / 2) { median = sizeList[i][0]; break; } }

    // ---- pictures: how much of the view each drawing or image covers ----------
    var pics = [];
    Array.prototype.forEach.call(document.querySelectorAll('svg,img,canvas,video'), function (p) {
      if (p.ownerSVGElement || !visible(p)) return;
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      var parts = p.tagName.toLowerCase() === 'svg'
        ? p.querySelectorAll('path,circle,ellipse,rect,polygon,polyline,line,use,image') : [p];
      Array.prototype.forEach.call(parts, function (s) {
        var r = s.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.width * r.height > W * H * 0.5) return; // nothing, or a ground
        x0 = Math.min(x0, Math.max(0, r.left)); y0 = Math.min(y0, Math.max(0, r.top));
        x1 = Math.max(x1, Math.min(W, r.right)); y1 = Math.max(y1, Math.min(H, r.bottom));
      });
      if (x1 > x0 && y1 > y0) pics.push(Math.round(1000 * (x1 - x0) * (y1 - y0) / (W * H)) / 10);
    });

    info = {
      viewport: W + 'x' + H, pageHeight: document.documentElement.scrollHeight, dark: darkPref,
      darkStyles: hasDark, textSizes: sizeKeys, medianTextSize: median, families: fams,
      weights: Object.keys(weights).map(Number).sort(), textColors: Object.keys(textColors).length,
      gradients: grad, blurLayers: blur, shadows: shadow,
      centeredTextPercent: totalChars ? Math.round(100 * centered / totalChars) : 0,
      textBlocks: textEls.length,
      textBox: boxes.length ? tb.map(Math.round) : null,
      pictures: pics,
      groundDark: (function () {   // a page that is dark by design already serves dark mode
        var g = rgba(cs(document.body).backgroundColor);
        if (g[3] < 0.5) g = rgba(cs(document.documentElement).backgroundColor);
        return g[3] >= 0.5 && lum(g) < 0.18;
      })(),
      edgeShare: boxes.length ? [
        boxes.filter(function (b) { return b.rects.some(function (r) { return r[0] - tb[0] < 3; }); }).length,
        boxes.filter(function (b) { return b.rects.some(function (r) { return tb[2] - r[2] < 3; }); }).length
      ] : null
    };
    if (typeof ovFlag !== 'undefined' && ovFlag) {
      var cause = overflowCause();
      if (cause) ovFlag.detail = ovHead + '; cause: ' + cause + ovTail;
    }
    var order = { P0: 0, P1: 1, P2: 2 };
    flags.sort(function (a, b) { return order[a.sev] - order[b.sev]; });
    return { flags: flags, info: info };
  }

  function finish() {
    var report, hit = document.createElement('style');
    hitStyle = hit;
    // make every layer answer hit-testing while measuring, so decorative layers are seen
    hit.textContent = '*{pointer-events:auto !important}';
    (document.head || document.documentElement).appendChild(hit);
    try { report = measure(); } catch (e) { report = { error: String(e && e.stack || e), flags: [], info: {} }; }
    finally { hit.remove(); }
    window.__maxDesignReport = report;
    try { if (window.parent !== window) window.parent.postMessage({ maxDesignReport: JSON.stringify(report) }, '*'); } catch (e) {}
    return report;
  }

  if (document.readyState === 'complete') return finish();
  window.addEventListener('load', function () {
    var go = function () { setTimeout(finish, 150); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go, go); else go();
  });
})();
