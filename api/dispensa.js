// DISPENSA - Vercel API - dispensa.js - v1.0.0 - by mdisailor engine
// Inventario alimenti: inserimento e scarico a voce (testo dettato), lista per scadenza, brief mattutino.
// Endpoint: /api/dispensa?action=<ping|list|add|use|save|delete|brief|config|log>  (tutto autenticato tranne ping)
// Autenticazione: intestazione x-dispensa-key (oppure ?k=) con una delle chiavi in DISPENSA_KEYS = "Nome1:chiave1,Nome2:chiave2".
// Dati: Upstash Redis (stesse variabili di Nautilus), solo chiavi con prefisso "dispensa:". Non tocca nessuna chiave di Nautilus.
// Claude (ANTHROPIC_KEY) serve solo per interpretare il testo dettato (add, use); mai senza chiave valida.

var crypto = require('crypto');

var VERSION = '1.0.0';
var K_ITEMS = 'dispensa:items';   // hash: id -> JSON articolo
var K_CFG = 'dispensa:config';    // stringa JSON: { locations: [...] }
var K_LOG = 'dispensa:log';       // lista (cap 500): ultime operazioni, serve anche per ritrovare un ditato non capito
var DEFAULT_LOCATIONS = ['Frigo', 'Congelatore', 'Credenza 1', 'Credenza 2', 'Credenza 3'];
var MAX_TEXT = 2500;
var MAX_ITEMS = 1500;

// ---------- Redis (REST Upstash) ----------
async function kv(cmd) {
  var url = process.env.UPSTASH_REDIS_REST_URL, tok = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !tok) throw new Error('Redis non configurato');
  var r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  var j = await r.json();
  if (j.error) throw new Error('kv: ' + j.error);
  return j.result;
}

// ---------- utilita' ----------
function todayRome() {
  // en-CA da' YYYY-MM-DD; timeZone esplicito (lezione Nautilus: mai affidarsi al fuso del server)
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function weekdayRome() {
  return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', weekday: 'long' }).format(new Date());
}
function validDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  var d = new Date(s + 'T00:00:00Z');
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
function dayDiff(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); }
function newId() { return Date.now().toString(36) + crypto.randomBytes(3).toString('hex'); }
function r2(n) { return Math.round(n * 100) / 100; }
function sha(s) { return crypto.createHash('sha256').update(String(s)).digest(); }

function getUser(req) {
  var cfg = process.env.DISPENSA_KEYS || '';
  var key = req.headers['x-dispensa-key'] || (req.query && req.query.k) || '';
  if (!cfg || !key) return null;
  var found = null;
  cfg.split(',').forEach(function (pair) {
    var i = pair.indexOf(':'); if (i < 1) return;
    var name = pair.slice(0, i).trim(), k = pair.slice(i + 1).trim();
    if (k && crypto.timingSafeEqual(sha(k), sha(key))) found = name;
  });
  return found;
}

function bodyOf(req) {
  var b = req.body;
  if (b && typeof b === 'object' && !Buffer.isBuffer(b)) return b;
  if (typeof b === 'string') { try { var j = JSON.parse(b); if (j && typeof j === 'object') return j; } catch (e) { } return { text: b }; }
  return {};
}

async function getConfig() {
  var raw = await kv(['GET', K_CFG]);
  var c = null; try { c = raw ? JSON.parse(raw) : null; } catch (e) { }
  var locs = c && Array.isArray(c.locations) && c.locations.length ? c.locations : DEFAULT_LOCATIONS;
  return { locations: locs };
}

async function getItems() {
  var flat = await kv(['HGETALL', K_ITEMS]) || [];
  var out = [];
  for (var i = 0; i + 1 < flat.length; i += 2) { try { var it = JSON.parse(flat[i + 1]); if (it && it.id) out.push(it); } catch (e) { } }
  return out;
}

function sortItems(items) {
  return items.slice().sort(function (a, b) {
    if (a.scadenza && b.scadenza) { if (a.scadenza !== b.scadenza) return a.scadenza < b.scadenza ? -1 : 1; }
    else if (a.scadenza) return -1; else if (b.scadenza) return 1;
    return String(a.nome).localeCompare(String(b.nome), 'it');
  });
}

