<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#020c18">
<!-- NAUTILUS scheda.html v1.1 -- 2026-12-04. v1.1: grafico delle prossime 12 ore (modello ora per ora, previsione, frecce di direzione) e ora vera sulle bussole di previsione. v1.0: Scheda grafica di una zona (link dal bot Telegram del vento). Legge UNA sola azione del motore, action=scheda&zone=<chiave>, che da' gli stessi valori del bot piu' 24 ore di serie. -->
<title>NAUTILUS -- Scheda zona</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='46' fill='%23030e1c' stroke='%230af0ff' stroke-width='6'/%3E%3Cpolygon points='50,14 43,54 50,48 57,54' fill='%230af0ff'/%3E%3Cpolygon points='50,86 43,50 50,56 57,50' fill='%233a7090'/%3E%3C/svg%3E">
<style>
:root { --bg:#020c18; --surface:#071828; --card:#0a2035; --border:#0e3050; --accent:#0af0ff; --gold:#f0b429; --danger:#ff4444; --safe:#22dd88; --warn:#ffaa00; --text:#c8dff0; --muted:#7aaac0; --white:#eaf4ff; }
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
html, body { background: var(--bg); color: var(--text); font-family: -apple-system, 'DM Sans', 'Segoe UI', sans-serif; }
body { max-width: 640px; margin: 0 auto; padding: 14px 14px 40px; font-size: 16px; }
.mono { font-family: 'DM Mono', ui-monospace, Menlo, monospace; }
header { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
header svg { width: 44px; height: 44px; flex-shrink: 0; }
h1 { font-size: 1.35rem; color: var(--white); line-height: 1.15; font-weight: 600; }
.sub { font-size: 0.8rem; color: var(--muted); margin-top: 2px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 4px; }
.chips a { padding: 6px 11px; border: 1px solid var(--border); border-radius: 999px; font-size: 0.82rem; color: var(--muted); text-decoration: none; background: var(--surface); }
.chips a.on { border-color: var(--accent); color: var(--accent); }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; margin-top: 12px; }
.card h2 { font-size: 0.78rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); font-weight: 600; margin-bottom: 8px; }
.row { display: flex; align-items: center; gap: 14px; }
.big { font-size: 2.6rem; line-height: 1; color: var(--accent); font-weight: 600; }
.unit { font-size: 0.9rem; color: var(--muted); margin-left: 4px; font-weight: 400; }
.dirtxt { font-size: 1.15rem; color: var(--white); margin-top: 4px; }
.small { font-size: 0.8rem; color: var(--muted); }
.delta { display: inline-block; margin-top: 6px; font-size: 0.85rem; padding: 3px 9px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border); margin-right: 6px; }
.up { color: var(--warn); } .down { color: var(--accent); } .flat { color: var(--muted); }
.fc { display: flex; gap: 10px; }
.fc > div { flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 10px 6px; text-align: center; }
.fc .t { font-size: 0.75rem; color: var(--muted); margin-bottom: 4px; }
.fc .v { font-size: 1.35rem; color: var(--white); font-weight: 600; }
.fc svg { width: 84px; height: 84px; }
.note { margin-top: 10px; font-size: 0.8rem; color: var(--muted); border-left: 3px solid var(--border); padding-left: 9px; }
.err { color: var(--danger); padding: 20px 0; }
svg.chart { width: 100%; height: auto; display: block; }
button { background: var(--surface); color: var(--accent); border: 1px solid var(--accent); border-radius: 10px; padding: 8px 14px; font-size: 0.85rem; margin-top: 14px; }
footer { margin-top: 22px; font-size: 0.72rem; color: var(--muted); text-align: center; }
</style>
</head>
<body>
<header>
  <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#030e1c" stroke="#0af0ff" stroke-width="5"/><polygon points="50,14 43,54 50,48 57,54" fill="#0af0ff"/><polygon points="50,86 43,50 50,56 57,50" fill="#3a7090"/><circle cx="50" cy="50" r="4" fill="#020c18" stroke="#0af0ff" stroke-width="2"/></svg>
  <div><h1 id="titolo">NAUTILUS</h1><div class="sub" id="sottotitolo">carico...</div></div>
