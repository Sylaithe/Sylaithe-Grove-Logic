// Site search. Runs entirely in the reader's browser: the query is never sent anywhere or put in the URL.
(function () {
  var q = document.getElementById('q'), list = document.getElementById('search-results'),
      status = document.getElementById('search-status'), form = document.getElementById('search-form');
  if (!q) return;
  var pages = null, loading = null, timer, MAX = 30;

  function norm(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019\u02bb\u02bc]/g, "'").toLowerCase();
  }
  function plain(s) { var el = document.createElement('textarea'); el.innerHTML = s; return el.value; } // &amp; -> &
  function load() {
    if (!loading) loading = fetch('/search.json').then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      pages = d.map(function (p) { p.t = plain(p.t); p.d = plain(p.d); p.c = plain(p.c); return { p: p, t: norm(p.t), d: norm(p.d), c: norm(p.c) }; });
    }).catch(function (e) { loading = null; throw e; });
    return loading;
  }
  function count(s, w) { var n = 0, i = -1; while ((i = s.indexOf(w, i + 1)) > -1 && n < 20) n++; return n; }
  function words(s) {
    return norm(s).split(/[^\p{L}\p{N}']+/u).filter(function (w) { return w.length > 1; }).map(function (w) {
      // "forests" also finds "forest", and "firefly" also finds "fireflies"
      if (w.length > 5 && /(ies|[^aeiou]y)$/.test(w)) return w.replace(/(ies|y)$/, '');
      return w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
    });
  }
  function score(x, ws, phrase) {
    var total = 0, hit = 0;
    ws.forEach(function (w) {
      var s = count(x.t, w) * 40 + count(x.d, w) * 12 + Math.min(count(x.c, w), 10);
      if (s) hit++;
      total += s;
    });
    if (ws.length > 1) { if (x.t.indexOf(phrase) > -1) total += 80; if (x.c.indexOf(phrase) > -1) total += 25; }
    return { hit: hit, total: total };
  }
  function mark(el, text, ws) {
    var low = norm(text);
    if (low.length !== text.length) { el.textContent = text; return; }
    var i = 0;
    while (i < text.length) {
      var at = -1, len = 0;
      ws.forEach(function (w) { var k = low.indexOf(w, i); if (k > -1 && (at < 0 || k < at)) { at = k; len = w.length; } });
      if (at < 0) break;
      el.appendChild(document.createTextNode(text.slice(i, at)));
      var m = document.createElement('mark'); m.textContent = text.slice(at, at + len); el.appendChild(m);
      i = at + len;
    }
    el.appendChild(document.createTextNode(text.slice(i)));
  }
  function snippet(x, ws) {
    var at = -1;
    ws.forEach(function (w) { var k = x.c.indexOf(w); if (k > -1 && (at < 0 || k < at)) at = k; });
    if (at < 0) return x.p.d || x.p.c.slice(0, 180);
    var a = Math.max(0, at - 70), s = x.p.c.slice(a, a + 200);
    return (a ? '…' + s.replace(/^\S*\s/, '') : s) + '…';
  }
  function run() {
    var ws = words(q.value);
    list.textContent = '';
    if (!ws.length) { status.textContent = ''; return; }
    if (!pages) {
      status.textContent = 'Gathering the pages…';
      load().then(run, function () { status.textContent = "The search couldn't load. Try again in a minute."; });
      return;
    }
    var phrase = norm(q.value).trim();
    var found = pages.map(function (x) { var s = score(x, ws, phrase); return { x: x, hit: s.hit, total: s.total }; })
      .filter(function (r) { return r.hit; });
    var all = found.filter(function (r) { return r.hit === ws.length; }), partial = !all.length && found.length;
    found = (all.length ? all : found).sort(function (a, b) { return b.hit - a.hit || b.total - a.total; });
    status.textContent = !found.length ? 'Nothing found. Try fewer words or a simpler one.'
      : partial ? 'No page has all of those words. These have some of them.'
      : found.length > MAX ? found.length + ' pages found. Showing the best ' + MAX + '.'
      : found.length + (found.length === 1 ? ' page found.' : ' pages found.');
    found.slice(0, MAX).forEach(function (r) {
      var li = document.createElement('li'), a = document.createElement('a'), p = document.createElement('p');
      a.href = r.x.p.u; a.textContent = r.x.p.t; mark(p, snippet(r.x, ws), ws);
      li.appendChild(a); li.appendChild(p); list.appendChild(li);
    });
  }
  q.addEventListener('focus', function () { load().catch(function () {}); });
  q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(timer); run(); });
})();