async function logOp(user, entry) {
  try { entry.t = new Date().toISOString(); entry.u = user; await kv(['LPUSH', K_LOG, JSON.stringify(entry)]); await kv(['LTRIM', K_LOG, 0, 499]); } catch (e) { }
}

// ---------- Claude ----------
async function claude(system, user, maxTokens) {
  var key = process.env.ANTHROPIC_KEY;
  if (!key) throw new Error('ANTHROPIC_KEY non configurata');
  var model = process.env.DISPENSA_MODEL || 'claude-sonnet-4-6';
  var r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: model, max_tokens: maxTokens || 1500, system: system, messages: [{ role: 'user', content: user }] })
  });
  var j = await r.json();
  if (!r.ok) throw new Error('anthropic ' + r.status + ' ' + ((j.error && j.error.message) || ''));
  return (j.content || []).map(function (b) { return b.text || ''; }).join('');
}
function extractJson(t) {
  var m = String(t || '').match(/\{[\s\S]*\}/); if (!m) return null;
  try { return JSON.parse(m[0]); } catch (e) { return null; }
}

function promptAdd(today, wd, locs) {
  return 'Sei il parser di un inventario alimentare domestico italiano. Ricevi testo dettato a voce (può contenere errori di dettatura) mentre l\'utente mette via la spesa. Estrai i prodotti.\n' +
    'Rispondi SOLO con JSON, senza altro testo: {"items":[{"nome":str,"qta":number,"unita":str,"scadenza":"YYYY-MM-DD"|null,"stimata":bool,"posizione":str|null,"dubbio":str|null}]}\n' +
    'Regole:\n' +
    '- Oggi è ' + wd + ' ' + today + ' (fuso Europe/Rome).\n' +
    '- Posizioni valide: ' + JSON.stringify(locs) + '. Usa esattamente uno di questi valori. Sinonimi: frigorifero=Frigo, freezer=Congelatore. Se la posizione manca, non e\' tra quelle valide o e\' ambigua (es. "credenza" senza numero), metti null e spiega in "dubbio".\n' +
    '- Date: "22 dicembre" = prossima occorrenza; "il 22" senza mese = prossimo 22 da oggi incluso; "domani", "dopodomani", "tra 3 giorni", "fine mese" (ultimo giorno del mese), "gennaio 2027" (ultimo giorno del mese se manca il giorno). Anno mancante = prima data futura. Se la data e\' ambigua o poco credibile, dai la tua migliore ipotesi e spiega in "dubbio".\n' +
    '- Se la scadenza NON è detta: stima la durata tipica del prodotto acquistato oggi (fresco: giorni; confezionato a lunga conservazione: mesi; in Congelatore: 3 mesi) e metti stimata:true. Se è detta, stimata:false.\n' +
    '- qta = numero di pezzi/confezioni (default 1). unita = "pz" di default, oppure "g","kg","ml","l" se è detto un peso/volume.\n' +
    '- nome: sostantivo semplice, singolare, iniziale maiuscola ("Yogurt", "Mozzarella"). Non inventare prodotti. Se non ci sono prodotti: {"items":[]}.';
}
function promptUse(today, wd) {
  return 'Sei il parser di scarico di un inventario alimentare domestico italiano. Ricevi (1) l\'inventario attuale come JSON con id e (2) un testo dettato a voce che dice cosa e\' stato usato o finito.\n' +
    'Rispondi SOLO con JSON: {"scarichi":[{"id":str,"qta":number|null}],"non_trovati":[str]}\n' +
    'Regole:\n' +
    '- Oggi è ' + wd + ' ' + today + '.\n' +
    '- qta = quantita da togliere, in numero assoluto, nella stessa unita dell\'articolo ("meta\'" di un articolo con qta 1 = 0.5; "ne ho usati 2" = 2). null = tutto l\'articolo ("finito", "finita", "l\'ho mangiato tutto").\n' +
    '- Se piu\' articoli corrispondono allo stesso nome, scegli quello con scadenza piu\' vicina (si usa prima il piu\' vecchio), uno solo, salvo che il testo dica "tutti".\n' +
    '- Prodotto non presente nell\'inventario: mettilo (nome come dettato) in non_trovati. Non inventare id.';
}