</header>
<div class="chips" id="chips"></div>
<div id="corpo"></div>
<button id="agg" type="button">Aggiorna</button>
<footer>NAUTILUS scheda v1.1 · dati del motore (stessi del bot Telegram) · ora italiana</footer>

<script>
(function () {
  'use strict';
  var ENGINE = 'https://nautilus-red.vercel.app/api/engine';
  var DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  function $(id) { return document.getElementById(id); }
  function dirName(d) { return (d === null || d === undefined || isNaN(d)) ? '' : DIRS[Math.round((((d % 360) + 360) % 360) / 45) % 8]; }
  function num(v, dec) { return (v === null || v === undefined || isNaN(v)) ? '–' : (Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec)).toString().replace('.', ','); }
  function sq(kn) { if (kn === null || kn === undefined) return '#7aaac0'; return kn < 7 ? '#3d8bff' : kn < 12 ? '#22dd88' : kn < 18 ? '#f0d020' : kn < 25 ? '#ff9a2e' : kn < 34 ? '#ff4444' : '#b44cff'; }
  function hhmm(iso) { try { return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso)); } catch (e) { return ''; } }
  function dm(iso) { try { return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit' }).format(new Date(iso)); } catch (e) { return ''; } }
  function dlt(d, unit, flat, dec) {
    if (d === null || d === undefined) return '<span class="delta flat">–</span>';
    var cls = Math.abs(d) < flat ? 'flat' : (d > 0 ? 'up' : 'down'), a = Math.abs(d) < flat ? '→' : (d > 0 ? '↗' : '↘');
    return '<span class="delta ' + cls + '">' + a + ' ' + (d > 0 ? '+' : '') + num(d, dec) + ' ' + unit + '</span>';
  }
  // bussola: stessa convenzione della pagina index: la punta azzurra indica DA DOVE viene il vento
  function compass(dir, kn, size) {
    var col = sq(kn), rot = (dir === null || dir === undefined || isNaN(dir)) ? null : Math.round(dir);
    var s = '<svg viewBox="0 0 100 100" style="width:' + size + 'px;height:' + size + 'px" aria-label="direzione">' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#0af0ff" stroke-width="2.5" opacity="0.6"/><circle cx="50" cy="50" r="43" fill="#030e1c"/>' +
      '<g stroke="#0af0ff" stroke-width="2" opacity="0.9"><line x1="50" y1="3" x2="50" y2="12"/><line x1="50" y1="88" x2="50" y2="97"/><line x1="3" y1="50" x2="12" y2="50"/><line x1="88" y1="50" x2="97" y2="50"/></g>' +
      '<g stroke="#4dd8e8" stroke-width="1.2" opacity="0.7"><line x1="19" y1="19" x2="24" y2="24"/><line x1="81" y1="19" x2="76" y2="24"/><line x1="19" y1="81" x2="24" y2="76"/><line x1="81" y1="81" x2="76" y2="76"/></g>' +
      '<text x="50" y="22" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">N</text><text x="50" y="94" text-anchor="middle" fill="#a0d8f0" font-size="9" font-weight="bold">S</text>' +
      '<text x="10" y="54" text-anchor="middle" fill="#a0d8f0" font-size="9" font-weight="bold">O</text><text x="90" y="54" text-anchor="middle" fill="#a0d8f0" font-size="9" font-weight="bold">E</text>';
    if (rot !== null) s += '<g transform="rotate(' + rot + ',50,50)"><polygon points="50,18 44,53 50,49 56,53" fill="' + col + '"/><polygon points="50,84 44,51 50,55 56,51" fill="#3a7090"/></g>';
    return s + '<circle cx="50" cy="50" r="5" fill="#020c18" stroke="' + col + '" stroke-width="2.5"/></svg>';
  }
  // grafico a linee: serie = [{v:[...], col, w, dots}], ore = ISO; minSpan = escursione minima della scala; zero = parte da 0
  function chart(ore, series, opt) {
    var W = 600, H = 170, L = 40, R = 10, T = 10, B = 24, all = [];
    series.forEach(function (s) { s.v.forEach(function (x) { if (x !== null && x !== undefined) all.push(x); }); });
    if (all.length < 2) return '<div class="small">Dati insufficienti per il grafico.</div>';
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (opt.zero) lo = 0;
    var span = Math.max(hi - lo, opt.minSpan || 1); if (!opt.zero) { var mid = (hi + lo) / 2; lo = mid - span / 2; hi = mid + span / 2; } else { hi = lo + span; }
    var n = ore.length, X = function (i) { return L + (W - L - R) * i / (n - 1); }, Y = function (v) { return T + (H - T - B) * (1 - (v - lo) / (hi - lo)); };
    var g = '';
    for (var k = 0; k <= 3; k++) { var yv = lo + (hi - lo) * k / 3, yy = Y(yv); g += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="#0e3050" stroke-width="1"/><text x="' + (L - 6) + '" y="' + (yy + 4) + '" text-anchor="end" fill="#7aaac0" font-size="12">' + num(yv, opt.dec || 0) + '</text>'; }
    for (var i = 0; i < n; i += 4) g += '<text x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="' + (i >= n - 2 ? 'end' : 'middle') + '" fill="#7aaac0" font-size="12">' + hhmm(ore[i]) + '</text>';
    series.forEach(function (s) {
      var d = '', pen = false;
      s.v.forEach(function (x, i) { if (x === null || x === undefined) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x).toFixed(1) + ' '; pen = true; });
      if (!s.dots) g += '<path d="' + d + '" fill="none" stroke="' + s.col + '" stroke-width="' + (s.w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"' + (s.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
      s.v.forEach(function (x, i) { if (x !== null && x !== undefined && (s.dots || s.last && i === n - 1)) g += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(x).toFixed(1) + '" r="' + (s.dots ? 2.5 : 3.5) + '" fill="' + s.col + '"/>'; });
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + g + '</svg>';
  }
  function legend(items) { return '<div class="small" style="margin-top:4px">' + items.map(function (i) { return '<span style="color:' + i[0] + '">●</span> ' + i[1]; }).join(' &nbsp; ') + '</div>'; }

  // grafico delle prossime 12 ore: modello ora per ora (action=grid, lo stesso della pagina previsioni), punti della previsione e freccia di direzione sotto ogni ora.
  // La freccia indica VERSO DOVE VA il vento (come sulla mappa previsioni); la bussola sopra indica da dove viene (come in index).
  function fc12Chart(pts, ours) {
    var W = 600, H = 262, L = 34, R = 8, T = 26, PB = 168, n = 12, i, hi = 10;
    pts.forEach(function (p) { if (p) { hi = Math.max(hi, p.speed || 0, p.gust || 0); } });
    Object.keys(ours).forEach(function (k) { hi = Math.max(hi, ours[k].kn); });
    hi = Math.ceil(hi / 5) * 5;
    var X = function (c) { return L + (W - L - R) * (c - 0.5) / n; }, Y = function (v) { return T + (PB - T) * (1 - v / hi); }, g = '';
    for (var k = 0; k <= 3; k++) { var yv = hi * k / 3, yy = Y(yv); g += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="#0e3050"/><text x="' + (L - 6) + '" y="' + (yy + 4) + '" text-anchor="end" fill="#7aaac0" font-size="12">' + num(yv, 0) + '</text>'; }
    var d = '', pen = false;
    pts.forEach(function (p, j) { if (!p || p.speed === null || p.speed === undefined) { pen = false; return; } d += (pen ? 'L' : 'M') + X(j + 1).toFixed(1) + ' ' + Y(p.speed).toFixed(1) + ' '; pen = true; });
    g += '<path d="' + d + '" fill="none" stroke="#7aaac0" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>';
    pts.forEach(function (p, j) {
      var cx = X(j + 1), lab = p && p.time ? p.time.slice(0, 2) : '';
      if (p && p.speed !== null && p.speed !== undefined) {
        if (p.gust) g += '<circle cx="' + cx.toFixed(1) + '" cy="' + Y(p.gust).toFixed(1) + '" r="2.5" fill="#f0b429"/>';
        g += '<circle cx="' + cx.toFixed(1) + '" cy="' + Y(p.speed).toFixed(1) + '" r="4.5" fill="' + sq(p.speed) + '"/>' +
          '<text x="' + cx.toFixed(1) + '" y="' + (Y(p.speed) + 17).toFixed(1) + '" text-anchor="middle" fill="#c8dff0" font-size="12">' + Math.round(p.speed) + '</text>';
        var rot = (p.dir === null || p.dir === undefined) ? null : (Math.round(p.dir) + 180) % 360, col = sq(p.speed);
        if (rot !== null) g += '<g transform="translate(' + cx.toFixed(1) + ',196) rotate(' + rot + ')"><line x1="0" y1="9" x2="0" y2="-7" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/><polygon points="0,-12 -5,-4 5,-4" fill="' + col + '"/></g>' +
          '<text x="' + cx.toFixed(1) + '" y="224" text-anchor="middle" fill="#a0d8f0" font-size="11">' + dirName(p.dir) + '</text>';
      }
      g += '<text x="' + cx.toFixed(1) + '" y="248" text-anchor="middle" fill="#7aaac0" font-size="12">' + lab + '</text>';
      var o = ours[lab]; if (o) g += '<circle cx="' + cx.toFixed(1) + '" cy="' + Y(o.kn).toFixed(1) + '" r="10" fill="none" stroke="#0af0ff" stroke-width="2.5"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (Y(o.kn) - 14).toFixed(1) + '" text-anchor="middle" fill="#0af0ff" font-size="13" font-weight="bold">' + o.kn + '</text>';
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + g + '</svg>';
  }
  function load12(s) {
    var box = $('fc12'); if (!box) return;
    box.innerHTML = '<div class="small">Carico le prossime 12 ore...</div>';
    fetch(ENGINE + '?action=grid&lats=' + s.lat + '&lons=' + s.lon, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (g) {
      var P = g && g.points && g.points[0], fc = P && P.forecast; if (!fc) { box.innerHTML = '<div class="small">Previsione oraria del modello non disponibile.</div>'; return; }
      var pts = [], ours = {}, f = s.previsione || {};
      for (var i = 1; i <= 12; i++) pts.push(fc['h' + i] || null);
      ['h1', 'h3', 'h6', 'h9', 'h12'].forEach(function (k) { if (f[k] && f.ore && f.ore[k]) ours[hhmm(f.ore[k]).slice(0, 2)] = f[k]; });
      box.innerHTML = '<div class="small" style="margin-bottom:4px">Prossime 12 ore, ora per ora</div>' + fc12Chart(pts, ours) +
        legend([['#7aaac0', 'modello'], ['#0af0ff', 'previsione (cerchio)'], ['#f0b429', 'raffiche']]) +
        '<div class="small" style="margin-top:2px">Sotto ogni ora: la freccia indica verso dove va il vento. Le ore della previsione contano dall’uscita.</div>';
    }).catch(function () { box.innerHTML = '<div class="small">Previsione oraria del modello non disponibile.</div>'; });
  }

  function render(d) {
    var s = d.scheda, v = s.vento, t = s.temperatura, p = s.pressione, f = s.previsione, ser = d.serie;
    $('titolo').textContent = s.nome;
    $('sottotitolo').textContent = 'aggiornata alle ' + hhmm(d.ts) + ' del ' + dm(d.ts) + ' · dato dell’ora ' + hhmm(s.ora_record);
    var chips = '', gr = d.gruppi && d.gruppi[0];
    if (gr) chips = gr.zone.map(function (z) { return '<a href="?zona=' + z.zona + '" class="' + (z.zona === s.zona ? 'on' : '') + '">' + z.nome + '</a>'; }).join('');
    $('chips').innerHTML = chips;
    var h = '';
    h += '<div class="card"><h2>Vento</h2><div class="row">' + compass(v.dir, v.kn, 130) + '<div>' +
      '<div class="big" style="color:' + sq(v.kn) + '">' + num(v.kn, 0) + '<span class="unit">kn</span></div>' +
      '<div class="dirtxt">da ' + dirName(v.dir) + (v.dir !== null && v.dir !== undefined ? ' <span class="small">(' + Math.round(v.dir) + '°)</span>' : '') + '</div>' +
      (v.raffica ? '<div class="small">raffiche ' + num(v.raffica, 0) + ' kn</div>' : '') +
      '</div></div><div>' + dlt(v.var_1h, 'kn nell’ultima ora', 1, 0) + dlt(v.var_3h, 'kn nelle 3 ore', 2, 0) + '</div>' +
      '<div class="note">Lettura delle ' + hhmm(v.ora) + (v.fonte ? ' · ' + v.fonte : '') + (v.nota ? '<br>' + v.nota : '') + '</div></div>';
    h += '<div class="card"><h2>Vento: ultime 24 ore</h2>' + chart(ser.ore, [{ v: ser.vento_modello, col: '#7aaac0', w: 2, dash: true }, { v: ser.vento_obs, col: '#0af0ff', w: 2.8, last: true }, { v: ser.raffica, col: '#f0b429', dots: true }], { zero: true, minSpan: 10 }) +
      legend([['#0af0ff', 'misurato'], ['#7aaac0', 'modello'], ['#f0b429', 'raffiche']]) + '</div>';
    var oreF = (f && f.ore) || {}, lab = function(k, fb) { return oreF[k] ? 'alle ' + hhmm(oreF[k]) : fb; };
    h += '<div class="card"><h2>Previsione</h2><div class="fc">' +
      [[lab('h3', 'tra 3 ore'), f && f.h3], [lab('h6', 'tra 6 ore'), f && f.h6]].map(function (x) { var q = x[1]; if (!q) return '<div><div class="t">' + x[0] + '</div><div class="v">–</div></div>'; var deg = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SO: 225, O: 270, NO: 315, NNE: 22, ENE: 67, ESE: 112, SSE: 157, SSO: 202, OSO: 247, ONO: 292, NNO: 337 }[q.dir]; return '<div><div class="t">' + x[0] + '</div>' + compass(deg === undefined ? null : deg, q.kn, 84) + '<div class="v" style="color:' + sq(q.kn) + '">' + q.kn + ' kn</div><div class="small">da ' + (q.dir || '–') + '</div></div>'; }).join('') +
      '</div><div id="fc12" style="margin-top:12px"></div>' + (f && f.fatta ? '<div class="note">Previsione delle ' + hhmm(f.fatta) + ' del ' + dm(f.fatta) + '</div>' : '') + '</div>';
    h += '<div class="card"><h2>Pressione</h2><div class="row"><div class="big" style="color:#c8dff0">' + num(p.hpa, 0) + '<span class="unit">hPa</span></div></div><div>' + dlt(p.var_1h, 'hPa nell’ultima ora', 0.3, 1) + dlt(p.var_3h, 'hPa nelle 3 ore', 1, 1) + '</div>' +
      chart(ser.ore, [{ v: ser.pressione, col: '#c8dff0', w: 2.8, last: true }], { minSpan: 4, dec: 0 }) + '<div class="small">La scala ha un minimo di 4 hPa: una pressione ferma resta piatta.</div></div>';
    h += '<div class="card"><h2>Temperatura</h2><div class="row"><div class="big" style="color:#ffcf8a">' + num(t.c, 1) + '<span class="unit">°C</span></div></div><div>' + dlt(t.var_1h, '° nell’ultima ora', 0.3, 1) + dlt(t.var_3h, '° nelle 3 ore', 0.5, 1) + '</div>' +
      chart(ser.ore, [{ v: ser.temperatura, col: '#ffcf8a', w: 2.8, last: true }], { minSpan: 4, dec: 0 }) + '</div>';
    $('corpo').innerHTML = h;
    load12(s);
  }
  function load() {
    var z = (new URLSearchParams(location.search).get('zona') || 'livorno').replace(/[^a-z_]/g, '');
    $('corpo').innerHTML = '<div class="card small">Carico i dati di ' + z + '...</div>';
    fetch(ENGINE + '?action=scheda&zone=' + encodeURIComponent(z), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) { $('corpo').innerHTML = '<div class="err">Zona non disponibile' + (d && d.error ? ': ' + d.error : '') + '.</div>'; return; }
      render(d);
    }).catch(function (e) { $('corpo').innerHTML = '<div class="err">Errore di rete: ' + e.message + '</div>'; });
  }
  $('agg').addEventListener('click', load);
  setInterval(load, 5 * 60 * 1000);
  load();
})();
</script>
</body>
</html>