// ---------- normalizzazione articoli ----------
function normLoc(v, locs) {
  if (typeof v !== 'string') return null;
  var s = v.trim().toLowerCase();
  for (var i = 0; i < locs.length; i++) if (locs[i].toLowerCase() === s) return locs[i];
  return null;
}
function normItem(raw, locs, today, user) {
  var nome = String(raw.nome || '').trim().slice(0, 60);
  if (!nome) return null;
  var qta = Number(raw.qta); if (!isFinite(qta) || qta <= 0) qta = 1; qta = r2(Math.min(qta, 9999));
  var unita = typeof raw.unita === 'string' && raw.unita.trim() ? raw.unita.trim().slice(0, 8) : 'pz';
  var scad = validDate(raw.scadenza) ? raw.scadenza : null;
  var stimata = !!raw.stimata && !!scad;
  var pos = normLoc(raw.posizione, locs);
  var dubbi = [];
  if (raw.dubbio) dubbi.push(String(raw.dubbio).slice(0, 160));
  if (!scad) dubbi.push('data di scadenza mancante');
  else if (dayDiff(today, scad) < -1 && !stimata) dubbi.push('scadenza nel passato');
  if (!pos) dubbi.push('posizione mancante o non riconosciuta');
  return { id: raw.id || newId(), nome: nome, qta: qta, unita: unita, scadenza: scad, stimata: stimata, posizione: pos, stato: dubbi.length ? 'confermare' : 'ok', dubbio: dubbi.length ? dubbi.join('; ') : null, da: raw.da || user, creato: raw.creato || new Date().toISOString() };
}

// ---------- testo parlato ----------
function qtaTxt(it) {
  var q = it.qta; var u = it.unita && it.unita !== 'pz' ? ' ' + it.unita + ' di' : '';
  if (u) return String(q).replace('.', ',') + u + ' ';
  return q === 1 ? '' : String(q).replace('.', ',') + ' ';
}
function spokenList(arr, withPos) {
  var parts = arr.slice(0, 8).map(function (it) { return qtaTxt(it) + it.nome.toLowerCase() + (withPos && it.posizione ? ' in ' + it.posizione : ''); });
  if (arr.length > 8) parts.push('e altri ' + (arr.length - 8));
  return parts.join(', ');
}
function buildBrief(items, today) {
  var g = { scad: [], oggi: [], dom: [], tre: [] }, next = null;
  sortItems(items).forEach(function (it) {
    if (!it.scadenza) return;
    var d = dayDiff(today, it.scadenza);
    if (d < 0) g.scad.push(it); else if (d === 0) g.oggi.push(it); else if (d === 1) g.dom.push(it); else if (d <= 3) g.tre.push(it);
    else if (!next) next = { it: it, d: d };
  });
  var parts = [];
  if (g.scad.length) parts.push('Scaduti: ' + spokenList(g.scad, true));
  if (g.oggi.length) parts.push('Scadono oggi: ' + spokenList(g.oggi, true));
  if (g.dom.length) parts.push('Domani: ' + spokenList(g.dom, true));
  if (g.tre.length) parts.push('Entro tre giorni: ' + spokenList(g.tre, true));
  var speak;
  if (!parts.length) {
    speak = 'Nessuna scadenza nei prossimi tre giorni.' + (next ? ' La prossima: ' + next.it.nome.toLowerCase() + ', tra ' + next.d + ' giorni.' : '');
  } else speak = parts.join('. ') + '.';
  return { speak: speak, scadute: g.scad.length, oggi: g.oggi.length, domani: g.dom.length, entro3: g.tre.length };
}

// ---------- risposta ----------
function out(res, req, status, obj) {
  if (req.query && req.query.fmt === 'text') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(status).send(obj.speak || obj.error || (obj.ok ? 'Fatto.' : 'Errore.'));
  }
  return res.status(status).json(obj);
}

// ---------- handler ----------
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  var action = (req.query && req.query.action) || 'list';

  if (action === 'ping') return res.status(200).json({ ok: true, service: 'dispensa-api', v: VERSION, ts: Date.now() });

  var user = getUser(req);
  if (!user) return out(res, req, 401, { ok: false, error: 'Non autorizzato', speak: 'Non autorizzato.' });

  var today = todayRome();
  try {
    var cfg = await getConfig();

    if (action === 'list') {
      var all = sortItems(await getItems());
      return res.status(200).json({ ok: true, v: VERSION, user: user, today: today, locations: cfg.locations, items: all });
    }

    if (action === 'brief') {
      var b = buildBrief(await getItems(), today);
      b.ok = true; b.v = VERSION; b.today = today;
      return out(res, req, 200, b);
    }

    if (action === 'log') {
      var lg = (await kv(['LRANGE', K_LOG, 0, 49]) || []).map(function (s) { try { return JSON.parse(s); } catch (e) { return s; } });
      return res.status(200).json({ ok: true, v: VERSION, log: lg });
    }

    // da qui in poi solo POST
    if (req.method !== 'POST') return out(res, req, 405, { ok: false, error: 'Usa POST', speak: 'Metodo non valido.' });
    var body = bodyOf(req);

    if (action === 'add') {
      var text = String(body.text || '').trim().slice(0, MAX_TEXT);
      if (!text) return out(res, req, 400, { ok: false, error: 'Testo vuoto', speak: 'Non ho sentito niente.' });
      var parsed = null;
      try { parsed = extractJson(await claude(promptAdd(today, weekdayRome(), cfg.locations), text, 2000)); }
      catch (e) { await logOp(user, { a: 'add_fail', text: text, err: String(e.message || e) }); return out(res, req, 502, { ok: false, error: String(e.message || e), speak: 'Non sono riuscito a interpretare. Il testo è salvato, riprova.' }); }
      if (!parsed || !Array.isArray(parsed.items)) { await logOp(user, { a: 'add_fail', text: text, err: 'json non valido' }); return out(res, req, 502, { ok: false, error: 'Risposta non interpretabile', speak: 'Non ho capito. Il testo è salvato, riprova.' }); }
      var cur = await getItems();
      var added = [], merged = 0;
      parsed.items.slice(0, 40).forEach(function (raw) {
        var it = normItem(raw, cfg.locations, today, user); if (!it) return;
        if (it.stato === 'ok') {
          var twin = cur.filter(function (x) { return x.stato === 'ok' && x.nome.toLowerCase() === it.nome.toLowerCase() && x.posizione === it.posizione && x.scadenza === it.scadenza && x.unita === it.unita; })[0];
          if (twin) { twin.qta = r2(twin.qta + it.qta); added.push(twin); merged++; return; }
        }
        cur.push(it); added.push(it);
      });
      if (cur.length > MAX_ITEMS) return out(res, req, 507, { ok: false, error: 'Inventario troppo grande', speak: 'Inventario pieno.' });
      for (var i = 0; i < added.length; i++) await kv(['HSET', K_ITEMS, added[i].id, JSON.stringify(added[i])]);
      await logOp(user, { a: 'add', text: text, n: added.length });
      var nConf = added.filter(function (x) { return x.stato === 'confermare'; }).length;
      var speak = added.length ? 'Aggiunti ' + added.length + (added.length === 1 ? ' prodotto' : ' prodotti') + (nConf ? ', ' + nConf + (nConf === 1 ? ' da confermare' : ' da confermare') : '') + '.' : 'Non ho capito nessun prodotto.';
      return out(res, req, 200, { ok: true, v: VERSION, speak: speak, aggiunti: added.length, da_confermare: nConf, uniti: merged });
    }

    if (action === 'use') {
      var utext = String(body.text || '').trim().slice(0, MAX_TEXT);
      if (!utext) return out(res, req, 400, { ok: false, error: 'Testo vuoto', speak: 'Non ho sentito niente.' });
      var inv = await getItems();
      if (!inv.length) return out(res, req, 200, { ok: true, speak: 'L\'inventario è vuoto.' });
      var compact = sortItems(inv).slice(0, 400).map(function (x) { return { id: x.id, nome: x.nome, qta: x.qta, unita: x.unita, scadenza: x.scadenza, posizione: x.posizione }; });
      var up = null;
      try { up = extractJson(await claude(promptUse(today, weekdayRome()), 'INVENTARIO:\n' + JSON.stringify(compact) + '\n\nTESTO DETTATO:\n' + utext, 1200)); }
      catch (e2) { await logOp(user, { a: 'use_fail', text: utext, err: String(e2.message || e2) }); return out(res, req, 502, { ok: false, error: String(e2.message || e2), speak: 'Non sono riuscito a interpretare, riprova.' }); }
      if (!up || !Array.isArray(up.scarichi)) { await logOp(user, { a: 'use_fail', text: utext, err: 'json non valido' }); return out(res, req, 502, { ok: false, error: 'Risposta non interpretabile', speak: 'Non ho capito, riprova.' }); }
      var byId = {}; inv.forEach(function (x) { byId[x.id] = x; });
      var done = [];
      for (var k = 0; k < up.scarichi.length; k++) {
        var op = up.scarichi[k], it2 = op && byId[op.id]; if (!it2) continue;
        var q = op.qta === null || op.qta === undefined ? null : Number(op.qta);
        if (q !== null && (!isFinite(q) || q <= 0)) continue;
        if (q === null || q >= it2.qta) { await kv(['HDEL', K_ITEMS, it2.id]); done.push(it2.nome.toLowerCase()); delete byId[it2.id]; }
        else { it2.qta = r2(it2.qta - q); await kv(['HSET', K_ITEMS, it2.id, JSON.stringify(it2)]); done.push(it2.nome.toLowerCase() + ' (' + String(q).replace('.', ',') + ')'); }
      }
      var nf = (up.non_trovati || []).filter(function (s) { return typeof s === 'string' && s; }).slice(0, 6);
      await logOp(user, { a: 'use', text: utext, done: done, nf: nf });
      var sp = (done.length ? 'Scaricato: ' + done.join(', ') + '.' : 'Nessuno scarico.') + (nf.length ? ' Non trovato: ' + nf.join(', ') + '.' : '');
      return out(res, req, 200, { ok: true, v: VERSION, speak: sp, scaricati: done, non_trovati: nf });
    }

    if (action === 'save') {
      var raw = body.item || {};
      var existing = null;
      if (raw.id) { var one = await kv(['HGET', K_ITEMS, String(raw.id)]); try { existing = one ? JSON.parse(one) : null; } catch (e) { } }
      if (raw.id && !existing) return out(res, req, 404, { ok: false, error: 'Articolo inesistente' });
      var merged2 = Object.assign({}, existing || {}, raw);
      if (existing) { merged2.da = existing.da; merged2.creato = existing.creato; }
      var norm = normItem(merged2, cfg.locations, today, user);
      if (!norm) return out(res, req, 400, { ok: false, error: 'Nome mancante' });
      // salvataggio manuale = l'utente ha guardato: se la data e' valida e la posizione c'e' lo stato e' ok, i dubbi decadono
      if (norm.scadenza && norm.posizione) { norm.stato = 'ok'; norm.dubbio = null; }
      if (raw.stimata === false) norm.stimata = false;
      await kv(['HSET', K_ITEMS, norm.id, JSON.stringify(norm)]);
      await logOp(user, { a: 'save', id: norm.id, nome: norm.nome });
      return out(res, req, 200, { ok: true, v: VERSION, item: norm });
    }

    if (action === 'delete') {
      var did = String(body.id || '');
      if (!did) return out(res, req, 400, { ok: false, error: 'id mancante' });
      var old = await kv(['HGET', K_ITEMS, did]);
      await kv(['HDEL', K_ITEMS, did]);
      await logOp(user, { a: 'delete', id: did, was: old ? String(old).slice(0, 300) : null });
      return out(res, req, 200, { ok: true, v: VERSION });
    }

    if (action === 'config') {
      var L = Array.isArray(body.locations) ? body.locations.map(function (s) { return String(s).trim().slice(0, 30); }).filter(Boolean).slice(0, 12) : [];
      if (L.length < 1) return out(res, req, 400, { ok: false, error: 'locations mancante' });
      await kv(['SET', K_CFG, JSON.stringify({ locations: L })]);
      await logOp(user, { a: 'config', locations: L });
      return out(res, req, 200, { ok: true, v: VERSION, locations: L });
    }

    return out(res, req, 400, { ok: false, error: 'Azione sconosciuta' });
  } catch (err) {
    return out(res, req, 500, { ok: false, error: String(err.message || err), speak: 'Errore del server.' });
  }
};

// Fine codice - dispensa.js v1.0.0
