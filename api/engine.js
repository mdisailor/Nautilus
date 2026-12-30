// NAUTILUS ENGINE - Vercel API - engine.js - v2.14.81 - by mdisailor engine - v2.14.81: (30/12) SOLO RACCOLTA DATI: ogni previsione salva anche i valori AROME per orizzonte (ar_h1..ar_h12 e ar_dir_h*, null se AROME non copre il punto o non risponde entro 4 s), per confrontare AI, Open-Meteo e AROME allo stesso orizzonte. Nessuna previsione cambia. v2.14.80: (30/12) SOLO RACCOLTA DATI, nessun valore cambia: ogni previsione salva anche la direzione prevista per orizzonte (forecast_dir_h1..h12, gradi, null se il testo non la da') e, per Livorno, da dove viene la direzione usata per il fattore (forecast_dir_src_hN); serve per studiare il fattore di Livorno per fasce di vento e direzione (punto 20). v2.14.79: (30/12) PASSO A DEL CICLO DI CORREZIONI (punti 22-30 e 38 del controllo): ogni previsione salva i valori Open-Meteo (om_h1..om_h12 e om_dir_h*) per sapere se l'AI migliora il modello; casi simili: i piu' recenti, uno al giorno; punti con orario nel futuro rifiutati (serie, eta' negativa); velocita' 0-150 kn e direzione 0-360 nei submit manuali; ln_arome: l'errore resta in cache 60 s; cron_snap passa la raffica ICON; mattina/pomeriggio con l'ora di Roma; scrittura di bias_archive attesa in scrape_cfr; LaMMA: kvSet e lettura corretti; Livorno: variazioni a 1 h e 3 h nel bot e nella scheda solo con la stessa fonte (altrimenti il trattino). v2.14.78: (23/12) 'Aggiorna previsione' della pagina: predict accetta manual=1, il record porta manual:true e NON entra nel bias, nello shadow, nell'archivio ne' in predict_last (prima ogni pressione fuori orario aggiungeva un record allo storico con Sonnet). Risposte 500 senza e.message se non c'e' la chiave (errOut). v2.14.77: 'mdi' SPENTA (kOk accetta solo NAUTILUS_KEY; le pagine non la usano piu': grid_rules_get e stations_snapshot sono pubbliche); cron_lamma senza segreto ora chiuso (punto 12). v2.14.76: PASSO 4 DEL CONTROLLO (accessi; punti 1, 3-11, 13-15 e 8-9 del bot): nuova chiave NAUTILUS_KEY (k= o Authorization: Bearer) e CRON_SECRET a tempo costante; 'mdi' ancora accettata nei vecchi punti (LEGACY, si spegne in v2.14.77); predict e situazione con AI: una per zona ogni 60 min senza chiave; export una ogni 10 min; predict_debug, verify e mnw_history_test solo con chiave; obs_save limitata e testo ripulito; zone POST non salva piu' i dati del client; station_refresh: il limite di 60 s ora scade; windfinder_raw_check senza url= libero; cron, cron_snap, backfill chiusi se CRON_SECRET manca; zone=constructor non passa piu'; bot: solo chat private, sconosciuti limitati. v2.14.75: PASSI 1-3 DEL CONTROLLO DEL 22/12 (punti 16-19, 21 del rapporto): predict legge Open-Meteo in UTC e con forecast_days=2 (da fine ottobre ogni orizzonte leggeva il modello un'ora dopo; +9 e +12 coincidevano nel pomeriggio); la rotazione del vento nel prompt usa le ultime 24 fotografie e non le piu' vecchie; il vento attuale ha un limite di 90 min (fonte e eta' nel record: current_wind_src, current_wind_age_h; engine_v in ogni previsione); le liste che si riscrivono (storico, archivio, campioni) non si riscrivono piu' dopo una lettura Redis fallita (kvGetList). v2.14.74: bot vento: inviti con codice (comandi invito, inviti, annulla), tetto di 3 persone abilitate. v2.14.73: PREVISIONE OMBRA (D73): forecast_hN_new = correzione statistica per zona salvata accanto alla previsione, mai mostrata; action=shadow_report per il confronto. v2.14.72: previsioni nel bot e nella scheda con l'ORA a cui valgono (alle 16:00 al posto di 'tra 3 ore'), azione scheda con +1/+9/+12 e le ore. v2.14.71: action=scheda (valori del bot in forma strutturata + 24 ore di serie, per scheda.html), link 'Scheda grafica' nel bot. v2.14.70: bot vento: minigrafico della pressione con scala minima di 4 hPa. v2.14.69: Windfinder spento per Livorno (LN_WF_ENABLED=false: stazione ferma da oltre 7 giorni, dati dal 6/11 non veri): valore di Livorno = LivornoPorto# fresca, altrimenti AROME, altrimenti ultima lettura vecchia; bot allineato. v2.14.68: bot vento: Livorno usa il valore unico (LivornoPorto# se recente, ora vera). v2.14.67: bot vento: ora vera della lettura del vento (campione della stazione) e 'Previsione delle HH:MM'. v2.14.66: bot vento: data e ora di ogni dato e della previsione, scorciatoie e/g/n/cap. v2.14.65: solo numeri di versione allineati (ping, intestazione, riga finale: la finale era rimasta a 2.14.61). v2.14.64: bot Telegram del vento (wind_bot, wind_bot_setup; zone A-D, Elba, Capraia, Giglio, nord; vento, temperatura, pressione con variazioni, previsione +3/+6 h). v2.14.63: zona Livorno alle coordinate nuove 43.549682, 10.292348 (come LivornoPorto#). v2.14.62: nomi e coordinate delle stazioni manuali (LivornoPorto#, Capraia#, Rosignano#, Golfo Aranci#: il # dice 'dato passato da M', niente piu' riferimento al sito d'origine); gli id interni non cambiano, per non spezzare le serie salvate. v2.14.61: manual_now (ultimo dato delle stazioni manuali con ora, modelli dell'ora del dato, valore da disegnare). v2.14.60: archive_export con i tipi bias_archive e predict_archive (fase C), index con stazioni_archivio. v2.14.59: record orari: fusione dell'osservato (CFR vince su openweathermap, qualunque sia l'ordine tra cron_snap e scrape_cfr). v2.14.58: triple_wind: vento 0 kn e direzione 0 gradi non diventano piu' null, aggiunti eta_min e modello:true. v2.14.57: livorno_now: la media tra stima con tetto e AROME SOLO da 8 kn in su (sotto, con vento debole, la sola stima da Windfinder). Motivo: lm_factor_report del 13/11 sera, stesse 177 coppie un giorno fuori: 2.04 kn contro 2.20 della media sempre e 2.48 del solo tetto (vento debole 1.89 contro 2.76, errore p90 4.28 contro 5.09, nessuna sovrastima oltre 8 kn). Include tutto il v2.14.56. Su base v2.14.56
// v2.13.57 - scrape_cfr non sovrascrive piu vento/direzione se gia presenti, ogni fonte mantiene il proprio valore stabile
// Motore diagnostico meteo-marino - 12 zone puntuali

// AUTH CENTRALIZZATA - richiede CRON_SECRET via header Authorization: Bearer <secret>
// Mai accettare k=<NAUTILUS_KEY> come fallback (troppo corto, finisce nei log)
function requireSecret(req) {
  var cronSecret = process.env.CRON_SECRET || '';
  if (!cronSecret) return false; // se non configurato, blocca tutto
  var authHeader = req.headers['authorization'] || '';
  if (safeEq(authHeader, 'Bearer ' + cronSecret)) return true;
  // Fallback query param solo per migrazione (da rimuovere in futuro)
  var qs = req.query.secret || '';
  if (qs && safeEq(qs, cronSecret)) return true;
  return false;
}

// v2.14.76: chiave di amministrazione NAUTILUS_KEY (variabile Vercel, lunga e casuale). Confronto a tempo costante.
var __crypto = require('crypto');
function safeEq(a, b) {
  try {
    var ha = __crypto.createHash('sha256').update(String(a)).digest(), hb = __crypto.createHash('sha256').update(String(b)).digest();
    return __crypto.timingSafeEqual(ha, hb);
  } catch (e) { return false; }
}
// Vecchi punti con k=: dalla v2.14.77 accettano SOLO NAUTILUS_KEY. La vecchia chiave corta 'mdi' e' spenta: era scritta nel codice pubblico delle pagine e apriva le azioni di scrittura.
function kOk(k) {
  k = String(k || ''); if (!k) return false;
  var nk = process.env.NAUTILUS_KEY || '';
  return !!nk && safeEq(k, nk);
}
// Accesso di amministrazione SENZA 'mdi': chiave nuova (k= o Authorization: Bearer) oppure CRON_SECRET. Per le azioni nuove o ristrette in v2.14.76.
// v2.14.78 (punto 'e.message' del controllo): le risposte 500 mostravano il messaggio interno dell'errore a chiunque (percorsi, nomi di chiavi, testo delle librerie).
// Ora il messaggio completo lo vede solo chi ha NAUTILUS_KEY o CRON_SECRET; gli altri leggono 'errore interno'. Il testo resta sempre nei log di Vercel.
function errOut(e, req) {
  try { console.error('errore 500:', e && e.stack ? e.stack : e); } catch (x) {}
  return adminStrict(req) ? String((e && e.message) || e) : 'errore interno';
}
function adminStrict(req) {
  var nk = process.env.NAUTILUS_KEY || '', cs = process.env.CRON_SECRET || '';
  var k = String((req.query && req.query.k) || ''), auth = String((req.headers && req.headers['authorization']) || '');
  var sec = String((req.query && req.query.secret) || '');
  if (nk && (safeEq(k, nk) || safeEq(auth, 'Bearer ' + nk))) return true;
  if (cs && (safeEq(auth, 'Bearer ' + cs) || safeEq(sec, cs))) return true;
  return false;
}
// Limite di chiamate con contatore Redis (INCR + EXPIRE). Se Redis non risponde NON blocca (i cron non devono fermarsi per questo).
async function rateGate(name, max, windowSec, restUrl, restToken) {
  var key = 'rl2:' + name;
  var n = await kvCmd(['INCR', key], restUrl, restToken);
  if (n === null) return { ok: true };
  n = parseInt(n, 10) || 0;
  if (n === 1) await kvCmd(['EXPIRE', key, String(windowSec)], restUrl, restToken);
  if (n > max) {
    var t = parseInt(await kvCmd(['TTL', key], restUrl, restToken), 10);
    if (!(t > 0)) { await kvCmd(['EXPIRE', key, String(windowSec)], restUrl, restToken); t = windowSec; } // se la scadenza non era stata scritta, il blocco non diventa eterno
    return { ok: false, retry: t };
  }
  return { ok: true };
}


// Zone default: canale_piombino, livorno, viareggio
// Endpoints: /api/engine?action=ping|zones|zone&zone=xxx

//- ZONE PUNTUALI -

var ZONES = {
canale_piombino: {
enabled: true,
name: 'Canale di Piombino',
lat: 42.9296, lon: 10.5073,
bias_station: 'populonia_cfr',
ports: {
piombino:  { name: 'Piombino',  exposure: 'SW', shelter: 'medium', swell_threshold: 1.0 },
cavo:      { name: 'Cavo',      exposure: 'N',  shelter: 'low',    swell_threshold: 0.8 },
punta_ala: { name: 'Punta Ala', exposure: 'SW', shelter: 'medium', swell_threshold: 1.2 },
},
local_effects: {
venturi_piombino: { desc: 'Venturi Canale di Piombino', active_wind_dirs: [270, 360], amplification: 1.35, note: 'Vento reale +35% nel canale con vento da W-N' },
cross_sea_canale: { desc: 'Mare incrociato nel canale', active_wind_dirs: [0, 360], note: 'Correnti di marea + onda frontale = mare incrociato pericoloso' },
}
},
livorno: {
enabled: true,
name: 'Livorno',
lat: 43.549682, lon: 10.292348, // 19/11/2026: coordinate nuove indicate da M (prima 43.5497, 10.2950); la stazione Windfinder resta al suo punto

bias_station: 'livorno_porto', bias_quota: 2,
ports: {
livorno:        { name: 'Livorno',        exposure: 'SW', shelter: 'high', swell_threshold: 2.0 },


},
local_effects: {
  fetch_sw: { desc: 'Fetch aperto SW', active_wind_dirs: [210, 270], note: 'Costa esposta - mare formato rapidamente con Libeccio' },
  gorgona_scia: { desc: 'Scia sottovento Gorgona', active_wind_dirs: [270, 360], note: 'Zona di calma relativa sottovento a Gorgona con vento da W-NW' },
}


},
viareggio: {
enabled: true,
name: 'Viareggio - Versilia',
lat: 43.8621, lon: 10.2329,
bias_station: 'viareggio_cfr',
ports: {
viareggio:   { name: 'Viareggio',      exposure: 'W', shelter: 'medium', swell_threshold: 1.2 },
marina_pisa: { name: 'Marina di Pisa', exposure: 'W', shelter: 'medium', swell_threshold: 1.0 },
},
local_effects: {
fetch_sw: { desc: 'Fetch aperto SW', active_wind_dirs: [210, 270], note: 'Costa bassa esposta - Libeccio genera mare velocemente' },
convergenza_arno: { desc: 'Convergenza termica Arno', active_wind_dirs: [0, 360], note: 'Brezza termica locale nelle ore diurne - turbolenza costiera' },
}
},
capraia: {
enabled: true,
name: 'Capraia',
lat: 43.0527, lon: 9.8410, bias_station: 'capraia_cfr', bias_quota: 274,
ports: {
capraia: { name: 'Capraia Porto', exposure: 'NW', shelter: 'low', swell_threshold: 0.7 },
},
local_effects: {
rotore_capraia: { desc: 'Rotore sottovento Capraia', active_wind_dirs: [0, 60], note: 'Turbolenza irregolare sottovento con vento da N-NE' },
esposizione_totale: { desc: 'Isola esposta su tutti i lati', active_wind_dirs: [0, 360], note: 'Nessun ridosso naturale - condizioni amplificate rispetto alla terraferma' },
}
},
elba_nord: {
enabled: true,
name: 'Elba Nord - Portoferraio',
lat: 42.8138, lon: 10.3457, bias_station: 'portoferraio_cfr', bias_quota: 10,
ports: {
portoferraio: { name: 'Portoferraio', exposure: 'NE', shelter: 'high',   swell_threshold: 1.5 },
cavo:         { name: 'Cavo',         exposure: 'N',  shelter: 'low',    swell_threshold: 0.8 },
rio_marina:   { name: 'Rio Marina',   exposure: 'E',  shelter: 'medium', swell_threshold: 1.2 },
},
local_effects: {
canale_corsica: { desc: 'Tramontana Canale di Corsica', active_wind_dirs: [330, 30], amplification: 1.40, note: 'Canalizzazione tra Elba e Capraia - +40% con Tramontana' },
venturi_piombino: { desc: 'Influenza Venturi Piombino', active_wind_dirs: [270, 360], amplification: 1.20, note: 'Accelerazione proveniente dal canale a Nord' },
}
},
elba_sud: {
enabled: true,
name: 'Elba Sud - Porto Azzurro',
lat: 42.7604, lon: 10.4024, bias_station: 'portoferraio_cfr', bias_quota: 10,
ports: {
porto_azzurro: { name: 'Porto Azzurro',  exposure: 'SE', shelter: 'high',   swell_threshold: 1.8 },
marina_campo:  { name: 'Marina di Campo',exposure: 'S',  shelter: 'medium', swell_threshold: 1.0 },
},
local_effects: {
libeccio_capanne: { desc: 'Libeccio accelerato Monte Capanne', active_wind_dirs: [210, 270], amplification: 1.25, note: 'Raffiche improvvise sul versante SW con Libeccio' },
}
},
gorgona: {
enabled: false, // disabilitata - risparmio Redis
name: 'Gorgona',
lat: 43.43, lon: 9.89,
ports: {
gorgona: { name: 'Gorgona', exposure: 'ALL', shelter: 'low', swell_threshold: 0.6 },
},
local_effects: {
esposizione_totale: { desc: 'Isola completamente esposta', active_wind_dirs: [0, 360], note: 'Nessun ridosso - tutte le direzioni pericolose con vento forte' },
}
},
giglio: {
enabled: true,
name: 'Isola del Giglio',
lat: 42.3614, lon: 10.9206,
bias_station: 'giglio_porto',
ports: {
giglio_porto:   { name: 'Giglio Porto',   exposure: 'NE', shelter: 'medium', swell_threshold: 1.0 },
giglio_campese: { name: 'Giglio Campese', exposure: 'W',  shelter: 'low',    swell_threshold: 0.8 },
},
local_effects: {
fetch_sw: { desc: 'Fetch aperto SW-W', active_wind_dirs: [210, 280], note: 'Esposizione diretta al Libeccio - mare formato rapidamente' },
correnti_giglio: { desc: 'Correnti variabili Giglio', active_wind_dirs: [0, 360], note: 'Batimetria irregolare - correnti locali imprevedibili' },
}
},
castiglioncello: {
enabled: false, // disabilitata - vicina a Livorno
name: 'Castiglioncello - Cecina',
lat: 43.40, lon: 10.41,
ports: {
castiglioncello: { name: 'Castiglioncello', exposure: 'W',  shelter: 'low',    swell_threshold: 0.8 },
marina_cecina:   { name: 'Marina di Cecina',exposure: 'SW', shelter: 'medium', swell_threshold: 1.0 },
san_vincenzo:    { name: 'San Vincenzo',     exposure: 'W',  shelter: 'low',    swell_threshold: 0.8 },
},
local_effects: {
fetch_sw: { desc: 'Fetch aperto SW', active_wind_dirs: [210, 270], note: 'Costa bassa con scarsa protezione dai settori occidentali' },
}
},
vada: {
enabled: true, name: 'Vada', lat: 43.3550, lon: 10.4280, bias_station: 'vada',
ports: {
vada: { name: 'Vada', exposure: 'SW', shelter: 'low', swell_threshold: 0.8 },
},
local_effects: {
fetch_sw: { desc: 'Fetch aperto SW', active_wind_dirs: [210, 270], note: 'Costa bassa con scarsa protezione dai settori occidentali' },
}
},
punta_ala: {
enabled: true,
name: 'Punta Ala - Follonica',
lat: 42.8088, lon: 10.7357, bias_station: 'follonica', bias_quota: 15,
ports: {
punta_ala: { name: 'Punta Ala', exposure: 'SW', shelter: 'medium', swell_threshold: 1.2 },
follonica:  { name: 'Follonica', exposure: 'SW', shelter: 'low',    swell_threshold: 0.9 },
},
local_effects: {
fetch_sw: { desc: 'Fetch aperto SW', active_wind_dirs: [210, 270], note: 'Zona esposta al Libeccio con onda che si propaga indisturbata' },
correnti_giglio: { desc: 'Correnti variabili zona Grosseto', active_wind_dirs: [0, 360], note: 'Correnti di marea e residui frontali - mare incrociato possibile' },
}
},
la_spezia: {
enabled: true,
name: 'La Spezia - Lerici',
lat: 44.0718, lon: 9.8666,
ports: {
la_spezia:   { name: 'La Spezia',   exposure: 'S',  shelter: 'high',   swell_threshold: 2.0 },
lerici:      { name: 'Lerici',      exposure: 'S',  shelter: 'medium', swell_threshold: 1.2 },
portovenere: { name: 'Portovenere', exposure: 'SW', shelter: 'medium', swell_threshold: 1.0 },
},
local_effects: {
fetch_libeccio_ligure: { desc: 'Fetch Libeccio Ligure', active_wind_dirs: [200, 260], note: 'Golfo aperto al Libeccio - swell importante con vento da SW' },
}
},
bastia: {
enabled: false, // disabilitata - risparmio Redis
name: 'Bastia - Nord Corsica',
lat: 42.70, lon: 9.45,
ports: {
bastia:        { name: 'Bastia',        exposure: 'E',  shelter: 'medium', swell_threshold: 1.5 },
saint_florent: { name: 'Saint-Florent', exposure: 'NW', shelter: 'medium', swell_threshold: 1.2 },
},
local_effects: {
tramontane_corsica: { desc: 'Tramontane accelerata Corsica', active_wind_dirs: [330, 30], amplification: 1.30, note: 'Vento canalizzato tra le montagne corse - raffiche violente' },
canale_corsica: { desc: 'Canale di Corsica', active_wind_dirs: [330, 60], amplification: 1.25, note: 'Accelerazione nel canale tra Corsica e continente' },
}
},
barcaggio: {
enabled: true, name: 'Capo Corso - Barcaggio', lat: 43.0058, lon: 9.4045, bias_station: 'barcaggio',
ports: {
barcaggio:  { name: 'Barcaggio',        exposure: 'N',  shelter: 'low',    swell_threshold: 0.8 },
macinaggio: { name: 'Macinaggio',       exposure: 'NE', shelter: 'medium', swell_threshold: 1.0 },
centuri:    { name: 'Port de Centuri',  exposure: 'NW', shelter: 'medium', swell_threshold: 1.0 },
},
local_effects: {
tramontane_corsica: { desc: 'Tramontane accelerata Capo Corso', active_wind_dirs: [330, 30], amplification: 1.30, note: 'Punta estrema Capo Corso - vento canalizzato e accelerato, raffiche violente' },
canale_corsica: { desc: 'Canale di Corsica', active_wind_dirs: [330, 60], amplification: 1.25, note: 'Accelerazione nel canale tra Corsica e continente' },
}
},
bonifacio: {
enabled: true, name: 'Bonifacio - Bocche di Bonifacio', lat: 41.3739, lon: 9.1783, bias_station: 'bonifacio_pertusato',
ports: {
bonifacio: { name: 'Bonifacio',      exposure: 'S', shelter: 'medium', swell_threshold: 1.2 },
cavallo:   { name: 'Isola Cavallo',  exposure: 'S', shelter: 'low',    swell_threshold: 0.8 },
},
local_effects: {
bocche_bonifacio: { desc: 'Effetto Venturi Bocche di Bonifacio', active_wind_dirs: [240, 300], amplification: 1.35, note: 'Canale tra Corsica e Sardegna - forte accelerazione del vento da ovest/libeccio' },
}
},
gorgona: {
enabled: true, name: 'Gorgona', lat: 43.429512, lon: 9.900141, bias_station: 'gorgona_cfr',
ports: { gorgona: { name: 'Gorgona', exposure: 'W', shelter: 'low', swell_threshold: 0.6 } },
local_effects: { esposizione: { desc: 'Isola esposta', active_wind_dirs: [0,360], note: 'Isola isolata - vento e onda amplificati rispetto alla costa' } }
},
montecristo: {
enabled: true, name: 'Montecristo', lat: 42.335, lon: 10.311, bias_station: 'montecristo',
ports: { montecristo: { name: 'Cala Maestra', exposure: 'N', shelter: 'low', swell_threshold: 0.5 } },
local_effects: { isolamento: { desc: 'Isola isolata centro Tirreno', active_wind_dirs: [0,360], note: 'Nessun ridosso - condizioni spesso piu\' forti rispetto alle isole vicine' } }
},
orbetello: {
enabled: true, name: 'Orbetello - Argentario', lat: 42.441, lon: 11.216, bias_station: 'orbetello',
ports: {
porto_s_stefano: { name: 'Porto S.Stefano', exposure: 'W',  shelter: 'medium', swell_threshold: 1.0 },
porto_ercole:    { name: 'Porto Ercole',    exposure: 'SW', shelter: 'medium', swell_threshold: 1.0 },
},
local_effects: { fetch_w: { desc: 'Fetch aperto W', active_wind_dirs: [240,300], note: 'Libeccio genera mare rapidamente in questa zona' } }
},
bocca_arno: {
enabled: true, name: 'Bocca d\'Arno', lat: 43.680, lon: 10.270, bias_station: 'bocca_arno_cfr',
ports: { bocca_arno: { name: 'Bocca d\'Arno', exposure: 'W', shelter: 'low', swell_threshold: 0.8 } },
local_effects: { foce_arno: { desc: 'Foce Arno - bassi fondali', active_wind_dirs: [180,300], note: 'Mare corto e ripido per fondali bassi all\'imbocco del fiume' } }
},
svincenzo: {
enabled: true, name: 'S.Vincenzo', lat: 43.098, lon: 10.537, bias_station: 'svincenzo_porto',
ports: { svincenzo: { name: 'S.Vincenzo Porto', exposure: 'W', shelter: 'medium', swell_threshold: 1.0 } },
local_effects: { costa_bassa: { desc: 'Costa pianeggiante esposta', active_wind_dirs: [220,300], note: 'Nessun ostacolo naturale a W - mare formato' } }
},
follonica: {
enabled: true, name: 'Follonica', lat: 42.919, lon: 10.765, bias_station: 'follonica',
ports: { follonica: { name: 'Follonica', exposure: 'W', shelter: 'medium', swell_threshold: 1.0 } },
local_effects: { golfo_follonica: { desc: 'Golfo di Follonica', active_wind_dirs: [220,300], note: 'Libeccio entra direttamente nel golfo' } }
},
capalbio: {
enabled: true, name: 'Capalbio - Argentario S', lat: 42.459, lon: 11.269, bias_station: 'capalbio',
ports: { capalbio: { name: 'Capalbio Scalo', exposure: 'W', shelter: 'low', swell_threshold: 0.8 } },
local_effects: { tramontana_s: { desc: 'Tramontana Lazio nord', active_wind_dirs: [330,30], note: 'Tramontana accelerata tra Argentario e costa laziale' } }
},
alberese: {
enabled: true, name: 'Alberese - Foce Ombrone', lat: 42.638, lon: 11.078, bias_station: 'alberese',
ports: { alberese: { name: 'Marina di Alberese', exposure: 'W', shelter: 'low', swell_threshold: 0.7 } },
local_effects: { foce_ombrone: { desc: 'Zona foce Ombrone', active_wind_dirs: [0,360], note: 'Costa bassa del Parco Maremma - vento libero da W' } }
},
forte_marmi: {
enabled: true, name: 'Forte dei Marmi - Versilia N', lat: 43.963, lon: 10.174, bias_station: 'forte_dei_marmi', // fix 2026-07-31: era 'forte_marmi' (== chiave zona), non combaciava con la chiave reale scritta da scrape_cfr -- bias_samples/forecast_stats cadevano nel fallback snap
ports: { forte_marmi: { name: 'Forte dei Marmi', exposure: 'W', shelter: 'low', swell_threshold: 1.0 } },
local_effects: { apuane: { desc: 'Effetto Alpi Apuane', active_wind_dirs: [30,90], note: 'Tramontana accelerata a valle delle Apuane' } }
},
lido_camaiore: {
enabled: true, name: 'Lido di Camaiore', lat: 43.898, lon: 10.228, bias_station: 'lido_camaiore',
ports: { lido_camaiore: { name: 'Lido di Camaiore', exposure: 'W', shelter: 'low', swell_threshold: 1.0 } },
local_effects: { }
},
giglio_castello: {
enabled: true, name: 'Giglio Castello (quota)', lat: 42.366456, lon: 10.900401, bias_station: 'giglio_castello',
ports: { giglio_castello: { name: 'Giglio Castello', exposure: 'ALL', shelter: 'medium', swell_threshold: 1.0 } },
local_effects: { }
},
quercianella: {
enabled: true, name: 'Quercianella', lat: 43.465, lon: 10.347, bias_station: 'livorno',
ports: { quercianella: { name: 'Quercianella', exposure: 'SW', shelter: 'medium', swell_threshold: 1.0 } },
local_effects: { }
},
casotto_gr: {
enabled: true, name: 'Casotto P. - Marina di Grosseto', lat: 42.740, lon: 11.040, bias_station: 'casotto_pescatori', // fix 2026-07-31: era 'casotto_pesc', non combaciava con la chiave reale scritta da scrape_cfr -- stesso bug di forte_marmi
ports: { casotto: { name: 'Marina di Grosseto', exposure: 'W', shelter: 'low', swell_threshold: 0.8 } },
local_effects: { diaccia: { desc: 'Zona Diaccia Botrona', active_wind_dirs: [0,360], note: 'Costa del parco - area esposta con correnti lagunari' } }
},
venturina: {
enabled: true, name: 'Venturina - Val di Cornia', lat: 43.025308, lon: 10.603566, bias_station: 'venturina',
ports: { venturina: { name: 'Punta Ala area', exposure: 'W', shelter: 'medium', swell_threshold: 1.0 } },
local_effects: { canale_piombino_s: { desc: 'Influenza canale Piombino', active_wind_dirs: [270,360], note: 'Zona di transizione tra canale Piombino e golfo Follonica' } }
},
};
//  LAMMA STATIONS MAP 
var LAMMA_STATIONS = [
  { id: 4652,  nome: 'CAPRAIA',            zone: 'capraia' },
  { id: 430,   nome: "BOCCA_D'ARNO",       zone: 'viareggio' },
  { id: 4636,  nome: 'VIAREGGIO',          zone: 'viareggio' },
  { id: 1656,  nome: 'GORGONA',            zone: 'livorno' },
  { id: 466,   nome: 'PORTOFERRAIO',       zone: 'elba_nord' },
  { id: 3927,  nome: 'GIGLIO_PORTO',       zone: 'giglio' },
  { id: 3931,  nome: 'GIGLIO_CASTELLO',    zone: 'giglio' },
  { id: 2424,  nome: 'MONTECRISTO_(LAMMA)',zone: 'giglio' },
  { id: 467,   nome: 'SAN_VINCENZO',       zone: 'canale_piombino' },
  { id: 2420,  nome: 'FOLLONICA_(LAMMA)',  zone: 'punta_ala' },
  { id: 1529,  nome: 'MONTE_ARGENTARIO',   zone: 'giglio' },
  { id: 463,   nome: 'DONORATICO',         zone: 'livorno' },
  { id: 462,   nome: 'CECINA',             zone: 'livorno' },
  { id: 507,   nome: 'LIDO_DI_CAMAIORE',   zone: 'viareggio' },
  { id: 363,   nome: 'TORRE_DEL_LAGO',     zone: 'viareggio' },
  { id: 3954,  nome: 'GROSSETO_(LAMMA)',   zone: 'punta_ala' },
  { id: 9338,  nome: 'PIETRASANTA',        zone: 'viareggio' },
  { id: 2530,  nome: 'FORTE_DEI_MARMI',    zone: 'viareggio' },
  { id: 2475,  nome: 'QUERCIANELLA',       zone: 'livorno' },
  { id: 551,   nome: 'ALBERESE',           zone: 'punta_ala' },
  { id: 531,   nome: 'CAPALBIO',           zone: 'giglio' },
  { id: 2526,  nome: 'AVENZA',             zone: 'la_spezia' },
];


//- HELPER FUNCTIONS -

function sn(v, def) { return (v !== null && v !== undefined) ? Number(v) : (def || 0); }
function sf(v, d) { return (v !== null && v !== undefined) ? Number(v).toFixed(d) : 'n/d'; }

//- DIAGNOSI SINOTTICA -

function diagnoseSynopticCase(data, rotationAnalysis) {
if (!rotationAnalysis) rotationAnalysis = { trend: 'insufficient_data', hours: 0, rotation: null };
var pressure_trend_1h = sn(data.pressure_trend_1h);
var pressure_trend_3h = sn(data.pressure_trend_3h);
var wind_dir = sn(data.wind_dir);
var wind_dir_prev = sn(data.wind_dir_prev);
var wave_height = sn(data.wave_height);
var swell_height = sn(data.swell_height);
var swell_period = sn(data.swell_period);
var swell_dir = sn(data.swell_dir);
var temp_air = sn(data.temp_air, 15);
// fix 2026-07-11 (audit C2): temp_water puo' essere null (no Stormglass) — i
// segnali che la usano si saltano invece di calcolarsi su un default finto
var temp_water = (data.temp_water !== null && data.temp_water !== undefined) ? Number(data.temp_water) : null;
var humidity = sn(data.humidity, 70);
var wind_speed = sn(data.wind_speed);

var signals = [];
var caseScores = { A: 0, B: 0, C: 0, D: 0, stable: 0 };

// 1 - TENDENZA BARICA
if (pressure_trend_3h <= -4.0) {
signals.push({ type: 'pressure_drop', strength: 'strong', msg: 'Calo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - fronte in arrivo entro 6-12h' });
caseScores.A += 3; caseScores.C += 2;
} else if (pressure_trend_3h <= -2.0) {
signals.push({ type: 'pressure_drop', strength: 'strong', msg: 'Calo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - deterioramento probabile' });
caseScores.A += 2; caseScores.B += 1; caseScores.C += 1;
} else if (pressure_trend_3h <= -1.0) {
signals.push({ type: 'pressure_drop', strength: 'medium', msg: 'Calo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - monitorare' });
caseScores.B += 2;
} else if (pressure_trend_3h >= 1.5) {
signals.push({ type: 'pressure_rise', strength: 'medium', msg: 'Rialzo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - rimonta in corso' });
caseScores.D += 3; caseScores.stable += 2;
} else {
signals.push({ type: 'pressure_stable', strength: 'weak', msg: 'Pressione stabile' });
caseScores.stable += 2;
}

// 2 - ROTAZIONE VENTO
// Ignore rotation when wind is very light (< 5kn) - direction is unreliable
var windRotation = calcWindRotation(wind_dir_prev, wind_dir);
var rotationMinWind = 5; // kn threshold
if (windRotation !== null && wind_speed >= rotationMinWind) {
var rotDeg = Math.abs(windRotation);
var isVeering = windRotation > 0;
// Require stronger signal for light winds (5-10kn needs 45deg, strong wind needs 30deg)
var rotThreshold = wind_speed < 10 ? 45 : 30;
if (rotDeg > rotThreshold) {
if (isVeering) {
var fromS = wind_dir_prev >= 150 && wind_dir_prev <= 240;
var fromN = wind_dir_prev >= 330 || wind_dir_prev <= 30;
var fromW = wind_dir_prev >= 240 && wind_dir_prev < 330;
if (fromS) {
signals.push({ type: 'wind_veering', strength: 'strong', msg: 'Rotazione oraria S->N ' + sf(rotDeg,0) + ' gradi - CASO A: fronte freddo' });
caseScores.A += 4;
} else if (fromN) {
signals.push({ type: 'wind_veering', strength: 'strong', msg: 'Rotazione oraria N->S ' + sf(rotDeg,0) + ' gradi - CASO B: fronte caldo' });
caseScores.B += 4;
} else if (fromW) {
signals.push({ type: 'wind_veering', strength: 'medium', msg: 'Rotazione oraria W->N ' + sf(rotDeg,0) + ' gradi - possibile miglioramento' });
caseScores.D += 2;
} else {
signals.push({ type: 'wind_veering', strength: 'medium', msg: 'Rotazione oraria ' + sf(rotDeg,0) + ' gradi' });
caseScores.A += 1; caseScores.B += 1;
}
} else {
var fromS2 = wind_dir_prev >= 150 && wind_dir_prev <= 240;
var fromN2 = wind_dir_prev >= 330 || wind_dir_prev <= 30;
var fromE2 = wind_dir_prev >= 45 && wind_dir_prev < 150;
if (fromS2) {
signals.push({ type: 'wind_backing', strength: 'strong', msg: 'Rotazione antioraria S->N ' + sf(rotDeg,0) + ' gradi - CASO C: ciclogenesi' });
caseScores.C += 4;
} else if (fromN2) {
signals.push({ type: 'wind_backing', strength: 'medium', msg: 'Rotazione antioraria N->S ' + sf(rotDeg,0) + ' gradi - CASO D: miglioramento' });
caseScores.D += 3;
} else if (fromE2) {
signals.push({ type: 'wind_backing', strength: 'medium', msg: 'Rotazione antioraria E->N ' + sf(rotDeg,0) + ' gradi - CASO D: miglioramento' });
caseScores.D += 2;
} else {
signals.push({ type: 'wind_backing', strength: 'medium', msg: 'Rotazione antioraria ' + sf(rotDeg,0) + ' gradi' });
caseScores.C += 1; caseScores.D += 1;
}
}
}
} else if (wind_speed < rotationMinWind) {
signals.push({ type: 'wind_light', strength: 'weak', msg: 'Vento leggero ' + sf(wind_speed,0) + 'kn - direzione inaffidabile per diagnosi' });
caseScores.stable += 2;
}

// 3 - SWELL ANTICIPATO
if (swell_period >= 10 && swell_height >= 0.8) {
var swellWindAngle = Math.abs(swell_dir - wind_dir);
var angleDiff = Math.min(swellWindAngle, 360 - swellWindAngle);
if (angleDiff > 45) {
signals.push({ type: 'early_swell', strength: 'strong', msg: 'Swell lungo ' + sf(swell_period,0) + 's da direzione diversa dal vento - fronte in avvicinamento' });
caseScores.B += 3;
}
}

// 4 - MARE INCROCIATO
if (swell_height > 0.5 && wave_height > 0.5) {
var crossAngle = Math.abs(swell_dir - wind_dir);
var normAngle = Math.min(crossAngle, 360 - crossAngle);
if (normAngle > 60) {
signals.push({ type: 'cross_sea', strength: normAngle > 90 ? 'strong' : 'medium',
msg: 'Mare incrociato: swell ' + sf(swell_dir,0) + ' vs vento ' + sf(wind_dir,0) + ' - angolo ' + sf(normAngle,0) + ' gradi' });
}
}

// 5 - NEBBIA DA AVVEZIONE
if (temp_water !== null) { // fix 2026-07-11 (audit C2): solo con T acqua reale
var deltaTempAW = temp_air - temp_water;
if (deltaTempAW < 1.0 && humidity > 85) {
signals.push({ type: 'fog_risk', strength: deltaTempAW < 0.5 ? 'strong' : 'medium',
msg: 'Delta T aria/acqua ' + sf(deltaTempAW,1) + ' C, umidita ' + sf(humidity,0) + '% - rischio nebbia da avvezione' });
}
}

// 6 - TEMPORALE CONVETTIVO
var hour = new Date().getUTCHours();
if (humidity > 75 && temp_air > 20 && hour >= 12 && hour <= 18) {
signals.push({ type: 'convective_risk', strength: 'medium', msg: 'Condizioni favorevoli a sviluppo convettivo pomeridiano' });
}

// CASO PREVALENTE
var caseScoreVals = Object.values(caseScores);
var maxScore = caseScoreVals[0];
for (var si = 1; si < caseScoreVals.length; si++) { if (caseScoreVals[si] > maxScore) maxScore = caseScoreVals[si]; }
var dominantCase = 'stable';
var caseKeys = Object.keys(caseScores);
for (var ci = 0; ci < caseKeys.length; ci++) { if (caseScores[caseKeys[ci]] === maxScore) { dominantCase = caseKeys[ci]; break; } }

var totalScore = 0;
for (var ti = 0; ti < caseScoreVals.length; ti++) { totalScore += caseScoreVals[ti]; }
var rawConf = totalScore > 0 ? Math.round((maxScore / totalScore) * 100) : 50;

// Limit confidence based on available history
// Without rotation history, max 65% - we cannot confirm rotation trend
var maxConf = 65;
var confLabel = 'pattern probabile';
if (rotationAnalysis.hours >= 12 && rotationAnalysis.trend !== 'variable' && rotationAnalysis.consistent) {
maxConf = 92;
confLabel = 'confermato da storico ' + rotationAnalysis.hours + 'h';
} else if (rotationAnalysis.hours >= 6 && rotationAnalysis.trend !== 'insufficient_data') {
maxConf = 78;
confLabel = 'probabile - storico ' + rotationAnalysis.hours + 'h';
} else if (rotationAnalysis.hours > 0) {
maxConf = 68;
confLabel = 'indicativo - dati insufficienti (' + rotationAnalysis.hours + 'h)';
}

// Use rotationAnalysis trend to ALSO influence scores, not just confidence
if (rotationAnalysis.trend === 'veering' && rotationAnalysis.hours >= 6) {
  caseScores.A += 2; caseScores.B += 1;
}
if (rotationAnalysis.trend === 'backing' && rotationAnalysis.hours >= 6) {
  caseScores.C += 1; caseScores.D += 2;
}
if (rotationAnalysis.trend === 'stable' && rotationAnalysis.hours >= 6) {
  caseScores.stable += 3;
}
// Boost confidence if rotation history confirms the diagnosed case
if (rotationAnalysis.trend === 'veering' && (dominantCase === 'A' || dominantCase === 'B')) maxConf = Math.min(95, maxConf + 10);
if (rotationAnalysis.trend === 'backing' && (dominantCase === 'C' || dominantCase === 'D')) maxConf = Math.min(95, maxConf + 10);
if (rotationAnalysis.trend === 'stable' && dominantCase === 'stable') maxConf = Math.min(90, maxConf + 10);

var confidence = Math.min(maxConf, rawConf);

var caseDescriptions = {
A: 'Rotazione oraria S->N - Fronte freddo in transito',
B: 'Rotazione oraria N->S - Warm advection / Fronte caldo',
C: 'Rotazione antioraria S->N - Ciclogenesi / Stallo',
D: 'Rotazione antioraria N->S - Miglioramento post-perturbato',
stable: 'Situazione stabile - nessun pattern frontale attivo'
};

return {
case: dominantCase,
confidence: confidence,
confidence_label: confLabel,
description: caseDescriptions[dominantCase],
signals: signals,
scores: caseScores,
history_hours: rotationAnalysis.hours
};
}

//- EFFETTI LOCALI -

function calcLocalEffects(zoneKey, data) {
var zone = ZONES[zoneKey];
var wind_dir = sn(data.wind_dir);
var wind_speed = sn(data.wind_speed);
var temp_air = sn(data.temp_air, 15);
var temp_water = (data.temp_water !== null && data.temp_water !== undefined) ? Number(data.temp_water) : null; // fix C2
var humidity = sn(data.humidity, 70);
var effects = {};

for (var effectKey in zone.local_effects) {
var effect = zone.local_effects[effectKey];
var minDir = effect.active_wind_dirs[0];
var maxDir = effect.active_wind_dirs[1];
var isActive = false;
if (minDir <= maxDir) {
isActive = wind_dir >= minDir && wind_dir <= maxDir;
} else {
isActive = wind_dir >= minDir || wind_dir <= maxDir;
}
var active = isActive && wind_speed >= 8;
effects[effectKey] = {
active: active,
desc: effect.desc,
note: effect.note,
amplified_speed: (active && effect.amplification) ? Math.round(wind_speed * effect.amplification) : null
};
}

effects.fog_advection = {
// fix 2026-07-11 (audit C2): senza T acqua reale l'effetto non si valuta
active: temp_water !== null && (temp_air - temp_water) < 1.0 && humidity > 85,
desc: 'Nebbia da avvezione',
note: temp_water !== null ? ('Delta T aria/acqua: ' + sf(temp_air - temp_water, 1) + ' C') : 'T acqua non disponibile'
};

return effects;
}

//- ACCESSIBILITA PORTI -

function calcPortAccess(zoneKey, data, localEffects) {
var zone = ZONES[zoneKey];
var wave_height = sn(data.wave_height);
var swell_height = sn(data.swell_height);
var swell_dir = sn(data.swell_dir);
var wind_dir = sn(data.wind_dir);
var wind_speed = sn(data.wind_speed);
var visibility = sn(data.visibility, 10);
var ports = {};

for (var portKey in zone.ports) {
var port = zone.ports[portKey];
var effectiveWave = Math.max(wave_height, swell_height * 0.7);
var risk = 'low';
var accessible = true;
var notes = [];


if (effectiveWave > port.swell_threshold * 1.5) {
  risk = 'high'; accessible = false;
  notes.push('Onda ' + sf(effectiveWave,1) + 'm supera soglia (' + port.swell_threshold + 'm)');
} else if (effectiveWave > port.swell_threshold) {
  risk = 'medium';
  notes.push('Onda ' + sf(effectiveWave,1) + 'm vicina alla soglia');
}

var expAngles = { 'N':0,'NE':45,'E':90,'SE':135,'S':180,'SW':225,'W':270,'NW':315,'ALL':0 };
var expAngle = expAngles[port.exposure] || 0;
if (port.exposure !== 'ALL') {
  var swellAngleDiff = Math.abs(((swell_dir - expAngle) + 360) % 360);
  var isExposed = Math.min(swellAngleDiff, 360 - swellAngleDiff) < 60;
  if (isExposed && swell_height > 0.8) {
    if (risk === 'low') risk = 'medium';
    notes.push('Esposizione diretta swell da ' + sf(swell_dir,0) + ' gradi');
  }
} else {
  // ALL exposure - only escalate if wave is significant
  if (effectiveWave > 0.8 && risk === 'low') risk = 'medium';
}

if (wind_speed > 25) {
  risk = 'high'; accessible = false;
  notes.push('Vento ' + sf(wind_speed,0) + 'kn - manovra difficile');
} else if (wind_speed > 18) {
  if (risk === 'low') risk = 'medium';
  notes.push('Vento sostenuto ' + sf(wind_speed,0) + 'kn');
}

if (visibility < 1.0) {
  if (risk === 'low') risk = 'medium';
  notes.push('Visibilita ridotta ' + sf(visibility * 1000, 0) + 'm');
}

// Effetti locali specifici
if (localEffects.venturi_piombino && localEffects.venturi_piombino.active && portKey === 'piombino') {
  risk = risk === 'low' ? 'medium' : 'high';
  notes.push('Venturi attivo nel canale');
}
if (localEffects.rotore_capraia && localEffects.rotore_capraia.active) {
  if (risk === 'low') risk = 'medium';
  notes.push('Rotore sottovento attivo');
}

ports[portKey] = {
  name: port.name,
  risk: risk,
  accessible: accessible,
  note: notes.join(' - ') || 'Condizioni nella norma'
};


}
return ports;
}

//- SCENARI PREVISIONALI -

function buildForecast(diagnosis, data) {
var synCase = diagnosis.case;
var wind_speed = sn(data.wind_speed);
var wave_height = sn(data.wave_height);

var h6, h12, h24;

if (synCase === 'A') {
h6  = { scenario: 'peggioramento_rapido',   label: 'Peggioramento rapido',   wind_max: Math.round(wind_speed*1.6), wave_max: parseFloat((wave_height*1.8).toFixed(1)), confidence: 82, color: 'danger', note: 'Fronte freddo in transito - raffiche e mare formato rapidamente' };
h12 = { scenario: 'post_fronte_instabile',  label: 'Post-fronte instabile',  wind_max: Math.round(wind_speed*1.3), wave_max: parseFloat((wave_height*1.5).toFixed(1)), confidence: 65, color: 'warn',   note: 'Mare ancora formato - vento in attenuazione ma ondoso residuo' };
h24 = { scenario: 'normalizzazione',         label: 'Normalizzazione',         wind_max: Math.round(wind_speed*0.8), wave_max: parseFloat((wave_height*0.9).toFixed(1)), confidence: 55, color: 'safe',   note: 'Progressivo miglioramento - swell residuo possibile' };
} else if (synCase === 'B') {
h6  = { scenario: 'deterioramento_graduale', label: 'Deterioramento graduale', wind_max: Math.round(wind_speed*1.3), wave_max: parseFloat((wave_height*1.4).toFixed(1)), confidence: 78, color: 'warn',   note: 'Fronte caldo in avvicinamento - visibilita in calo, swell in aumento' };
h12 = { scenario: 'fronte_al_passaggio',     label: 'Fronte al passaggio',     wind_max: Math.round(wind_speed*1.5), wave_max: parseFloat((wave_height*1.7).toFixed(1)), confidence: 60, color: 'danger', note: 'Piogge continue - nebbia possibile - navigazione strumentale' };
h24 = { scenario: 'warm_sector',             label: 'Warm sector',             wind_max: Math.round(wind_speed*1.2), wave_max: parseFloat((wave_height*1.3).toFixed(1)), confidence: 45, color: 'warn',   note: 'Miglioramento solo dopo completo passaggio del fronte' };
} else if (synCase === 'C') {
h6  = { scenario: 'peggioramento_prolungato',label: 'Peggioramento prolungato',wind_max: Math.round(wind_speed*1.8), wave_max: parseFloat((wave_height*2.0).toFixed(1)), confidence: 65, color: 'danger', note: 'Ciclogenesi attiva - mare confuso multi-direzionale' };
h12 = { scenario: 'massimo_perturbazione',   label: 'Massimo perturbazione',   wind_max: Math.round(wind_speed*2.0), wave_max: parseFloat((wave_height*2.2).toFixed(1)), confidence: 50, color: 'danger', note: 'Condizioni severe - evitare navigazione se possibile' };
h24 = { scenario: 'evoluzione_incerta',      label: 'Evoluzione incerta',      wind_max: Math.round(wind_speed*1.4), wave_max: parseFloat((wave_height*1.6).toFixed(1)), confidence: 35, color: 'warn',   note: 'Dipende da traiettoria del minimo - monitorare costantemente' };
} else if (synCase === 'D') {
h6  = { scenario: 'miglioramento_in_corso',  label: 'Miglioramento in corso',  wind_max: Math.round(wind_speed*0.8), wave_max: parseFloat((wave_height*0.85).toFixed(1)), confidence: 82, color: 'safe',   note: 'Vento in attenuazione - swell residuo ancora presente' };
h12 = { scenario: 'stabilizzazione',         label: 'Stabilizzazione',         wind_max: Math.round(wind_speed*0.6), wave_max: parseFloat((wave_height*0.7).toFixed(1)),  confidence: 75, color: 'safe',   note: 'Condizioni in miglioramento - attenzione a seiche nei porti' };
h24 = { scenario: 'bel_tempo',               label: 'Bel tempo',               wind_max: Math.round(wind_speed*0.5), wave_max: parseFloat((wave_height*0.5).toFixed(1)),  confidence: 65, color: 'safe',   note: 'Buone condizioni attese - finestra favorevole' };
} else {
h6  = { scenario: 'stabile', label: 'Stabile', wind_max: Math.round(wind_speed*1.1), wave_max: parseFloat((wave_height*1.1).toFixed(1)), confidence: 78, color: 'safe', note: 'Condizioni stabili - variazioni minime attese' };
h12 = { scenario: 'stabile', label: 'Stabile', wind_max: Math.round(wind_speed*1.15),wave_max: parseFloat((wave_height*1.15).toFixed(1)),confidence: 65, color: 'safe', note: 'Mantenimento condizioni attuali' };
h24 = { scenario: 'possibile_variazione', label: 'Possibile variazione', wind_max: Math.round(wind_speed*1.2), wave_max: parseFloat((wave_height*1.2).toFixed(1)), confidence: 50, color: 'gold', note: 'Monitorare evoluzione barica oltre 12h' };
}

return { h6: h6, h12: h12, h24: h24 };
}

//- FINESTRA OPERATIVA -

function calcOperationalWindow(diagnosis, data) {
var synCase = diagnosis.case;
var wind_speed = sn(data.wind_speed);
var wave_height = sn(data.wave_height);
var pressure_trend_1h = sn(data.pressure_trend_1h);
var hour = new Date().getUTCHours() + 1;
var currentlyOk = wind_speed < 20 && wave_height < 1.5;

if (synCase === 'A') {
if (currentlyOk && pressure_trend_1h > -2) {
return { status: 'closing', best_start: 'Ora', best_end: Math.min(hour+2, 23).toString().padStart(2,'0') + ':00', reason: 'Finestra in chiusura - fronte freddo in arrivo. Parti subito o aspetta 18-24h', next_window: 'Domani mattina dopo le 07:00', color: 'warn' };
}
return { status: 'closed', best_start: null, best_end: null, reason: 'Finestra chiusa - fronte freddo attivo. Attendere normalizzazione', next_window: 'Domani mattina - verificare condizioni', color: 'danger' };
}
if (synCase === 'B') {
// If wind is actually light, don't close window just because of case B diagnosis
if (wind_speed < 8 && wave_height < 0.8) {
return { status: 'open', best_start: 'Ora', best_end: '18:00', reason: 'Condizioni attuali buone nonostante pattern B - monitorare deterioramento', next_window: null, color: 'warn' };
}
if (hour < 10 && currentlyOk) {
return { status: 'open', best_start: 'Ora', best_end: Math.min(hour+3, 10).toString().padStart(2,'0') + ':00', reason: 'Finestra mattutina disponibile prima del peggioramento. Rientro anticipato consigliato', next_window: 'Dopo il passaggio del fronte - 24-36h', color: 'warn' };
}
return { status: 'closed', best_start: null, best_end: null, reason: 'Finestra chiusa - fronte caldo in avvicinamento. Non partire', next_window: 'Domani dopo le 10:00 - verificare passaggio fronte', color: 'danger' };
}
if (synCase === 'C') {
return { status: 'closed', best_start: null, best_end: null, reason: 'Finestra chiusa - ciclogenesi attiva. Condizioni imprevedibili', next_window: 'Indefinita - monitorare evoluzione minimo', color: 'danger' };
}
if (synCase === 'D') {
if (currentlyOk) {
return { status: 'open', best_start: 'Ora', best_end: '18:00', reason: 'Finestra aperta - rimonta anticiclonica. Attenzione a swell residuo nelle imboccature', next_window: null, color: 'safe' };
}
return { status: 'opening', best_start: '08:00', best_end: '17:00', reason: 'Finestra in apertura - attendere attenuazione ondoso residuo', next_window: 'Domani mattina dalle 08:00', color: 'warn' };
}
if (currentlyOk) {
return { status: 'open', best_start: '06:00', best_end: '17:00', reason: 'Finestra aperta - condizioni stabili. Brezza termica pomeridiana possibile', next_window: null, color: 'safe' };
}
return { status: 'limited', best_start: '07:00', best_end: '11:00', reason: 'Finestra limitata - vento/onda ai limiti. Usare con cautela', next_window: 'Domani mattina - stesse condizioni attese', color: 'warn' };
}

//- AVVISI -

function buildAlerts(diagnosis, data, localEffects, ports) {
var pressure_trend_3h = sn(data.pressure_trend_3h);
var wind_speed = sn(data.wind_speed);
var wave_height = sn(data.wave_height);
var swell_height = sn(data.swell_height);
var swell_period = sn(data.swell_period);
var temp_air = sn(data.temp_air, 15);
var temp_water = (data.temp_water !== null && data.temp_water !== undefined) ? Number(data.temp_water) : null; // fix C2
var humidity = sn(data.humidity, 70);
var alerts = [];

if (pressure_trend_3h <= -4.0) alerts.push({ type: 'pressure_critical', severity: 'high', msg: '[ROSSO] Calo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - fronte IMMINENTE entro 3-6h' });
else if (pressure_trend_3h <= -2.0) alerts.push({ type: 'pressure_drop', severity: 'medium', msg: '[ATTENZIONE] Calo pressione ' + sf(pressure_trend_3h,1) + ' hPa/3h - peggioramento entro 6-12h' });

var wind_gust = sn(data.wind_gust);
// Raffiche - threshold indipendente dal vento medio
if (wind_gust >= 35) alerts.push({ type: 'gust_critical', severity: 'high', msg: '[ROSSO] Raffiche ' + sf(wind_gust,0) + 'kn - Forza 8+. Pericolo immediato' });
else if (wind_gust >= 28) alerts.push({ type: 'gust_high', severity: 'high', msg: '[ROSSO] Raffiche ' + sf(wind_gust,0) + 'kn - Forza 7. Navigazione sconsigliata' });
else if (wind_gust >= 22) alerts.push({ type: 'gust_medium', severity: 'medium', msg: '[ATTENZIONE] Raffiche ' + sf(wind_gust,0) + 'kn - Rischio sbandamento improvviso' });
// Vento medio
if (wind_speed >= 28) alerts.push({ type: 'wind_high', severity: 'high', msg: '[ROSSO] Vento medio ' + sf(wind_speed,0) + 'kn - Forza 7+. Navigazione sconsigliata' });
else if (wind_speed >= 22) alerts.push({ type: 'wind_medium', severity: 'medium', msg: '[ATTENZIONE] Vento medio ' + sf(wind_speed,0) + 'kn - Forza 6. Cautela' });
else if (wind_speed >= 17) alerts.push({ type: 'wind_low', severity: 'low', msg: '[INFO] Vento medio ' + sf(wind_speed,0) + 'kn - Forza 5. Condizioni impegnative per piccole imbarcazioni' });

if (wave_height >= 3.0) alerts.push({ type: 'wave_critical', severity: 'high', msg: '[ROSSO] Onda ' + sf(wave_height,1) + 'm - Mare molto agitato. Navigazione pericolosa' });
else if (wave_height >= 2.0) alerts.push({ type: 'wave_high', severity: 'high', msg: '[ROSSO] Onda ' + sf(wave_height,1) + 'm - Mare agitato. Sconsigliato per imbarcazioni sotto 10m' });
else if (wave_height >= 1.2) alerts.push({ type: 'wave_medium', severity: 'medium', msg: '[ATTENZIONE] Onda ' + sf(wave_height,1) + 'm - Mare mosso' });
else if (wave_height >= 0.8) alerts.push({ type: 'wave_low', severity: 'low', msg: '[INFO] Onda ' + sf(wave_height,1) + 'm - Mare poco mosso' });

if (swell_period >= 10 && swell_height >= 0.8) alerts.push({ type: 'early_swell', severity: 'medium', msg: '[ATTENZIONE] Swell lungo ' + sf(swell_period,0) + 's - sistema perturbato in avvicinamento' });

// fix 2026-07-11 (audit C2/C3): delta solo con T acqua reale; ora Roma via
// Intl invece dell'approssimazione UTC+2 fissa (sbagliava in ora solare)
var deltaT = temp_water !== null ? (temp_air - temp_water) : null;
var romeHourNow = parseInt(new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', hour12: false }).format(new Date()), 10);
var isFogHour = romeHourNow >= 20 || romeHourNow < 10;
if (deltaT !== null && deltaT < 0.5 && humidity > 90 && isFogHour) {
  alerts.push({ type: 'fog_high', severity: 'high', msg: '[ROSSO] Delta T ' + sf(deltaT,1) + ' C, umidita ' + sf(humidity,0) + '% - nebbia probabile' });
} else if (deltaT !== null && deltaT < 0.5 && humidity > 90) {
  alerts.push({ type: 'fog_risk', severity: 'medium', msg: '[GIALLO] Delta T ' + sf(deltaT,1) + ' C, umidita ' + sf(humidity,0) + '% - condizioni favorevoli nebbia notturna' });
} else if (deltaT !== null && deltaT < 1.0 && humidity > 85) {
  alerts.push({ type: 'fog_risk', severity: 'low', msg: '[INFO] Delta T ' + sf(deltaT,1) + ' C - rischio nebbia nelle ore notturne' });
}

for (var key in localEffects) {
var ef = localEffects[key];
if (ef.active && ef.amplified_speed) {
alerts.push({ type: 'local_effect', severity: 'medium', msg: '[ATTENZIONE] ' + ef.desc + ' attivo - vento locale stimato ' + ef.amplified_speed + 'kn' });
}
}

var closedPorts = [];
for (var pk in ports) { if (!ports[pk].accessible) closedPorts.push(ports[pk].name); }
if (closedPorts.length > 0) alerts.push({ type: 'ports_closed', severity: 'medium', msg: '[ATTENZIONE] Porti con accesso difficile: ' + closedPorts.join(', ') });

if (diagnosis.case === 'C') alerts.push({ type: 'cyclogenesis', severity: 'high', msg: '[ROSSO] Ciclogenesi identificata - condizioni imprevedibili. Evitare navigazione' });

var order = { high: 0, medium: 1, low: 2 };
alerts.sort(function(a, b) { return order[a.severity] - order[b.severity]; });
return alerts;
}

//- RISCHIO COMPLESSIVO -

function calcOverallRisk(data, alerts, localEffects) {
var wind_speed = sn(data.wind_speed);
var wind_gust = sn(data.wind_gust);
var wave_height = sn(data.wave_height);
var pressure_trend_3h = sn(data.pressure_trend_3h);

// Start from alerts
var hasHigh = alerts.some(function(a) { return a.severity === 'high'; });
var hasMedium = alerts.some(function(a) { return a.severity === 'medium'; });

var level = hasHigh ? 3 : hasMedium ? 2 : 1;
var reasons = [];

// Soglie NAUTILUS v2 -- definite 03/05/2026
// ROSSO: condizioni severe (forza 6 Beaufort pieno)
if (wind_gust >= 35) { level = Math.max(level, 3); reasons.push('raffiche ' + Math.round(wind_gust) + 'kn'); }
else if (wind_gust >= 30) { level = Math.max(level, 3); reasons.push('raffiche ' + Math.round(wind_gust) + 'kn'); }
else if (wind_gust >= 22) { level = Math.max(level, 2); reasons.push('raffiche ' + Math.round(wind_gust) + 'kn'); }

if (wind_speed >= 28) { level = Math.max(level, 3); reasons.push('vento ' + Math.round(wind_speed) + 'kn'); }
else if (wind_speed >= 10) { level = Math.max(level, 2); reasons.push('vento ' + Math.round(wind_speed) + 'kn'); }

if (wave_height >= 2.5) { level = Math.max(level, 3); reasons.push('onda ' + wave_height.toFixed(1) + 'm'); }
else if (wave_height >= 0.5) { level = Math.max(level, 2); reasons.push('onda ' + wave_height.toFixed(1) + 'm'); }

if (pressure_trend_3h <= -5.0) { level = Math.max(level, 3); reasons.push('calo pressione critico'); }
else if (pressure_trend_3h <= -2.0) { level = Math.max(level, 2); reasons.push('calo pressione'); }

// Rapporto raffica/vento anomalo (>2x) -> GIALLO
if (wind_speed > 3 && wind_gust > 0 && wind_gust / wind_speed >= 2.0) {
  level = Math.max(level, 2);
  reasons.push('raffica ' + Math.round(wind_gust / wind_speed * 10) / 10 + 'x vento medio');
}

// Combinazione pericolosa: vento >20kn + onda corta <4s
var wave_period = sn(data.wave_period);
if (wind_speed >= 20 && wave_period && wave_period < 4) {
  level = Math.max(level, 3);
  reasons.push('mare corto e agitato');
}

// Calo pressione >4 hPa in 6h -> GIALLO automatico
var pressure_trend_6h = data.pressure_prev && data.pressure ?
  (data.pressure - data.pressure_prev) : null;
// pressure_prev e' lo snapshot di 3h fa, approssimazione 6h = 2x trend 3h
if (pressure_trend_3h && pressure_trend_3h * 2 <= -4.0 && level < 2) {
  level = 2;
  reasons.push('calo pressione >4 hPa/6h');
}

// Active local effects with amplification
for (var key in localEffects) {
var ef = localEffects[key];
if (ef.active && ef.amplified_speed) {
if (ef.amplified_speed >= 28) { level = Math.max(level, 3); reasons.push(ef.desc + ' ' + ef.amplified_speed + 'kn stimati'); }
else if (ef.amplified_speed >= 20) { level = Math.max(level, 2); reasons.push(ef.desc); }
}
}

var labels = { 1: 'BASSO', 2: 'MEDIO', 3: 'ALTO' };
var colors = { 1: 'safe', 2: 'warn', 3: 'danger' };

return {
level: level,
label: labels[level],
color: colors[level],
reasons: reasons,
summary: level === 1 ? 'Condizioni nella norma' :
level === 2 ? 'Cautela: ' + reasons.join(', ') :
'PERICOLO: ' + reasons.join(', ')
};
}

//- AFFIDABILITA -

function calcReliability(hasStormglass, signals, rotationAnalysis) {
var score = 50;
if (hasStormglass) score += 20;
var strong = signals.filter(function(s) { return s.strength === 'strong'; }).length;
score += Math.min(10, strong * 3);
if (rotationAnalysis && rotationAnalysis.hours >= 6) score += 10;
if (rotationAnalysis && rotationAnalysis.hours >= 12) score += 8;
return Math.min(95, Math.max(30, score));
}

//- TESTO BRIEFING -

function generateBriefingText(zoneName, diagnosis, data, forecast, window, alerts) {
var wind_speed = sn(data.wind_speed);
var wind_dir = sn(data.wind_dir);
var wave_height = sn(data.wave_height);
var swell_height = sn(data.swell_height);
var pressure = sn(data.pressure, 1013);
var pressure_trend_3h = sn(data.pressure_trend_3h);

var dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'];
var dirName = function(d) { return dirs[Math.round(d/22.5)%16]; };
var highAlerts = alerts.filter(function(a) { return a.severity === 'high'; });

var text = 'ZONA ' + zoneName.toUpperCase() + '\n';
text += 'Pressione: ' + sf(pressure,0) + ' hPa (' + (pressure_trend_3h >= 0 ? '+' : '') + sf(pressure_trend_3h,1) + '/3h)\n';
text += 'Vento: ' + sf(wind_speed,0) + 'kn da ' + dirName(wind_dir) + ' | Onda: ' + sf(wave_height,1) + 'm';
if (swell_height > 0.3) text += ' | Swell: ' + sf(swell_height,1) + 'm';
text += '\n\nPATTERN: ' + diagnosis.description + ' (confidenza ' + diagnosis.confidence + '%)\n';
if (highAlerts.length > 0) text += '\nALLERTE:\n' + highAlerts.map(function(a) { return a.msg; }).join('\n') + '\n';
text += '\nEVOLUZIONE:\n';
text += '- 6h: ' + forecast.h6.label + ' - vento max ' + forecast.h6.wind_max + 'kn, onda max ' + forecast.h6.wave_max + 'm\n';
text += '- 12h: ' + forecast.h12.label + ' - vento max ' + forecast.h12.wind_max + 'kn, onda max ' + forecast.h12.wave_max + 'm\n';
text += '- 24h: ' + forecast.h24.label + ' - vento max ' + forecast.h24.wind_max + 'kn, onda max ' + forecast.h24.wave_max + 'm\n';
text += '\nFINESTRA: ' + window.reason;
if (window.next_window) text += '\nProssima: ' + window.next_window;
return text;
}

//- FETCH DATI -

function calcWindRotation(prevDir, currDir) {
if (prevDir === null || currDir === null) return null;
var diff = currDir - prevDir;
if (diff > 180) diff -= 360;
if (diff < -180) diff += 360;
return diff;
}

async function fetchOpenMeteo(lat, lon, model) {
var atmParams = 'temperature_2m,relativehumidity_2m,surface_pressure,windspeed_10m,winddirection_10m,windgusts_10m,cloudcover,precipitation,visibility';
var waveParams = 'wave_height,wave_period,wave_direction,swell_wave_height,swell_wave_period,swell_wave_direction';
var useModel = model || 'best_match';
var atmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&hourly=' + atmParams + '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2&models=' + useModel + '&elevation=0';
var waveUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + lat + '&longitude=' + lon + '&hourly=' + waveParams + '&length_unit=metric&timezone=Europe/Rome&forecast_days=2';

var results = await Promise.all([fetch(atmUrl), fetch(waveUrl)]);
var atmRes = results[0];
var waveRes = results[1];

if (!atmRes.ok) throw new Error('Open-Meteo ATM error: ' + atmRes.status);
var atmData = await atmRes.json();

if (waveRes.ok) {
var waveData = await waveRes.json();
if (waveData.hourly) {
var wh = waveData.hourly;
atmData.hourly.wave_height = wh.wave_height;
atmData.hourly.wave_period = wh.wave_period;
atmData.hourly.wave_direction = wh.wave_direction;
atmData.hourly.swell_wave_height = wh.swell_wave_height;
atmData.hourly.swell_wave_period = wh.swell_wave_period;
atmData.hourly.swell_wave_direction = wh.swell_wave_direction;
}
}
return atmData;
}

// fix 2026-07-11 (audit A6): getNowRome era definita DENTRO l'handler mentre
// fetchECMWF (funzione a livello modulo) la chiamava da fuori scope: ogni
// chiamata lanciava ReferenceError, silenziato dal try/catch — i dati IFS
// ECMWF risultavano SEMPRE null senza alcun errore visibile. Spostata a
// livello modulo; la copia dentro l'handler e' stata rimossa.
// v2.14.79 (punto 28): ora di Roma (0-23) di un istante, con l'ora legale giusta
function romeHourOf(ts) { var h = parseInt(new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', hour12: false }).format(new Date(ts)), 10); return h === 24 ? 0 : h; }
function getNowRome() {
  var romeStr = new Date().toLocaleString('en-CA', {
    timeZone: 'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hour12: false
  });
  var m = romeStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}), ([0-9]{2}):([0-9]{2})/) || romeStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}),([0-9]{2}):([0-9]{2})/);
  return m ? m[1]+'-'+m[2]+'-'+m[3]+'T'+m[4]+':00' : null;
}

async function fetchECMWF(lat, lon, model) {
// model: 'ifs04' for IFS 9km, 'aifs025' for AIFS
try {
var url = 'https://api.open-meteo.com/v1/ecmwf?latitude=' + lat + '&longitude=' + lon +
  '&hourly=windspeed_10m,winddirection_10m,windgusts_10m,surface_pressure' +
  '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2';
var res = await fetch(url);
if (!res.ok) return null;
var data = await res.json();
if (!data.hourly || !data.hourly.windspeed_10m) return null;
// Find current hour index
var romeHour = getNowRome();
var h = data.hourly;
var idx = h.time.findIndex(function(t) { return t === romeHour; });
if (idx === -1) idx = 0;
return {
  wind_speed: h.windspeed_10m[idx],
  wind_dir: h.winddirection_10m[idx],
  wind_gust: h.windgusts_10m ? h.windgusts_10m[idx] : null,
  pressure: h.surface_pressure ? h.surface_pressure[idx] : null,
  hourly: h,
  model: model
};
} catch(e) { return null; }
}

async function fetchStormglass(lat, lon, apiKey) {
var params = 'waveHeight,wavePeriod,waveDirection,swellHeight,swellPeriod,swellDirection,waterTemperature,currentSpeed,currentDirection,windSpeed,windDirection,gust';
var now = Math.floor(Date.now() / 1000);
var url = 'https://api.stormglass.io/v2/weather/point?lat=' + lat + '&lng=' + lon + '&params=' + params + '&start=' + now + '&end=' + (now + 3600);
var res = await fetch(url, { headers: { 'Authorization': apiKey } });
if (!res.ok) throw new Error('Stormglass error: ' + res.status);
return await res.json();
}

function extractStormglassData(sgData) {
if (!sgData || !sgData.hours || sgData.hours.length === 0) return null;
var h = sgData.hours[0];
var pick = function(param) {
if (!h[param]) return null;
var sg = h[param].find(function(s) { return s.source === 'sg'; });
var noaa = h[param].find(function(s) { return s.source === 'noaa'; });
var dwd = h[param].find(function(s) { return s.source === 'dwd'; });
var val = sg || noaa || dwd || h[param][0];
return val ? val.value : null;
};
return {
wave_height: pick('waveHeight'), wave_period: pick('wavePeriod'), wave_dir: pick('waveDirection'),
swell_height: pick('swellHeight'), swell_period: pick('swellPeriod'), swell_dir: pick('swellDirection'),
temp_water: pick('waterTemperature'), current_speed: pick('currentSpeed'), current_dir: pick('currentDirection'),
wind_speed_sg: pick('windSpeed'), wind_gust_sg: pick('gust'),
};
}

function extractCurrentData(omData, sgData, owmData, iconData) {
var h = omData.hourly;
var now = new Date();
// OM returns times in Europe/Rome - use Intl to get local Rome hour
var romeParts = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit'
}).formatToParts(now);
var rp = {};
romeParts.forEach(function(p) { rp[p.type] = p.value; });
var romeHour = rp.year + '-' + rp.month + '-' + rp.day + 'T' + rp.hour + ':00';
var idx = h.time.findIndex(function(t) { return t === romeHour; });
if (idx === -1) idx = 0;
var prev = Math.max(0, idx - 3);

var base = {
temp_air:          sn(h.temperature_2m[idx], 15),
humidity:          sn(h.relativehumidity_2m[idx], 70),
pressure:          sn(h.surface_pressure[idx], 1013),
wind_speed:        sn(h.windspeed_10m[idx]),
wind_dir:          sn(h.winddirection_10m[idx]),
wind_gust:         sn(h.windgusts_10m[idx]),
cloud_cover:       sn(h.cloudcover ? h.cloudcover[idx] : null),
precipitation:     sn(h.precipitation ? h.precipitation[idx] : null),
visibility:        h.visibility && h.visibility[idx] ? h.visibility[idx] / 1000 : 10,
wave_height:       sn(h.wave_height && h.wave_height[idx]),
wave_period:       sn(h.wave_period && h.wave_period[idx]),
wave_dir:          sn(h.wave_direction && h.wave_direction[idx]),
swell_height:      sn(h.swell_wave_height && h.swell_wave_height[idx]),
swell_period:      sn(h.swell_wave_period && h.swell_wave_period[idx]),
swell_dir:         sn(h.swell_wave_direction && h.swell_wave_direction[idx]),
temp_water:        null, // fix 2026-07-11 (audit C2): niente default inventato (era 15 C fisso senza Stormglass: delta aria/acqua e rischio nebbia calcolati su un dato finto)
current_speed:     0,
current_dir:       0,
pressure_prev:     sn(h.surface_pressure[prev], 1013),
wind_dir_prev:     sn(h.winddirection_10m[prev]),
pressure_trend_1h: sn(h.surface_pressure[idx], 1013) - sn(h.surface_pressure[Math.max(0,idx-1)], 1013),
pressure_trend_3h: sn(h.surface_pressure[idx], 1013) - sn(h.surface_pressure[prev], 1013),
sources: { wind: 'open-meteo', wave: 'open-meteo', pressure: 'open-meteo' },
    data_time: h.time[idx] || null,
    icon_wind_speed: (iconData && iconData.hourly && iconData.hourly.windspeed_10m) ? sn(iconData.hourly.windspeed_10m[idx]) : null,
    icon_wind_dir: (iconData && iconData.hourly && iconData.hourly.winddirection_10m) ? sn(iconData.hourly.winddirection_10m[idx]) : null,
    icon_wind_gust: (iconData && iconData.hourly && iconData.hourly.windgusts_10m) ? sn(iconData.hourly.windgusts_10m[idx]) : null,
    ifs_wind_speed: null,
    ifs_wind_dir: null,
    ifs_wind_gust: null,
    ifs_pressure: null,
    wind_speed_850: h.windspeed_850hPa ? sn(h.windspeed_850hPa[idx]) : null,
    wind_dir_850:   h.winddirection_850hPa ? sn(h.winddirection_850hPa[idx]) : null,
    cape:           h.cape ? sn(h.cape[idx]) : null,
    lifted_index:   h.lifted_index ? sn(h.lifted_index[idx]) : null,
    precip_prob:    h.precipitation_probability ? sn(h.precipitation_probability[idx]) : null,
    weather_code:   h.weather_code ? h.weather_code[idx] : null,
    cloudcover_high: h.cloudcover_high ? sn(h.cloudcover_high[idx]) : null,
    wind_speed_om:  sn(h.windspeed_10m[idx])
};

if (sgData) {
if (sgData.wave_height > 0) { base.wave_height = sgData.wave_height; base.sources.wave = 'stormglass'; }
if (sgData.wave_period)  base.wave_period = sgData.wave_period;
if (sgData.wave_dir)     base.wave_dir = sgData.wave_dir;
if (sgData.swell_height > 0) { base.swell_height = sgData.swell_height; base.sources.swell = 'stormglass'; }
if (sgData.swell_period) base.swell_period = sgData.swell_period;
if (sgData.swell_dir)    base.swell_dir = sgData.swell_dir;
if (sgData.temp_water)   base.temp_water = sgData.temp_water;
if (sgData.current_speed)base.current_speed = sgData.current_speed;
if (sgData.current_dir)  base.current_dir = sgData.current_dir;
// Stormglass wind excluded - Open-Meteo only for wind direction/speed
}

// Save OM values for comparison - OWM never overrides OM wind
base.wind_speed_om = base.wind_speed;
base.wind_dir_om = base.wind_dir;
// OWM is kept only as observed reference in base.wind_speed_obs / base.wind_dir_obs
base.sources.wind = 'open-meteo';

return base;
}

//- UPSTASH KV STORAGE -

async function kvGet(key, restUrl, restToken) {
if (!restUrl || !restToken) return null;
try {
var cmd = ['GET', key];
var res = await fetch(restUrl, {
method: 'POST',
headers: { 'Authorization': 'Bearer ' + restToken, 'Content-Type': 'application/json' },
body: JSON.stringify(cmd)
});
if (!res.ok) return null;
var data = await res.json();
if (data.result === null || data.result === undefined) return null;
if (typeof data.result === 'object') return data.result;
try { return JSON.parse(data.result); } catch(e) { return data.result; }
} catch(e) { return null; }
}

// v2.14.75: lettura di una LISTA che poi si riscrive (unshift + kvSet). kvGet restituisce null sia per 'chiave assente' sia per
// 'errore Redis': in quel caso la lista ripartiva da [] e la riscrittura cancellava l'archivio (da 500 a 1 elemento). Qui: chiave assente -> [];
// errore -> array vuoto marcato __kvErr, che kvSet rifiuta di scrivere. Gli altri punti del codice non cambiano.
async function kvGetList(key, restUrl, restToken) {
var bad = function(){ var a = []; a.__kvErr = key; return a; };
if (!restUrl || !restToken) return bad();
try {
var res = await fetch(restUrl, { method: 'POST', headers: { 'Authorization': 'Bearer ' + restToken, 'Content-Type': 'application/json' }, body: JSON.stringify(['GET', key]) });
if (!res.ok) return bad();
var data = await res.json();
if (!data || data.error) return bad();
if (data.result === null || data.result === undefined) return [];
if (typeof data.result === 'object') return data.result;
try { return JSON.parse(data.result); } catch(e) { return bad(); }
} catch(e) { return bad(); }
}

// Batch GET: recupera N chiavi in una sola richiesta HTTP
async function kvMGet(keys, restUrl, restToken) {
if (!restUrl || !restToken || !keys.length) return keys.map(function(){ return null; });
try {
var cmd = ['MGET'].concat(keys);
var res = await fetch(restUrl, {
method: 'POST',
headers: { 'Authorization': 'Bearer ' + restToken, 'Content-Type': 'application/json' },
body: JSON.stringify(cmd)
});
if (!res.ok) return keys.map(function(){ return null; });
var data = await res.json();
var results = data.result || [];
return results.map(function(r) {
if (r === null || r === undefined) return null;
if (typeof r === 'object') return r;
try { return JSON.parse(r); } catch(e) { return r; }
});
} catch(e) { return keys.map(function(){ return null; }); }
}

async function kvSet(key, value, ttlSeconds, restUrl, restToken) {
if (!restUrl || !restToken) return false;
if (value && value.__kvErr) { try { console.error('kvSet rifiutata (lettura Redis fallita prima):', key); } catch(e) {} return false; } // v2.14.75
try {
// Upstash REST API: POST to base URL with command array
// Format: ["SET", "key", "value", "EX", "ttl"]
var serialized = JSON.stringify(value);
var cmd = ttlSeconds
? ['SET', key, serialized, 'EX', String(ttlSeconds)]
: ['SET', key, serialized];
var res = await fetch(restUrl, {
method: 'POST',
headers: { 'Authorization': 'Bearer ' + restToken, 'Content-Type': 'application/json' },
body: JSON.stringify(cmd)
});
return res.ok;
} catch(e) { return false; }
}

async function saveZoneSnapshot(zoneKey, data, restUrl, restToken) {
if (!restUrl || !restToken) return;
var now = new Date();
// Round to nearest 30 min for key
var mins = now.getMinutes() < 30 ? '00' : '30';
var hourKey = now.toISOString().slice(0, 13) + '-' + mins;
var key = 'snap:' + zoneKey + ':' + hourKey;
var snapshot = {
ts: now.toISOString(),
// 2026-07-11: il vento nei campi principali e' SEMPRE presente per la
// visualizzazione (mappa/schede mostrano sempre un numero). wind_source dice
// se e' un dato reale ('cfr') o il modello di ripiego ('om'): le pagine
// mostrano OM in rosso, e le STATISTICHE usano solo gli snapshot 'cfr'
// (filtrano via 'om'). Cosi' il dato modello non sparisce dalla vista ma non
// inquina mai i calcoli di bias/climatologia/accuratezza.
wind_dir: data.wind_dir_om !== undefined ? data.wind_dir_om : data.wind_dir,
wind_speed: data.wind_speed_om !== undefined ? data.wind_speed_om : data.wind_speed,
wind_gust: data.wind_gust !== undefined ? data.wind_gust : null,
wind_source: 'om',
wind_speed_om: data.wind_speed_om !== undefined ? data.wind_speed_om : data.wind_speed,
wind_dir_om: data.wind_dir_om !== undefined ? data.wind_dir_om : data.wind_dir,
pressure: data.pressure,
wave_height: data.wave_height,
swell_height: data.swell_height,
swell_dir: data.swell_dir,
temp_air: data.temp_air,
humidity: data.humidity,
wind_speed_obs: data.wind_speed_obs || null,
wind_dir_obs: data.wind_dir_obs || null,
wind_gust_obs: data.wind_gust_obs || null,
pressure_obs: data.pressure_obs || null,
obs_source: data.obs_source || null,
obs_station: data.obs_station || null,
wind_speed_icon: data.icon_wind_speed !== undefined ? data.icon_wind_speed : null,
wind_dir_icon: data.icon_wind_dir !== undefined ? data.icon_wind_dir : null,
wind_gust_icon: data.icon_wind_gust !== undefined ? data.icon_wind_gust : null,
ifs_wind_speed: data.ifs_wind_speed !== undefined ? data.ifs_wind_speed : null,
ifs_wind_dir: data.ifs_wind_dir !== undefined ? data.ifs_wind_dir : null,
ifs_wind_gust: data.ifs_wind_gust !== undefined ? data.ifs_wind_gust : null,
ifs_pressure: data.ifs_pressure !== undefined ? data.ifs_pressure : null
};
// Se esiste gia uno snap CFR in questo slot, preserva vento/dir reali e aggiunge onde/pressione OM
try {
  var existing = await kvGet(key, restUrl, restToken);
  // fix 2026-07-11 (audit A5): preserva SEMPRE i campi di provenienza CFR
  // (wind_*_cfr, temp_air_real, wind_source) scritti da scrape_cfr — prima
  // questo overwrite li cancellava silenziosamente perche' l'oggetto snapshot
  // veniva ricostruito da zero senza quei campi.
  if (existing && typeof existing === 'object') {
    if (existing.temp_air_real != null) snapshot.temp_air_real = existing.temp_air_real;
    if (existing.wind_speed_cfr != null) {
      snapshot.wind_speed_cfr = existing.wind_speed_cfr;
      snapshot.wind_dir_cfr   = existing.wind_dir_cfr;
      snapshot.wind_gust_cfr  = existing.wind_gust_cfr;
    }
    if (existing.wind_source) snapshot.wind_source = existing.wind_source;
  }
  if (existing && existing.obs_source === 'cfr') {
    snapshot.wind_speed    = existing.wind_speed;
    snapshot.wind_dir      = existing.wind_dir;
    snapshot.wind_gust     = existing.wind_gust;
    snapshot.obs_source    = 'cfr';
    snapshot.obs_station   = existing.obs_station;
    snapshot.wind_speed_om = data.wind_speed_om !== undefined ? data.wind_speed_om : data.wind_speed;
    snapshot.wind_dir_om   = data.wind_dir_om   !== undefined ? data.wind_dir_om   : data.wind_dir;
  }
} catch(e) {}
await kvSet(key, snapshot, 1209600, restUrl, restToken);
// 2026-11-10: record orario compatto (archivio, fase A). DOPO la fotografia e in try/catch: non puo' mai farla fallire.
try { await zhWriteHourly(zoneKey, snapshot, data, now, restUrl, restToken); } catch (eZh) {}
}

async function saveForecast(zoneKey, forecast, data, restUrl, restToken) {
if (!restUrl || !restToken) return;
var now = new Date();
var mins = now.getMinutes() < 30 ? '00' : '30';
var key = 'forecast:' + zoneKey + ':' + now.toISOString().slice(0, 13) + '-' + mins;
var record = {
made_at: now.toISOString(),
actual_wind: data.wind_speed,
actual_wave: data.wave_height,
actual_pressure: data.pressure,
h6_wind: forecast.h6.wind_max,
h6_wave: forecast.h6.wave_max,
h12_wind: forecast.h12.wind_max,
h12_wave: forecast.h12.wave_max,
h24_wind: forecast.h24.wind_max,
h24_wave: forecast.h24.wave_max
};
await kvSet(key, record, 1209600, restUrl, restToken);
}

async function getWindHistory(zoneKey, restUrl, restToken, hours, withAge) {
if (!restUrl || !restToken) return [];
if (!hours) hours = 24;
var now = new Date();
// fix 2026-08-12: era un ciclo di N chiamate kvGet separate (una per ogni
// slot da 30min) -- per action=predict (hours=336) sono 672 letture Redis in
// UNA sola chiamata a questa funzione, x2/giorno x ~20 zone: la causa
// principale dell'esaurimento quota comandi Upstash (avviso 12/8, 733K letture
// in un mese, ben oltre il limite 500K). Sostituito con kvMGet (una chiamata
// batch sola, gia' usata altrove nel progetto -- situazione_get, backfill_actuals
// -- non e' una tecnica nuova). Stesso identico dato restituito, stesso ordine,
// stesso filtro sui null -- cambia solo COME viene letto da Redis, non COSA
// viene restituito a previsioni/situazioni/mappa.
var slots = hours * 2;
var slotList = []; // {h, key} nello stesso ordine del vecchio ciclo (s da slots-1 a 0)
for (var s = slots - 1; s >= 0; s = s - 1) {
var d = new Date(now.getTime() - s * 1800000);
var mins = d.getMinutes() < 30 ? '00' : '30';
var slotKey = d.toISOString().slice(0, 13) + '-' + mins;
slotList.push({ h: s / 2, key: 'snap:' + zoneKey + ':' + slotKey });
}
var rawValues = await kvMGet(slotList.map(function(sl){ return sl.key; }), restUrl, restToken);
var results = slotList.map(function(sl, idx){
var snap = rawValues[idx];
return snap ? { h: sl.h, snap: snap } : null;
});
results = results.filter(function(r) { return r !== null; });
results.sort(function(a, b) { return b.h - a.h; });
// Controllo di consistenza automatico (2026-08-12): confronta quanti slot
// erano attesi vs quanti trovati davvero, salva solo l'ultimo esito per zona
// (non uno storico). Verde se >=30% degli slot attesi sono presenti (soglia
// larga apposta: buchi normali per zone con poco storico o stazioni giovani
// non devono accendere falsi allarmi), rosso sotto. Costa 1 scrittura in piu'
// per chiamata, trascurabile rispetto alle centinaia tolte da kvMGet sopra.
try {
var hcFound = results.length;
var hcRatio = slots > 0 ? Math.round((hcFound / slots) * 100) / 100 : null;
var hcOk = hcRatio !== null && hcRatio >= 0.3;
await kvSet('history_check:' + zoneKey, {
zone: zoneKey, hours_requested: hours, slots_expected: slots,
slots_found: hcFound, ratio: hcRatio, ok: hcOk, checked_at: now.toISOString()
}, 604800, restUrl, restToken); // 7 giorni, si autoaggiorna ad ogni chiamata
} catch(hcErr) {}
return results.map(function(r) { if (withAge && r.snap && typeof r.snap === 'object') r.snap._h = r.h; return r.snap; }); // v2.14.75: _h = ore fa, solo per predict (limite di eta' del vento attuale)
}

function analyzeWindRotation(snapshots) {
if (snapshots.length < 3) return { rotation: null, trend: 'insufficient_data', hours: snapshots.length };
var dirs = snapshots.map(function(s) { return s.wind_dir; }).filter(function(d){ return d != null; });
if (dirs.length < 3) return { rotation: null, trend: 'insufficient_data', hours: snapshots.length };

var steps = [];
for (var i = 1; i < dirs.length; i++) {
  var diff = dirs[i] - dirs[i-1];
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  steps.push(diff);
}

// Rotazione netta (somma algebrica -- puo cancellarsi)
var netRotation = steps.reduce(function(a,b){ return a+b; }, 0);
// Percorso totale (somma valori assoluti -- non si cancella mai)
var totalPath = steps.reduce(function(a,b){ return a + Math.abs(b); }, 0);
// Consistenza: quante rotazioni hanno stesso segno della netta
var veeringSteps = steps.filter(function(r){ return r > 0; }).length;
var backingSteps = steps.filter(function(r){ return r < 0; }).length;
var dominantSign = netRotation >= 0 ? 1 : -1;
var consistentSteps = dominantSign > 0 ? veeringSteps : backingSteps;
var isConsistent = steps.length > 0 && consistentSteps >= steps.length * 0.6;

// Classificazione basata su percorso totale (non solo netta)
// Percorso >60deg in 24h e' significativo anche se netta e' piccola
var trend;
var significantPath = totalPath > 60;   // percorso reale importante
var significantNet  = Math.abs(netRotation) > 20; // rotazione netta importante

if (!significantPath && !significantNet) {
  trend = 'stable';
} else if (significantPath && !significantNet) {
  // Grande percorso ma netta piccola = oscillazione o rotazione completa
  trend = 'variable';
} else if (significantNet && netRotation > 0 && isConsistent) {
  trend = 'veering';
} else if (significantNet && netRotation < 0 && isConsistent) {
  trend = 'backing';
} else if (significantPath) {
  trend = 'variable';
} else {
  trend = 'stable';
}

// Fasi: identifica sequenze di backing/veering consecutive
var phases = [];
var currentPhase = null;
steps.forEach(function(step) {
  var sign = step > 2 ? 'veering' : step < -2 ? 'backing' : 'stable';
  if (!currentPhase || currentPhase.type !== sign) {
    if (currentPhase) phases.push(currentPhase);
    currentPhase = { type: sign, total: step, count: 1 };
  } else {
    currentPhase.total += step;
    currentPhase.count++;
  }
});
if (currentPhase) phases.push(currentPhase);

return {
  rotation: Math.round(netRotation),
  total_path: Math.round(totalPath),
  avg_per_hour: Math.round(netRotation / steps.length * 10) / 10,
  trend: trend,
  consistent: isConsistent,
  hours: snapshots.length,
  from_dir: dirs[0],
  to_dir: dirs[dirs.length - 1],
  veering_deg: Math.round(steps.filter(function(s){ return s>0; }).reduce(function(a,b){return a+b;},0)),
  backing_deg: Math.round(steps.filter(function(s){ return s<0; }).reduce(function(a,b){return a+b;},0)),
  phases: phases.filter(function(p){ return p.type !== 'stable' && Math.abs(p.total) > 15; })
};
}

//- CALCOLO ZONA -

async function getSituazioneAccuracy(zoneKey, kvUrl, kvToken) {
  if (!kvUrl || !kvToken) return null;
  try {
    var keys = [];
    var now = new Date();
    for (var h = 0; h < 48; h++) {
      var t = new Date(now.getTime() - h * 3600000);
      var tRome = t.toLocaleString('en-CA', {
        timeZone:'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit',
        hour:'2-digit', hour12:false
      });
      var tm = tRome.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}), ([0-9]{2})/) ||
               tRome.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}),([0-9]{2})/);
      if (!tm) continue;
      var th = tm[1]+'-'+tm[2]+'-'+tm[3]+'T'+tm[4];
      keys.push('sit_verify:' + zoneKey + ':' + th + ':h6');
      keys.push('sit_verify:' + zoneKey + ':' + th + ':h12');
    }
    var raws = await Promise.all(keys.map(function(k){ return kvGet(k, kvUrl, kvToken); }));
    var results = raws.filter(function(r){ return r !== null; });
    if (results.length === 0) return null;
    var correct = results.filter(function(r){ return r.wind_in_range === true; }).length;
    var total   = results.filter(function(r){ return r.wind_in_range !== null; }).length;
    var errors  = results.filter(function(r){
      return r.actual_wind != null && r.wind_predicted_max != null;
    }).map(function(r){
      return r.actual_wind - ((r.wind_predicted_min + r.wind_predicted_max) / 2);
    });
    var avgError = errors.length ? (errors.reduce(function(a,b){return a+b;},0)/errors.length).toFixed(1) : null;
    return {
      total: results.length,
      correct: correct,
      accuracy_pct: total > 0 ? Math.round(correct/total*100) : null,
      avg_wind_error: avgError,
      giallo_count: results.filter(function(r){ return r.allerta_predicted==='GIALLO'; }).length,
      rosso_count:  results.filter(function(r){ return r.allerta_predicted==='ROSSO';  }).length
    };
  } catch(e) { return null; }
}

async function verifySituazione(zoneKey, currentData, kvUrl, kvToken) {
  if (!kvUrl || !kvToken) return;
  // fix 2026-07-11 (audit A1): actual da stazione reale (grezzo), non dal
  // nowcast OM. Se non c'e' un campione reale recente, la verifica si salta.
  var vsZone = ZONES[zoneKey];
  if (!vsZone || !vsZone.bias_station) return;
  var vsSamples = await kvGet('bias_samples:' + vsZone.bias_station, kvUrl, kvToken) || [];
  var vsLast = (Array.isArray(vsSamples) && vsSamples.length > 0) ? vsSamples[0] : null;
  if (!vsLast || !vsLast.station || vsLast.station.wind_kt === null || vsLast.station.wind_kt === undefined) return;
  if ((Date.now() - new Date(vsLast.ts).getTime()) > 45 * 60000) return;
  var vsActual = vsLast.station.wind_kt;
  var vsActualDir = (vsLast.station.direction !== null && vsLast.station.direction !== undefined) ? vsLast.station.direction : null;
  var now = new Date();
  // Verifica schede delle ultime 6h e 12h
  var horizons = [6, 12];
  for (var hi = 0; hi < horizons.length; hi++) {
    var h = horizons[hi];
    var pastTime = new Date(now.getTime() - h * 3600000);
    var pastRomeStr = pastTime.toLocaleString('en-CA', {
      timeZone: 'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', hour12: false
    });
    var pastRomeM = pastRomeStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}), ([0-9]{2}):([0-9]{2})/) ||
                    pastRomeStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}),([0-9]{2}):([0-9]{2})/);
    if (!pastRomeM) continue;
    var pastHour = pastRomeM[1]+'-'+pastRomeM[2]+'-'+pastRomeM[3]+'T'+pastRomeM[4];
    // Cerca la scheda salvata in quell'ora
    var sitFound = null;
    var slots = ['00','15','30','45'];
    for (var si = 0; si < slots.length; si++) {
      var sk = 'situazione:' + zoneKey + ':' + pastHour + '-' + slots[si];
      var rec = await kvGet(sk, kvUrl, kvToken);
      if (rec && rec.text) { sitFound = rec; break; }
    }
    if (!sitFound) continue;
    // Evita di sovrascrivere verifica gia esistente
    var verSitKey = 'sit_verify:' + zoneKey + ':' + pastHour + ':h' + h;
    var existing = await kvGet(verSitKey, kvUrl, kvToken);
    if (existing) continue;
    // Estrai previsione vento dalla scheda (cerca pattern Xkn nel testo)
    // fix 2026-07-11 (audit C4): la regex prendeva la PRIMA occorrenza "Xkn"
    // nell'intero testo — spesso il vento ATTUALE citato in "SITUAZIONE
    // ATTUALE", non la previsione. Ora cerca prima nella sezione "EVOLUZIONE
    // ATTESA"; il testo completo resta solo come fallback.
    var sitSearchText = sitFound.text || '';
    var evoIdx = sitSearchText.indexOf('EVOLUZIONE');
    if (evoIdx >= 0) {
      var evoEnd = sitSearchText.indexOf('CONSIGLIO', evoIdx);
      sitSearchText = evoEnd > evoIdx ? sitSearchText.slice(evoIdx, evoEnd) : sitSearchText.slice(evoIdx);
    }
    var windMatch = sitSearchText ? sitSearchText.match(/(\d+)-(\d+)kn|(\d+\.?\d*)kn/) : null;
    if (!windMatch && sitFound.text) windMatch = sitFound.text.match(/(\d+)-(\d+)kn|(\d+\.?\d*)kn/);
    var predictedWindMin = null, predictedWindMax = null;
    if (windMatch) {
      if (windMatch[1] && windMatch[2]) {
        predictedWindMin = parseFloat(windMatch[1]);
        predictedWindMax = parseFloat(windMatch[2]);
      } else if (windMatch[3]) {
        predictedWindMin = predictedWindMax = parseFloat(windMatch[3]);
      }
    }
    var verRecord = {
      zone: zoneKey,
      generated_at: sitFound.generated_at,
      horizon_h: h,
      allerta_predicted: sitFound.allerta,
      wind_predicted_min: predictedWindMin,
      wind_predicted_max: predictedWindMax,
      actual_wind: vsActual,
      actual_wind_dir: vsActualDir,
      actual_source: 'station:' + vsZone.bias_station,
      actual_pressure: currentData.pressure,
      actual_wave: currentData.wave_height,
      verified_at: now.toISOString(),
      // Valuta se la previsione era corretta (vs dato reale di stazione)
      wind_in_range: (predictedWindMin !== null && predictedWindMax !== null) ?
        (vsActual >= predictedWindMin * 0.7 && vsActual <= predictedWindMax * 1.3) : null
    };
    await kvSet(verSitKey, verRecord, 2592000, kvUrl, kvToken); // 30 giorni
  }
}

async function verifyForecasts(zoneKey, currentData, kvUrl, kvToken) {
if (!kvUrl || !kvToken) return;
// fix 2026-07-11 (audit A1): l'actual era currentData.wind_speed, cioe' il
// nowcast OM — la "verifica" confrontava la previsione AI col modello, non
// con la realta' misurata. Ora l'actual viene dalla stazione reale della zona
// (bias_samples, campione recente <=45min, valore GREZZO non pesato). Se non
// c'e' un dato reale recente la verifica si salta: meglio nessun campione che
// un campione contro il modello.
var vfZone = ZONES[zoneKey];
if (!vfZone || !vfZone.bias_station) return;
var vfSamples = await kvGet('bias_samples:' + vfZone.bias_station, kvUrl, kvToken) || [];
var vfLast = (Array.isArray(vfSamples) && vfSamples.length > 0) ? vfSamples[0] : null;
if (!vfLast || !vfLast.station || vfLast.station.wind_kt === null || vfLast.station.wind_kt === undefined) return;
if ((Date.now() - new Date(vfLast.ts).getTime()) > 45 * 60000) return;
var vfActual = vfLast.station.wind_kt;
var vfActualDir = (vfLast.station.direction !== null && vfLast.station.direction !== undefined) ? vfLast.station.direction : null;
var now = new Date();
// H+3 incluso -- usa chiave predict: (AI forecast)
var horizons = [3, 6, 12, 24];
for (var hi = 0; hi < horizons.length; hi = hi + 1) {
var h = horizons[hi];
var pastTime = new Date(now.getTime() - h * 3600000);
// Calcola ora corretta Europe/Rome per la chiave
var pastRomeHour = pastTime.toLocaleString('sv-SE', {timeZone:'Europe/Rome'})
  .replace(' ','T').slice(0,13).replace(':','-');
// Prova tutti i 4 slot da 15 minuti dell'ora passata
var forecast = null;
var slots15 = ['00','15','30','45'];
for (var si = 0; si < slots15.length; si++) {
  forecast = await kvGet('predict:' + zoneKey + ':' + pastRomeHour + '-' + slots15[si], kvUrl, kvToken);
  if (forecast) break;
}
if (!forecast) continue;
var predictedWind = fcStationScale(forecast, 'forecast_h' + h); // v2.14.37: scala della stazione (senza fattore Livornometeo)
if (predictedWind == null) continue;
var windError = parseFloat((vfActual - predictedWind).toFixed(1));
var verKey = 'verify:' + zoneKey + ':' + pastRomeHour + ':h' + h;
// Evita di sovrascrivere verifiche gia salvate
var existing = await kvGet(verKey, kvUrl, kvToken);
if (existing && existing.actual_wind != null) continue;
var verRecord = {
forecast_time: pastTime.toISOString(),
horizon_h: h,
predicted_wind: predictedWind,
actual_wind: vfActual,
actual_wind_dir: vfActualDir,
actual_source: 'station:' + vfZone.bias_station,
actual_wave: currentData.wave_height,
wind_error: windError,
wave_error: 0
};
await kvSet(verKey, verRecord, 2592000, kvUrl, kvToken);
// fix 2026-07-11 (audit A1): rimosso updateBias() — alimentava bias:zona con
// errori misurati contro OM e applicati poi al forecast deterministico da
// applyBias(). Il circuito di correzione attivo e' predict_bias (backfill).
}
}

// DEPRECATA (audit A1, 2026-07-11): nessun chiamante attivo. Alimentava
// bias:zona con errori misurati contro il nowcast OM. Mantenuta solo per
// riferimento storico — rimuovere in una futura pulizia.
async function updateBias(zoneKey, verRecord, kvUrl, kvToken) {
var biasKey = 'bias:' + zoneKey;
var bias = await kvGet(biasKey, kvUrl, kvToken);
if (!bias) {
bias = { zone: zoneKey, samples: 0, wind_bias_sum: 0, wind_mae_sum: 0, wave_bias_sum: 0, wave_mae_sum: 0, last_updated: null };
}
bias.samples = bias.samples + 1;
bias.wind_bias_sum = (bias.wind_bias_sum || 0) + verRecord.wind_error;
bias.wind_mae_sum = (bias.wind_mae_sum || 0) + Math.abs(verRecord.wind_error);
bias.wave_bias_sum = (bias.wave_bias_sum || 0) + verRecord.wave_error;
bias.wave_mae_sum = (bias.wave_mae_sum || 0) + Math.abs(verRecord.wave_error);
bias.wind_bias = parseFloat((bias.wind_bias_sum / bias.samples).toFixed(2));
bias.wind_mae = parseFloat((bias.wind_mae_sum / bias.samples).toFixed(2));
bias.wave_bias = parseFloat((bias.wave_bias_sum / bias.samples).toFixed(2));
bias.wave_mae = parseFloat((bias.wave_mae_sum / bias.samples).toFixed(2));
bias.last_updated = new Date().toISOString();
await kvSet(biasKey, bias, 0, kvUrl, kvToken);
}

async function getBias(zoneKey, kvUrl, kvToken) {
if (!kvUrl || !kvToken) return null;
return await kvGet('bias:' + zoneKey, kvUrl, kvToken);
}

// Calcola statistiche bias stazione reale vs OM dai campioni raccolti
async function biasComputeStations(kvUrl, kvToken) {
  var stations = [
    'livorno','canale_piombino','viareggio','capraia_w','portoferraio','alberese','luri',
    'barcaggio','bonifacio_pertusato','vada',
    'gorgona_cfr','capraia_cfr','giglio_porto','giglio_castello','montecristo','portoferraio_cfr',
    'orbetello','svincenzo_porto','casotto_pescatori','venturina','forte_dei_marmi','lido_camaiore',
    'bocca_arno_cfr','follonica','capalbio'
  ];
  var results = {};
  for (var si = 0; si < stations.length; si++) {
    var sid = stations[si];
    try {
      var samples = await kvGet('bias_samples:' + sid, kvUrl, kvToken);
      if (!Array.isArray(samples) || samples.length === 0) { results[sid] = null; continue; }
      var validWind = samples.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
      // NOTA: gust_kt MNW e' il massimo giornaliero, non raffica istantanea -- escluso dal bias
      var meanDeltaWind = validWind.length > 0
        ? Math.round(validWind.reduce(function(a,s){ return a + s.delta.wind_kt; }, 0) / validWind.length * 10) / 10 : null;
      // Calcola direzione media stazione vs OM (solo campioni con entrambe le direzioni)
      var validDir = validWind.filter(function(s){ return s.delta && s.delta.dir_station !== null && s.delta.dir_om !== null; });
      var meanDirStation = validDir.length > 0 ? Math.round(validDir.reduce(function(a,s){ return a + s.delta.dir_station; }, 0) / validDir.length) : null;
      var meanDirOm = validDir.length > 0 ? Math.round(validDir.reduce(function(a,s){ return a + s.delta.dir_om; }, 0) / validDir.length) : null;
      var stats = {
        n: samples.length,
        n_wind: validWind.length,
        mean_delta_wind: meanDeltaWind,
        mean_dir_station: meanDirStation,
        mean_dir_om: meanDirOm,
        last_updated: new Date().toISOString()
      };
      await kvSet('bias_stats:' + sid, stats, 31536000, kvUrl, kvToken);
      results[sid] = stats;
    } catch(e) { results[sid] = null; }
  }
  return results;
}

// DEPRECATA (audit A1, 2026-07-11): nessun chiamante attivo. Applicava al
// forecast deterministico un bias derivato da errori AI-vs-OM. Il circuito di
// correzione attivo e' predict_bias in action=predict (deterministico, B2).
function applyBias(forecast, bias) {
if (!bias || bias.samples < 10) return forecast;
var corrected = JSON.parse(JSON.stringify(forecast));
// fix 2026-07-04: era "- windCorr"/"- waveCorr" -- con bias negativo (sovrastima
// sistematica) sottrarre un numero negativo AUMENTA la previsione invece di
// abbassarla. wind_bias = media(reale - previsto), quindi la correzione va
// sommata cosi' com'e', segno compreso: previsione_corretta = previsione + bias.
var windCorr = bias.wind_bias || 0;
var waveCorr = bias.wave_bias || 0;
var keys = ['h6', 'h12', 'h24'];
for (var ki = 0; ki < keys.length; ki = ki + 1) {
var hk = keys[ki];
if (corrected[hk]) {
corrected[hk].wind_max = Math.max(0, Math.round(corrected[hk].wind_max + windCorr));
corrected[hk].wave_max = Math.max(0, parseFloat((corrected[hk].wave_max + waveCorr).toFixed(1)));
corrected[hk].bias_corrected = true;
}
}
return corrected;
}

async function getZoneStats(zoneKey, kvUrl, kvToken) {
if (!kvUrl || !kvToken) return null;
var bias = await getBias(zoneKey, kvUrl, kvToken);
var now = new Date();
var countPromises = [];
for (var h = 0; h < 24; h = h + 1) {
(function(hh) {
var d = new Date(now.getTime() - hh * 3600000);
var key = 'snap:' + zoneKey + ':' + d.toISOString().slice(0, 13);
countPromises.push(kvGet(key, kvUrl, kvToken).then(function(s) { return s ? 1 : 0; }));
})(h);
}
var counts = await Promise.all(countPromises);
var snapCount = counts.reduce(function(a, b) { return a + b; }, 0);
return { zone: zoneKey, snapshots_72h: snapCount, bias: bias };
}

async function fetchOWM(lat, lon, owmKey) {
if (!owmKey) return null;
var url = 'https://api.openweathermap.org/data/2.5/weather?lat=' + lat +
'&lon=' + lon + '&appid=' + owmKey + '&units=metric';
try {
var res = await fetch(url);
if (!res.ok) return null;
var d = await res.json();
if (!d.wind) return null;
// wind.speed is m/s, convert to knots
var speedKn = d.wind.speed ? d.wind.speed * 1.94384 : null;
var gustKn = d.wind.gust ? d.wind.gust * 1.94384 : null;
return {
wind_speed_obs: speedKn ? parseFloat(speedKn.toFixed(1)) : null,
wind_dir_obs: d.wind.deg !== undefined ? d.wind.deg : null,
wind_gust_obs: gustKn ? parseFloat(gustKn.toFixed(1)) : null,
temp_obs: d.main ? d.main.temp : null,
pressure_obs: d.main ? d.main.pressure : null,
humidity_obs: d.main ? d.main.humidity : null,
station: d.name || null,
obs_time: d.dt ? new Date(d.dt * 1000).toISOString() : null,
source: 'openweathermap'
};
} catch(e) { return null; }
}

// Adiacenze per visione multi-zona
var ZONE_NEIGHBORS = {
  livorno:         ['viareggio', 'capraia', 'elba_nord'],
  viareggio:       ['livorno', 'la_spezia'],
  la_spezia:       ['viareggio', 'livorno'],
  capraia:         ['livorno', 'elba_nord', 'giglio'],
  elba_nord:       ['livorno', 'capraia', 'elba_sud', 'canale_piombino'],
  elba_sud:        ['elba_nord', 'canale_piombino', 'giglio'],
  canale_piombino: ['elba_nord', 'elba_sud', 'punta_ala'],
  punta_ala:       ['canale_piombino', 'giglio'],
  giglio:          ['punta_ala', 'elba_sud', 'capraia']
};

async function getNeighborSnapshots(zoneKey, kvUrl, kvToken) {
  var neighbors = ZONE_NEIGHBORS[zoneKey] || [];
  if (!neighbors.length || !kvUrl || !kvToken) return [];
  // Legge ultimo snapshot di ogni zona vicina
  var now = new Date();
  var results = [];
  for (var ni = 0; ni < neighbors.length; ni++) {
    var nk = neighbors[ni];
    var found = null;
    // Prova le ultime 3 ore
    for (var hi = 0; hi < 3 && !found; hi++) {
      var t = new Date(now.getTime() - hi * 3600000);
      var mins = t.getMinutes() < 30 ? '00' : '30';
      // fix 2026-07-11 (audit A4): saveZoneSnapshot scrive le chiavi snap: con
      // ora UTC (toISOString); qui si leggeva con ora Europe/Rome — in ora
      // legale la chiave puntava 2 ore avanti e il dato veniva trovato solo
      // per caso al terzo tentativo del loop. Ora stessa convenzione UTC.
      var th = t.toISOString().slice(0, 13);
      var snap = await kvGet('snap:' + nk + ':' + th + '-' + mins, kvUrl, kvToken);
      if (snap) { found = { zone: nk, name: ZONES[nk] ? ZONES[nk].name : nk, snap: snap }; }
    }
    if (found) results.push(found);
  }
  return results;
}

// MeteoNetwork station codes per zona
// MeteoNetwork -- solo stazioni con licenza distribuzione verificata
// Testare con: curl data-realtime/CODICE -- se risponde [{observation_time...}] e ok
var MNW_STATIONS = {
  livorno:         'tsc265',
  canale_piombino: 'tsc228',
  capraia:         'tsc578',
  elba_nord:       'tsc621',
  viareggio:       'tsc508'
  // tsc265 Livorno: licenza revocata 28/04 - API potrebbe rispondere lo stesso
  // tsc508 Viareggio: no licenza
  // tsc587 Giglio: da verificare
};

async function fetchMeteoNetwork(zoneKey, mnwToken) {
  var stationCode = MNW_STATIONS[zoneKey];
  if (!stationCode || !mnwToken) return null;
  try {
    var url = 'https://api.meteonetwork.it/v3/data-realtime/' + stationCode;
    var r = await fetch(url, {
      headers: {
        'Authorization': 'Bearer ' + mnwToken,
        'User-Agent': 'NAUTILUS/1.0 meteomarine-app'
      }
    });
    if (!r.ok) return { _error: 'http_' + r.status };
    var d = await r.json();
    if (!d) return { _error: 'no_data' };
    if (d.error) return { _error: 'api_error:' + JSON.stringify(d.error) }; // stazione senza licenza distribuzione
    // Gestisci tutte le strutture possibili: array, {data:...}, oggetto diretto
    var data = null;
    if (Array.isArray(d) && d.length > 0) data = d[0];
    else if (d.data) data = d.data;
    else if (d.wind_speed !== undefined || d.wind_direction !== undefined) data = d;
    if (!data) return null;
    var windKmh  = data.wind_speed != null ? parseFloat(data.wind_speed) : null;
    var gustKmh  = data.wind_gust  != null ? parseFloat(data.wind_gust)  : null;
    // Log campi direzione disponibili per debug
    // Converte direzione MNW: puo essere gradi numerici o stringa cardinale
    var MNW_DIR_MAP = {
      'N':0,'NNE':22,'NE':45,'ENE':67,'E':90,'ESE':112,'SE':135,'SSE':157,
      'S':180,'SSO':202,'SO':225,'OSO':247,'O':270,'ONO':292,'NO':315,'NNO':337,
      'NNW':337,'NW':315,'WNW':292,'W':270,'WSW':247,'SW':225,'SSW':202,
      'SSE':157,'SE':135,'ESE':112,'ENE':67,'NE':45,'NNE':22
    };
    var dirFields = ['wind_direction_degree','wind_direction','wind_dir','wind_degree','wind_bearing','wind_angle','dir','direction'];
    var windDir = null;
    for (var di = 0; di < dirFields.length; di++) {
      var dval = data[dirFields[di]];
      if (dval != null && dval !== undefined && dval !== '') {
        var dnum = parseFloat(dval);
        if (!isNaN(dnum)) {
          windDir = dnum;
        } else {
          // Stringa cardinale -> gradi
          var dstr = String(dval).trim().toUpperCase();
          windDir = MNW_DIR_MAP[dstr] !== undefined ? MNW_DIR_MAP[dstr] : null;
        }
        break;
      }
    }
    return {
      wind_speed_mnw: windKmh != null ? Math.round(windKmh / 1.852 * 10) / 10 : null,
      wind_dir_mnw:   windDir,
      wind_gust_mnw:  gustKmh != null ? Math.round(gustKmh / 1.852 * 10) / 10 : null,
      pressure_mnw:   data.smlp != null ? parseFloat(data.smlp) : null,
      temp_mnw:       data.temp != null ? parseFloat(data.temp) : null,
      station_mnw:    stationCode,
      ts_mnw:         data.observation_time_local || data.observation_time_utc || data.date || null
    };
  } catch(e) {
    return null;
  }
}

async function calcZone(zoneKey, sgKey, kvUrl, kvToken, req, clientWeatherData) {
var zone = ZONES[zoneKey];

// Use client-provided weatherData if available (ensures data consistency with Meteo tab)
// Otherwise fetch fresh from Open-Meteo (cron mode)
var owmKey = process.env.OWM_KEY || null;
var omData, owmData;
var ifsDataCalc = null;
if (clientWeatherData) {
// Manual analysis: use frontend data + fetch OWM for observed comparison
omData = clientWeatherData;
owmData = await fetchOWM(zone.lat, zone.lon, owmKey);
try { ifsDataCalc = await fetchECMWF(zone.lat, zone.lon, 'ifs04'); } catch(e) {}
} else {
// Cron mode: only fetch OM best_match - skip OWM and ICON to stay within timeout
omData = await fetchOpenMeteo(zone.lat, zone.lon, 'best_match');
owmData = null;
var iconData = null;
try { ifsDataCalc = await fetchECMWF(zone.lat, zone.lon, 'ifs04'); } catch(e) {}
}

// Fetch MeteoNetwork realtime
var mnwToken = process.env.METEONETWORK_TOKEN || '';
var mnwData = await fetchMeteoNetwork(zoneKey, mnwToken);

var sgData = null;
var hasStormglass = false;
if (sgKey) {
try {
var sgRaw = await fetchStormglass(zone.lat, zone.lon, sgKey);
sgData = extractStormglassData(sgRaw);
hasStormglass = sgData !== null;
} catch(e) { hasStormglass = false; }
}

var currentData = extractCurrentData(omData, sgData, owmData, iconData);
// Merge IFS data into currentData
if (ifsDataCalc) {
  currentData.ifs_wind_speed = ifsDataCalc.wind_speed !== undefined ? ifsDataCalc.wind_speed : null;
  currentData.ifs_wind_dir = ifsDataCalc.wind_dir !== undefined ? ifsDataCalc.wind_dir : null;
  currentData.ifs_wind_gust = ifsDataCalc.wind_gust !== undefined ? ifsDataCalc.wind_gust : null;
  currentData.ifs_pressure = ifsDataCalc.pressure !== undefined ? ifsDataCalc.pressure : null;
}

// Rotation analysis from KV history - read only if explicitly requested
var rotationAnalysis = { trend: 'insufficient_data', hours: 0, rotation: null, consistent: false };
var useHistory = req && req.query && req.query.history === '1';
try {
if (kvUrl && kvToken && useHistory) {
var windHistory = await getWindHistory(zoneKey, kvUrl, kvToken, 720);
rotationAnalysis = analyzeWindRotation(windHistory);
}
// Always save snapshot - fire and forget, never blocks
// v2.14.76 (punto 3 del controllo): se i dati meteo arrivano dal client (POST di action=zone) la risposta li usa ma NON si salvano: finivano nella
// fotografia e nel record permanente zh:. Le fotografie vengono solo dai cron, che leggono Open-Meteo dal server.
if (kvUrl && kvToken && !clientWeatherData) {
// In cron mode await the save, otherwise fire and forget
var isCron = req && req.query && req.query.history === '1';
// Merge OWM observed data into snapshot
var snapBase = owmData ? Object.assign({}, currentData, {
wind_speed_obs: owmData.wind_speed_obs,
wind_dir_obs: owmData.wind_dir_obs,
wind_gust_obs: owmData.wind_gust_obs,
pressure_obs: owmData.pressure_obs,
obs_source: owmData.source,
obs_station: owmData.station,
obs_time: owmData.obs_time
}) : currentData;
var snapData = mnwData ? Object.assign({}, snapBase, {
wind_speed_mnw: mnwData.wind_speed_mnw,
wind_dir_mnw:   mnwData.wind_dir_mnw,
wind_gust_mnw:  mnwData.wind_gust_mnw,
pressure_mnw:   mnwData.pressure_mnw,
station_mnw:    mnwData.station_mnw
}) : snapBase;
if (isCron) {
await saveZoneSnapshot(zoneKey, snapData, kvUrl, kvToken);
} else {
saveZoneSnapshot(zoneKey, snapData, kvUrl, kvToken).catch(function() {});
}
}
} catch(kvErr) {}

var diagnosis = diagnoseSynopticCase(currentData, rotationAnalysis);
var localEffects = calcLocalEffects(zoneKey, currentData);
var ports = calcPortAccess(zoneKey, currentData, localEffects);
var forecast = buildForecast(diagnosis, currentData);
var win = calcOperationalWindow(diagnosis, currentData);
var alerts = buildAlerts(diagnosis, currentData, localEffects, ports);
var reliability = calcReliability(hasStormglass, diagnosis.signals, rotationAnalysis);
var briefingText = generateBriefingText(zone.name, diagnosis, currentData, forecast, win, alerts);

// fix 2026-07-11 (audit A1): rimossa l'applicazione di applyBias() al forecast
// deterministico. bias:zona era alimentato da verifyForecasts confrontando le
// previsioni AI con il nowcast OM (extractCurrentData.wind_speed = valore del
// modello, non della stazione): errore misurato sul sistema AI-vs-OM e applicato
// al sistema deterministico — doppia incoerenza. La correzione basata su dati
// reali vive ora solo in predict_bias (backfill_actuals su bias_samples).
// bias:zona resta leggibile a scopo informativo ma non altera piu' le previsioni.
var bias = null;
try {
if (kvUrl && kvToken) {
bias = await getBias(zoneKey, kvUrl, kvToken);
}
} catch(e) {}

// Save forecast + verify past forecasts - fire and forget
if (kvUrl && kvToken) {
var isCronMode = req && req.query && req.query.history === '1';
if (isCronMode) {
await saveForecast(zoneKey, forecast, currentData, kvUrl, kvToken);
await verifyForecasts(zoneKey, currentData, kvUrl, kvToken);
await verifySituazione(zoneKey, currentData, kvUrl, kvToken);
} else {
// Manuale: salva forecast ma NON verifica -- la verifica gira solo nel cron_snap
saveForecast(zoneKey, forecast, currentData, kvUrl, kvToken).catch(function() {});
}
}

// Get stats only when history is requested (cron mode)
var stats = null;
try {
if (kvUrl && kvToken && useHistory) stats = await getZoneStats(zoneKey, kvUrl, kvToken);
} catch(e) {}

var overallRisk = calcOverallRisk(currentData, alerts, localEffects);

return {
zone: zoneKey,
name: zone.name,
updated: new Date().toISOString(),
raw: currentData,
observed: owmData ? Object.assign({}, owmData, {
  wind_speed_mnw: mnwData ? mnwData.wind_speed_mnw : null,
  wind_dir_mnw:   mnwData ? mnwData.wind_dir_mnw   : null,
  wind_gust_mnw:  mnwData ? mnwData.wind_gust_mnw  : null,
  pressure_mnw:   mnwData ? mnwData.pressure_mnw   : null,
  station_mnw:    mnwData ? mnwData.station_mnw     : null
}) : (mnwData ? {
  wind_speed_mnw: mnwData.wind_speed_mnw,
  wind_dir_mnw:   mnwData.wind_dir_mnw,
  wind_gust_mnw:  mnwData.wind_gust_mnw,
  pressure_mnw:   mnwData.pressure_mnw,
  station_mnw:    mnwData.station_mnw
} : null),
diagnosis: diagnosis,
risk: overallRisk,
reliability: reliability,
reliability_note: buildReliabilityNote(hasStormglass, rotationAnalysis, bias),
rotation_history: rotationAnalysis,
local_effects: localEffects,
forecast: forecast,
ports: ports,
window: win,
alerts: alerts,
briefing_text: briefingText,
bias: bias,
stats: stats
};
}

function buildReliabilityNote(hasStormglass, rot, bias) {
var sources = hasStormglass ? 'Open-Meteo + Stormglass' : 'Solo Open-Meteo';
if (rot.hours >= 6) {
sources += ' + storico ' + rot.hours + 'h';
} else if (rot.hours > 0) {
sources += ' + ' + rot.hours + 'h dati';
}
if (bias && bias.samples >= 10) {
sources += ' + bias ' + bias.samples + ' camp.';
}
return sources;
}

//- VERCEL HANDLER -

async function fetchLammaStation(nome) {
  try {
    var lammaUrl = 'https://geoportale.lamma.rete.toscana.it/geoserver/ows?service=WFS&version=2.0.0&request=GetFeature&typeName=lamma_stazioni:vento&outputFormat=application/json&CQL_FILTER=nome=' + encodeURIComponent("'" + nome + "'");
    var res2 = await fetch(lammaUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NAUTILUS/1.0)', 'Accept': 'application/json' } });
    var res2 = await fetch(lammaUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NAUTILUS/1.0)', 'Accept': 'application/json' } });
    console.log('LaMMA ' + nome + ' status=' + res2.status + ' url=' + lammaUrl.slice(-50));
    if (!res2.ok) { console.log('LaMMA ' + nome + ' not ok'); return null; }
    var data2 = await res2.json();
    console.log('LaMMA ' + nome + ' features=' + (data2.features ? data2.features.length : 'null'));
    // Prende tutti i dati disponibili (LaMMA mantiene finestra mobile ~48h)
    var todayF = data2.features || [];
    var speeds = todayF.map(function(f) { return f.properties.vven_ms; }).filter(function(v) { return v != null && v >= 0; });
    if (speeds.length === 0) return null;
    var avgMs = speeds.reduce(function(a, b) { return a + b; }, 0) / speeds.length;
    var maxMs = Math.max.apply(null, speeds);
    var last = todayF[todayF.length - 1].properties;
    return {
      nome: nome,
      avg_kn: Math.round(avgMs * 1.944 * 10) / 10,
      max_kn: Math.round(maxMs * 1.944 * 10) / 10,
      last_kn: Math.round((last.vven_ms || 0) * 1.944 * 10) / 10,
      last_dir: last.dven_gr || null,
      last_time: last.data_ora,
      samples: speeds.length
    };
  } catch(e) { console.error('LaMMA fetch error ' + nome + ': ' + e.message); return null; }
}

async function updateLammaBias(kvUrl, kvToken) {
  console.log('LaMMA bias update start');
  var zoneData = {};
  for (var si = 0; si < LAMMA_STATIONS.length; si++) {
    var st = LAMMA_STATIONS[si];
    var result = await fetchLammaStation(st.nome);
    if (!result) { console.log('LaMMA skip ' + st.nome); continue; }
    if (!zoneData[st.zone]) zoneData[st.zone] = { readings: [], stations: [] };
    zoneData[st.zone].readings.push(result.avg_kn);
    zoneData[st.zone].stations.push(result.nome + '=' + result.avg_kn + 'kn');
    console.log('LaMMA ' + st.nome + ' avg=' + result.avg_kn + 'kn max=' + result.max_kn + 'kn samples=' + result.samples);
  }
  var zones3 = Object.keys(zoneData);
  for (var zi2 = 0; zi2 < zones3.length; zi2++) {
    var zk3 = zones3[zi2];
    var zd3 = zoneData[zk3];
    var lammaAvg3 = zd3.readings.reduce(function(a, b) { return a + b; }, 0) / zd3.readings.length;
    var lammaKey3 = 'lamma:' + zk3 + ':' + new Date().toISOString().slice(0, 10);
    var lammaRecord3 = { date: new Date().toISOString().slice(0, 10), lamma_avg_kn: Math.round(lammaAvg3 * 10) / 10, stations: zd3.stations, samples: zd3.readings.length };
    await kvSet(lammaKey3, lammaRecord3, 2592000, kvUrl, kvToken); // v2.14.79 (punto 30): prima una chiamata /set/ nel formato sbagliato, non scriveva mai
    console.log('LaMMA saved ' + zk3 + ': ' + lammaAvg3.toFixed(1) + 'kn');
  }
  console.log('LaMMA bias update done, zones: ' + Object.keys(zoneData).join(','));
  return zoneData;
}

// 2026-10-22: confronto direzione/velocita' dei modelli (OM, AROME) contro la
// stazione, per fascia di vento della STAZIONE. Serve a rispondere a una domanda
// che il solo errore di velocita' non risolve: chi sbaglia la direzione, e a che
// vento (con vento debole la direzione di una stazione e' rumore, e la mappa OI
// la impone comunque -- vedi applyOI in mappa2). Funzione pura (nessun accesso
// a Redis) cosi' si puo' collaudare con dati inventati.
// Convenzioni: spd_bias = modello - stazione (positivo = il modello sta SOPRA);
// dir_mae = errore angolare medio assoluto 0..180 gradi; w45_pct = % di campioni
// con direzione entro 45 gradi dalla stazione.
function angDiff(a, b) { return Math.abs(((a - b + 540) % 360) - 180); }
function computeModelDirReport(archives, fromMs) {
  var BANDS = ['lt4', '4_8', '8_12', 'ge12'];
  function bandOf(s) { return s < 4 ? 'lt4' : s < 8 ? '4_8' : s < 12 ? '8_12' : 'ge12'; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function newAcc() { return { n: 0, dir: 0, w45: 0, bias: 0, abs: 0 }; }
  function newBands() { var o = {}; BANDS.forEach(function(b){ o[b] = { om: newAcc(), ar: newAcc(), n: 0 }; }); return o; }
  function fin(a) {
    return a.n ? { n: a.n, dir_mae: r1(a.dir / a.n), w45_pct: Math.round(100 * a.w45 / a.n), spd_bias: r1(a.bias / a.n), spd_mae: r1(a.abs / a.n) } : { n: 0 };
  }
  function finBands(bs) {
    var o = {};
    BANDS.forEach(function(b){ o[b] = { n: bs[b].n, om: fin(bs[b].om), ar: fin(bs[b].ar) }; });
    return o;
  }
  function add(acc, stSpd, stDir, m) {
    if (!m || m.wind_kt == null || m.direction == null) return;
    var e = angDiff(stDir, m.direction);
    acc.n++; acc.dir += e; if (e <= 45) acc.w45++;
    acc.bias += (m.wind_kt - stSpd); acc.abs += Math.abs(m.wind_kt - stSpd);
  }
  var all = newBands(), perStation = {}, empty = [];
  Object.keys(archives).forEach(function(id){
    var bs = newBands(), used = 0;
    (archives[id] || []).forEach(function(s){
      if (!s || !s.station || s.station.wind_kt == null || s.station.direction == null) return;
      if (!(new Date(s.ts).getTime() >= fromMs)) return;
      var b = bandOf(s.station.wind_kt);
      used++; bs[b].n++; all[b].n++;
      add(bs[b].om, s.station.wind_kt, s.station.direction, s.om);
      add(bs[b].ar, s.station.wind_kt, s.station.direction, s.arome);
      add(all[b].om, s.station.wind_kt, s.station.direction, s.om);
      add(all[b].ar, s.station.wind_kt, s.station.direction, s.arome);
    });
    if (used === 0) { empty.push(id); return; }
    perStation[id] = { n: used, bands: finBands(bs) };
  });
  return {
    ok: true,
    legend: 'bande = vento della STAZIONE in kn: lt4 (<4), 4_8, 8_12, ge12 (>=12). om=Open-Meteo standard, ar=AROME. dir_mae=errore angolare medio (gradi, 0-180); w45_pct=% campioni entro 45 gradi; spd_bias=modello meno stazione (kn, positivo=modello sopra); spd_mae=errore assoluto medio velocita (kn)',
    all: finBands(all),
    stations: perStation,
    empty: empty
  };
}

// 2026-10-22: serie di Livornometeo dal grafico "Wind speed and direction - last
// 3 hours" (60 punti, ogni 2-4 minuti, letta da M con un segnalibro dal browser,
// stesso principio del quadrante: legge solo cio' che la pagina ha gia' caricato).
// Perche' serve: una lettura singola del quadrante e' un valore istantaneo e a 20 kn
// oscilla di +-5 kn nel giro di pochi minuti (rumore di 3-6 kn); le medie su 30-60
// minuti sono confrontabili con Windfinder e con i modelli, che sono medie.
// Funzioni pure (nessun accesso a Redis) cosi' si collaudano con dati inventati.
// Formato dei punti: [iso_UTC, velocita_kn, direzione_gradi]; chiave di
// deduplica = il minuto (iso fino ai minuti), cosi' riaprire la pagina ogni poche
// ore non duplica i punti delle finestre che si sovrappongono.
function lmSeriesMerge(existing, incoming, cap) {
  var byT = {};
  (existing || []).forEach(function(p){ if (p && p.length >= 3) byT[String(p[0]).slice(0, 16)] = p; });
  var added = 0;
  (incoming || []).forEach(function(p){
    if (!p || p.length < 3) return;
    var t = new Date(p[0]).getTime(), s = Number(p[1]), d = Number(p[2]);
    if (isNaN(t) || isNaN(s) || isNaN(d) || s < 0 || s > 150 || d < 0 || d > 360) return;
    var iso = new Date(t).toISOString(), key = iso.slice(0, 16);
    if (!byT[key]) added++;
    byT[key] = [iso, Math.round(s * 10) / 10, Math.round(d)];
  });
  var arr = Object.keys(byT).sort().map(function(k){ return byT[k]; });
  if (arr.length > cap) arr = arr.slice(arr.length - cap);
  return { arr: arr, added: added };
}
function lmSeriesBucket(arr, bucketMin) {
  var ms = bucketMin * 60000, groups = {}, order = [];
  arr.forEach(function(p){
    var pt = new Date(p[0]).getTime();
    if (isNaN(pt)) return; // 2026-10-28: un punto con data non valida non deve far fallire tutte le medie orarie (toISOString lancia)
    var b = Math.floor(pt / ms) * ms;
    if (!groups[b]) { groups[b] = []; order.push(b); }
    groups[b].push(p);
  });
  return order.map(function(b){
    var g = groups[b], n = g.length, sum = 0, mn = 1e9, mx = -1, ux = 0, uy = 0;
    g.forEach(function(p){
      sum += p[1]; if (p[1] < mn) mn = p[1]; if (p[1] > mx) mx = p[1];
      ux += Math.sin(p[2] * Math.PI / 180); uy += Math.cos(p[2] * Math.PI / 180);
    });
    return [new Date(b).toISOString(), n, Math.round(sum / n * 10) / 10, mn, mx, Math.round((Math.atan2(ux, uy) * 180 / Math.PI + 360) % 360)];
  });
}

// 2026-10-22: stazioni MANUALI -- letture fatte da M con i segnalibri, visitando di
// persona i siti (nessun accesso automatico). Livornometeo, Capraiameteo,
// Rosignanometeo e la pagina di Golfo Aranci dentro livornometeo.it sono dello stesso
// sviluppatore e fatti allo stesso modo. Ogni stazione ha i suoi contenitori
// (bias_samples:<id>, bias_archive:<id>, manual_series:<id>), mai mescolati tra loro
// ne' con le stazioni automatiche (Windfinder, CFR, MNW). Per ora SOLO RACCOLTA: l'app
// non le usa (deciso da M il 22/10); si leggono con bias_archive_get, model_dir_report
// (stations=...) e manual_series_get. Aggiungere una stazione = una riga qui.
// Le coordinate servono solo a confrontare con OM e AROME nello stesso punto: sono
// APPROSSIMATE (centro del paese), le celle dei modelli sono da 9-25 km; da affinare
// se una stazione sta in un posto molto diverso (collina, promontorio).
// 2026-10-22 (v2.14.35): COORDINATE REALI, riportate sui siti stessi e passate da M
// (gradi-primi-secondi convertiti in decimali). Prima erano stime al centro del paese,
// sbagliate di 0.9 km (Golfo Aranci), 1.2 km (Capraia), 1.8 km (Rosignano); Livorno
// coincideva gia'. Servono a prendere il punto di griglia dei modelli (OM, AROME,
// ECMWF) piu' vicino alla stazione: le regole di correzione che se ne ricavano valgono
// SOLO per questo punto, quindi non vanno piu' cambiate senza rifare le regole. Ogni
// campione salvato da manual_submit registra il punto usato (campo pt).
var MANUAL_STATIONS = {
  livornometeo_porto: { name: 'LivornoPorto#',                     lat: 43.549682, lon: 10.292348, source: 'livornometeo_manual' },
  capraiameteo:       { name: 'Capraia#',                          lat: 43.051164, lon:  9.844352, source: 'capraiameteo_manual' },
  rosignanometeo:     { name: 'Rosignano#',                        lat: 43.395842, lon: 10.423860, source: 'rosignanometeo_manual' },
  golfoaranci_lm:     { name: 'Golfo Aranci#',                     lat: 40.996073, lon:  9.621568, source: 'golfoaranci_lm_manual' }
};

// 2026-10-27 (v2.14.37): CORREZIONE DI RIFERIMENTO LIVORNOMETEO PER DIREZIONE.
// Prima era un +4.2 kn fisso (D16, 15/9); i dati raccolti col segnalibro (36 ore di
// medie orarie di Livornometeo accoppiate a Windfinder, 23-27/10, correlazione 0.88,
// validate lasciando fuori un giorno alla volta) mostrano che e' PROPORZIONALE e
// dipende dalla direzione: rapporto Livornometeo/Windfinder ~2.2 da Sud-Sud-Ovest
// (3 episodi, 16 ore), ~1.6-1.7 da Ovest-Nord-Ovest (1 episodio), ~1.5 da Nord-Est/Est.
// Errore medio (un giorno fuori): +4.2 -> 4.1 kn, fattore per direzione -> 2.4 kn.
// Il fattore varia DOLCEMENTE con la direzione (interpolazione tra i punti) per non
// avere salti a cavallo dei settori. PROVVISORIO: Maestrale e Nord-Est forte hanno
// pochi episodi; da rivedere col monitoraggio.
var LM_FACTOR_ANCHORS = [[0, 1.5], [90, 1.5], [150, 2.2], [240, 2.2], [300, 1.7], [360, 1.5]];
var LM_FACTOR_DEFAULT = 1.8; // direzione ignota
// 2026-11-13: TETTO. Il fattore per direzione e' un moltiplicatore e cresce senza limite: il 13/11 a 240 gradi con Windfinder a 24 kn dava 53 kn (x2.2) contro i
// 25 reali di Livornometeo; il 12/11 a 144 gradi 14.4 kn davano 30.7 contro 10.4. Sulle 176 coppie Windfinder/Livornometeo (23/10-13/11) il rapporto CALA con la
// velocita' (1.80 sotto i 6 kn, 1.55 tra 6 e 10, 1.33 tra 10 e 14, 1.29 oltre i 14): una retta Livornometeo = 3.3 + 1.08 x Windfinder segue le quattro fasce (errore
// un giorno fuori 2.51 kn contro 2.78 della funzione senza tetto). Con la velocita' grezza (kn) il fattore EFFICACE e' quello che porta alla stima
// min(kn x fattore_direzione, 3.3 + 1.08 x kn): puo' solo ridurre la vecchia stima, mai aumentarla. Provvisorio: la taratura definitiva e' in corso (lm_factor_report).
// Senza kn il comportamento e' quello di prima (le ancore da sole).
var LM_LIN_A = 3.3, LM_LIN_B = 1.08;
function lmFactorForDirBase(deg) {
  if (deg === null || deg === undefined || isNaN(deg)) return LM_FACTOR_DEFAULT;
  var d = ((Number(deg) % 360) + 360) % 360, A = LM_FACTOR_ANCHORS;
  for (var i = 0; i < A.length - 1; i++) {
    if (d >= A[i][0] && d <= A[i + 1][0]) {
      var t = (A[i + 1][0] === A[i][0]) ? 0 : (d - A[i][0]) / (A[i + 1][0] - A[i][0]);
      return Math.round((A[i][1] + (A[i + 1][1] - A[i][1]) * t) * 100) / 100;
    }
  }
  return LM_FACTOR_DEFAULT;
}
function lmFactorForDir(deg, kn) {
  var f = lmFactorForDirBase(deg);
  if (kn === undefined || kn === null || isNaN(kn) || Number(kn) <= 0) return f;
  var k = Number(kn), est = Math.min(k * f, LM_LIN_A + LM_LIN_B * k);
  return Math.round((est / k) * 100) / 100;
}
function compassToDeg(s) {
  if (s === null || s === undefined) return null;
  var t = String(s).trim().toUpperCase().replace('\u00b0', '');
  if (/^[0-9]{1,3}(\.[0-9]+)?$/.test(t)) { var n = parseFloat(t); return n <= 360 ? n % 360 : null; }
  var map = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5,
              NNO: 337.5, NO: 315, ONO: 292.5, O: 270, OSO: 247.5, SO: 225, SSO: 202.5 };
  return map.hasOwnProperty(t) ? map[t] : null;
}
// Direzione di un orizzonte dal testo dell'AI ("- H+3: 12 kn da SW"); null se non c'e'.
function extractWindDirDeg(text, h) {
  var m = String(text || '').match(new RegExp('H\\+?' + h + '\\s*:\\s*[0-9]+\\.?[0-9]*(?:\\s*[-\\u2013\\u2014]\\s*[0-9]+\\.?[0-9]*)?\\s*kn\\s*da\\s*([A-Za-z]{1,3}|[0-9]{1,3})', 'i'));
  return m ? compassToDeg(m[1]) : null;
}
// Applica il fattore a un record di previsione. Salva il valore PRIMA del fattore in
// forecast_hN_wf (scala Windfinder): e' quello che verifiche e bias devono confrontare
// con la stazione di riferimento, altrimenti il circuito lo riassorbe (vedi sotto).
function applyLmReference(rec, aiText) {
  var applied = [];
  ['h1', 'h3', 'h6', 'h9', 'h12'].forEach(function(h) {
    var v = rec['forecast_' + h];
    if (v === null || v === undefined) return;
    var dir = extractWindDirDeg(aiText, h.slice(1)), src = 'direzione prevista';
    if (dir === null && rec.current_wind_dir !== null && rec.current_wind_dir !== undefined && !isNaN(rec.current_wind_dir)) { dir = Number(rec.current_wind_dir); src = 'direzione attuale'; }
    if (dir === null) src = 'direzione ignota, fattore medio';
    var f = lmFactorForDir(dir, v), c = Math.round(v * f * 10) / 10; // 2026-11-13: con il tetto sulla velocita' (v e' il valore previsto in kn, nel riferimento Windfinder)
    rec['forecast_' + h + '_wf'] = v;
    rec['reference_factor_' + h] = f;
    rec['forecast_dir_src_' + h] = src; // v2.14.80: da dove viene la direzione usata per il fattore (prevista, attuale, ignota)
    rec['forecast_' + h] = c;
    applied.push('H+' + h.slice(1) + ': ' + v + ' -> ' + c + ' kn (x' + f + ', ' + src + (dir !== null ? ' ' + Math.round(dir) + ' gradi' : '') + ')');
  });
  if (applied.length) { rec.reference_corrected = true; rec.reference_offset_kt = null; rec.reference_method = 'fattore_per_direzione_con_tetto_v2.14.54'; }
  return applied;
}
// Previsione nella SCALA DELLA STAZIONE DI RIFERIMENTO (es. Windfinder per Livorno), cioe'
// senza la correzione Livornometeo. SERVE perche' il bias (backfill_actuals) e le
// statistiche di errore confrontano forecast_hN con l'osservazione della stazione: se per
// Livorno il valore comprende il fattore, l'errore sembra enorme e il circuito di bias
// impara a TOGLIERLO (lo ha fatto col +4.2 dal 15/9: riassorbito dopo ~30 previsioni).
// Record nuovi: forecast_hN_wf. Record 15/9-27/10: forecast_hN meno reference_offset_kt.
function fcStationScale(item, k) {
  if (!item) return null;
  var src = (item[k] !== null && item[k] !== undefined) ? item : ((item.prediction && item.prediction[k] !== null && item.prediction[k] !== undefined) ? item.prediction : null);
  if (!src) return null;
  if (src[k + '_wf'] !== null && src[k + '_wf'] !== undefined) return src[k + '_wf'];
  if (src.reference_corrected && src.reference_offset_kt) return Math.max(0, Math.round((src[k] - src.reference_offset_kt) * 10) / 10);
  return src[k];
}
// Osservazione Windfinder con orario SUCCESSIVO alla cattura (oltre 5 minuti): non e' una
// misura, e' una riga di previsione scambiata per misura (visto il 23/10 e il 26/10: 7
// campioni con obs_time 79 minuti nel futuro). Non va salvata.
function windfinderObsInFuture(obsIso, tsIso) {
  if (!obsIso || !tsIso) return false;
  var o = new Date(obsIso).getTime(), t = new Date(tsIso).getTime();
  if (isNaN(o) || isNaN(t)) return false;
  return o > t + 5 * 60000;
}

// 2026-10-27 (v2.14.38): TEST DI RICOSTRUZIONE DEL CAMPO DAL SOLO ARCHIVIO DELLE STAZIONI.
// Domanda di M: interpolando i dati delle stazioni, si riesce a ricostruire un campo simile
// a quello di OM / AROME? L'unico modo onesto di giudicarlo e' sulle stazioni stesse, una
// alla volta ("leave-one-out"): si toglie la stazione j, si ricostruisce il suo vento dalle
// altre nella stessa ora, e si confronta con (1) cio' che ha misurato davvero, (2) cio' che
// dicono OM e AROME nel suo punto. Metodi: interp = solo stazioni (media pesata dei vettori
// u,v con peso gaussiano exp(-(d/L)^2)); om_corr / ar_corr = modello piu' l'interpolazione
// dell'errore (innovazione) delle altre stazioni, con restringimento lambda (lontano dalle
// stazioni resta il modello: e' la stessa idea dell'OI della mappa). Errore principale:
// radice dell'errore quadratico medio del VETTORE (kn), che comprende velocita' e direzione.
// Funzioni pure (nessun accesso a Redis): collaudate con campi inventati.
var FIELD_STATIONS = {
  populonia_cfr: [42.987731, 10.537734], livorno_porto: [43.5525, 10.3014], viareggio_cfr: [43.875, 10.236],
  capraia_cfr: [43.05, 9.838], portoferraio_cfr: [42.816, 10.328], giglio_porto: [42.361401, 10.921193],
  follonica: [42.919, 10.765], barcaggio: [43.0058, 9.4045], gorgona_cfr: [43.429512, 9.900141],
  montecristo: [42.335, 10.311], orbetello: [42.441, 11.216], bocca_arno_cfr: [43.68, 10.27],
  svincenzo_porto: [43.098, 10.537], capalbio: [42.459, 11.269], alberese: [42.671, 11.107],
  forte_dei_marmi: [43.963, 10.168], lido_camaiore: [43.898, 10.228], giglio_castello: [42.366456, 10.900401],
  livorno: [43.465, 10.347], casotto_pescatori: [42.637, 11.09], venturina: [43.025308, 10.603566]
};
// Escluse per giudizio di M (22/10): Vada (interna, coperta da alberi, direzione sbagliata sempre) e
// Cap Pertusato (in alto, effetti di costa). Coordinate di alberese, casotto_pescatori e
// lido_camaiore differiscono di qualche km tra engine e mappa: qui quelle dell'engine/mappa piu' vicine
// al punto usato per campionare i modelli; sono incertezze piccole rispetto alle scale L >= 15 km.
function fldKm(a, b) {
  var R = 6371, p1 = a[0] * Math.PI / 180, p2 = b[0] * Math.PI / 180, dp = p2 - p1, dl = (b[1] - a[1]) * Math.PI / 180;
  var x = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
  return 2 * R * Math.asin(Math.sqrt(x));
}
function fldUV(s, d) { var r = d * Math.PI / 180; return [-s * Math.sin(r), -s * Math.cos(r)]; }
function fldSpdDir(u, v) { return [Math.sqrt(u * u + v * v), (Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360]; }
function fldAngDiff(a, b) { return Math.abs(((a - b + 540) % 360) - 180); }

// Dai campioni d'archivio ai record orari: uno per ora, scartando osservazioni nel futuro (righe
// di previsione) e valori CONGELATI (stesso vento e direzione dell'ora precedente: la CFR di Capraia
// ha dato per ore 4.3 kn / 137 gradi identici; si tiene solo il primo).
function buildFieldRecs(archives, fromMs) {
  var recs = {}, notes = {};
  Object.keys(archives).forEach(function(id) {
    var byHour = {}, raw = 0;
    (archives[id] || []).forEach(function(s) {
      if (!s || !s.station || s.station.wind_kt === null || s.station.wind_kt === undefined || s.station.direction === null || s.station.direction === undefined) return;
      var t = new Date(s.ts).getTime(); if (isNaN(t) || t < fromMs) return;
      raw++;
      if (windfinderObsInFuture(s.station.obs_time, s.ts)) return;
      var m = function(o) { return (o && o.wind_kt !== null && o.wind_kt !== undefined && o.direction !== null && o.direction !== undefined) ? { w: o.wind_kt, d: o.direction } : null; };
      var h = Math.floor(t / 3600000);
      if (!byHour[h]) byHour[h] = { h: h, w: s.station.wind_kt, d: s.station.direction, om: m(s.om), ar: m(s.arome) };
    });
    var hs = Object.keys(byHour).map(Number).sort(function(a, b) { return a - b; });
    var out = [], frozen = 0;
    hs.forEach(function(h) {
      var r = byHour[h], prev = byHour[h - 1];
      if (prev && prev.w === r.w && prev.d === r.d) { frozen++; return; }
      out.push(r);
    });
    recs[id] = out;
    notes[id] = { campioni: raw, ore_usate: out.length, scartati_congelati: frozen };
  });
  return { recs: recs, notes: notes };
}

function fieldTest(recs, coords, opts) {
  opts = opts || {};
  var Ls = opts.Ls || [15, 30, 50, 80], lam = (opts.lambda !== undefined) ? opts.lambda : 0.3;
  var minW = (opts.minWSum !== undefined) ? opts.minWSum : 0.05, dirMin = opts.dirMin || 4;
  var bins = [[0, 15], [15, 30], [30, 60], [60, 1e9]];
  var ids = Object.keys(recs).filter(function(id) { return coords[id] && recs[id].length; });
  var slots = {};
  ids.forEach(function(id) { recs[id].forEach(function(r) { (slots[r.h] = slots[r.h] || []).push({ id: id, r: r }); }); });
  var dist = {}; ids.forEach(function(a) { dist[a] = {}; ids.forEach(function(b) { dist[a][b] = (a === b) ? 0 : fldKm(coords[a], coords[b]); }); });
  function newAcc() { return { n: 0, sq: 0, sa: 0, sb: 0, dn: 0, dsum: 0, d45: 0 }; }
  function add(acc, est, obsUV, obsS, obsD) {
    var du = est[0] - obsUV[0], dv = est[1] - obsUV[1], es = fldSpdDir(est[0], est[1]);
    acc.n++; acc.sq += du * du + dv * dv; acc.sa += Math.abs(es[0] - obsS); acc.sb += es[0] - obsS;
    if (obsS >= dirMin) { var e = fldAngDiff(es[1], obsD); acc.dn++; acc.dsum += e; if (e <= 45) acc.d45++; }
  }
  function fin(acc) {
    if (!acc.n) return { n: 0 };
    return { n: acc.n, rmse_vettore: Math.round(Math.sqrt(acc.sq / acc.n) * 100) / 100, mae_velocita: Math.round(acc.sa / acc.n * 100) / 100,
             bias_velocita: Math.round(acc.sb / acc.n * 100) / 100,
             dir_mae: acc.dn ? Math.round(acc.dsum / acc.dn * 10) / 10 : null, dir_entro45_pct: acc.dn ? Math.round(100 * acc.d45 / acc.dn) : null };
  }
  var perL = Ls.map(function(L) {
    var A = { om: newAcc(), interp: newAcc(), om_corr: newAcc() };
    var B = { om: newAcc(), ar: newAcc(), interp: newAcc(), om_corr: newAcc(), ar_corr: newAcc() };
    var sim = { interp_om: [0, 0], interp_ar: [0, 0], om_ar: [0, 0] };
    var dB = bins.map(function() { return { om: newAcc(), interp: newAcc(), om_corr: newAcc() }; });
    var perSt = {}; ids.forEach(function(id) { perSt[id] = { om: newAcc(), interp: newAcc(), om_corr: newAcc(), nn: [] }; });
    var tot = 0, withInterp = 0;
    Object.keys(slots).forEach(function(h) {
      var sl = slots[h]; if (sl.length < 3) return;
      sl.forEach(function(T) {
        tot++;
        var j = T.id, rj = T.r, obsUV = fldUV(rj.w, rj.d), sw = 0, su = 0, sv = 0, swO = 0, suO = 0, svO = 0, swA = 0, suA = 0, svA = 0, nn = 1e9;
        sl.forEach(function(N) {
          if (N.id === j) return;
          var d = dist[j][N.id]; if (d < nn) nn = d;
          var w = Math.exp(-(d / L) * (d / L)), ouv = fldUV(N.r.w, N.r.d);
          sw += w; su += w * ouv[0]; sv += w * ouv[1];
          if (N.r.om) { var m = fldUV(N.r.om.w, N.r.om.d); swO += w; suO += w * (ouv[0] - m[0]); svO += w * (ouv[1] - m[1]); }
          if (N.r.ar) { var a = fldUV(N.r.ar.w, N.r.ar.d); swA += w; suA += w * (ouv[0] - a[0]); svA += w * (ouv[1] - a[1]); }
        });
        if (sw < minW || !rj.om) return;
        withInterp++;
        var ip = [su / sw, sv / sw], omv = fldUV(rj.om.w, rj.om.d);
        var omc = [omv[0] + suO / (swO + lam), omv[1] + svO / (swO + lam)];
        add(A.om, omv, obsUV, rj.w, rj.d); add(A.interp, ip, obsUV, rj.w, rj.d); add(A.om_corr, omc, obsUV, rj.w, rj.d);
        var k = 0; while (k < bins.length - 1 && nn >= bins[k][1]) k++;
        add(dB[k].om, omv, obsUV, rj.w, rj.d); add(dB[k].interp, ip, obsUV, rj.w, rj.d); add(dB[k].om_corr, omc, obsUV, rj.w, rj.d);
        add(perSt[j].om, omv, obsUV, rj.w, rj.d); add(perSt[j].interp, ip, obsUV, rj.w, rj.d); add(perSt[j].om_corr, omc, obsUV, rj.w, rj.d); perSt[j].nn.push(nn);
        if (rj.ar) {
          var arv = fldUV(rj.ar.w, rj.ar.d), arc = [arv[0] + suA / (swA + lam), arv[1] + svA / (swA + lam)];
          add(B.om, omv, obsUV, rj.w, rj.d); add(B.ar, arv, obsUV, rj.w, rj.d); add(B.interp, ip, obsUV, rj.w, rj.d);
          add(B.om_corr, omc, obsUV, rj.w, rj.d); add(B.ar_corr, arc, obsUV, rj.w, rj.d);
          var q = function(x, y) { return (x[0] - y[0]) * (x[0] - y[0]) + (x[1] - y[1]) * (x[1] - y[1]); };
          sim.interp_om[0] += q(ip, omv); sim.interp_ar[0] += q(ip, arv); sim.om_ar[0] += q(omv, arv); sim.interp_om[1]++; 
        }
      });
    });
    var r2 = function(x) { return Math.round(x * 100) / 100; };
    var simN = sim.interp_om[1];
    return {
      L_km: L, ore_stazione_totali: tot, con_interpolazione: withInterp,
      confronto_con_om: { om: fin(A.om), interpolazione: fin(A.interp), om_piu_correzione: fin(A.om_corr) },
      confronto_con_om_e_arome: { om: fin(B.om), arome: fin(B.ar), interpolazione: fin(B.interp), om_piu_correzione: fin(B.om_corr), arome_piu_correzione: fin(B.ar_corr) },
      somiglianza_rmse_vettore_tra_campi: simN ? { interpolazione_vs_om: r2(Math.sqrt(sim.interp_om[0] / simN)), interpolazione_vs_arome: r2(Math.sqrt(sim.interp_ar[0] / simN)), om_vs_arome: r2(Math.sqrt(sim.om_ar[0] / simN)), n: simN } : null,
      per_distanza_dalla_stazione_piu_vicina: bins.map(function(b, i) { return { da_km: b[0], a_km: b[1] > 1e8 ? null : b[1], om: fin(dB[i].om), interpolazione: fin(dB[i].interp), om_piu_correzione: fin(dB[i].om_corr) }; }),
      _perSt: perSt
    };
  });
  // L migliore: quella che minimizza l'errore di om_piu_correzione sul confronto con OM
  var best = perL[0];
  perL.forEach(function(p) { var a = p.confronto_con_om.om_piu_correzione.rmse_vettore, b = best.confronto_con_om.om_piu_correzione.rmse_vettore; if (a !== undefined && (b === undefined || a < b)) best = p; });
  var perStation = ids.map(function(id) {
    var s = best._perSt[id], nn = s.nn.slice().sort(function(a, b) { return a - b; });
    return { stazione: id, ore: s.om.n, vicino_piu_prossimo_km_mediana: nn.length ? Math.round(nn[Math.floor(nn.length / 2)]) : null,
             rmse_om: fin(s.om).rmse_vettore, rmse_interpolazione: fin(s.interp).rmse_vettore, rmse_om_piu_correzione: fin(s.om_corr).rmse_vettore };
  }).filter(function(x) { return x.ore > 0; });
  perL.forEach(function(p) { delete p._perSt; });
  return { stazioni: ids.length, ore_con_dati: Object.keys(slots).length, lambda: lam, per_scala: perL, L_migliore_km: best.L_km, per_stazione_alla_L_migliore: perStation };
}

var FIELD_EXCLUDED = {
  vada: 'esclusa: stazione interna coperta da alberi, direzione sbagliata in ogni fascia di vento (giudizio di M e dati 22/10)',
  bonifacio_pertusato: 'esclusa: in alto, effetti di costa, inaffidabile con vento debole-moderato (giudizio di M e dati 22/10)'
};

// ===== 2026-10-28 (v2.14.39): SALVATAGGIO ORARIO DEI MODELLI SUI PUNTI DELLE STAZIONI MANUALI =====
// Perche': le serie di Livornometeo, Capraia, Rosignano e Golfo Aranci hanno vento e direzione ma NON
// i valori dei modelli per quelle ore, e senza modelli non si possono ricavare le regole di correzione
// (D28). Ogni ora, sui punti ufficiali delle quattro stazioni, si salvano OM (best_match) e AROME:
// velocita' e direzione orarie, raffica. Chiave Redis manual_models:<id>: oggetto { "YYYY-MM-DDTHH":
// {om:[kn,gradi,raffica], ar:[kn,gradi,raffica]} } (ora UTC). Si chiede a Open-Meteo anche il giorno
// precedente (past_days=1) e si tengono le ultime 6 ore: se un giro salta, il successivo recupera.
// Le ore gia' presenti vengono aggiornate col valore piu' recente del modello.
function mmHourKey(ms) { return new Date(Math.floor(ms / 3600000) * 3600000).toISOString().slice(0, 13); }
// Da una risposta Open-Meteo { hourly: { time, wind_speed_10m, wind_direction_10m, wind_gusts_10m } } alle ore
// comprese tra (adesso - maxBackH) e adesso. Tollera i nomi con suffisso modello (wind_speed_10m_<modello>).
function mmParseHourly(json, nowMs, maxBackH, modelSuffix) {
  var out = {};
  if (!json || !json.hourly || !Array.isArray(json.hourly.time)) return out;
  var h = json.hourly;
  var pick = function(name) {
    if (Array.isArray(h[name])) return h[name];
    if (modelSuffix && Array.isArray(h[name + '_' + modelSuffix])) return h[name + '_' + modelSuffix];
    return null;
  };
  var ws = pick('wind_speed_10m'), wd = pick('wind_direction_10m'), wg = pick('wind_gusts_10m');
  if (!ws || !wd) return out;
  for (var i = 0; i < h.time.length; i++) {
    var t = Date.parse(h.time[i] + 'Z');
    if (isNaN(t) || t > nowMs || t < nowMs - maxBackH * 3600000) continue;
    var w = ws[i], d = wd[i], g = wg ? wg[i] : null;
    if (w === null || w === undefined || d === null || d === undefined) continue;
    out[String(h.time[i]).slice(0, 13)] = [Math.round(w * 10) / 10, Math.round(d), (g !== null && g !== undefined) ? Math.round(g * 10) / 10 : null];
  }
  return out;
}
// Unisce 'hours' nella mappa sotto il campo ('om' o 'ar'). overwrite=false: non tocca le ore gia' presenti.
function mmMerge(map, hours, field, overwrite) {
  var added = 0;
  Object.keys(hours).forEach(function(k) {
    var rec = map[k] || (map[k] = {});
    if (rec[field] && !overwrite) return;
    rec[field] = hours[k]; added++;
  });
  return added;
}
function mmPrune(map, nowMs, days) {
  var minKey = mmHourKey(nowMs - days * 86400000), n = 0;
  Object.keys(map).forEach(function(k) { if (k < minKey) { delete map[k]; n++; } });
  return n;
}
async function mmFetchJson(url, timeoutMs) {
  var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = ctl ? setTimeout(function() { ctl.abort(); }, timeoutMs || 4500) : null;
  try {
    var r = await fetch(url, ctl ? { signal: ctl.signal } : undefined);
    var status = r.status, json = null;
    try { json = await r.json(); } catch (e) { json = null; }
    var bad = !r.ok || (json && json.error === true);
    return { ok: !bad && !!json, status: status, json: json, error: bad ? ((json && json.reason) || ('HTTP ' + status)) : null };
  } catch (e) {
    return { ok: false, status: 0, json: null, error: (e && e.name === 'AbortError') ? 'timeout' : (e && e.message) || 'errore di rete' };
  } finally { if (timer) clearTimeout(timer); }
}
async function manualModelsTick(kvUrl, kvToken, opts) {
  opts = opts || {};
  var now = Date.now(), hk = mmHourKey(now);
  var last = await kvGet('manual_models_last', kvUrl, kvToken);
  if (!opts.force && last && last.hour === hk && last.ok) return { skipped: true, hour: hk };
  var ids = Object.keys(MANUAL_STATIONS), per = {};
  await Promise.all(ids.map(async function(id) {
    var st = MANUAL_STATIONS[id], rep = { om: null, ar: null };
    var base = 'latitude=' + st.lat + '&longitude=' + st.lon + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&past_days=1&forecast_days=1';
    var res2 = await Promise.all([
      mmFetchJson('https://api.open-meteo.com/v1/forecast?' + base, opts.timeoutMs),
      mmFetchJson('https://api.open-meteo.com/v1/meteofrance?' + base + '&models=arome_france', opts.timeoutMs)
    ]);
    var map = await kvGet('manual_models:' + id, kvUrl, kvToken);
    map = (map && typeof map === 'object' && !Array.isArray(map)) ? map : {};
    var omH = res2[0].ok ? mmParseHourly(res2[0].json, now, 6) : {};
    var arH = res2[1].ok ? mmParseHourly(res2[1].json, now, 6, 'arome_france') : {};
    var nOm = mmMerge(map, omH, 'om', true), nAr = mmMerge(map, arH, 'ar', true);
    rep.om = res2[0].ok ? nOm : ('errore: ' + res2[0].error);
    rep.ar = res2[1].ok ? nAr : ('errore: ' + res2[1].error);
    if (nOm + nAr > 0) {
      mmPrune(map, now, 60);
      await kvSet('manual_models:' + id, map, 31536000, kvUrl, kvToken);
    }
    per[id] = rep;
  }));
  var allOk = ids.every(function(id) { return (typeof per[id].om === 'number' && per[id].om > 0) || (typeof per[id].ar === 'number' && per[id].ar > 0); });
  var status = { hour: hk, ok: allOk, ts: new Date(now).toISOString(), per_station: per, source: opts.source || null };
  await kvSet('manual_models_last', status, 31536000, kvUrl, kvToken);
  return status;
}

// ===== 2026-10-28 (v2.14.41): TABELLA ORARIA DELLE STAZIONI MANUALI (osservato + modelli, per ora) =====
// Richiesta di M (28/10): "tutto lo storico estratto da LM serie dovrebbe essere usato per completare i dati
// istantanei". Per ogni ora UTC: media della serie (n punti, minimo, massimo, direzione dei vettori: stesso
// calcolo di manual_series_get), OM e AROME dell'ora (media tra l'ora e la successiva: l'osservazione e' una
// media su tutta l'ora, il modello vale nell'istante, quindi si confronta con il valore a meta' ora),
// scarti e, se in quell'ora c'e' una lettura singola, il controllo di qualita' contro il punto di serie piu'
// vicino (entro 6 minuti). Sola lettura: non scrive niente e non trasforma le letture singole in altro.
// Limite noto: le ore senza serie (soprattutto la notte, M non la raccoglie) restano vuote, quindi le
// regole che se ne ricavano valgono per il giorno; e un'ora con pochi punti e' scartata (default 14).
function hrRound1(x) { return Math.round(x * 10) / 10; }
function hrAngDiff(a, b) { return ((a - b + 540) % 360) - 180; } // a - b, in (-180, 180]
function hrNextKey(hk) { return new Date(Date.parse(hk + ':00:00Z') + 3600000).toISOString().slice(0, 13); }
function hrMid(models, hk, field) {
  var a = models[hk] && models[hk][field] ? models[hk][field] : null;
  var b = models[hrNextKey(hk)] && models[hrNextKey(hk)][field] ? models[hrNextKey(hk)][field] : null;
  if (!a && !b) return null;
  if (!a || !b) { var s = a || b; return [s[0], s[1], s[2]]; }
  var ua = -a[0] * Math.sin(a[1] * Math.PI / 180), va = -a[0] * Math.cos(a[1] * Math.PI / 180);
  var ub = -b[0] * Math.sin(b[1] * Math.PI / 180), vb = -b[0] * Math.cos(b[1] * Math.PI / 180);
  var u = (ua + ub) / 2, v = (va + vb) / 2;
  var g = (a[2] !== null && a[2] !== undefined && b[2] !== null && b[2] !== undefined) ? hrRound1((a[2] + b[2]) / 2) : (a[2] !== null && a[2] !== undefined ? a[2] : b[2]);
  return [hrRound1((a[0] + b[0]) / 2), Math.round((Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360), g === undefined ? null : g];
}
function hrQuad(d) { return d < 90 ? 'NE (0-90)' : d < 180 ? 'SE (90-180)' : d < 270 ? 'SW (180-270)' : 'NW (270-360)'; }
function hrStats(rows, mi, di, ddi) {
  // rows gia' filtrate: ogni riga ha l'osservato e il modello alla posizione mi (indice di [w,d,g])
  var n = rows.length; if (!n) return { n: 0 };
  var so = 0, sm = 0, sa = 0, sb = 0, dn = 0, dsum = 0, d45 = 0;
  rows.forEach(function(r) {
    var m = r[mi]; so += r.kn; sm += m[0]; sb += r.kn - m[0]; sa += Math.abs(r.kn - m[0]);
    if (r.kn >= 4) { var e = Math.abs(hrAngDiff(r.dir, m[1])); dn++; dsum += e; if (e <= 45) d45++; }
  });
  return { n: n, osservato_medio: hrRound1(so / n), modello_medio: hrRound1(sm / n), rapporto: sm > 0 ? Math.round(so / sm * 100) / 100 : null,
           bias_kn: hrRound1(sb / n), errore_assoluto_kn: hrRound1(sa / n), dir_mae: dn ? Math.round(dsum / dn) : null, dir_entro45_pct: dn ? Math.round(100 * d45 / dn) : null };
}
// Righe orarie (osservato + OM + AROME a meta' ora) con almeno minPoints punti. Separata da buildHourlyTable
// perche' serve anche a mettere insieme piu' stazioni (buildHourlyAll).
function hrCollectRows(series, models, opts) {
  opts = opts || {};
  var minPts = opts.minPoints || 14, fromKey = opts.from || null, toKey = opts.to || null, rowsAll = [], scartate = 0;
  series = Array.isArray(series) ? series : []; models = (models && typeof models === 'object') ? models : {};
  lmSeriesBucket(series, 60).forEach(function(b) {
    var hk = b[0].slice(0, 13);
    if (fromKey && hk < fromKey) return;
    if (toKey && hk > toKey) return;
    if (b[1] < minPts) { scartate++; return; }
    rowsAll.push({ h: hk, n: b[1], kn: b[2], min: b[3], max: b[4], dir: b[5], om: hrMid(models, hk, 'om'), ar: hrMid(models, hk, 'ar') });
  });
  return { rowsAll: rowsAll, scartate: scartate };
}
// FASCE E QUADRANTI SCELTI SUL MODELLO (28/10). Le fasce sull'osservato fanno sembrare il modello troppo alto
// con vento basso e troppo basso con vento forte anche senza difetto sistematico (effetto statistico: il
// modello ha errori casuali). Per una CORREZIONE conta la fascia scelta sul valore che il sistema conosce, cioe'
// quello del modello: osservato medio / modello medio in quella fascia = quanto aspettarsi dato quel valore. Nel
// rapporto c'e' anche il "ritorno verso la media" (se il modello dice poco, in media si osserva un po' di piu'):
// e' corretto che ci sia, fa parte della correzione ottimale.
function hrModelBands(rowsAll, compact) {
  var stat = function(sel, mi) {
    var s = hrStats(sel, mi);
    if (!compact || !s.n) return s;
    return { n: s.n, osservato_medio: s.osservato_medio, modello_medio: s.modello_medio, rapporto: s.rapporto, bias_kn: s.bias_kn, errore_assoluto_kn: s.errore_assoluto_kn, dir_mae: s.dir_mae };
  };
  var bands = [[0, 4], [4, 7], [7, 10], [10, 14], [14, 999]], quads = ['NE (0-90)', 'SE (90-180)', 'SW (180-270)', 'NW (270-360)'], out = { per_fascia_del_modello: {}, per_quadrante_del_modello: {} };
  [['om', 'om'], ['arome', 'ar']].forEach(function(m) {
    var key = m[0], mi = m[1], rs = rowsAll.filter(function(r) { return r[mi]; });
    out.per_fascia_del_modello[key] = bands.map(function(b) { return { da_kn: b[0], a_kn: b[1] > 900 ? null : b[1], stat: stat(rs.filter(function(r) { return r[mi][0] >= b[0] && r[mi][0] < b[1]; }), mi) }; });
    out.per_quadrante_del_modello[key] = quads.map(function(q) { return { quadrante: q, stat: stat(rs.filter(function(r) { return hrQuad(r[mi][1]) === q; }), mi) }; });
  });
  return out;
}
// VALIDAZIONE UN GIORNO FUORI della correzione per fascia del modello (28/10). Per ogni giorno UTC D: i fattori
// (osservato totale / modello totale in ciascuna fascia, almeno 5 ore) si ricavano su TUTTE le stazioni e su tutti i
// giorni TRANNE D, e si applicano alle ore di D. Varianti: 'insieme' (tutte le fasce, fattori delle quattro
// stazioni insieme), 'insieme_solo_debole' (solo le fasce sotto i 7 kn, il resto invariato) e 'per_stazione' (fattori
// della sola stazione, con ripiego su quelli dell'insieme se in quella fascia ha meno di 5 ore). Si misura l'errore
// medio in nodi contro il modello grezzo. Se il giorno escluso lasciasse meno di 30 ore di addestramento, e' saltato.
function hrBandIdx(v) { return v < 4 ? 0 : v < 7 ? 1 : v < 10 ? 2 : v < 14 ? 3 : 4; }
var HR_BAND_LABELS = ['0-4', '4-7', '7-10', '10-14', 'oltre 14'];
function hrFitFactors(rows, mi) {
  var so = [0, 0, 0, 0, 0], sm = [0, 0, 0, 0, 0], n = [0, 0, 0, 0, 0];
  rows.forEach(function(r) { var m = r[mi]; if (!m) return; var b = hrBandIdx(m[0]); so[b] += r.kn; sm[b] += m[0]; n[b]++; });
  return so.map(function(x, b) { return { n: n[b], f: (n[b] >= 5 && sm[b] > 0) ? x / sm[b] : 1 }; });
}
function hrSummarize(items) {
  var s = function(sel) {
    if (!sel.length) return { n: 0 };
    var a = 0, b = 0; sel.forEach(function(x) { a += Math.abs(x.r.kn - x.est); b += x.r.kn - x.est; });
    return { n: sel.length, errore_assoluto_kn: hrRound1(a / sel.length), bias_kn: hrRound1(b / sel.length) };
  };
  var out = { tutte: s(items), ore_forti_osservato_14: s(items.filter(function(x) { return x.r.kn >= 14; })), ore_deboli_osservato_6: s(items.filter(function(x) { return x.r.kn < 6; })), per_stazione: {} };
  var ids = {}; items.forEach(function(x) { ids[x.r.st] = true; });
  Object.keys(ids).forEach(function(id) { out.per_stazione[id] = s(items.filter(function(x) { return x.r.st === id; })); });
  return out;
}
function hrValidate(rows) {
  var days = {}; rows.forEach(function(r) { days[r.day] = true; }); days = Object.keys(days).sort();
  var out = { giorni: days, ore: rows.length, fasce_kn: HR_BAND_LABELS, nota: 'errore assoluto medio in kn, un giorno fuori alla volta; miglioramento = (grezzo - corretto) / grezzo' };
  [['om', 'om'], ['arome', 'ar']].forEach(function(m) {
    var key = m[0], mi = m[1], rs = rows.filter(function(r) { return r[mi]; });
    var acc = { grezzo: [], insieme: [], insieme_solo_debole: [], per_stazione: [] }, skipped = 0;
    days.forEach(function(D) {
      var tr = rs.filter(function(r) { return r.day !== D; }), te = rs.filter(function(r) { return r.day === D; });
      if (!te.length) return;
      if (tr.length < 30) { skipped++; return; }
      var Fall = hrFitFactors(tr, mi), Fst = {};
      tr.forEach(function(r) { Fst[r.st] = true; }); Object.keys(Fst).forEach(function(id) { Fst[id] = hrFitFactors(tr.filter(function(r) { return r.st === id; }), mi); });
      te.forEach(function(r) {
        var mv = r[mi][0], b = hrBandIdx(mv), Fs = Fst[r.st];
        acc.grezzo.push({ r: r, est: mv });
        acc.insieme.push({ r: r, est: mv * Fall[b].f });
        acc.insieme_solo_debole.push({ r: r, est: b >= 2 ? mv : mv * Fall[b].f });
        acc.per_stazione.push({ r: r, est: mv * ((Fs && Fs[b].n >= 5) ? Fs[b].f : Fall[b].f) });
      });
    });
    var g = hrSummarize(acc.grezzo), res = { giorni_saltati: skipped, grezzo: g };
    ['insieme', 'insieme_solo_debole', 'per_stazione'].forEach(function(k) {
      var s2 = hrSummarize(acc[k]); res[k] = s2;
      if (g.tutte.n && s2.tutte.n) res[k].miglioramento_pct = { tutte: Math.round(100 * (g.tutte.errore_assoluto_kn - s2.tutte.errore_assoluto_kn) / g.tutte.errore_assoluto_kn), ore_deboli: g.ore_deboli_osservato_6.n ? Math.round(100 * (g.ore_deboli_osservato_6.errore_assoluto_kn - s2.ore_deboli_osservato_6.errore_assoluto_kn) / g.ore_deboli_osservato_6.errore_assoluto_kn) : null, ore_forti: g.ore_forti_osservato_14.n ? Math.round(100 * (g.ore_forti_osservato_14.errore_assoluto_kn - s2.ore_forti_osservato_14.errore_assoluto_kn) / g.ore_forti_osservato_14.errore_assoluto_kn) : null };
    });
    res.fattori_su_tutte_le_ore = hrFitFactors(rs, mi).map(function(x, b) { return { fascia_kn: HR_BAND_LABELS[b], ore: x.n, fattore: Math.round(x.f * 100) / 100 }; });
    out[key] = res;
  });
  return out;
}
// Quattro stazioni in una risposta: per ciascuna e per l'insieme (con e senza Livorno) le fasce sul modello.
function buildHourlyAll(perStation, opts) {
  opts = opts || {};
  var out = { stazioni: {}, ore_totali: 0 }, pooled = [], pooledNoLiv = [];
  Object.keys(perStation).forEach(function(id) {
    var c = hrCollectRows(perStation[id].series, perStation[id].models, opts), rs = c.rowsAll;
    out.stazioni[id] = Object.assign({ ore_con_serie: rs.length, ore_con_om: rs.filter(function(r) { return r.om; }).length, ore_con_arome: rs.filter(function(r) { return r.ar; }).length }, hrModelBands(rs, true));
    rs.forEach(function(r) { r.st = id; r.day = r.h.slice(0, 10); pooled.push(r); if (id !== 'livornometeo_porto') pooledNoLiv.push(r); });
    out.ore_totali += rs.length;
  });
  out.tutte_le_stazioni = Object.assign({ ore: pooled.length }, hrModelBands(pooled, true));
  out.senza_livorno = Object.assign({ ore: pooledNoLiv.length, nota: 'Capraia, Rosignano e Golfo Aranci insieme' }, hrModelBands(pooledNoLiv, true));
  if (opts.validate !== false) out.validazione_un_giorno_fuori = hrValidate(pooled);
  return out;
}
function buildHourlyTable(series, models, singles, opts) {
  opts = opts || {};
  var minPts = opts.minPoints || 14, fromKey = opts.from || null, toKey = opts.to || null;
  series = Array.isArray(series) ? series : []; models = (models && typeof models === 'object') ? models : {}; singles = Array.isArray(singles) ? singles : [];
  var coll = hrCollectRows(series, models, opts), rowsAll = coll.rowsAll, scartate = coll.scartate;
  var byH = {}; rowsAll.forEach(function(r) { byH[r.h] = r; });
  // controllo di qualita' delle letture singole contro la serie
  var qc = [], seriesMs = series.map(function(p) { return new Date(p[0]).getTime(); });
  singles.forEach(function(s) {
    if (!s || !s.station || s.station.wind_kt === null || s.station.wind_kt === undefined || s.station.direction === null || s.station.direction === undefined) return;
    var t = new Date(s.ts).getTime(); if (isNaN(t)) return;
    var hk = new Date(t).toISOString().slice(0, 13);
    if ((fromKey && hk < fromKey) || (toKey && hk > toKey)) return;
    var best = -1, bd = Infinity;
    for (var i = 0; i < seriesMs.length; i++) { var d = Math.abs(seriesMs[i] - t); if (d < bd) { bd = d; best = i; } }
    var item = { ts: s.ts, ora: hk, lettura_kn: s.station.wind_kt, lettura_dir: s.station.direction };
    if (best >= 0 && bd <= 6 * 60000) {
      item.serie_kn = series[best][1]; item.serie_dir = series[best][2]; item.distanza_min = Math.round(bd / 600) / 100;
      item.d_kn = hrRound1(s.station.wind_kt - series[best][1]); item.d_dir = Math.round(hrAngDiff(s.station.direction, series[best][2]));
    }
    qc.push(item);
  });
  var qcc = qc.filter(function(x) { return x.d_kn !== undefined; });
  var qcSummary = { letture_singole: qc.length, confrontate_con_la_serie: qcc.length,
    d_kn_assoluto_medio: qcc.length ? hrRound1(qcc.reduce(function(a, x) { return a + Math.abs(x.d_kn); }, 0) / qcc.length) : null,
    d_kn_assoluto_max: qcc.length ? Math.max.apply(null, qcc.map(function(x) { return Math.abs(x.d_kn); })) : null,
    d_dir_assoluto_medio: qcc.length ? Math.round(qcc.reduce(function(a, x) { return a + Math.abs(x.d_dir); }, 0) / qcc.length) : null };
  // statistiche
  var withOm = rowsAll.filter(function(r) { return r.om; }), withAr = rowsAll.filter(function(r) { return r.ar; });
  var bands = [[0, 5], [5, 10], [10, 15], [15, 999]];
  var by_band = bands.map(function(bd) {
    var sel = withOm.filter(function(r) { return r.kn >= bd[0] && r.kn < bd[1]; }), sel2 = withAr.filter(function(r) { return r.kn >= bd[0] && r.kn < bd[1]; });
    return { da_kn: bd[0], a_kn: bd[1] > 900 ? null : bd[1], om: hrStats(sel, 'om'), arome: hrStats(sel2, 'ar') };
  });
  var quads = ['NE (0-90)', 'SE (90-180)', 'SW (180-270)', 'NW (270-360)'];
  var by_quad = quads.map(function(q) {
    return { quadrante: q, om: hrStats(withOm.filter(function(r) { return hrQuad(r.dir) === q; }), 'om'), arome: hrStats(withAr.filter(function(r) { return hrQuad(r.dir) === q; }), 'ar') };
  });
  var rows = rowsAll.map(function(r) {
    var o = r.om || [null, null, null], a = r.ar || [null, null, null];
    return [r.h, r.n, r.kn, r.min, r.max, r.dir, o[0], o[1], o[2], a[0], a[1], a[2],
            r.om ? hrRound1(r.kn - r.om[0]) : null, r.ar ? hrRound1(r.kn - r.ar[0]) : null,
            r.om ? Math.round(hrAngDiff(r.dir, r.om[1])) : null, r.ar ? Math.round(hrAngDiff(r.dir, r.ar[1])) : null];
  });
  return {
    ore_con_serie: rowsAll.length, ore_scartate_per_pochi_punti: scartate, ore_con_om: withOm.length, ore_con_arome: withAr.length,
    ore_senza_modelli: rowsAll.filter(function(r) { return !r.om && !r.ar; }).length,
    riepilogo: Object.assign({ om: hrStats(withOm, 'om'), arome: hrStats(withAr, 'ar'), per_fascia_di_vento_osservato: by_band, per_quadrante_di_direzione_osservata: by_quad }, hrModelBands(rowsAll, false)),
    controllo_letture_singole: qcSummary, letture_singole_dettaglio: qc, rows: rows
  };
}

// ===== 2026-10-28 (v2.14.42): MONITORAGGIO DELLE PREVISIONI DI LIVORNO CONTRO LIVORNOMETEO =====
// Richiesta di M (27/10): "faremo monitoraggio per verificare se siamo dentro una tolleranza accettabile".
// Per ogni previsione salvata di Livorno (predict_history:livorno) e per ogni orizzonte (H+1, 3, 6, 9, 12),
// l'orario di arrivo e' generated_at + N ore; l'osservato e' la media delle serie di LivornoPorto# entro
// +-30 minuti da quell'orario (almeno 8 punti: altrimenti l'orario non e' coperto e la coppia manca; la
// notte M non raccoglie). Si confronta la previsione FINALE (quella mostrata, col fattore) e la previsione
// nella scala di Windfinder (senza fattore, forecast_hN_wf): la differenza dice quanto il fattore aggiunge.
// Gruppi: 'nuovo' = record con il fattore per direzione (v2.14.37 in poi), 'vecchio' = con il +4.2 fisso
// (15/9-27/10; da ricordare che per il circuito di bias il +4.2 era in gran parte riassorbito), 'nessuna'.
// Tolleranza (scelta provvisoria, da discutere con M): errore entro 3 kn, entro 5 kn, entro il 25%.
// Funzione pura: nessun accesso a Redis.
function fmGet(rec, key) {
  if (!rec) return null;
  if (rec[key] !== null && rec[key] !== undefined) return rec[key];
  if (rec.prediction && rec.prediction[key] !== null && rec.prediction[key] !== undefined) return rec.prediction[key];
  return null;
}
function fmWindow(series, seriesMs, tMs, halfMin, minPts) {
  var lo = tMs - halfMin * 60000, hi = tMs + halfMin * 60000, n = 0, sum = 0, ux = 0, uy = 0;
  for (var i = 0; i < seriesMs.length; i++) {
    if (seriesMs[i] < lo || seriesMs[i] > hi) continue;
    n++; sum += series[i][1]; ux += Math.sin(series[i][2] * Math.PI / 180); uy += Math.cos(series[i][2] * Math.PI / 180);
  }
  if (n < minPts) return null;
  return { n: n, kn: Math.round(sum / n * 10) / 10, dir: Math.round((Math.atan2(ux, uy) * 180 / Math.PI + 360) % 360) };
}
function fmStats(items) {
  // items: { obs, fc } in kn
  var n = items.length; if (!n) return { n: 0 };
  var so = 0, sf = 0, sa = 0, w3 = 0, w5 = 0, w25 = 0;
  items.forEach(function(x) {
    var e = x.obs - x.fc; so += x.obs; sf += x.fc; sa += Math.abs(e);
    if (Math.abs(e) <= 3) w3++; if (Math.abs(e) <= 5) w5++; if (Math.abs(e) <= Math.max(0.25 * x.obs, 0.01)) w25++;
  });
  return { n: n, osservato_medio: Math.round(so / n * 10) / 10, previsto_medio: Math.round(sf / n * 10) / 10,
           bias_kn: Math.round((so - sf) / n * 10) / 10, rapporto: sf > 0 ? Math.round(so / sf * 100) / 100 : null,
           errore_assoluto_kn: Math.round(sa / n * 10) / 10, entro_3kn_pct: Math.round(100 * w3 / n), entro_5kn_pct: Math.round(100 * w5 / n), entro_25pct_pct: Math.round(100 * w25 / n) };
}
function buildForecastMonitor(history, series, opts) {
  opts = opts || {};
  var half = opts.halfMin || 30, minPts = opts.minPoints || 8, fromMs = opts.fromMs || 0;
  history = Array.isArray(history) ? history : []; series = Array.isArray(series) ? series : [];
  var seriesMs = series.map(function(p) { return new Date(p[0]).getTime(); });
  var hs = ['h1', 'h3', 'h6', 'h9', 'h12'], pairs = [], recsUsed = 0, noCover = 0, seen = {};
  history.forEach(function(rec) {
    var ga = rec && (rec.generated_at || (rec.prediction && rec.prediction.generated_at)); if (!ga) return;
    var gMs = new Date(ga).getTime(); if (isNaN(gMs) || gMs < fromMs || seen[ga]) return; seen[ga] = true;
    var text = rec.prediction_text || (rec.prediction && rec.prediction.prediction_text) || '';
    var group = (rec.reference_method && String(rec.reference_method).indexOf('fattore_per_direzione') === 0) ? 'nuovo' : (rec.reference_corrected ? 'vecchio' : 'nessuna');
    var any = false;
    hs.forEach(function(h) {
      var fc = fmGet(rec, 'forecast_' + h); if (fc === null) return;
      var tMs = gMs + parseInt(h.slice(1), 10) * 3600000;
      var o = fmWindow(series, seriesMs, tMs, half, minPts);
      if (!o) { noCover++; return; }
      any = true;
      var wf = fcStationScale(rec, 'forecast_' + h);
      pairs.push({ ga: ga, slot: rec.slot || null, h: h, group: group, target: new Date(tMs).toISOString(), obs: o.kn, obsDir: o.dir, n: o.n, fc: fc, wf: wf,
                   factor: fmGet(rec, 'reference_factor_' + h), fcDir: extractWindDirDeg(text, h.slice(1)) });
    });
    if (any) recsUsed++;
  });
  var mkGroup = function(sel) {
    var out = { coppie: sel.length, finale: fmStats(sel.map(function(p) { return { obs: p.obs, fc: p.fc }; })),
                scala_windfinder_senza_fattore: fmStats(sel.filter(function(p) { return p.wf !== null; }).map(function(p) { return { obs: p.obs, fc: p.wf }; })) };
    out.per_orizzonte = {};
    hs.forEach(function(h) { var s2 = sel.filter(function(p) { return p.h === h; }); out.per_orizzonte[h] = { finale: fmStats(s2.map(function(p) { return { obs: p.obs, fc: p.fc }; })) }; });
    var bands = [[0, 6, 'osservato <6 kn'], [6, 14, 'osservato 6-14 kn'], [14, 999, 'osservato >=14 kn']];
    out.per_fascia_di_vento_osservato = bands.map(function(b) { var s3 = sel.filter(function(p) { return p.obs >= b[0] && p.obs < b[1]; }); return { fascia: b[2], finale: fmStats(s3.map(function(p) { return { obs: p.obs, fc: p.fc }; })) }; });
    var dsel = sel.filter(function(p) { return p.fcDir !== null && p.obs >= 6; });
    var de = dsel.map(function(p) { return Math.abs(hrAngDiff(p.fcDir, p.obsDir)); });
    out.direzione = { n: dsel.length, errore_medio_gradi: de.length ? Math.round(de.reduce(function(a, b) { return a + b; }, 0) / de.length) : null, entro45_pct: de.length ? Math.round(100 * de.filter(function(x) { return x <= 45; }).length / de.length) : null, nota: 'solo ore con vento osservato >= 6 kn e direzione prevista leggibile nel testo' };
    return out;
  };
  var groups = {};
  ['nuovo', 'vecchio', 'nessuna'].forEach(function(g) { var sel = pairs.filter(function(p) { return p.group === g; }); if (sel.length) groups[g] = mkGroup(sel); });
  return { record_con_almeno_una_coppia: recsUsed, coppie_totali: pairs.length, orizzonti_senza_osservato_coperto: noCover,
           tutti: mkGroup(pairs), per_gruppo: groups, coppie: pairs };
}

// ===== 2026-10-28 (v2.14.43): LETTURA ROBUSTA DELLA RISPOSTA DELL'AI =====
// Dal 9-10 ottobre `predict` con fast=1 (Haiku 5.5, introdotto nella v2.14.29) restituiva 500 con
// "Cannot read properties of undefined (reading 'match')": il codice leggeva content[0].text, e col modello
// nuovo il primo blocco della risposta non e' di testo (verosimilmente un blocco di ragionamento): text
// era undefined, e la funzione si fermava PRIMA di salvare. Per 19 giorni le previsioni non sono state
// salvate (storico, archivio, bias), mentre le chiamate venivano fatturate. Non l'avevo provato quando ho
// cambiato il modello. Ora si prende il testo dai blocchi di tipo "text", qualunque sia la loro posizione.
function aiExtractText(aiData) {
  if (!aiData || !Array.isArray(aiData.content)) return null;
  var parts = aiData.content.filter(function(b) { return b && b.type === 'text' && typeof b.text === 'string' && b.text.length; }).map(function(b) { return b.text; });
  if (!parts.length) parts = aiData.content.filter(function(b) { return b && typeof b.text === 'string' && b.text.length; }).map(function(b) { return b.text; });
  return parts.length ? parts.join('\n') : null;
}
function aiDiag(aiRes, aiData) {
  return { http: aiRes ? aiRes.status : null, stop_reason: aiData ? aiData.stop_reason || null : null,
           tipi_di_blocco: (aiData && Array.isArray(aiData.content)) ? aiData.content.map(function(b) { return b ? b.type : null; }) : null,
           modello: aiData ? aiData.model || null : null, uso_token: aiData ? aiData.usage || null : null, errore_api: (aiData && aiData.error) ? aiData.error : null };
}

// ===== 2026-11-13: ANALISI DEL FATTORE DI LIVORNO (action=lm_factor_report) =====
// Perche': il 12/11 il popup di Livorno dava 30.7 kn con Livornometeo a 10.4 kn (3 volte): Windfinder grezzo 14.4 kn da 144 gradi, campione di 83 minuti
// prima, per il fattore 2.13 che le ancore danno a quella direzione. Le ancore [90 -> 1.5, 150 -> 2.2] sono state ricavate il 27/10 con 36 ore, quasi
// tutte da Sud-Sud-Ovest: il tratto 90-150 e' un'INTERPOLAZIONE, non un dato. Ora ci sono tre settimane di serie (Livornometeo) e l'archivio di Windfinder.
// Accoppia ogni campione della stazione automatica (Windfinder), al SUO orario di osservazione (obs_time, non quello di cattura), alla media della serie
// manuale (Livornometeo) nella finestra +-tol minuti; poi: rapporto per settore e per fascia, un giorno fuori tra la funzione attuale e le alternative
// (compresi AROME e le medie con AROME, sulle STESSE coppie), le CODE degli errori, quanto peggiora il popup con l'eta' del campione, quanto resta buona
// una lettura vera di Livornometeo invecchiando, ogni quanto si aggiorna Windfinder e quanto e' rumorosa una lettura singola. Sola lettura, funzioni pure.
// Secondo giro (13/11 sera): dopo la validazione manual_hourly a 22 giorni AROME risulta calibrato in tutte e quattro le stazioni manuali (a Livorno errore
// 2.4 kn, bias 0): la conclusione di ottobre "non usare AROME a Livorno" (37 ore) non regge piu'. Parametri auto= e manual= rendono l'analisi generale
// (per esempio capraia_cfr contro capraiameteo): il fattore attuale (lmFactorForDir) vale solo per Livorno.
var LMF_SECTORS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
var LMF_CTX = { livorno: true };
function lmfSector(deg) { var d = ((Number(deg) % 360) + 360) % 360; return LMF_SECTORS[Math.floor(((d + 22.5) % 360) / 45)]; }
function lmfBand(kn) { return kn < 6 ? '<6' : (kn < 10 ? '6-10' : (kn < 14 ? '10-14' : '>=14')); }
function lmfR(x, d) { if (x === null || x === undefined || isNaN(x)) return null; var f = Math.pow(10, d === undefined ? 2 : d); return Math.round(x * f) / f; }
function lmfPoints(series) {
  var out = [];
  (Array.isArray(series) ? series : []).forEach(function(p) {
    if (!p || p.length < 3) return;
    var t = new Date(p[0]).getTime(), kn = Number(p[1]), dir = Number(p[2]);
    if (isNaN(t) || isNaN(kn) || isNaN(dir) || kn < 0 || kn > 150) return;
    out.push({ t: t, kn: kn, dir: dir });
  });
  out.sort(function(a, b) { return a.t - b.t; });
  return out;
}
function lmfLower(pts, t) { var lo = 0, hi = pts.length; while (lo < hi) { var m = (lo + hi) >> 1; if (pts[m].t < t) lo = m + 1; else hi = m; } return lo; }
function lmfWindow(pts, t, half) { // media di velocita' e direzione (media vettoriale) dei punti in [t-half, t+half]
  var lo = lmfLower(pts, t - half), hi = lmfLower(pts, t + half + 1), n = hi - lo;
  if (n <= 0) return null;
  var s = 0, su = 0, sv = 0;
  for (var i = lo; i < hi; i++) { s += pts[i].kn; su += Math.sin(pts[i].dir * Math.PI / 180); sv += Math.cos(pts[i].dir * Math.PI / 180); }
  var d = Math.atan2(su, sv) * 180 / Math.PI; if (d < 0) d += 360;
  return { n: n, mean: s / n, dir: d };
}
function lmfNum(v) { return (v !== null && v !== undefined && !isNaN(Number(v))) ? Number(v) : null; }
function lmfPairs(pts, wf, o) {
  var half = (o.tolMin || 20) * 60000, minPts = o.minPts || 6, out = [], seen = {};
  (Array.isArray(wf) ? wf : []).forEach(function(s) {
    if (!s || !s.station || s.station.wind_kt === null || s.station.wind_kt === undefined) return;
    var kn = Number(s.station.wind_kt), dir = Number(s.station.direction);
    if (isNaN(kn) || isNaN(dir) || kn < 0 || s.station.direction === null) return;
    var cap = new Date(s.ts).getTime(), obs = s.station.obs_time ? new Date(s.station.obs_time).getTime() : NaN, t = isNaN(obs) ? cap : obs;
    if (isNaN(t)) return;
    if (!isNaN(cap) && t > cap + 5 * 60000) return;            // osservazione nel futuro: riga di previsione, non una misura
    if (o.fromMs && t < o.fromMs) return;
    var key = Math.round(t / 60000); if (seen[key]) return; seen[key] = true;
    var w = lmfWindow(pts, t, half); if (!w || w.n < minPts) return;
    out.push({ t: t, day: new Date(t).toISOString().slice(0, 10), wf: kn, wfd: dir, lm: w.mean, lmd: w.dir, n: w.n, om: lmfNum(s.om && s.om.wind_kt), ar: lmfNum(s.arome && s.arome.wind_kt), age: (isNaN(cap) || isNaN(obs)) ? null : Math.round((cap - obs) / 60000) });
  });
  out.sort(function(a, b) { return a.t - b.t; });
  return out;
}
function lmfFactor(p) { return LMF_CTX.livorno ? lmFactorForDir(p.wfd) : null; }
function lmfAgg(list) {
  var n = list.length; if (!n) return { n: 0 };
  var sw = 0, sl = 0, so = 0, slo = 0, sa = 0, sla = 0, fa = 0, rat = [];
  list.forEach(function(p) { sw += p.wf; sl += p.lm; if (LMF_CTX.livorno) fa += lmFactorForDir(p.wfd); if (p.wf >= 2) rat.push(p.lm / p.wf); if (p.om !== null) { so += p.om; slo += p.lm; } if (p.ar !== null) { sa += p.ar; sla += p.lm; } });
  rat.sort(function(a, b) { return a - b; });
  var med = rat.length ? ((rat.length % 2) ? rat[(rat.length - 1) / 2] : (rat[rat.length / 2 - 1] + rat[rat.length / 2]) / 2) : null;
  var o = { n: n, automatica_media_kn: lmfR(sw / n), manuale_media_kn: lmfR(sl / n), rapporto_MAN_su_AUTO: sw > 0 ? lmfR(sl / sw) : null, rapporto_mediano: lmfR(med), rapporto_MAN_su_OM: so > 0 ? lmfR(slo / so) : null, rapporto_MAN_su_AROME: sa > 0 ? lmfR(sla / sa) : null };
  if (LMF_CTX.livorno) o.fattore_attuale_medio = lmfR(fa / n);
  return o;
}
function lmfGroup(pairs, keyFn) { var g = {}; pairs.forEach(function(p) { var k = keyFn(p); (g[k] = g[k] || []).push(p); }); return g; }
function lmfQuantile(arr, q) { if (!arr.length) return null; var s = arr.slice().sort(function(a, b) { return a - b; }); var i = (s.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); }
function lmfErr(rows) { // rows: [{lm, est}]; sovrastima = stima oltre il vero, sottostima = stima sotto il vero
  var n = rows.length; if (!n) return { n: 0 };
  var a = 0, b = 0, ab = [], over8 = 0, under8 = 0, maxO = 0, maxU = 0;
  rows.forEach(function(r) { var e = r.lm - r.est; a += Math.abs(e); b += e; ab.push(Math.abs(e)); if (-e > 8) over8++; if (e > 8) under8++; if (-e > maxO) maxO = -e; if (e > maxU) maxU = e; });
  var f = rows.filter(function(r) { return r.lm >= 14; }), w = rows.filter(function(r) { return r.lm < 8; });
  var mae = function(x) { if (!x.length) return null; var s = 0; x.forEach(function(r) { s += Math.abs(r.lm - r.est); }); return lmfR(s / x.length); };
  return { n: n, errore_medio_kn: lmfR(a / n), bias_kn: lmfR(b / n), errore_p90_kn: lmfR(lmfQuantile(ab, 0.9)), quota_sovrastima_oltre_8_kn: lmfR(over8 / n), quota_sottostima_oltre_8_kn: lmfR(under8 / n), peggiore_sovrastima_kn: lmfR(maxO), peggiore_sottostima_kn: lmfR(maxU),
           errore_ore_forti_14: mae(f), n_forti: f.length, errore_ore_deboli_8: mae(w), n_deboli: w.length };
}
function lmfOLS(train) { var n = train.length, sx = 0, sy = 0, sxx = 0, sxy = 0; train.forEach(function(p) { sx += p.wf; sy += p.lm; sxx += p.wf * p.wf; sxy += p.wf * p.lm; }); var d = n * sxx - sx * sx; if (Math.abs(d) < 1e-9) return { a: 0, b: 1 }; var b = (n * sxy - sx * sy) / d; return { a: (sy - b * sx) / n, b: b }; }
function lmfDayOut(allPairs) {
  var pairs = allPairs.filter(function(p) { return p.ar !== null; }), liv = LMF_CTX.livorno;     // tutti i metodi sulle STESSE coppie (quelle con AROME)
  var days = Object.keys(lmfGroup(pairs, function(p) { return p.day; })).sort(), M = { identita: [], costante: [], per_settore: [], per_fascia: [], lineare: [], arome: [], media_lineare_arome: [] }, used = 0, skipped = 0;
  if (liv) { M.attuale = []; M.media_attuale_arome = []; M.con_tetto = []; M.media_con_tetto_arome = []; M.media_con_tetto_arome_da_8 = []; M.media_con_tetto_arome_da_10 = []; }
  var bySectorErr = { attuale: {}, per_settore: {} };
  days.forEach(function(D) {
    var train = pairs.filter(function(p) { return p.day !== D; }), test = pairs.filter(function(p) { return p.day === D; });
    if (train.length < 20 || !test.length) { skipped++; return; }
    used++;
    var ratio = function(l) { var a = 0, b = 0; l.forEach(function(p) { a += p.lm; b += p.wf; }); return b > 0 ? a / b : null; };
    var k = ratio(train) || 1, ks = {}, kb = {}, g;
    g = lmfGroup(train, function(p) { return lmfSector(p.wfd); }); Object.keys(g).forEach(function(s) { ks[s] = g[s].length >= 5 ? (ratio(g[s]) || k) : k; });
    g = lmfGroup(train, function(p) { return lmfBand(p.wf); }); Object.keys(g).forEach(function(s) { kb[s] = g[s].length >= 5 ? (ratio(g[s]) || k) : k; });
    var ols = lmfOLS(train);
    test.forEach(function(p) {
      var sec = lmfSector(p.wfd), eSec = p.wf * (ks[sec] !== undefined ? ks[sec] : k), eLin = Math.max(0, ols.a + ols.b * p.wf);
      M.identita.push({ lm: p.lm, est: p.wf }); M.costante.push({ lm: p.lm, est: p.wf * k });
      M.per_settore.push({ lm: p.lm, est: eSec }); M.per_fascia.push({ lm: p.lm, est: p.wf * (kb[lmfBand(p.wf)] !== undefined ? kb[lmfBand(p.wf)] : k) });
      M.lineare.push({ lm: p.lm, est: eLin }); M.arome.push({ lm: p.lm, est: p.ar }); M.media_lineare_arome.push({ lm: p.lm, est: (eLin + p.ar) / 2 });
      if (liv) { var eAtt = p.wf * lmFactorForDir(p.wfd), eTet = p.wf * lmFactorForDir(p.wfd, p.wf); M.attuale.push({ lm: p.lm, est: eAtt }); M.media_attuale_arome.push({ lm: p.lm, est: (eAtt + p.ar) / 2 }); M.con_tetto.push({ lm: p.lm, est: eTet }); M.media_con_tetto_arome.push({ lm: p.lm, est: (eTet + p.ar) / 2 }); M.media_con_tetto_arome_da_8.push({ lm: p.lm, est: eTet >= 8 ? (eTet + p.ar) / 2 : eTet }); M.media_con_tetto_arome_da_10.push({ lm: p.lm, est: eTet >= 10 ? (eTet + p.ar) / 2 : eTet });
        (bySectorErr.attuale[sec] = bySectorErr.attuale[sec] || []).push({ lm: p.lm, est: eAtt }); (bySectorErr.per_settore[sec] = bySectorErr.per_settore[sec] || []).push({ lm: p.lm, est: eSec }); }
    });
  });
  var out = { coppie_con_arome: pairs.length, giorni_usati: used, giorni_saltati: skipped, metodi: {} };
  Object.keys(M).forEach(function(m) { out.metodi[m] = lmfErr(M[m]); });
  if (liv) { out.per_settore_errore_medio = {};
    LMF_SECTORS.forEach(function(s) { if (bySectorErr.attuale[s] && bySectorErr.attuale[s].length) out.per_settore_errore_medio[s] = { n: bySectorErr.attuale[s].length, attuale: lmfErr(bySectorErr.attuale[s]).errore_medio_kn, per_settore: lmfErr(bySectorErr.per_settore[s]).errore_medio_kn }; }); }
  return out;
}
function lmfStale(pts, pairs, half, minPts, deltas) { // il popup mostra un campione della stazione automatica di delta minuti fa: errore contro la serie manuale ADESSO
  var out = {};
  deltas.forEach(function(dl) {
    var rowsA = [], rowsI = [];
    var rowsT = [], rowsB = [], rowsR = [];
    pairs.forEach(function(p) { var w = lmfWindow(pts, p.t + dl * 60000, half); if (!w || w.n < minPts) return; if (LMF_CTX.livorno) { var eT = p.wf * lmFactorForDir(p.wfd, p.wf); rowsA.push({ lm: w.mean, est: p.wf * lmFactorForDir(p.wfd) }); rowsT.push({ lm: w.mean, est: eT }); if (p.ar !== null) { rowsB.push({ lm: w.mean, est: (eT + p.ar) / 2 }); rowsR.push({ lm: w.mean, est: p.ar }); } } rowsI.push({ lm: w.mean, est: p.wf }); });
    out['campione_di_' + dl + '_min_fa'] = LMF_CTX.livorno ? { attuale: lmfErr(rowsA), con_tetto: lmfErr(rowsT), media_con_tetto_arome: lmfErr(rowsB), arome: lmfErr(rowsR), senza_fattore: lmfErr(rowsI) } : { senza_fattore: lmfErr(rowsI) };
  });
  return out;
}
function lmfReadingAge(pts, o) { // quanto resta buona una lettura vera: errore di una lettura singola e della media degli ultimi 10 minuti contro la serie delta minuti dopo
  var deltas = [0, 15, 30, 60, 90], rows = {}, out = {}, half = 10 * 60000;
  deltas.forEach(function(d) { rows[d] = { single: [], mean10: [] }; });
  for (var i = 0; i < pts.length; i += 3) {
    var t = pts[i].t; if (o.fromMs && t < o.fromMs) continue;
    var lo = lmfLower(pts, t - half), hi = lmfLower(pts, t + 1), nb = hi - lo, mb = null;
    if (nb >= 3) { var s = 0; for (var j = lo; j < hi; j++) s += pts[j].kn; mb = s / nb; }
    deltas.forEach(function(d) { var w = lmfWindow(pts, t + d * 60000, half); if (!w || w.n < 5) return; rows[d].single.push(Math.abs(pts[i].kn - w.mean)); if (mb !== null) rows[d].mean10.push(Math.abs(mb - w.mean)); });
  }
  var sum = function(a) { return { n: a.length, errore_medio_kn: a.length ? lmfR(a.reduce(function(x, y) { return x + y; }, 0) / a.length) : null, errore_p90_kn: lmfR(lmfQuantile(a, 0.9)) }; };
  deltas.forEach(function(d) { out['lettura_di_' + d + '_min_fa'] = { singola: sum(rows[d].single), media_ultimi_10_min: sum(rows[d].mean10) }; });
  return out;
}
function o_fromOk(o, t) { return !o.fromMs || t >= o.fromMs; }
function lmfSampling(wf, o) { // ogni quanto cambia l'osservazione della stazione automatica, e quanto e' vecchia quando la catturiamo
  var obsT = [], ages = [];
  (Array.isArray(wf) ? wf : []).forEach(function(s) {
    if (!s || !s.station || s.station.obs_time === null || s.station.obs_time === undefined) return;
    var obs = new Date(s.station.obs_time).getTime(), cap = new Date(s.ts).getTime(); if (isNaN(obs)) return;
    if (o_fromOk(o, obs)) { obsT.push(obs); if (!isNaN(cap) && cap >= obs) ages.push((cap - obs) / 60000); }
  });
  var u = Object.keys(obsT.reduce(function(a, t) { a[Math.round(t / 60000)] = 1; return a; }, {})).map(Number).sort(function(a, b) { return a - b; }), gaps = [];
  for (var i = 1; i < u.length; i++) gaps.push(u[i] - u[i - 1]);
  return { osservazioni_distinte: u.length, intervallo_mediano_min: lmfR(lmfQuantile(gaps, 0.5), 0), intervallo_p90_min: lmfR(lmfQuantile(gaps, 0.9), 0), intervallo_massimo_min: gaps.length ? Math.max.apply(null, gaps) : null,
           eta_alla_cattura_mediana_min: lmfR(lmfQuantile(ages, 0.5), 0), eta_alla_cattura_p90_min: lmfR(lmfQuantile(ages, 0.9), 0), quota_oltre_30_min: ages.length ? lmfR(ages.filter(function(a) { return a > 30; }).length / ages.length) : null, quota_oltre_60_min: ages.length ? lmfR(ages.filter(function(a) { return a > 60; }).length / ages.length) : null };
}
function lmfNoise(pts, o) { // quanto una lettura singola si discosta dalla media delle ALTRE letture dei 20 minuti attorno (la serie ha un punto ogni 2-3 minuti)
  var d = [], rel = [], half = 10 * 60000;
  for (var i = 0; i < pts.length; i += 3) {
    if (o.fromMs && pts[i].t < o.fromMs) continue;
    var w = lmfWindow(pts, pts[i].t, half); if (!w || w.n < 5) continue;
    var others = (w.mean * w.n - pts[i].kn) / (w.n - 1); // media senza la lettura stessa
    d.push(Math.abs(pts[i].kn - others)); if (others >= 5) rel.push(Math.abs(pts[i].kn - others) / others);
  }
  return { letture_valutate: d.length, scarto_mediano_kn: lmfR(lmfQuantile(d, 0.5)), scarto_p90_kn: lmfR(lmfQuantile(d, 0.9)), quota_entro_3_kn: d.length ? lmfR(d.filter(function(x) { return x <= 3; }).length / d.length) : null, scarto_relativo_mediano: lmfR(lmfQuantile(rel, 0.5)), scarto_relativo_p90: lmfR(lmfQuantile(rel, 0.9)) };
}
function buildLmFactorReport(series, wf, o) {
  o = o || {}; LMF_CTX.livorno = (o.livorno !== false);
  var pts = lmfPoints(series), pairs = lmfPairs(pts, wf, o), half = (o.tolMin || 20) * 60000, minPts = o.minPts || 6;
  var rep = { parametri: { finestra_min: o.tolMin || 20, punti_minimi: minPts, dal: o.fromMs ? new Date(o.fromMs).toISOString() : null, fattore_attuale_valido_solo_per_livorno: true, e_livorno: LMF_CTX.livorno }, punti_serie: pts.length, coppie: { n: pairs.length, con_arome: pairs.filter(function(p) { return p.ar !== null; }).length, giorni: Object.keys(lmfGroup(pairs, function(p) { return p.day; })).length, prima: pairs.length ? new Date(pairs[0].t).toISOString() : null, ultima: pairs.length ? new Date(pairs[pairs.length - 1].t).toISOString() : null } };
  rep.campionamento_stazione_automatica = lmfSampling(wf, o);
  rep.rumore_lettura_singola_manuale = lmfNoise(pts, o);
  rep.invecchiamento_lettura_vera = lmfReadingAge(pts, o);
  if (!pairs.length) { rep.nota = 'nessuna coppia: servono campioni della stazione automatica con obs_time e punti di serie nella finestra'; return rep; }
  rep.complessivo = lmfAgg(pairs);
  var gs = lmfGroup(pairs, function(p) { return lmfSector(p.wfd); }); rep.per_settore = {};
  LMF_SECTORS.forEach(function(s) { if (gs[s]) rep.per_settore[s] = lmfAgg(gs[s]); });
  var gb = lmfGroup(pairs, function(p) { return lmfBand(p.wf); }); rep.per_fascia_automatica = {};
  ['<6', '6-10', '10-14', '>=14'].forEach(function(b) { if (gb[b]) rep.per_fascia_automatica[b] = lmfAgg(gb[b]); });
  var gx = lmfGroup(pairs, function(p) { return lmfSector(p.wfd) + ' ' + lmfBand(p.wf); }); rep.per_settore_e_fascia = {};
  Object.keys(gx).sort().forEach(function(k) { if (gx[k].length >= 5) { var ag = lmfAgg(gx[k]); rep.per_settore_e_fascia[k] = { n: gx[k].length, rapporto_MAN_su_AUTO: ag.rapporto_MAN_su_AUTO, fattore_attuale_medio: ag.fattore_attuale_medio }; } });
  rep.un_giorno_fuori = lmfDayOut(pairs);
  rep.invecchiamento_campione_automatico = lmfStale(pts, pairs, half, minPts, [0, 30, 60, 90]);
  rep.nota_invecchiamento = 'nelle righe media_con_tetto_arome e arome dell\'invecchiamento il valore di AROME e\' quello al momento del campione (non quello di delta minuti dopo): lievemente ottimistico per AROME';
  rep.legenda = 'rapporto_MAN_su_AUTO = somma serie manuale / somma stazione automatica nel gruppo = il fattore che avrebbe reso esatta la stima; fattore_attuale_medio (solo Livorno) = quello usato oggi dalla mappa; un_giorno_fuori: fattori ricavati sugli altri giorni e applicati al giorno escluso, errore contro la media della serie manuale nella finestra, tutti i metodi sulle stesse coppie (con AROME); sovrastima = stima oltre il vero; invecchiamento_lettura_vera: errore di una lettura singola e della media degli ultimi 10 minuti contro la serie delta minuti dopo';
  rep._pairs = pairs;
  return rep;
}

// ===== 2026-11-10: RECORD ORARI COMPATTI PER ZONA (archivio, fase A) =====
// Perche': le fotografie di zona (snap:) vivono 14 giorni e poi spariscono; i casi simili dell'AI guardano solo quelle. Qui ogni fotografia scritta
// lascia anche un record orario compatto (22 numeri, circa 110 byte) in un hash Redis per zona e mese (zh:<zona>:<AAAA-MM>, un campo per ora UTC,
// "GGTOO"), PERMANENTE. Un solo comando (HSET) per zona e ora: niente lettura-modifica-scrittura, quindi nessuna perdita se due scritture coincidono.
// E' scritto DOPO la fotografia e in try/catch: un errore qui non tocca mai la fotografia ne' le previsioni. Interruttore: ZH_ENABLED.
// Decisione di M (10/11): tutti i campi della fotografia, fase A (record orari + recupero dei 14 giorni), poi B (esportazione su GitHub).
var ZH_ENABLED = true;
var ZH_FIELDS = ['wind_om','dir_om','gust_om','wind_obs','dir_obs','gust_obs','wind_icon','dir_icon','gust_icon','wind_ifs','dir_ifs','gust_ifs',
                 'p_om','p_obs','p_ifs','t_om','t_real','hum','wave','swell','swell_dir','obs_src'];
function zhNum(v, d) {
  if (v === null || v === undefined || v === '') return null;
  var n = Number(v); if (isNaN(n)) return null;
  var f = Math.pow(10, d); return Math.round(n * f) / f;
}
// s = fotografia (gia' unita ai campi CFR), d = dati in ingresso (se ci sono: nel recupero dal passato non ci sono)
function zhRecord(s, d) {
  s = s || {}; d = d || {};
  var cfr = s.wind_speed_cfr !== undefined && s.wind_speed_cfr !== null;
  var cfrMerged = s.obs_source === 'cfr';   // wind_speed/dir/gust sono stati sostituiti dai valori reali della stazione CFR
  var omSpd = (s.wind_speed_om !== undefined && s.wind_speed_om !== null) ? s.wind_speed_om : (cfrMerged ? null : s.wind_speed);
  var omDir = (s.wind_dir_om !== undefined && s.wind_dir_om !== null) ? s.wind_dir_om : (cfrMerged ? null : s.wind_dir);
  var omGust = (d.wind_gust !== undefined && d.wind_gust !== null) ? d.wind_gust : (cfrMerged ? null : s.wind_gust); // con la CFR unita, wind_gust e' quella della stazione
  var oSpd, oDir, oGust;
  if (cfr) { oSpd = s.wind_speed_cfr; oDir = s.wind_dir_cfr; oGust = s.wind_gust_cfr; }
  else if (cfrMerged) { oSpd = s.wind_speed; oDir = s.wind_dir; oGust = s.wind_gust; }
  else { oSpd = s.wind_speed_obs; oDir = s.wind_dir_obs; oGust = s.wind_gust_obs; }
  var src = cfr ? 'cfr' : (s.obs_source || null);
  return [
    zhNum(omSpd, 1), zhNum(omDir, 0), zhNum(omGust, 1),
    zhNum(oSpd, 1), zhNum(oDir, 0), zhNum(oGust, 1),
    zhNum(s.wind_speed_icon, 1), zhNum(s.wind_dir_icon, 0), zhNum(s.wind_gust_icon, 1),
    zhNum(s.ifs_wind_speed, 1), zhNum(s.ifs_wind_dir, 0), zhNum(s.ifs_wind_gust, 1),
    zhNum(s.pressure, 1), zhNum(s.pressure_obs, 1), zhNum(s.ifs_pressure, 1),
    zhNum(s.temp_air, 1), zhNum(s.temp_air_real, 1), zhNum(s.humidity, 0),
    zhNum(s.wave_height, 1), zhNum(s.swell_height, 1), zhNum(s.swell_dir, 0),
    src
  ];
}
function zhDecode(arr) {
  var o = {}; if (!Array.isArray(arr)) return o;
  ZH_FIELDS.forEach(function(f, i) { o[f] = arr[i] === undefined ? null : arr[i]; });
  return o;
}
function zhKey(zone, d) { return 'zh:' + zone + ':' + d.toISOString().slice(0, 7); }
function zhField(d) { var s = d.toISOString(); return s.slice(8, 10) + 'T' + s.slice(11, 13); }
function zhHourIso(key, field) { return key.slice(key.lastIndexOf(':') + 1) + '-' + field.slice(0, 2) + 'T' + field.slice(3, 5); } // "2026-11" + "10T14" -> "2026-11-10T14"
// comando generico per Upstash (HSET, HKEYS, HMGET, HGETALL...): restituisce result oppure null
async function kvCmd(cmd, restUrl, restToken) {
  if (!restUrl || !restToken) return null;
  try {
    var res = await fetch(restUrl, { method: 'POST', headers: { 'Authorization': 'Bearer ' + restToken, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
    if (!res.ok) return null;
    var data = await res.json();
    return (data.result === undefined) ? null : data.result;
  } catch (e) { return null; }
}
// 2026-11-18 (v2.14.60): elenco dei nomi che hanno una chiave con questo prefisso (SCAN a pagine). Serve all'esportazione per sapere quali stazioni hanno un
// bias_archive senza tenere un elenco a mano che si dimentica di aggiornare (le liste scritte a mano di questo motore sono gia' incomplete in tre punti).
async function aeScanNames(prefix, restUrl, restToken) {
  var cur = '0', out = [], guard = 0;
  do {
    var r = await kvCmd(['SCAN', cur, 'MATCH', prefix + '*', 'COUNT', '1000'], restUrl, restToken);
    if (!Array.isArray(r) || r.length < 2) return out.length ? out.sort() : null;
    cur = String(r[0]);
    (Array.isArray(r[1]) ? r[1] : []).forEach(function(k) { var n = String(k).slice(prefix.length); if (n && out.indexOf(n) < 0) out.push(n); });
    guard++;
  } while (cur !== '0' && guard < 200);
  return out.sort();
}
function zhPairs(raw) { // HGETALL: Upstash risponde con un elenco piatto [campo, valore, ...]; per sicurezza si accetta anche un oggetto
  var o = {};
  if (Array.isArray(raw)) { for (var i = 0; i + 1 < raw.length; i += 2) o[raw[i]] = raw[i + 1]; }
  else if (raw && typeof raw === 'object') o = raw;
  return o;
}
// 2026-11-17 (v2.14.59): FUSIONE DELL'OSSERVATO. Prima, chi scriveva per ultimo nell'ora decideva la fonte dell'osservato: cron_snap (HSET) sovrascriveva
// tutto, anche un osservato CFR gia' scritto da scrape_cfr, con quello di openweathermap (visto il 13/11 su Orbetello, 07-09 UTC); scrape_cfr (HSETNX) non
// poteva correggere un record gia' presente. Regola ora, uguale per i due percorsi e indipendente dall'ordine:
//  - il GRUPPO dell'osservato (vento, direzione, raffica, pressione, temperatura reale, obs_src) si prende tutto insieme da una sola fonte, mai mescolato:
//    vince quello con obs_src='cfr' (la stazione vera); a parita' vince chi scrive e' completo (cron_snap), altrimenti quello gia' presente;
//    se il gruppo scelto non ha il vento ma l'altro si', si usa l'altro;
//  - tutti gli altri campi: il completo (cron_snap) vince dove ha un valore e lascia i vuoti al presente; il povero (scrape_cfr) riempie solo i vuoti.
// Costo: un HGET in piu' solo quando serve (cron_snap con osservato non CFR; scrape_cfr su record gia' presente). Non e' atomico (HGET poi HSET): se due scritture
// cadono nello stesso millisecondo una puo' perdere la fusione, e si recupera all'ora dopo; mai un record a meta' perche' ogni HSET scrive il record intero.
var ZH_OBS_IDX = [3, 4, 5, 13, 16, 21]; // wind_obs, dir_obs, gust_obs, p_obs, t_real, obs_src
function zhCombine(oldArr, newArr, newIsRich) {
  if (!Array.isArray(oldArr)) return newArr;
  var out = [], i, empty = function(v) { return v === null || v === undefined; };
  for (i = 0; i < ZH_FIELDS.length; i++) {
    var a = oldArr[i], b = newArr[i];
    out[i] = newIsRich ? (empty(b) ? (empty(a) ? null : a) : b) : (empty(a) ? (empty(b) ? null : b) : a);
  }
  var oldCfr = oldArr[21] === 'cfr', newCfr = newArr[21] === 'cfr', takeNew = (oldCfr !== newCfr) ? newCfr : newIsRich;
  var pick = takeNew ? newArr : oldArr, other = takeNew ? oldArr : newArr;
  if (empty(pick[3]) && !empty(other[3])) { var t = pick; pick = other; other = t; }
  ZH_OBS_IDX.forEach(function(k) { out[k] = empty(pick[k]) ? null : pick[k]; });
  return out;
}
async function zhReadRecord(zone, now, restUrl, restToken) {
  var raw = await kvCmd(['HGET', zhKey(zone, now), zhField(now)], restUrl, restToken);
  if (raw === null || raw === undefined) return null;
  try { var o = typeof raw === 'string' ? JSON.parse(raw) : raw; return Array.isArray(o) ? o : null; } catch (e) { return null; }
}
// cron_snap / saveZoneSnapshot: record completo. Se porta un osservato CFR vince comunque (HSET semplice); altrimenti si controlla che non ce ne sia gia' uno CFR.
async function zhWriteHourly(zone, snapshot, data, now, restUrl, restToken) {
  if (!ZH_ENABLED || !restUrl || !restToken) return false;
  try {
    var rec = zhRecord(snapshot, data);
    if (rec[21] !== 'cfr') { var old = await zhReadRecord(zone, now, restUrl, restToken); if (old) rec = zhCombine(old, rec, true); }
    var r = await kvCmd(['HSET', zhKey(zone, now), zhField(now), JSON.stringify(rec)], restUrl, restToken);
    return r !== null;
  } catch (e) { return false; }
}
// scrape_cfr: fotografia spesso piu' povera (solo CFR + OM corrente). HSETNX come prima (il completo non si perde mai); se il record c'era gia' e questo porta
// un osservato CFR, lo si fonde (l'osservato vero entra, i vuoti si riempiono) e si riscrive solo se qualcosa e' cambiato.
async function zhWriteHourlyNX(zone, snapshot, now, restUrl, restToken) {
  if (!ZH_ENABLED || !restUrl || !restToken) return false;
  try {
    var rec = zhRecord(snapshot, null);
    var r = await kvCmd(['HSETNX', zhKey(zone, now), zhField(now), JSON.stringify(rec)], restUrl, restToken);
    if (r === null) return false;
    if (Number(r) === 0 && rec[21] === 'cfr') {
      var old = await zhReadRecord(zone, now, restUrl, restToken);
      if (old) {
        var mer = zhCombine(old, rec, false);
        if (JSON.stringify(mer) !== JSON.stringify(old)) await kvCmd(['HSET', zhKey(zone, now), zhField(now), JSON.stringify(mer)], restUrl, restToken);
      }
    }
    return true;
  } catch (e) { return false; }
}
// Zone da un parametro ?zones=a,b: nomi in minuscolo (il 10/11 la lista dei lavori cron_snap di M conteneva "Livorno" e "Quercianella" con la maiuscola: probabile
// autocorrezione, ma il motore confrontava il nome esatto e un nome sbagliato non scriveva niente senza dire nulla). Restituisce anche i nomi non riconosciuti.
function parseZonesParam(param) {
  var asked = String(param || '').split(',').map(function(z) { return z.trim().toLowerCase(); }).filter(function(z) { return z.length; });
  var okZ = [], unknownZ = [];
  asked.forEach(function(zk) {
    if (ZONES[zk] && ZONES[zk].enabled !== false) { if (okZ.indexOf(zk) < 0) okZ.push(zk); }
    else if (unknownZ.indexOf(zk) < 0) unknownZ.push(zk);
  });
  return { zones: okZ, unknown: unknownZ };
}
// Scadenza delle fotografie scritte da scrape_cfr: 14 giorni, come quelle di saveZoneSnapshot (era 3: vedi il commento nel punto d'uso).
var SCF_SNAP_TTL = 1209600;
// Recupero dal passato: legge le fotografie ancora vive (14 giorni) di una zona e scrive i record orari mancanti (non sovrascrive quelli gia' scritti).
async function zhBackfillZone(zone, nowMs, restUrl, restToken, dry) {
  var base = new Date(nowMs); base.setUTCMinutes(0, 0, 0);
  var keys = [], hours = [];
  for (var h = 0; h <= 336; h++) {
    var d = new Date(base.getTime() - h * 3600000), hk = d.toISOString().slice(0, 13);
    keys.push('snap:' + zone + ':' + hk + '-00'); keys.push('snap:' + zone + ':' + hk + '-30'); hours.push(d);
  }
  var vals = [];
  for (var i = 0; i < keys.length; i += 150) { vals = vals.concat(await kvMGet(keys.slice(i, i + 150), restUrl, restToken)); }
  var byMonth = {}, nSnap = 0;
  for (var j = 0; j < hours.length; j++) {
    var v0 = vals[j * 2], v30 = vals[j * 2 + 1];
    var snap = (v30 && typeof v30 === 'object') ? v30 : ((v0 && typeof v0 === 'object') ? v0 : null); // se ci sono entrambe le mezz'ore, la piu' recente
    if (!snap) continue;
    nSnap++;
    var mk = zhKey(zone, hours[j]);
    (byMonth[mk] = byMonth[mk] || []).push([zhField(hours[j]), JSON.stringify(zhRecord(snap, null))]);
  }
  var written = 0, skipped = 0, months = Object.keys(byMonth);
  for (var m = 0; m < months.length; m++) {
    var existing = await kvCmd(['HKEYS', months[m]], restUrl, restToken), have = {};
    (Array.isArray(existing) ? existing : []).forEach(function(f) { have[f] = true; });
    var todo = byMonth[months[m]].filter(function(p) { if (have[p[0]]) { skipped++; return false; } return true; });
    if (dry) { written += todo.length; continue; }
    for (var c = 0; c < todo.length; c += 150) {
      var args = ['HSET', months[m]];
      todo.slice(c, c + 150).forEach(function(p) { args.push(p[0], p[1]); });
      var r = await kvCmd(args, restUrl, restToken);
      if (r !== null) written += Math.min(150, todo.length - c);
    }
  }
  return { snapshot_trovati: nSnap, record_scritti: written, gia_presenti: skipped, mesi: months };
}
// Ore fa dell'ultimo record orario di una zona entro le ultime 40 ore (0 = ora corrente), oppure null. Per il controllo di salute.
async function zhLastHourAge(zone, nowMs, restUrl, restToken) {
  var byKey = {};
  for (var h = 0; h < 40; h++) { var d = new Date(nowMs - h * 3600000), k = zhKey(zone, d); (byKey[k] = byKey[k] || []).push({ f: zhField(d), h: h }); }
  var best = null;
  for (var k2 in byKey) {
    var res = await kvCmd(['HMGET', k2].concat(byKey[k2].map(function(x) { return x.f; })), restUrl, restToken);
    if (!Array.isArray(res)) continue;
    res.forEach(function(v, i) { if (v !== null && v !== undefined) { var hb = byKey[k2][i].h; if (best === null || hb < best) best = hb; } });
  }
  return best;
}

// ===== 2026-11-13: VALORE UNICO DI LIVORNO (action=livorno_now) =====
// Perche': il 13/11 mappa2 mostrava 32.4 kn (stima da un campione di Windfinder di 2 ore prima) e l'index 13 kn (OM di ripiego, moltiplicato per il fattore di Windfinder e
// scritto "STIMA"), con Livornometeo a 25: ogni pagina decideva da sola quanto e' vecchio troppo vecchio, e il fattore era copiato in quattro posti. Qui la decisione e' una sola:
//   1) lettura vera di Livornometeo, se recente (LN_LM_FRESH_MIN minuti)                                                      -> tipo "vero"
//   2) se il campione di Windfinder ha al massimo LN_WF_BLEND_MAX_MIN minuti dall'ORARIO DI OSSERVAZIONE (non da quello di cattura): la MEDIA tra la stima da Windfinder
//      (con il tetto di lmFactorForDir) e AROME adesso, MA SOLO se la stima e' di almeno LN_BLEND_FROM_KN; sotto, con vento debole, la sola stima da Windfinder.
//      Direzione di Windfinder, raffica media delle due                                                                              -> "ricalcolato"
//   3) senza AROME: la sola stima da Windfinder, se il campione ha al massimo LN_WF_FRESH_MIN minuti                              -> "ricalcolato"
//   4) AROME adesso da solo (campione piu' vecchio o assente)                                                                   -> "modello"
//   5) in mancanza di tutto: il dato piu' recente tra stima da Windfinder e lettura vera, con vecchio: true.
// Mai OM. TARATURA (lm_factor_report del 13/11, 177 coppie, un giorno fuori, stesse coppie): fattore senza tetto 3.01 kn di errore (7% di sovrastime oltre 8 kn, peggiore +24.8),
// con tetto 2.48 (1%, +9.3), AROME da solo 2.80 (ottimo col vento forte, 2.49 contro 3.74; male col debole, 4.33 contro 2.11), MEDIA tetto + AROME 2.20 (la migliore, sovrastime 1%).
// Una lettura vera invecchia: errore 1.54 kn subito, 2.41 a 30 minuti, 2.88 a 60, 3.24 a 90: pareggia la media attorno ai 45 minuti, quindi LN_LM_FRESH_MIN resta 30.
// Il 13/11 alle 15:42 UTC: lettura vera di 37 minuti fa 26.1 kn, Livornometeo ADESSO 9.6 (calo di 16 kn in 37 minuti): nessuna regola copre casi cosi', per questo fonte e eta' si mostrano sempre.
// SECONDO GIRO (13/11 sera, stesse 177 coppie): la media solo da 8 kn e' la migliore in assoluto: 2.04 kn contro 2.20 della media sempre e 2.48 del solo tetto; col vento debole (LM<8)
// 1.89 contro 2.76 (AROME da solo lo peggiora: 4.33), errore p90 4.28 contro 5.09, nessuna sovrastima oltre 8 kn, peggiore +6.4 contro +11.4; da 10 kn 2.06. Invecchiamento del campione di
// Windfinder (0/30/60/90 min): media 2.20/2.35/2.41/2.59, solo tetto 2.47/2.81/3.11/3.54, AROME da solo 2.80/2.82/2.46/2.53 (AROME e' preso al momento del campione: lievemente ottimistico):
// il limite dei 90 minuti per la media e' quindi sostenuto dai dati (a 90 minuti media e AROME sono pari).
// Idea per dopo: la media degli ultimi 10 minuti di una serie di Livornometeo invecchia meglio di una lettura singola (0.62 / 1.56 / 1.94 / 2.45 a 0/15/30/60 minuti contro
// 1.54 / 2.07 / 2.41 / 2.88): servirebbe un riassunto piccolo salvato al momento del segnalibro serie (la serie intera e' troppo pesante da leggere ad ogni chiamata).
// 2026-12-04 (v2.14.69): WINDFINDER SPENTO per Livorno. La stazione 'Porto di Livorno' su Windfinder non trasmette da oltre 7 giorni (messaggio della pagina, verificato da M il 4/12) e il
// report lm_factor_report mostra che dal 6/11 gli orari del campione 'automatico' sono ore tonde con eta' fissa a 11 minuti (prima erano :10/:20/:40/:50) e i valori seguono il modello,
// non la stazione (3/12 06:00 UTC: 4.0 kn contro 10.5 della lettura di LivornoPorto#): il fattore tarato il 23/10-5/11 sarebbe stato applicato a un dato che non e' una misura. Con questo
// interruttore a false lnDecide ignora il campione di Windfinder e resta: LivornoPorto# se ha meno di 30 minuti, altrimenti AROME (rapporto lettura/AROME 1.03, errore medio 2.80 kn
// contro 3.55 della regola con Windfinder nel test lasciando fuori un giorno), altrimenti l'ultima lettura di LivornoPorto# segnata come vecchia. Se la stazione torna a trasmettere
// (orari con i minuti), rimettere true: il resto del codice di Windfinder non e' stato toccato.
var LN_WF_ENABLED = false;
var LN_LM_FRESH_MIN = 30, LN_WF_FRESH_MIN = 45, LN_WF_BLEND_MAX_MIN = 90, LN_BLEND_FROM_KN = 8, LN_AR_CACHE_S = 600;
function lnNum(v) { return (v !== null && v !== undefined && v !== '' && !isNaN(Number(v))) ? Number(v) : null; }
function lnInterpDir(a, b, f) { var d = ((b - a + 540) % 360) - 180; return ((a + d * f) % 360 + 360) % 360; }
function lnAromeNow(json, nowMs, suffix) { // AROME adesso: interpolazione lineare tra l'ora precedente e la successiva (la direzione sull'arco piu' corto)
  if (!json || !json.hourly || !Array.isArray(json.hourly.time)) return null;
  var h = json.hourly, pick = function(n) { return Array.isArray(h[n]) ? h[n] : (suffix && Array.isArray(h[n + '_' + suffix]) ? h[n + '_' + suffix] : null); };
  var ws = pick('wind_speed_10m'), wd = pick('wind_direction_10m'), wg = pick('wind_gusts_10m'); if (!ws || !wd) return null;
  var best = -1;
  for (var i = 0; i < h.time.length; i++) { var t = Date.parse(h.time[i] + 'Z'); if (!isNaN(t) && t <= nowMs && lnNum(ws[i]) !== null && lnNum(wd[i]) !== null) best = i; }
  if (best < 0) return null;
  var t0 = Date.parse(h.time[best] + 'Z'); if (nowMs - t0 > 3 * 3600000) return null;
  var nx = best + 1, t1 = nx < h.time.length ? Date.parse(h.time[nx] + 'Z') : NaN, ok1 = !isNaN(t1) && lnNum(ws[nx]) !== null && lnNum(wd[nx]) !== null, f = ok1 ? Math.max(0, Math.min(1, (nowMs - t0) / (t1 - t0))) : 0;
  var spd = ok1 ? Number(ws[best]) + (Number(ws[nx]) - Number(ws[best])) * f : Number(ws[best]);
  var dir = ok1 ? lnInterpDir(Number(wd[best]), Number(wd[nx]), f) : Number(wd[best]);
  var g0 = wg ? lnNum(wg[best]) : null, g1 = (wg && ok1) ? lnNum(wg[nx]) : null, gst = g0 === null ? null : (g1 === null ? g0 : g0 + (g1 - g0) * f);
  return { speed: Math.round(spd * 10) / 10, dir: Math.round(dir), gust: gst === null ? null : Math.round(gst * 10) / 10, ora_modello: String(h.time[best]), interpolato: ok1 };
}
// ===== 2026-11-18 (v2.14.61): manual_now -- l'ultimo dato passato da M e i modelli, per le stazioni manuali =====
// Perche': Capraiameteo, Rosignanometeo e Golfo Aranci non hanno una stazione automatica: i dati li passa M col segnalibro, quindi sono "freschi" solo per un po' dopo
// ogni tocco. Per la mappa e per l'index serve, per ognuna: (1) l'ultimo dato con la sua ORA (anche del giorno prima: l'ora e' scritta sempre, mai un vecchio dato che
// sembra di adesso); (2) il modello (OM e AROME) dell'ora piu' vicina AL DATO, non ad adesso, per confrontare cose dello stesso momento; (3) il valore da disegnare:
// se il dato ha <= 30 minuti e' il dato vero, altrimenti il modello di adesso (AROME, se manca OM) segnato come modello (sulla mappa: numero azzurro).
// La regola e' quella del resto del sistema: un numero sulla mappa e' vero, ricalcolato o modello, e il popup scrive quale.
var MN_FRESH_MIN = 30;          // un dato di stazione manuale vale come "adesso" fino a 30 minuti (come Livornometeo)
var MN_MODEL_MAX_GAP_MIN = 90;  // il modello dell'ora piu' vicina al dato si usa solo se e' entro 90 minuti dal dato
var MN_MODEL_NOW_MAX_MIN = 150; // il modello "adesso" e' l'ultima ora salvata, purche' non piu' vecchia di 150 minuti
var MN_CACHE_S = 60;
function mnModelAt(map, tsMs, maxGapMin) { // ora salvata piu' vicina a tsMs: { key, gap_min, rec } o null
  if (!map || typeof map !== 'object') return null;
  var h0 = Math.floor(tsMs / 3600000) * 3600000, best = null;
  [h0, h0 + 3600000].forEach(function(hMs) {
    var key = new Date(hMs).toISOString().slice(0, 13), rec = map[key];
    if (!rec || (!rec.om && !rec.ar)) return;
    var gap = Math.abs(hMs - tsMs) / 60000;
    if (gap <= maxGapMin && (!best || gap < best.gap_min)) best = { key: key, gap_min: Math.round(gap), rec: rec };
  });
  return best;
}
function mnAgeText(m) { return m < 120 ? Math.round(m) + ' min' : m < 2880 ? Math.round(m / 60) + ' h' : Math.round(m / 1440) + ' g'; }
function mnRomeHour(key) { try { return new Date(key + ':00:00Z').toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' }); } catch (e) { return key; } }
function mnTriplet(a) { return (Array.isArray(a) && lnNum(a[0]) !== null && lnNum(a[1]) !== null) ? { kn: Number(a[0]), dir: Math.round(Number(a[1])), gust: lnNum(a[2]) } : null; }
function manualNowBuild(id, st, series, readings, models, nowMs) {
  var out = { id: id, name: st.name, lat: st.lat, lon: st.lon, dato: null, modello_al_dato: null, modello_adesso: null, valore: null };
  var pt = (Array.isArray(series) && series.length) ? series[series.length - 1] : null, rd = (Array.isArray(readings) && readings.length) ? readings[0] : null;
  var tPt = pt ? Date.parse(pt[0]) : NaN, tRd = (rd && rd.station) ? Date.parse(rd.ts) : NaN, d = null;
  if (!isNaN(tPt) && tPt > nowMs + 5 * 60000) tPt = NaN; // v2.14.79 (punto 24): un punto con orario nel futuro non e' un dato
  if (!isNaN(tRd) && tRd > nowMs + 5 * 60000) tRd = NaN;
  if (!isNaN(tPt) && lnNum(pt[1]) !== null && lnNum(pt[2]) !== null && (isNaN(tRd) || tPt >= tRd)) d = { kn: Number(pt[1]), dir: Math.round(Number(pt[2])), gust: null, t: tPt, fonte: 'serie' };
  else if (!isNaN(tRd) && lnNum(rd.station.wind_kt) !== null && lnNum(rd.station.direction) !== null) d = { kn: Number(rd.station.wind_kt), dir: Math.round(Number(rd.station.direction)), gust: lnNum(rd.station.gust_kt), t: tRd, fonte: 'lettura' };
  // la raffica sta nella lettura singola: si prende se e' dello stesso momento (entro 15 minuti) del punto di serie
  if (d && d.fonte === 'serie' && !isNaN(tRd) && rd.station && Math.abs(tRd - d.t) <= 15 * 60000 && lnNum(rd.station.gust_kt) !== null) d.gust = Number(rd.station.gust_kt);
  if (d) {
    var age = Math.round((nowMs - d.t) / 60000);
    out.dato = { kn: d.kn, dir: d.dir, gust: d.gust, ts: new Date(d.t).toISOString(), eta_min: age, fresco: age <= MN_FRESH_MIN, fonte: d.fonte };
    var m = mnModelAt(models, d.t, MN_MODEL_MAX_GAP_MIN);
    if (m) {
      var om = mnTriplet(m.rec.om), ar = mnTriplet(m.rec.ar);
      out.modello_al_dato = { ora: m.key, distanza_min: m.gap_min, om: om, arome: ar,
        diff_om_kn: om ? Math.round((d.kn - om.kn) * 10) / 10 : null, diff_arome_kn: ar ? Math.round((d.kn - ar.kn) * 10) / 10 : null };
    }
  }
  var keys = models && typeof models === 'object' ? Object.keys(models).sort() : [], nowKey = null;
  for (var i = keys.length - 1; i >= 0; i--) { var kMs = Date.parse(keys[i] + ':00:00Z'); if (!isNaN(kMs) && kMs <= nowMs && (models[keys[i]].om || models[keys[i]].ar)) { nowKey = keys[i]; break; } }
  if (nowKey) {
    var kAge = Math.round((nowMs - Date.parse(nowKey + ':00:00Z')) / 60000);
    if (kAge <= MN_MODEL_NOW_MAX_MIN) {
      var nOm = mnTriplet(models[nowKey].om), nAr = mnTriplet(models[nowKey].ar), use = nAr || nOm;
      if (use) out.modello_adesso = { ora: nowKey, eta_min: kAge, fonte: nAr ? 'arome' : 'om', kn: use.kn, dir: use.dir, gust: use.gust, om: nOm, arome: nAr };
    }
  }
  if (out.dato && out.dato.fresco) out.valore = { tipo: 'vero', kn: out.dato.kn, dir: out.dato.dir, gust: out.dato.gust, eta_min: out.dato.eta_min, nota: 'dato di ' + mnAgeText(out.dato.eta_min) + ' fa' };
  else if (out.modello_adesso) out.valore = { tipo: 'modello', kn: out.modello_adesso.kn, dir: out.modello_adesso.dir, gust: out.modello_adesso.gust, eta_min: out.modello_adesso.eta_min, nota: out.dato ? ('ultimo dato di ' + mnAgeText(out.dato.eta_min) + ' fa: troppo vecchio, si mostra il modello ' + out.modello_adesso.fonte.toUpperCase() + ' delle ' + mnRomeHour(out.modello_adesso.ora)) : ('nessun dato registrato: modello ' + out.modello_adesso.fonte.toUpperCase()) };
  return out;
}
function lnDecide(lmS, wfS, ar, nowMs, o) {
  if (!LN_WF_ENABLED) wfS = null; // vedi il commento su LN_WF_ENABLED
  o = o || {}; var lmMax = o.lmMax || LN_LM_FRESH_MIN, wfMax = o.wfMax || LN_WF_FRESH_MIN, blMax = o.blendMax || LN_WF_BLEND_MAX_MIN, det = {}, lm = null, wf = null;
  if (lmS && lmS.station && lnNum(lmS.station.wind_kt) !== null && lnNum(lmS.station.direction) !== null) {
    var tl = Date.parse(lmS.ts);
    if (!isNaN(tl) && tl > nowMs + 5 * 60000) tl = NaN; // v2.14.79 (punto 24): orario nel futuro = lettura non valida (prima eta' negativa e risultava 'vera')
    if (!isNaN(tl)) { lm = { velocita_kn: Number(lmS.station.wind_kt), direzione: Math.round(Number(lmS.station.direction)), ts: new Date(tl).toISOString(), eta_min: Math.round((nowMs - tl) / 60000) }; det.livornometeo = lm; }
  }
  if (wfS && wfS.station && lnNum(wfS.station.wind_kt) !== null && lnNum(wfS.station.direction) !== null) {
    var cap = Date.parse(wfS.ts), obs = Date.parse(wfS.station.obs_time), tw = (!isNaN(obs) && obs <= nowMs + 5 * 60000) ? obs : cap;
    if (!isNaN(tw)) {
      var kn = Number(wfS.station.wind_kt), dr = Number(wfS.station.direction), fct = lmFactorForDir(dr, kn), est = Math.round(kn * fct * 10) / 10, g = lnNum(wfS.station.gust_kt);
      wf = { grezzo_kn: kn, direzione: Math.round(dr), raffica_grezza_kn: g, osservato_alle: new Date(tw).toISOString(), eta_min: Math.round((nowMs - tw) / 60000), fattore_efficace: fct, stima_kn: est, raffica_stimata_kn: g === null ? null : Math.max(Math.round(g * fct * 10) / 10, est) };
      det.windfinder = wf;
    }
  }
  if (ar) det.arome = ar;
  var pick = null;
  if (lm && lm.eta_min <= lmMax) pick = { fonte: 'livornometeo', tipo: 'vero', velocita_kn: lm.velocita_kn, direzione: lm.direzione, raffica_kn: null, eta_min: lm.eta_min, vecchio: false, motivo: 'lettura di LivornoPorto# di ' + lm.eta_min + ' min fa (limite ' + lmMax + ')' };
  else if (wf && ar && wf.eta_min <= blMax && wf.stima_kn < (o.blendFrom !== undefined ? o.blendFrom : LN_BLEND_FROM_KN)) pick = { fonte: 'windfinder_stima', tipo: 'ricalcolato', velocita_kn: wf.stima_kn, direzione: wf.direzione, raffica_kn: wf.raffica_stimata_kn, eta_min: wf.eta_min, vecchio: false, fattore: wf.fattore_efficace,
           motivo: 'vento debole (stima ' + wf.stima_kn + ' kn, sotto gli ' + (o.blendFrom !== undefined ? o.blendFrom : LN_BLEND_FROM_KN) + '): la media con AROME peggiora (1.89 contro 2.76 kn di errore), si usa la sola stima da Windfinder (campione di ' + wf.eta_min + ' min fa)' };
  else if (wf && ar && wf.eta_min <= blMax) {
    var bSpd = Math.round(((wf.stima_kn + ar.speed) / 2) * 10) / 10, gW = wf.raffica_stimata_kn, gA = ar.gust, bG = (gW !== null && gA !== null) ? (gW + gA) / 2 : (gW !== null ? gW : gA);
    pick = { fonte: 'windfinder_arome', tipo: 'ricalcolato', velocita_kn: bSpd, direzione: wf.direzione, raffica_kn: bG === null ? null : Math.max(Math.round(bG * 10) / 10, bSpd), eta_min: wf.eta_min, vecchio: false, fattore: wf.fattore_efficace,
             componenti: { windfinder_stimato_kn: wf.stima_kn, arome_kn: ar.speed }, motivo: 'media tra la stima da Windfinder (' + wf.stima_kn + ' kn, campione di ' + wf.eta_min + ' min fa, limite ' + blMax + ') e AROME (' + ar.speed + ' kn), vento da ' + (o.blendFrom !== undefined ? o.blendFrom : LN_BLEND_FROM_KN) + ' kn in su' };
  }
  else if (wf && wf.eta_min <= wfMax) pick = { fonte: 'windfinder_stima', tipo: 'ricalcolato', velocita_kn: wf.stima_kn, direzione: wf.direzione, raffica_kn: wf.raffica_stimata_kn, eta_min: wf.eta_min, vecchio: false, fattore: wf.fattore_efficace, motivo: 'campione di Windfinder osservato ' + wf.eta_min + ' min fa (limite ' + wfMax + '), per il fattore ' + wf.fattore_efficace };
  else if (ar) pick = { fonte: 'arome', tipo: 'modello', velocita_kn: ar.speed, direzione: ar.dir, raffica_kn: ar.gust === null ? null : Math.max(ar.gust, ar.speed), eta_min: null, vecchio: false, motivo: 'nessuna lettura vera o campione di Windfinder recenti (LivornoPorto# ' + (lm ? lm.eta_min + ' min' : 'assente') + ', Windfinder ' + (wf ? wf.eta_min + ' min' : 'assente') + '): modello AROME' };
  else if (wf || lm) {
    var useWf = wf && (!lm || wf.eta_min <= lm.eta_min);
    pick = useWf ? { fonte: 'windfinder_stima_vecchia', tipo: 'ricalcolato', velocita_kn: wf.stima_kn, direzione: wf.direzione, raffica_kn: wf.raffica_stimata_kn, eta_min: wf.eta_min, vecchio: true, fattore: wf.fattore_efficace, motivo: 'AROME non disponibile: ultimo campione di Windfinder, di ' + wf.eta_min + ' min fa' }
                 : { fonte: 'livornometeo_vecchia', tipo: 'vero', velocita_kn: lm.velocita_kn, direzione: lm.direzione, raffica_kn: null, eta_min: lm.eta_min, vecchio: true, motivo: 'AROME non disponibile: ultima lettura di LivornoPorto#, di ' + lm.eta_min + ' min fa' };
  }
  var res = { ok: !!pick, ts: new Date(nowMs).toISOString(), soglie: { livornometeo_min: lmMax, windfinder_min: wfMax }, dettagli: det };
  if (pick) { res.valore = pick; } else res.motivo = 'nessun dato disponibile';
  return res;
}
// ===== 2026-11-03: CONTROLLO DI SALUTE (action=health) =====
// Perche': il 9-10/10 le previsioni sono state ferme 19 giorni senza che nessun controllo se ne accorgesse (i costi
// continuavano e i lavori di cron-job.org risultavano "programmati"). Il segnale giusto e' la DATA DELL'ULTIMA
// USCITA: qui si controlla che (1) ogni zona attiva abbia una previsione piu' recente dell'ultimo giro dovuto
// (07:15 e 13:15 ora di Roma, con 90 minuti di tolleranza), (2) le fotografie di zona (ogni 30 minuti) non siano ferme,
// (3) il salvataggio orario dei modelli sulle stazioni manuali giri, (4) il ripiego su Sonnet non scatti troppo.
// Risponde 503 se qualcosa e' rotto (cosi' cron-job.org lo segna come fallito e avvisa), 200 se tutto bene o solo
// avvisi. Funzione pura: il tempo e l'offset di Roma si passano da fuori (collaudata con orari inventati).
// Zone attive che NON hanno previsioni per scelta: il primo controllo (3/11) le ha trovate ferme da sempre. Restano
// elencate nella risposta ("ignorate") ma non fanno scattare l'errore, altrimenti cron-job.org segnerebbe il lavoro
// come fallito ogni 30 minuti per sempre (falso allarme). Se si decide di dar loro previsioni, toglierle da qui.
var HEALTH_IGNORE = {
  vada: 'zona senza previsioni: stazione di riferimento (Vada) giudicata inaffidabile, decisione D1 del 22/10 e 27/10',
  bonifacio: 'zona senza previsioni: stazione di riferimento (Cap Pertusato) esclusa per effetti di costa, decisione D2'
};
var HEALTH_SLOTS = [[7, 15], [13, 15]]; // giri delle previsioni, ora di Roma
var HEALTH_GRACE_MIN = 90;
function healthDueSlotMs(nowMs, romeOffsetMin) {
  // ultimo giro DOVUTO (inizio + tolleranza gia' passati), in ms UTC. L'ora di Roma si ricava dal solo offset.
  var romeNow = new Date(nowMs + romeOffsetMin * 60000), best = null;
  for (var back = 0; back <= 2; back++) {
    var y = romeNow.getUTCFullYear(), m = romeNow.getUTCMonth(), d = romeNow.getUTCDate() - back;
    HEALTH_SLOTS.forEach(function(sl) {
      var ms = Date.UTC(y, m, d, sl[0], sl[1]) - romeOffsetMin * 60000;
      if (ms + HEALTH_GRACE_MIN * 60000 <= nowMs && (best === null || ms > best)) best = ms;
    });
  }
  return best;
}
function buildHealth(inp) {
  var now = inp.nowMs, due = healthDueSlotMs(now, inp.romeOffsetMin), problems = [], out = { checked_at: new Date(now).toISOString() };
  // 1) previsioni per zona
  var overdue = [], missing = [], okN = 0, allZones = inp.zones || [];
  var zones = allZones.filter(function(z) { return !z.ignore; });
  out.ignorate = allZones.filter(function(z) { return z.ignore; }).map(function(z) { return { zona: z.key, motivo: z.ignoreReason || null }; });
  zones.forEach(function(z) {
    if (!z.last || !z.last.ts) { missing.push(z.key); return; }
    var t = new Date(z.last.ts).getTime();
    if (isNaN(t)) { missing.push(z.key); return; }
    if (due !== null && t < due - 5 * 60000) overdue.push({ zona: z.key, ultima: z.last.ts, ore_di_ritardo: Math.round((now - t) / 360000) / 10 });
    else okN++;
  });
  out.previsioni = { zone_attive: zones.length, in_regola: okN, giro_dovuto_utc: due !== null ? new Date(due).toISOString() : null, in_ritardo: overdue, senza_previsioni: missing };
  if (overdue.length) problems.push({ livello: 'fail', area: 'previsioni', messaggio: overdue.length + ' zone senza previsione dopo il giro dovuto: ' + overdue.slice(0, 6).map(function(x) { return x.zona + ' (' + x.ore_di_ritardo + ' h)'; }).join(', ') + (overdue.length > 6 ? ', ...' : '') });
  if (missing.length) problems.push({ livello: 'fail', area: 'previsioni', messaggio: missing.length + ' zone senza nessuna previsione registrata: ' + missing.slice(0, 6).join(', ') });
  // 2) fotografie di zona
  var noSnap = zones.filter(function(z) { return z.snapOk === false; }).map(function(z) { return z.key; });
  out.fotografie = { zone_senza_fotografie_ultime_2_ore: noSnap };
  if (zones.length && noSnap.length >= Math.ceil(zones.length / 2)) problems.push({ livello: 'fail', area: 'fotografie', messaggio: 'fotografie di zona ferme da oltre 2 ore su ' + noSnap.length + ' zone su ' + zones.length });
  else if (noSnap.length) problems.push({ livello: 'warn', area: 'fotografie', messaggio: 'nessuna fotografia nelle ultime 2 ore per: ' + noSnap.join(', ') });
  // 3) salvataggio orario dei modelli sulle stazioni manuali
  var ml = inp.manualModelsLast;
  if (!ml || !ml.ts) { out.modelli_stazioni_manuali = { stato: 'mai eseguito' }; problems.push({ livello: 'warn', area: 'modelli', messaggio: 'il salvataggio orario dei modelli sulle stazioni manuali non risulta mai eseguito' }); }
  else {
    var age = Math.round((now - new Date(ml.ts).getTime()) / 6000) / 10;
    out.modelli_stazioni_manuali = { ultimo_giro: ml.ts, minuti_fa: age, completo: !!ml.ok };
    if (age > 180) problems.push({ livello: 'fail', area: 'modelli', messaggio: 'il salvataggio orario dei modelli e\' fermo da ' + Math.round(age / 6) / 10 + ' ore' });
    else if (!ml.ok) problems.push({ livello: 'warn', area: 'modelli', messaggio: 'ultimo giro dei modelli incompleto (almeno una stazione senza dati)' });
  }
  // 4) ripiego su Sonnet nelle ultime 24 ore
  var recent = zones.filter(function(z) { return z.last && z.last.ts && now - new Date(z.last.ts).getTime() <= 86400000 && z.last.ai_fallback !== undefined; });
  var fb = recent.filter(function(z) { return z.last.ai_fallback === true; }).length;
  out.ai = { previsioni_ultime_24h: recent.length, con_ripiego: fb };
  if (recent.length >= 4 && fb / recent.length >= 0.3) problems.push({ livello: 'warn', area: 'ai', messaggio: 'il ripiego su Sonnet e\' scattato in ' + fb + ' previsioni su ' + recent.length + ' (il modello veloce potrebbe non rispondere come dovrebbe)' });
  // 5) archivio dei record orari (campione di zone): solo AVVISO, mai errore: il recupero dei 14 giorni lo rimette a posto e l'esportazione settimanale (fase B) lo controlla
  if (inp.archivio && inp.archivio.length) {
    var arStale = inp.archivio.filter(function(x) { return x.ore === null || x.ore > 3; });
    out.archivio = { campione: inp.archivio };
    if (arStale.length === inp.archivio.length) problems.push({ livello: 'warn', area: 'archivio', messaggio: 'nessun record orario nelle ultime 3 ore per ' + arStale.map(function(x) { return x.zona; }).join(', ') + ' (scrittura dei record orari ferma o non ancora partita)' });
  }
  out.status = problems.some(function(p) { return p.livello === 'fail'; }) ? 'fail' : (problems.length ? 'warn' : 'ok');
  out.problemi = problems;
  return out;
}

// ===== 2026-11-04: AVVISO SU TELEGRAM quando il controllo di salute trova un errore =====
// Perche': cron-job.org non ha mai mandato un'email di errore a M (nemmeno nelle settimane del fermo di ottobre; provato il 3/11
// con un lavoro verso un indirizzo inesistente: errore registrato, nessuna mail). L'avviso parte quindi dal nostro motore, che sa
// gia' ad ogni controllo se qualcosa e' rotto. Solo sul PASSAGGIO di stato (non un messaggio ogni 30 minuti): errore nuovo, errore
// cambiato (al massimo una volta all'ora), promemoria ogni 6 ore mentre dura, ripristino. Gli avvisi (giallo) NON mandano niente.
// Lo stato precedente sta in Redis (health_alert_state), il registro dei cambi di stato in health_log (ultimi 100). Si valuta solo
// nelle chiamate SENZA soft=1 (il lavoro di cron-job.org) e senza alert=0: le letture di M e dell'app con soft=1 non cambiano niente.
// Variabili in Vercel: ALERT_TELEGRAM_TOKEN e ALERT_TELEGRAM_CHAT (mai nelle risposte ne' nei log).
var HEALTH_REMINDER_HOURS = 6;
function healthAlertDecision(prev, cur, nowMs, reminderHours) {
  var prevStatus = prev && prev.status ? prev.status : 'ok';
  var remMs = (reminderHours || HEALTH_REMINDER_HOURS) * 3600000;
  if (cur.status === 'fail') {
    if (prevStatus !== 'fail') return 'new';
    var la = prev && prev.last_alert ? new Date(prev.last_alert).getTime() : 0;
    var prevAreas = ((prev && prev.areas) || []).slice().sort().join(','), curAreas = (cur.areas || []).slice().sort().join(',');
    if (prevAreas !== curAreas && (!la || nowMs - la >= 3600000)) return 'changed';
    if (!la || nowMs - la >= remMs) return 'reminder';
    return null;
  }
  return prevStatus === 'fail' ? 'resolved' : null;
}
function healthFmtDuration(ms) {
  var m = Math.max(0, Math.round(ms / 60000));
  if (m < 90) return m + ' minuti';
  var h = Math.floor(m / 60), r = m % 60;
  return h + ' h' + (r ? ' ' + r + ' min' : '');
}
function healthAlertText(type, health, prev, nowMs) {
  var rome = new Date(nowMs).toLocaleTimeString('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit' });
  var lines = (health.problemi || []).filter(function(p) { return p.livello === 'fail'; }).slice(0, 5).map(function(p) { return '• ' + p.area + ': ' + p.messaggio; });
  var link = '\nDettaglio: https://nautilus-red.vercel.app/api/engine?action=health&detail=1&soft=1';
  var since = prev && prev.since ? healthFmtDuration(nowMs - new Date(prev.since).getTime()) : null;
  if (type === 'new') return '🔴 NAUTILUS: problema\n' + lines.join('\n') + '\nOra: ' + rome + ' (Roma)' + link;
  if (type === 'changed') return '🟠 NAUTILUS: il problema e\' cambiato\n' + lines.join('\n') + '\nOra: ' + rome + ' (Roma)' + link;
  if (type === 'reminder') return '🔴 NAUTILUS: il problema continua' + (since ? ' da ' + since : '') + '\n' + lines.join('\n') + '\nOra: ' + rome + ' (Roma)' + link;
  if (type === 'resolved') return '🟢 NAUTILUS: tutto a posto' + (since ? '\nIl problema e\' durato ' + since + '.' : '') + '\nOra: ' + rome + ' (Roma)';
  return '';
}
function healthLogAppend(log, entry, cap) {
  var a = Array.isArray(log) ? log.slice() : [];
  a.unshift(entry);
  return a.slice(0, cap || 100);
}
async function sendTelegramAlert(text) {
  var token = process.env.ALERT_TELEGRAM_TOKEN || '', chat = process.env.ALERT_TELEGRAM_CHAT || '';
  if (!token || !chat) return { sent: false, configured: false };
  var clean = function(s) { return String(s || '').split(token).join('***'); };
  try {
    var ctl = new AbortController(), tm = setTimeout(function() { ctl.abort(); }, 5000);
    var r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: text, disable_web_page_preview: true }), signal: ctl.signal });
    clearTimeout(tm);
    var j = null; try { j = await r.json(); } catch (eJ) {}
    if (r.ok && j && j.ok) return { sent: true, configured: true };
    return { sent: false, configured: true, error: clean('Telegram HTTP ' + r.status + (j && j.description ? ': ' + j.description : '')) };
  } catch (e) {
    return { sent: false, configured: true, error: e && e.name === 'AbortError' ? 'timeout (5 s)' : clean(e && e.message) };
  }
}

// ===== PREVISIONE "OMBRA" (v2.14.73, 11/12/2026) =====
// Correzione statistica per zona e orizzonte: nuovo = a + b * (stima grezza dell'AI) + c * (vento di adesso). SOLO SALVATA accanto alla previsione (campo forecast_hN_new), mai mostrata:
// forecast_hN resta quello di prima. Serve a confrontare sul campo per 2-3 settimane prima di cambiare quello che vedono pagine e bot (D73).
// Origine dei numeri: archivio delle previsioni (22136 confronti, 22 zone, 28/7-30/11/2026, Livorno ESCLUSA: il suo 'misurato' fino al 5/11 era Windfinder e dopo non e' una misura).
// Retta ridotta verso b=1, c=0 (peso 20 campioni). Prova 'solo passato' dal 1/10, errore medio in nodi a +1/+3/+6/+9/+12 h: AI grezza 2.62/3.12/3.15/3.07/3.00, nostra attuale 2.45/2.95/3.03/2.97/2.90,
// nuova 1.85/2.35/2.63/2.59/2.54. Formato: zona -> hN -> [a, b, c, campioni]. Da ricalcolare ogni mese con l'archivio (script in analisi/coef.py): i valori cambiano con la stagione.
// 'grezza' e' forecast_hN_raw (valore estratto dall'AI PRIMA della correzione di bias; se il bias non e' applicato e' forecast_hN), non il modello Open-Meteo.
var SHADOW_COEF = {"alberese":{"h1":[-1.424,0.878,0.177,48],"h3":[0.913,0.537,0.355,48],"h6":[-1.048,0.931,0.342,47],"h9":[-0.019,1.141,0.064,47],"h12":[-0.213,1.131,0.043,46]},"barcaggio":{"h1":[0.887,0.563,-0.01,45],"h3":[-0.407,0.506,0.258,48],"h6":[0.91,0.328,0.281,47],"h9":[0.011,0.358,0.291,47],"h12":[0.1,0.349,0.239,46]},"bocca_arno":{"h1":[-0.112,0.347,0.685,212],"h3":[1.437,0.605,0.244,213],"h6":[0.958,0.658,0.204,213],"h9":[0.61,0.714,0.175,213],"h12":[-0.316,0.889,0.123,211]},"canale_piombino":{"h1":[-0.208,0.11,0.883,211],"h3":[-0.01,0.168,0.553,212],"h6":[-0.368,0.298,0.398,211],"h9":[-0.673,0.344,0.398,212],"h12":[-1.029,0.428,0.402,210]},"capalbio":{"h1":[-0.184,0.314,0.712,249],"h3":[1.448,0.337,0.564,249],"h6":[2.735,0.516,0.156,248],"h9":[1.033,0.96,-0.025,248],"h12":[1.641,0.734,-0.029,227]},"capraia":{"h1":[0.527,0.115,0.285,213],"h3":[0.788,0.181,0.192,214],"h6":[0.575,0.233,0.14,212],"h9":[0.762,0.216,0.144,213],"h12":[0.61,0.249,0.129,211]},"casotto_gr":{"h1":[0.874,0.483,0.434,248],"h3":[1.388,0.487,0.424,248],"h6":[1.644,0.573,0.265,247],"h9":[2.367,0.851,-0.104,247],"h12":[2.943,0.69,-0.102,246]},"elba_nord":{"h1":[0.594,0.263,0.544,212],"h3":[2.011,0.256,0.264,213],"h6":[2.715,0.389,-0.059,212],"h9":[2.477,0.363,-0.027,212],"h12":[1.638,0.419,0.063,211]},"elba_sud":{"h1":[1.45,0.336,0.174,212],"h3":[2.362,0.199,0.171,213],"h6":[2.381,0.329,0.05,212],"h9":[2.421,0.29,0.03,212],"h12":[1.553,0.299,0.122,211]},"follonica":{"h1":[0.199,0.466,0.502,222],"h3":[1.567,0.231,0.451,223],"h6":[2.711,0.415,-0.043,222],"h9":[2.574,0.566,-0.171,223],"h12":[1.844,0.413,-0.018,209]},"forte_marmi":{"h1":[0.122,0.421,0.591,250],"h3":[-0.771,0.706,0.376,250],"h6":[2.876,0.304,0.262,249],"h9":[2.068,0.627,0.095,249],"h12":[3.173,0.375,0.09,248]},"giglio":{"h1":[1.349,0.227,0.631,212],"h3":[2.736,0.555,0.137,212],"h6":[2.555,0.666,0.031,211],"h9":[1.981,0.643,0.097,211],"h12":[1.797,0.636,0.093,210]},"giglio_castello":{"h1":[3.3,0.379,-0.033,157],"h3":[2.904,0.339,0.037,157],"h6":[3.481,0.281,0.058,156],"h9":[3.568,0.223,0.114,156],"h12":[3.858,0.215,0.097,155]},"gorgona":{"h1":[-0.104,0.376,0.656,250],"h3":[0.902,0.649,0.302,250],"h6":[2.472,0.739,0.099,249],"h9":[1.847,0.717,0.155,249],"h12":[3.136,0.612,0.136,247]},"lido_camaiore":{"h1":[1.218,0.629,0.007,154],"h3":[1.466,0.517,0.139,156],"h6":[2.462,0.357,-0.014,155],"h9":[1.741,0.436,0.004,155],"h12":[0.987,0.29,0.107,153]},"montecristo":{"h1":[1.534,0.259,0.538,249],"h3":[1.467,0.473,0.372,249],"h6":[2.019,0.519,0.263,248],"h9":[1.924,0.571,0.197,248],"h12":[2.869,0.603,0.007,247]},"orbetello":{"h1":[0.082,0.588,0.347,250],"h3":[0.065,0.662,0.328,250],"h6":[0.229,0.888,0.161,249],"h9":[-0.915,1.081,0.136,249],"h12":[-0.33,1.146,-0.011,248]},"punta_ala":{"h1":[1.055,0.675,0.01,185],"h3":[2.213,0.212,0.238,188],"h6":[2.629,0.356,0.021,187],"h9":[2.358,0.513,-0.129,189],"h12":[1.537,0.343,0.03,181]},"quercianella":{"h1":[0.689,0.906,0.155,154],"h3":[1.0,0.629,0.392,153],"h6":[0.739,0.723,0.227,152],"h9":[0.587,0.707,0.34,152],"h12":[0.151,0.654,0.447,152]},"svincenzo":{"h1":[-0.285,0.4,0.632,249],"h3":[1.135,0.419,0.423,249],"h6":[1.796,0.576,0.289,248],"h9":[1.414,0.776,0.032,248],"h12":[1.05,0.895,0.004,247]},"venturina":{"h1":[0.542,0.386,0.571,246],"h3":[0.812,0.401,0.536,246],"h6":[1.965,0.686,0.194,245],"h9":[0.637,1.072,-0.082,247],"h12":[3.742,0.926,-0.277,234]},"viareggio":{"h1":[1.804,0.167,0.446,214],"h3":[1.579,0.851,-0.08,215],"h6":[2.728,0.549,0.0,214],"h9":[4.4,0.275,-0.007,214],"h12":[5.099,0.183,-0.096,213]}};
function shadowCompute(zoneKey, rec) { // ritorna { hN: valore } o null; non tocca rec
  var t = SHADOW_COEF[zoneKey]; if (!t || rec.current_wind === null || rec.current_wind === undefined || isNaN(Number(rec.current_wind))) return null;
  var out = {}, any = false;
  ['h1', 'h3', 'h6', 'h9', 'h12'].forEach(function(h) {
    var c = t[h]; if (!c) return;
    var raw = (rec['forecast_' + h + '_raw'] !== undefined && rec['forecast_' + h + '_raw'] !== null) ? rec['forecast_' + h + '_raw'] : rec['forecast_' + h];
    if (raw === null || raw === undefined || isNaN(Number(raw))) return;
    out[h] = Math.max(0, Math.round((c[0] + c[1] * Number(raw) + c[2] * Number(rec.current_wind)) * 10) / 10); any = true;
  });
  return any ? out : null;
}
// ===== fine previsione ombra =====
// ===== BOT TELEGRAM DEL VENTO (v2.14.64) =====
// Risponde a chi scrive il nome di una zona (o di un gruppo di zone) con vento, temperatura, pressione (con le variazioni) e la previsione a +3 e +6 ore.
// Variabili in Vercel: WIND_TELEGRAM_TOKEN (il bot creato con @BotFather). Il chat di M e' ALERT_TELEGRAM_CHAT (gia' presente); gli altri entrano solo con /ok <id> di M
// (elenco in Redis: windbot:allow). Il webhook e' protetto da un segreto derivato da CRON_SECRET (mai scritto nelle risposte). Il token non compare mai nei log.
// Motivo del file unico: nessuna dipendenza nuova, stessa lettura Redis dei record orari (zh:<zona>:<mese>) che usano gia' le altre pagine.
var WB_GROUPS = {
  a:      { name: 'Zona A · Versilia - Livorno',            zones: ['viareggio', 'bocca_arno', 'livorno'] },
  b:      { name: 'Zona B · Livorno - San Vincenzo',        zones: ['livorno', 'svincenzo', 'canale_piombino'] },
  c:      { name: 'Zona C · Piombino - Punta Ala',          zones: ['canale_piombino', 'follonica', 'punta_ala'] },
  d:      { name: 'Zona D · Maremma - Argentario',          zones: ['alberese', 'orbetello', 'capalbio'] },
  elba:   { name: 'Elba',                                   zones: ['elba_nord', 'elba_sud'] },
  capraia:{ name: 'Capraia',                                zones: ['capraia'] },
  giglio: { name: 'Giglio',                                 zones: ['giglio'] },
  nord:   { name: 'La Spezia · Corsica · Sardegna',         zones: ['la_spezia', 'barcaggio', 'bonifacio'] }
};
var WB_ALIASES = { 'zona a': 'a', 'zona b': 'b', 'zona c': 'c', 'zona d': 'd', 'a': 'a', 'b': 'b', 'c': 'c', 'd': 'd', 'elba': 'elba', 'capraia': 'capraia', 'giglio': 'giglio',
  'e': 'elba', 'g': 'giglio', 'n': 'nord', 'cap': 'capraia', 'spezia': 'nord', 'la spezia': 'nord', 'corsica': 'nord', 'sardegna': 'nord', 'nord': 'nord' };
function wbCompass(deg) {
  if (deg === null || deg === undefined || isNaN(deg)) return '';
  var n = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return n[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}
function wbSquare(kn) { // quadratino colorato dalla forza del vento
  if (kn === null || kn === undefined) return '⬜';
  if (kn < 7) return '🟦'; if (kn < 12) return '🟩'; if (kn < 18) return '🟨'; if (kn < 25) return '🟧'; if (kn < 34) return '🟥'; return '🟪';
}
function wbSpark(vals) { // minigrafico della pressione sulle ultime ore (i vuoti restano spazi)
  // 2026-12-04 (v2.14.70): scala MINIMA di 4 hPa, centrata sui dati. Prima la scala si adattava anche a 1 hPa e una pressione ferma a 1033 con oscillazioni di un ettopascal
  // (valori orari interi) veniva disegnata a tutta altezza (██▁▁▁▁█████▁▁), come uno sbalzo. Da 4 hPa di escursione in su il disegno e' identico a prima.
  var ok = vals.filter(function(v) { return v !== null && v !== undefined; });
  if (ok.length < 2) return '';
  var lo = Math.min.apply(null, ok), hi = Math.max.apply(null, ok), ch = '▁▂▃▄▅▆▇█', span = Math.max(hi - lo, 4), base = (hi + lo) / 2 - span / 2;
  return vals.map(function(v) { return (v === null || v === undefined) ? ' ' : ch[Math.max(0, Math.min(7, Math.round((v - base) / span * 7)))]; }).join('');
}
function wbDelta(cur, old, dec) {
  if (cur === null || old === null || cur === undefined || old === undefined) return null;
  var d = Math.round((cur - old) * Math.pow(10, dec)) / Math.pow(10, dec);
  return d;
}
function wbFmtDelta(d, unit, flatBelow) {
  if (d === null) return '–';
  var arrow = Math.abs(d) < flatBelow ? '→' : (d > 0 ? '↗' : '↘');
  return arrow + ' ' + (d > 0 ? '+' : '') + String(d).replace('.', ',') + unit;
}
function wbRome(d, withMin) { // data e ora di Roma, per esempio "03/12 12:00"
  try { var p = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d), g = {}; p.forEach(function(x) { g[x.type] = x.value; });
    return g.day + '/' + g.month + ' ' + g.hour + ':' + (withMin ? g.minute : '00'); } catch (e) { return d.toISOString().slice(5, 16).replace('T', ' '); }
}
function f0(v) { return String(Math.round(v)); }
function wbEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
// ultimi n record orari della zona (dal piu' vecchio al piu' recente); i mesi attraversati si leggono con una HMGET ciascuno
async function wbRecent(zone, n, restUrl, restToken) {
  var now = new Date(), hours = [];
  for (var i = n - 1; i >= 0; i--) hours.push(new Date(now.getTime() - i * 3600000));
  var byKey = {};
  hours.forEach(function(d) { var k = zhKey(zone, d); (byKey[k] = byKey[k] || []).push(zhField(d)); });
  var got = {};
  await Promise.all(Object.keys(byKey).map(async function(k) {
    var raw = await kvCmd(['HMGET', k].concat(byKey[k]), restUrl, restToken);
    byKey[k].forEach(function(f, idx) { var v = Array.isArray(raw) ? raw[idx] : null, arr = null; try { arr = (v === null || v === undefined) ? null : (typeof v === 'string' ? JSON.parse(v) : v); } catch (e) {} got[k + '|' + f] = Array.isArray(arr) ? zhDecode(arr) : null; });
  }));
  return hours.map(function(d) { return got[zhKey(zone, d) + '|' + zhField(d)] || null; });
}
function wbForecast(item, h) { // previsione a +h ore dal testo salvato ("H+3: 17 kn da SO"); null se non c'e'
  if (!item) return null;
  var kn = item['forecast_h' + h], txt = String(item.prediction_text || '');
  var m = txt.match(new RegExp('H\\+?' + h + '[^0-9(]*(?:[0-9]+(?:[.,][0-9]+)?\\s*[-\\u2013]\\s*)?([0-9]+(?:[.,][0-9]+)?)\\s*kn[^\\n]*?da\\s+([NSEO]{1,3})', 'i'));
  var dir = m ? m[2].toUpperCase() : '';
  if ((kn === null || kn === undefined) && m) kn = parseFloat(m[1].replace(',', '.'));
  if (kn === null || kn === undefined || isNaN(kn)) return null;
  return { kn: Math.round(kn), dir: dir };
}
async function wbZoneBlock(zoneKey, restUrl, restToken, out) { // out (facoltativo): oggetto che si riempie con i valori in forma strutturata, per la scheda grafica (action=scheda)
  var z = ZONES[zoneKey]; if (!z) return null;
  var rr = await Promise.all([wbRecent(zoneKey, 13, restUrl, restToken), kvGet('predict_history:' + zoneKey, restUrl, restToken), z.bias_station ? kvGet('bias_samples:' + z.bias_station, restUrl, restToken) : null, zoneKey === 'livorno' ? kvGet('bias_samples:livornometeo_porto', restUrl, restToken) : null]);
  var recs = rr[0], ph = Array.isArray(rr[1]) ? rr[1].slice().sort(function(a, b) { return new Date(b.generated_at) - new Date(a.generated_at); })[0] : null;
  var last = null, lastIdx = -1;
  for (var i = recs.length - 1; i >= 0; i--) { if (recs[i] && (recs[i].wind_obs !== null || recs[i].wind_om !== null)) { last = recs[i]; lastIdx = i; break; } }
  if (!last) return '<b>' + wbEsc(z.name) + '</b>\nnessun dato recente';
  var ageH = recs.length - 1 - lastIdx;
  var obs = last.wind_obs !== null, wind = obs ? last.wind_obs : last.wind_om, dir = obs ? last.dir_obs : last.dir_om, gust = obs ? last.gust_obs : last.gust_om;
  // 2026-12-03 (v2.14.67): il record orario e' uno per ora (scritto ogni 30 minuti, ma con l'ora in chiave), quindi mostrava sempre "le 15:00", "le 16:00" anche con lettura di 10 minuti fa.
  // Se la stazione della zona ha un campione piu' recente di quello dell'ora, per il VENTO si usa il campione e si scrive la sua ora vera (obs_time, altrimenti l'ora di cattura).
  // Temperatura e pressione restano quelle dell'ora (il campione non le porta) e la riga dell'ora lo dice.
  var wbSmp = Array.isArray(rr[2]) ? rr[2][0] : null, wbWindMs = null;
  // 2026-12-04 (v2.14.68, rivisto v2.14.69): Livorno ha il suo valore unico (come livorno_now, Windfinder spento: vedi LN_WF_ENABLED). Nel bot, senza chiamate esterne:
  // 1) lettura di LivornoPorto# con meno di 30 minuti -> quella, con la sua ora; 2) altrimenti AROME dalla cache che tengono calda le pagine (ln_arome, ultimi 30 minuti), scritto
  // "modello AROME", con sotto l'ultima lettura vera e la sua ora; 3) altrimenti l'ultima lettura di LivornoPorto# con la sua eta' (fino a 6 ore); 4) altrimenti il record orario.
  var wbLnTag = '', wbLnExtra = '';
  if (zoneKey === 'livorno') {
    var wbNowMs = Date.now(), wbLmS = Array.isArray(rr[3]) ? rr[3][0] : null, wbLmT = (wbLmS && wbLmS.station) ? Date.parse(wbLmS.ts) : NaN;
    var wbLmOk = !isNaN(wbLmT) && wbLmS.station.wind_kt !== null && wbLmS.station.wind_kt !== undefined && !isNaN(Number(wbLmS.station.wind_kt)) && wbLmS.station.direction !== null && wbLmS.station.direction !== undefined;
    var wbLmAge = wbLmOk ? Math.round((wbNowMs - wbLmT) / 60000) : null;
    var wbLmTxt = wbLmOk ? ' (LivornoPorto#: ' + f0(Number(wbLmS.station.wind_kt)) + ' kn da ' + wbCompass(Number(wbLmS.station.direction)) + ' alle ' + wbRome(new Date(wbLmT), true).slice(6) + ', ' + (wbLmAge < 120 ? wbLmAge + ' min' : Math.round(wbLmAge / 60) + ' ore') + ' fa)' : '';
    var wbArC = await kvGet('ln_arome', restUrl, restToken), wbAr = (wbArC && wbArC.v && (wbNowMs - Date.parse(wbArC.ts)) < 30 * 60000) ? wbArC.v : null;
    if (wbLmOk && wbLmAge <= LN_LM_FRESH_MIN) {
      wind = Number(wbLmS.station.wind_kt); dir = Number(wbLmS.station.direction); gust = null; wbWindMs = wbLmT; obs = true; wbLnTag = ' (LivornoPorto#)'; wbSmp = null;
    } else if (wbAr && wbAr.speed !== null && wbAr.speed !== undefined) {
      wind = Number(wbAr.speed); dir = (wbAr.dir !== null && wbAr.dir !== undefined) ? Number(wbAr.dir) : dir; gust = (wbAr.gust !== null && wbAr.gust !== undefined) ? Number(wbAr.gust) : null;
      wbWindMs = Date.parse(wbArC.ts); obs = true; wbLnTag = ' (modello AROME, nessuna lettura recente)'; wbLnExtra = wbLmTxt; wbSmp = null;
    } else if (wbLmOk && wbLmAge <= 360) {
      wind = Number(wbLmS.station.wind_kt); dir = Number(wbLmS.station.direction); gust = null; wbWindMs = wbLmT; obs = true; wbLnTag = ' (LivornoPorto#, ' + (wbLmAge < 120 ? wbLmAge + ' min' : Math.round(wbLmAge / 60) + ' ore') + ' fa)'; wbSmp = null;
    } else { wbSmp = null; } // Windfinder non si usa piu' (v2.14.69): nel record orario resta comunque il dato dell'ora
  }
  if (!wbWindMs && wbSmp && wbSmp.station && wbSmp.station.wind_kt !== null && wbSmp.station.wind_kt !== undefined && !isNaN(Number(wbSmp.station.wind_kt))) {
    var wbTs = Date.parse(wbSmp.ts), wbObs = Date.parse(wbSmp.station.obs_time), wbNow = Date.now();
    var wbT = (!isNaN(wbObs) && wbObs <= wbNow + 5 * 60000) ? wbObs : wbTs;
    var wbHourMs = wbNow - (recs.length - 1 - lastIdx) * 3600000; wbHourMs = wbHourMs - (wbHourMs % 3600000);
    if (!isNaN(wbT) && wbT >= wbHourMs && wbNow - wbT < 3 * 3600000 && wbSmp.station.direction !== null && wbSmp.station.direction !== undefined) {
      wind = Number(wbSmp.station.wind_kt); dir = Number(wbSmp.station.direction); gust = (wbSmp.station.gust_kt !== null && wbSmp.station.gust_kt !== undefined) ? Number(wbSmp.station.gust_kt) : gust; wbWindMs = wbT; obs = true;
    }
  }
  var temp = last.t_real !== null ? last.t_real : last.t_om;
  var pr = function(r) { return r ? (r.p_obs !== null ? r.p_obs : r.p_om) : null; };
  var pNow = pr(last), p1 = (lastIdx >= 1) ? pr(recs[lastIdx - 1]) : null, p3 = (lastIdx >= 3) ? pr(recs[lastIdx - 3]) : null;
  var w1 = (lastIdx >= 1 && recs[lastIdx - 1]) ? (recs[lastIdx - 1].wind_obs !== null ? recs[lastIdx - 1].wind_obs : recs[lastIdx - 1].wind_om) : null;
  var w3 = (lastIdx >= 3 && recs[lastIdx - 3]) ? (recs[lastIdx - 3].wind_obs !== null ? recs[lastIdx - 3].wind_obs : recs[lastIdx - 3].wind_om) : null;
  var t1 = (lastIdx >= 1 && recs[lastIdx - 1]) ? (recs[lastIdx - 1].t_real !== null ? recs[lastIdx - 1].t_real : recs[lastIdx - 1].t_om) : null;
  var t3 = (lastIdx >= 3 && recs[lastIdx - 3]) ? (recs[lastIdx - 3].t_real !== null ? recs[lastIdx - 3].t_real : recs[lastIdx - 3].t_om) : null;
  // v2.14.79 (punto 23 del controllo): a Livorno il vento mostrato puo' venire da LivornoPorto# o da AROME, mentre le ore precedenti sono quelle del record orario (altra fonte):
  // la differenza sarebbe tra fonti diverse. Se il vento e' stato sostituito, nessuna variazione (trattino) invece di un numero falso.
  if (zoneKey === 'livorno' && wbLnTag) { w1 = null; w3 = null; }
  var f = function(v, d) { return (v === null || v === undefined) ? '–' : String(Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).replace('.', ','); };
  var L = [];
  L.push('<b>' + wbEsc(z.name) + '</b>' + (ageH > 1 ? '  <i>(dato di ' + ageH + ' ore fa)</i>' : ''));
  var wbHrD = new Date(Date.now() - (recs.length - 1 - lastIdx) * 3600000);
  L.push(wbWindMs ? '🕐 ' + wbRome(wbHrD, false).slice(0, 5) + ' · vento delle ' + wbRome(new Date(wbWindMs), true).slice(6) + wbLnTag + ' · temperatura e pressione delle ' + wbRome(wbHrD, false).slice(6)
                  : '🕐 ' + wbRome(wbHrD, false).slice(0, 5) + ' · dato delle ' + wbRome(wbHrD, false).slice(6));
  L.push(wbSquare(wind) + ' <b>Vento ' + f(wind, 0) + ' kn</b>' + (dir !== null && dir !== undefined ? ' da ' + wbCompass(dir) : '') + (gust ? ' · raffiche ' + f(gust, 0) : ''));
  if (wbLnExtra) L.push('      <i>' + wbLnExtra.trim().replace(/^\(|\)$/g, '') + '</i>');
  L.push('      nell’ultima ora ' + wbFmtDelta(wbDelta(wind, w1, 0), ' kn', 1) + ' · nelle 3 ore ' + wbFmtDelta(wbDelta(wind, w3, 0), ' kn', 2));
  L.push('🌡 <b>Temperatura ' + f(temp, 1) + ' °C</b>');
  L.push('      nell’ultima ora ' + wbFmtDelta(wbDelta(temp, t1, 1), ' °', 0.3) + ' · nelle 3 ore ' + wbFmtDelta(wbDelta(temp, t3, 1), ' °', 0.5));
  L.push('🧭 <b>Pressione ' + f(pNow, 0) + ' hPa</b>');
  L.push('      nell’ultima ora ' + wbFmtDelta(wbDelta(pNow, p1, 1), ' hPa', 0.3) + ' · nelle 3 ore ' + wbFmtDelta(wbDelta(pNow, p3, 1), ' hPa', 1));
  var sp = wbSpark(recs.map(pr)); if (sp) L.push('      12 ore: <code>' + sp + '</code>');
  var f3 = wbForecast(ph, 3), f6 = wbForecast(ph, 6);
  if (f3 || f6) {
    // 2026-12-04 (v2.14.72): prima 'tra 3 ore' / 'tra 6 ore', ma +3 e +6 contano dall'ora dell'uscita (es. uscita delle 13:15 -> 16:00 e 19:00), non da quando si guarda il messaggio:
    // alle 15:40 'tra 3 ore' faceva pensare alle 18:40 invece delle 16:00. Ora si scrive l'ora vera.
    var wbGenH0 = (ph && ph.generated_at && !isNaN(Date.parse(ph.generated_at))) ? Date.parse(ph.generated_at) - (Date.parse(ph.generated_at) % 3600000) : null;
    var one = function(x) { return x ? wbSquare(x.kn) + ' ' + x.kn + ' kn' + (x.dir ? ' da ' + x.dir : '') : '–'; };
    L.push('🔮 <b>Previsione' + (ph && ph.generated_at ? ' delle ' + wbRome(new Date(ph.generated_at), true) : '') + '</b>' + '\n      ' + (wbGenH0 !== null ? 'alle ' + wbRome(new Date(wbGenH0 + 3 * 3600000), false).slice(6) : 'tra 3 ore') + ' ' + one(f3) + ' · ' + (wbGenH0 !== null ? 'alle ' + wbRome(new Date(wbGenH0 + 6 * 3600000), false).slice(6) : 'tra 6 ore') + ' ' + one(f6));
  }
  if (out) {
    out.zona = zoneKey; out.nome = z.name; out.lat = z.lat; out.lon = z.lon;
    out.vento = { kn: wind, dir: dir, raffica: gust, ora: wbWindMs ? new Date(wbWindMs).toISOString() : null, fonte: wbLnTag.replace(/^ \(|\)$/g, '') || (obs ? 'stazione' : 'modello'), nota: wbLnExtra ? wbLnExtra.trim().replace(/^\(|\)$/g, '') : null,
      var_1h: wbDelta(wind, w1, 0), var_3h: wbDelta(wind, w3, 0) };
    out.temperatura = { c: temp, var_1h: wbDelta(temp, t1, 1), var_3h: wbDelta(temp, t3, 1) };
    out.pressione = { hpa: pNow, var_1h: wbDelta(pNow, p1, 1), var_3h: wbDelta(pNow, p3, 1) };
    out.ora_record = new Date(Date.now() - (recs.length - 1 - lastIdx) * 3600000).toISOString().slice(0, 13) + ':00:00Z';
    // 2026-12-04 (v2.14.72): gli orizzonti +1/+3/+6/+9/+12 contano dall'ora dell'USCITA della previsione (arrotondata all'ora), non da adesso: 'ore' dice a che ora vale ciascuno
    // (stessa regola di ourValueForOffset in previsioni.html). Servono a scheda.html per mettere i punti nostri sulla stessa riga oraria del modello.
    var wbGenH = (ph && ph.generated_at && !isNaN(Date.parse(ph.generated_at))) ? Date.parse(ph.generated_at) - (Date.parse(ph.generated_at) % 3600000) : null, wbOre = {};
    if (wbGenH !== null) [1, 3, 6, 9, 12].forEach(function(hh) { wbOre['h' + hh] = new Date(wbGenH + hh * 3600000).toISOString().slice(0, 13) + ':00:00Z'; });
    out.previsione = { fatta: ph && ph.generated_at ? ph.generated_at : null, h1: wbForecast(ph, 1), h3: f3, h6: f6, h9: wbForecast(ph, 9), h12: wbForecast(ph, 12), ore: wbOre };
  }
  L.push('📈 <a href="https://nautilus-red.vercel.app/scheda.html?zona=' + zoneKey + '">Scheda grafica</a>');
  return L.join('\n');
}
async function wbSendMessage(chatId, html) {
  var token = process.env.WIND_TELEGRAM_TOKEN || '';
  if (!token || !chatId) return false;
  try {
    var ctl = new AbortController(), tm = setTimeout(function() { ctl.abort(); }, 6000);
    var r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, text: html.slice(0, 4000), parse_mode: 'HTML', disable_web_page_preview: true }), signal: ctl.signal });
    clearTimeout(tm); return r.ok;
  } catch (e) { return false; }
}
function wbWebhookSecret() { // segreto del webhook derivato da CRON_SECRET: niente variabile in piu', mai scritto in chiaro
  var cs = process.env.CRON_SECRET || ''; if (!cs) return '';
  return require('crypto').createHmac('sha256', cs).update('windbot').digest('hex').slice(0, 48);
}
// 2026-12-11 (v2.14.74): inviti con codice per far entrare poche persone senza che M debba confermare ogni richiesta. Tetto di 3 persone abilitate (M escluso): contano anche gli inviti
// ancora da usare, cosi' non si superano mai 3 accessi. Gli inviti NON scadono (M li vuole per provare i dati sul posto): si usano una volta sola e si annullano con 'annulla <codice>'.
var WB_MAX_PERSONE = 3;
async function wbBotName(restUrl, restToken) { // nome utente del bot (per il link t.me), letto da Telegram una volta e tenuto in Redis
  var n = await kvGet('windbot:username', restUrl, restToken); if (typeof n === 'string' && n) return n;
  var token = process.env.WIND_TELEGRAM_TOKEN || ''; if (!token) return null;
  try { var ctl = new AbortController(), tm = setTimeout(function() { ctl.abort(); }, 5000);
    var r = await fetch('https://api.telegram.org/bot' + token + '/getMe', { signal: ctl.signal }); clearTimeout(tm);
    var j = await r.json(); var u = j && j.ok && j.result && j.result.username; if (u) { await kvSet('windbot:username', u, 86400 * 3650, restUrl, restToken); return u; }
  } catch (e) {}
  return null;
}
function wbHelp() {
  return '<b>Nautilus · vento</b>\nScrivimi una zona e ti rispondo con vento, temperatura, pressione e previsione.\n\n' +
    Object.keys(WB_GROUPS).map(function(k) { return '• <b>' + wbEsc(k.length === 1 ? 'zona ' + k : k) + '</b> – ' + wbEsc(WB_GROUPS[k].name); }).join('\n') +
    '\n\nPuoi anche scrivere il nome di una zona sola (per esempio <i>livorno</i>, <i>giglio</i>).';
}
// gestisce un messaggio; chatId/nome vengono da Telegram. Ritorna sempre senza errori (il webhook risponde comunque 200)
async function wbHandleUpdate(upd, restUrl, restToken) {
  var msg = upd && (upd.message || upd.edited_message); if (!msg || !msg.chat || typeof msg.text !== 'string') return;
  if (msg.chat.type && msg.chat.type !== 'private') return; // v2.14.76: solo chat private (un invito usato in un gruppo abilitava tutto il gruppo)
  var chatId = String(msg.chat.id), text = msg.text.trim().toLowerCase().replace(/^\//, '').replace(/@\w+$/, '').replace(/\s+/g, ' ');
  var owner = String(process.env.ALERT_TELEGRAM_CHAT || '');
  var allow = await kvGet('windbot:allow', restUrl, restToken); allow = Array.isArray(allow) ? allow.map(String) : [];
  var isOwner = !!owner && chatId === owner, isAllowed = isOwner || allow.indexOf(chatId) >= 0;
  var who = ((msg.from && (msg.from.first_name || '')) + ' ' + ((msg.from && msg.from.username) ? '@' + msg.from.username : '')).trim();
  if (isOwner && /^ok \d+$/.test(text)) { var nid = text.split(' ')[1]; if (allow.indexOf(nid) < 0 && allow.length >= WB_MAX_PERSONE) { await wbSendMessage(chatId, 'Tetto di ' + WB_MAX_PERSONE + ' persone raggiunto: prima togline una con revoca.'); return; } if (allow.indexOf(nid) < 0) allow.push(nid); await kvSet('windbot:allow', allow, 86400 * 3650, restUrl, restToken); await wbSendMessage(chatId, 'Abilitato ' + nid); await wbSendMessage(nid, 'Sei abilitato.\n\n' + wbHelp()); return; }
  if (isOwner && /^revoca -?\d+$/.test(text)) { var rid = text.split(' ')[1]; allow = allow.filter(function(x) { return x !== rid; }); await kvSet('windbot:allow', allow, 86400 * 3650, restUrl, restToken); await wbSendMessage(chatId, 'Revocato ' + rid); return; }
  var inv = await kvGet('windbot:invites', restUrl, restToken); inv = Array.isArray(inv) ? inv.map(String) : [];
  if (isOwner && text === 'invito') {
    if (allow.length + inv.length >= WB_MAX_PERSONE) { await wbSendMessage(chatId, 'Tetto di ' + WB_MAX_PERSONE + ' persone raggiunto (abilitate ' + allow.length + ', inviti da usare ' + inv.length + '). Con revoca o annulla ne liberi uno.'); return; }
    var code = require('crypto').randomBytes(5).toString('hex'); inv.push(code); await kvSet('windbot:invites', inv, 86400 * 3650, restUrl, restToken);
    var bn = await wbBotName(restUrl, restToken);
    await wbSendMessage(chatId, 'Invito (una persona, senza scadenza):\n' + (bn ? 'https://t.me/' + bn + '?start=' + code : 'codice: ' + code + ' (la persona scrive: /start ' + code + ')') + '\n\nPer annullarlo: annulla ' + code);
    return;
  }
  if (isOwner && text === 'inviti') { await wbSendMessage(chatId, inv.length ? 'Inviti non ancora usati: ' + inv.join(', ') : 'Nessun invito in attesa'); return; }
  if (isOwner && /^annulla [0-9a-f]+$/.test(text)) { var ac = text.split(' ')[1]; var had = inv.indexOf(ac) >= 0; inv = inv.filter(function(x) { return x !== ac; }); await kvSet('windbot:invites', inv, 86400 * 3650, restUrl, restToken); await wbSendMessage(chatId, had ? 'Invito annullato' : 'Invito non trovato'); return; }
  var ukFirst = true;
  if (!isAllowed) { // v2.14.76: sconosciuti, al massimo 20 messaggi al giorno per chat (oltre, silenzio) e un solo avviso a M
    var ukKey = 'windbot:unk:' + chatId, ukN = parseInt(await kvCmd(['INCR', ukKey], restUrl, restToken), 10) || 0;
    if (ukN === 1) await kvCmd(['EXPIRE', ukKey, '86400'], restUrl, restToken);
    if (ukN > 20) return;
    ukFirst = ukN <= 1;
  }
  if (!isAllowed && /^start [0-9a-f]{10}$/.test(text)) { // la persona arriva da un link di invito
    var uc = text.split(' ')[1];
    if (inv.indexOf(uc) >= 0 && allow.length < WB_MAX_PERSONE) {
      inv = inv.filter(function(x) { return x !== uc; }); allow.push(chatId);
      await kvSet('windbot:invites', inv, 86400 * 3650, restUrl, restToken); await kvSet('windbot:allow', allow, 86400 * 3650, restUrl, restToken);
      if (owner) await wbSendMessage(owner, 'Invito usato da ' + wbEsc(who || 'sconosciuto') + ' (' + chatId + '). Per toglierlo: revoca ' + chatId);
      await wbSendMessage(chatId, 'Sei abilitato.\n\n' + wbHelp()); return;
    }
    await wbSendMessage(chatId, 'Invito non valido o gia\' usato.'); return;
  }
  if (isOwner && text === 'abilitati') { await wbSendMessage(chatId, allow.length ? 'Abilitati: ' + allow.join(', ') : 'Nessun altro abilitato'); return; }
  if (!isAllowed) { // sconosciuto: una sola richiesta a M, nessuna risposta con dati
    if (owner && ukFirst) await wbSendMessage(owner, 'Richiesta di accesso al bot vento da ' + wbEsc(who || 'sconosciuto') + '\nPer abilitare scrivi: <code>ok ' + chatId + '</code>');
    await wbSendMessage(chatId, 'Richiesta inviata. Appena sei abilitato ti rispondo.');
    return;
  }
  if (text === 'start' || text === 'help' || text === 'zone' || text === 'aiuto') { await wbSendMessage(chatId, wbHelp()); return; }
  var gk = WB_ALIASES[text] || null, zones = null, title = '';
  if (gk) { zones = WB_GROUPS[gk].zones; title = '<b>' + wbEsc(WB_GROUPS[gk].name) + '</b>\n\n'; }
  else { var zk = Object.keys(ZONES).filter(function(k) { return ZONES[k].enabled !== false && (k === text.replace(/ /g, '_') || String(ZONES[k].name).toLowerCase().indexOf(text) === 0); })[0]; if (zk) zones = [zk]; }
  if (!zones) { await wbSendMessage(chatId, 'Non conosco “' + wbEsc(text) + '”.\n\n' + wbHelp()); return; }
  // limite: 20 richieste l'ora per chat (un contatore con scadenza), per non consumare Redis se qualcuno insiste
  var cKey = 'windbot:rate:' + chatId, cnt = parseInt(await kvCmd(['INCR', cKey], restUrl, restToken), 10) || 0;
  if (cnt === 1) await kvCmd(['EXPIRE', cKey, '3600'], restUrl, restToken);
  if (cnt > 20) { await wbSendMessage(chatId, 'Troppe richieste in quest’ora, riprova più tardi.'); return; }
  var blocks = await Promise.all(zones.map(function(k) { return wbZoneBlock(k, restUrl, restToken); }));
  await wbSendMessage(chatId, title + blocks.filter(Boolean).join('\n\n─────────\n\n'));
}
// ===== fine bot =====

module.exports = async function handler(req, res) {

// getNowRome spostata a livello modulo (audit A6) — vedi definizione sopra fetchECMWF

res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
if (req.method === 'OPTIONS') return res.status(204).end();

var action = req.query.action || 'zones';
var zoneKey = req.query.zone || null;
if (zoneKey && !Object.prototype.hasOwnProperty.call(ZONES, zoneKey)) zoneKey = null; // v2.14.76: 'constructor' e simili superavano il controllo ZONES[zoneKey]
var sgKey = process.env.STORMGLASS_KEY || null;
var kvUrl = process.env.UPSTASH_REDIS_REST_URL || null;
var kvToken = process.env.UPSTASH_REDIS_REST_TOKEN || null;

// /api/engine?action=wind_bot -- webhook di Telegram (POST). Si accetta solo con l'intestazione segreta; risponde sempre 200 (Telegram altrimenti ripete l'invio).
// /api/engine?action=wind_bot_setup -- con CRON_SECRET: registra il webhook presso Telegram (una volta, dopo aver messo WIND_TELEGRAM_TOKEN in Vercel).
// /api/engine?action=scheda&zone=<chiave> -- pubblica, sola lettura: gli STESSI valori del bot (wbZoneBlock) in forma strutturata, piu' le ultime 24 ore per i grafici (vento osservato e
// modello, raffiche, pressione, temperatura). La usa scheda.html. Tre-quattro letture Redis; nessuna scrittura, nessuna chiamata esterna.
// /api/engine?action=shadow_report -- sola lettura: confronto fra previsione attuale (forecast_hN), nuova 'ombra' (forecast_hN_new) e stima grezza dell'AI sulle previsioni di predict_history
// che hanno gia' il valore misurato (actual_hN). Finestra: ultime 30 previsioni per zona (circa 15 giorni). Stesse righe per i tre metodi.
if (action === 'shadow_report') {
  var shZones = Object.keys(ZONES).filter(function(k) { return ZONES[k].enabled !== false && SHADOW_COEF[k]; });
  var shAgg = {}, shByZone = {}, shFirst = null, shLast = null;
  var shLists = await Promise.all(shZones.map(function(k) { return kvGet('predict_history:' + k, kvUrl, kvToken); }));
  shZones.forEach(function(zk, zi) {
    (Array.isArray(shLists[zi]) ? shLists[zi] : []).forEach(function(it) {
      if (!it || it.source === 'situazione' || it.manual) return; // v2.14.78: i manuali fuori dallo shadow
      ['1', '3', '6', '9', '12'].forEach(function(h) {
        var a = it['actual_' + h + 'h'], nw = it['forecast_h' + h + '_new'], cur = it['forecast_h' + h];
        var raw = (it['forecast_h' + h + '_raw'] !== undefined && it['forecast_h' + h + '_raw'] !== null) ? it['forecast_h' + h + '_raw'] : cur;
        if (a === null || a === undefined || nw === undefined || nw === null || cur === null || cur === undefined || raw === null || raw === undefined) return;
        if (!shFirst || it.generated_at < shFirst) shFirst = it.generated_at; if (!shLast || it.generated_at > shLast) shLast = it.generated_at;
        var put = function(o, key) { var q = o[key] = o[key] || { n: 0, e_raw: 0, e_att: 0, e_new: 0, b_att: 0, b_new: 0 }; q.n++; q.e_raw += Math.abs(raw - a); q.e_att += Math.abs(cur - a); q.e_new += Math.abs(nw - a); q.b_att += cur - a; q.b_new += nw - a; };
        put(shAgg, 'h' + h); put(shByZone, zk + '|h' + h);
      });
    });
  });
  var shFmt = function(q) { return { n: q.n, mae_grezza: Math.round(q.e_raw / q.n * 100) / 100, mae_attuale: Math.round(q.e_att / q.n * 100) / 100, mae_nuova: Math.round(q.e_new / q.n * 100) / 100, bias_attuale: Math.round(q.b_att / q.n * 100) / 100, bias_nuova: Math.round(q.b_new / q.n * 100) / 100 }; };
  var shOut = { ok: true, v: '2.14.81', dal: shFirst, al: shLast, orizzonti: {}, zone: {} };
  Object.keys(shAgg).forEach(function(k) { shOut.orizzonti[k] = shFmt(shAgg[k]); });
  if (req.query.zone !== '0') Object.keys(shByZone).forEach(function(k) { if (shByZone[k].n >= 3 && /\|h3$|\|h6$/.test(k)) shOut.zone[k] = shFmt(shByZone[k]); });
  return res.status(200).json(shOut);
}
if (action === 'scheda') {
  var scZone = (req.query.zone || '').toString();
  if (!ZONES[scZone] || ZONES[scZone].enabled === false) return res.status(400).json({ ok: false, error: 'Zona sconosciuta', known: Object.keys(ZONES).filter(function(k) { return ZONES[k].enabled !== false; }) });
  try {
    var scOut = {}, scRes = await Promise.all([wbZoneBlock(scZone, kvUrl, kvToken, scOut), wbRecent(scZone, 25, kvUrl, kvToken)]);
    var scRecs = scRes[1], scNow = Date.now(), scSer = { ore: [], vento_obs: [], vento_modello: [], raffica: [], dir: [], pressione: [], temperatura: [] };
    var scPick = function(r, a, b) { return r ? (r[a] !== null && r[a] !== undefined ? r[a] : (b && r[b] !== undefined ? r[b] : null)) : null; };
    scRecs.forEach(function(r, i) {
      var d = new Date(scNow - (scRecs.length - 1 - i) * 3600000); scSer.ore.push(d.toISOString().slice(0, 13) + ':00:00Z');
      scSer.vento_obs.push(r ? r.wind_obs : null); scSer.vento_modello.push(r ? r.wind_om : null); scSer.raffica.push(scPick(r, 'gust_obs', 'gust_om')); scSer.dir.push(scPick(r, 'dir_obs', 'dir_om'));
      scSer.pressione.push(scPick(r, 'p_obs', 'p_om')); scSer.temperatura.push(scPick(r, 't_real', 't_om'));
    });
    var scGroups = Object.keys(WB_GROUPS).filter(function(k) { return WB_GROUPS[k].zones.indexOf(scZone) >= 0; }).map(function(k) { return { gruppo: k, nome: WB_GROUPS[k].name, zone: WB_GROUPS[k].zones.map(function(zk) { return { zona: zk, nome: ZONES[zk] ? ZONES[zk].name : zk }; }) }; });
    return res.status(200).json({ ok: true, ts: new Date(scNow).toISOString(), v: '2.14.81', scheda: scOut, serie: scSer, gruppi: scGroups });
  } catch (eSc) { return res.status(500).json({ ok: false, error: String(eSc.message || eSc) }); }
}
if (action === 'wind_bot') {
  var wbSec = wbWebhookSecret();
  if (!wbSec || req.headers['x-telegram-bot-api-secret-token'] !== wbSec) return res.status(401).json({ error: 'Unauthorized' });
  try { await wbHandleUpdate(req.body, kvUrl, kvToken); } catch (eWb) { /* mai errori verso Telegram: si ripeterebbe l'invio */ }
  return res.status(200).json({ ok: true });
}
if (action === 'wind_bot_setup') {
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var wbTok = process.env.WIND_TELEGRAM_TOKEN || '';
  if (!wbTok) return res.status(400).json({ ok: false, error: 'WIND_TELEGRAM_TOKEN non impostato in Vercel' });
  try {
    var wbHost = (req.headers['x-forwarded-host'] || req.headers.host || 'nautilus-red.vercel.app').toString();
    var wbR = await fetch('https://api.telegram.org/bot' + wbTok + '/setWebhook', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: 'https://' + wbHost + '/api/engine?action=wind_bot', secret_token: wbWebhookSecret(), allowed_updates: ['message'] }) });
    var wbJ = null; try { wbJ = await wbR.json(); } catch (eJ) {}
    return res.status(200).json({ ok: !!(wbJ && wbJ.ok), telegram: wbJ ? { ok: wbJ.ok, description: wbJ.description || null } : null, webhook: 'https://' + wbHost + '/api/engine?action=wind_bot' });
  } catch (eS) { return res.status(500).json({ ok: false, error: String(eS.message || eS).split(wbTok).join('***') }); }
}

// /api/engine?action=livorno_now -- il VALORE UNICO di Livorno (vedi il commento sopra lnDecide): lo usano index, mappa2 e previsioni. Sola lettura, pubblica.
// Tre letture Redis piccole; AROME da Open-Meteo solo se la lettura vera non e' recente, con cache di 10 minuti (ln_arome).
// /api/engine?action=manual_now -- pubblica, sola lettura: per ogni stazione manuale l'ultimo dato (con ora), i modelli dell'ora piu' vicina al dato e il valore da disegnare. Cache di 60 s
// (legge le serie intere: fino a 30000 punti per stazione).
if (action === 'manual_now') {
  try {
    var mnNow = Date.now(), mnCache = await kvGet('manual_now_cache', kvUrl, kvToken);
    if (mnCache && mnCache.ts && mnCache.v && (mnNow - Date.parse(mnCache.ts)) < MN_CACHE_S * 1000) return res.status(200).json(Object.assign({}, mnCache.v, { cache_s: Math.round((mnNow - Date.parse(mnCache.ts)) / 1000) }));
    var mnOut = {}, mnIds = Object.keys(MANUAL_STATIONS);
    await Promise.all(mnIds.map(async function(id) {
      var rr = await Promise.all([kvGet('manual_series:' + id, kvUrl, kvToken), kvGet('bias_samples:' + id, kvUrl, kvToken), kvGet('manual_models:' + id, kvUrl, kvToken)]);
      mnOut[id] = manualNowBuild(id, MANUAL_STATIONS[id], rr[0], rr[1], (rr[2] && typeof rr[2] === 'object' && !Array.isArray(rr[2])) ? rr[2] : {}, mnNow);
    }));
    var mnRes = { ok: true, ts: new Date(mnNow).toISOString(), soglia_fresco_min: MN_FRESH_MIN, stazioni: mnOut };
    await kvSet('manual_now_cache', { ts: mnRes.ts, v: mnRes }, 300, kvUrl, kvToken);
    return res.status(200).json(mnRes);
  } catch (e) {
    return res.status(500).json({ ok: false, error: errOut(e, req) });
  }
}
if (action === 'livorno_now') {
  try {
    var lnNow = Date.now();
    var lnRead = await Promise.all([kvGet('bias_samples:livornometeo_porto', kvUrl, kvToken), kvGet('bias_samples:livorno_porto', kvUrl, kvToken)]);
    var lnLm = Array.isArray(lnRead[0]) ? lnRead[0][0] : null, lnWf = Array.isArray(lnRead[1]) ? lnRead[1][0] : null;
    var lnFirst = lnDecide(lnLm, lnWf, null, lnNow), lnAr = null, lnArNote = null;
    if (!(lnFirst.ok && lnFirst.valore.fonte === 'livornometeo')) { // AROME serve per la media (e come ripiego): si chiede ogni volta che la lettura vera non e' recente, con la cache di 10 minuti
      var lnCache = await kvGet('ln_arome', kvUrl, kvToken);
      var lnErrC = lnCache ? null : await kvGet('ln_arome_err', kvUrl, kvToken); // v2.14.79 (punto 26): se AROME ha appena fallito non si riprova per 60 s (ogni apertura poteva aspettare fino a 12 s)
      if (lnErrC) { lnArNote = 'non disponibile (errore recente, nuovo tentativo fra poco)'; }
      else if (lnCache && lnCache.v && (lnNow - Date.parse(lnCache.ts)) < LN_AR_CACHE_S * 1000) { lnAr = lnCache.v; lnArNote = 'da cache (' + Math.round((lnNow - Date.parse(lnCache.ts)) / 1000) + ' s)'; }
      else {
        var lnSt = MANUAL_STATIONS.livornometeo_porto, lnModels = ['meteofrance_arome_france', 'meteofrance_arome_france_hd'];
        for (var lnI = 0; lnI < lnModels.length && !lnAr; lnI++) {
          var lnR = await mmFetchJson('https://api.open-meteo.com/v1/forecast?latitude=' + lnSt.lat + '&longitude=' + lnSt.lon + '&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&models=' + lnModels[lnI] + '&wind_speed_unit=kn&timezone=UTC&past_hours=3&forecast_hours=3', 6000);
          var lnP = lnR.ok ? lnAromeNow(lnR.json, lnNow, lnModels[lnI]) : null;
          if (lnP) { lnP.modello = lnModels[lnI]; lnAr = lnP; lnArNote = 'da Open-Meteo'; }
          else lnArNote = 'non disponibile (' + (lnR.error || 'nessun dato') + ')';
        }
        if (lnAr) await kvSet('ln_arome', { ts: new Date(lnNow).toISOString(), v: lnAr }, 1800, kvUrl, kvToken);
        else await kvSet('ln_arome_err', { ts: new Date(lnNow).toISOString() }, 60, kvUrl, kvToken);
      }
    }
    var lnRes = lnDecide(lnLm, lnWf, lnAr, lnNow); if (lnArNote) lnRes.arome_nota = lnArNote;
    return res.status(200).json(lnRes);
  } catch (e) {
    return res.status(500).json({ ok: false, error: errOut(e, req) });
  }
}
if (action === 'triple_wind') {
var twZones = (req.query.zones || 'viareggio,bocca_arno,livorno').split(',');
var twResults = await Promise.all(twZones.map(async function(zk) {
  zk = zk.trim();
  var zObj = ZONES[zk];
  if (!zObj) return { zone: zk, ok: false };
  var bs = zObj.bias_station;
  var usedCfr = false;
  // Prova a leggere da bias_samples se la stazione ha fonte CFR
  if (bs) {
    var samples = await kvGet('bias_samples:' + bs, kvUrl, kvToken) || [];
    var latest = samples[0];
    if (latest && latest.station && latest.station.wind_kt !== null &&
        latest.station.source && latest.station.source !== 'om' &&
        (Date.now() - new Date(latest.ts).getTime()) < 2 * 3600 * 1000) {
      return {
        zone: zk, ok: true, source: latest.station.source,
        wind_kt: latest.station.wind_kt,
        wind_dir: latest.station.direction,
        wind_gust: latest.station.gust_kt,
        quota: latest.station.quota,
        ts: latest.ts,
        // 2026-11-17: l'eta' del campione, cosi' chi mostra il valore puo' scriverla (prima c'era solo l'ora, e un campione di 1h50 sembrava "adesso")
        eta_min: Math.round((Date.now() - new Date(latest.ts).getTime()) / 60000)
      };
    }
  }
  // Fallback OM
  var lat = zObj.lat, lon = zObj.lon;
  try {
    var omUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
      '&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn&timezone=Europe/Rome';
    var omRes = await fetch(omUrl);
    var omJson = await omRes.json();
    var c = omJson.current || {};
    // 2026-11-17: prima "x || null": un vento di 0 kn o una direzione di 0 gradi (nord) diventavano null e la bussola mostrava "--". Si scarta solo il dato assente.
    var twN = function(v) { return (v === null || v === undefined || isNaN(Number(v))) ? null : Number(v); };
    return {
      zone: zk, ok: true, source: 'om', modello: true, eta_min: null,
      wind_kt: twN(c.wind_speed_10m),
      wind_dir: twN(c.wind_direction_10m),
      wind_gust: twN(c.wind_gusts_10m),
      quota: null,
      ts: new Date().toISOString()
    };
  } catch(e) {
    return { zone: zk, ok: false, source: 'error' };
  }
}));
return res.status(200).json({ ok: true, results: twResults, ts: Date.now() });
}

if (action === 'ping') {
var activeZones = Object.keys(ZONES).filter(function(k){ return ZONES[k].enabled !== false; }).length;
var romeParts2 = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date());
    var rp2 = {}; romeParts2.forEach(function(p) { rp2[p.type] = p.value; });
    var romeNow = rp2.year + '-' + rp2.month + '-' + rp2.day + 'T' + rp2.hour + ':' + rp2.minute;
    return res.status(200).json({ ok: true, engine: 'nautilus-engine', v: '2.14.81', zones: activeZones, ts: Date.now(), rome_now: romeNow, utc_now: new Date().toISOString() });
}

// /api/engine?action=cron - called by cron-job.org every hour for all zones
// /api/engine?action=cron_snap - lightweight cron: fetch OM only + save snapshot
if (action === 'lamma_test') {
  try {
    var testUrl = 'https://geoportale.lamma.rete.toscana.it/geoserver/ows?service=WFS&version=2.0.0&request=GetFeature&typeName=lamma_stazioni:vento&outputFormat=application/json&CQL_FILTER=nome=%27GIGLIO_PORTO%27';
    var testRes = await fetch(testUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NAUTILUS/1.0)', 'Accept': 'application/json' } });
    var testJson = await testRes.json();
    var features = testJson.features || [];
    var speeds = features.map(function(f) { return f.properties.vven_ms; }).filter(function(v) { return v != null && v >= 0; });
    var avgMs = speeds.length > 0 ? speeds.reduce(function(a,b){return a+b;},0)/speeds.length : 0;
    var last = features.length > 0 ? features[features.length-1].properties : null;
    return res.status(200).json({
      ok: true,
      status: testRes.status,
      total_features: features.length,
      valid_speeds: speeds.length,
      avg_kn: Math.round(avgMs * 1.944 * 10) / 10,
      last_vven_ms: last ? last.vven_ms : null,
      last_time: last ? last.data_ora : null,
      first_time: features.length > 0 ? features[0].properties.data_ora : null
    });
  } catch(e) {
    return res.status(200).json({ ok: false, error: errOut(e, req) });
  }
}


// /api/engine?action=scrape_web&station=viareggio|bocca_arno&k=<NAUTILUS_KEY>
// Scraping pagine pubbliche MeteoNetwork per stazioni senza licenza API
// /api/engine?action=station_refresh&station=X -- pubblico, rate limit 60s per stazione
// action=stations_snapshot -- legge ultimo campione bias_samples per ogni stazione (dati live più recenti)
if (action === 'stations_snapshot') {
  try {
    var ssStations = [
      { id:'livorno',          lat:43.465, lon:10.347 },
      { id:'livorno_porto',    lat:43.5525, lon:10.3014 },
      { id:'canale_piombino',  lat:42.920, lon:10.530 },
      { id:'viareggio',        lat:43.870, lon:10.230 },
      { id:'viareggio_cfr',    lat:43.875, lon:10.236 },
      { id:'capraia_w',        lat:43.053, lon:9.838  },
      { id:'portoferraio',     lat:42.813, lon:10.368 },
      { id:'alberese',         lat:42.671, lon:11.107 },
      { id:'luri',             lat:42.982, lon:9.389  },
      { id:'barcaggio',        lat:43.006, lon:9.405  },
      { id:'gorgona_cfr',      lat:43.429512, lon:9.900141  },
      { id:'capraia_cfr',      lat:43.050, lon:9.838  },
      { id:'giglio_porto',     lat:42.361401, lon:10.921193 },
      { id:'giglio_castello',  lat:42.366456, lon:10.900401 },
      { id:'montecristo',      lat:42.335, lon:10.311 },
      { id:'portoferraio_cfr', lat:42.816, lon:10.328 },
      { id:'orbetello',        lat:42.441, lon:11.216 },
      { id:'svincenzo_porto',  lat:43.098, lon:10.537 },
      { id:'casotto_pescatori',lat:42.647, lon:11.081 },
      { id:'venturina',        lat:43.025308, lon:10.603566 },
      { id:'forte_dei_marmi',  lat:43.963, lon:10.168 },
      { id:'forte_marmi_cfr',  lat:43.962, lon:10.168 },
      { id:'lido_camaiore',    lat:43.913, lon:10.214 },
      { id:'bocca_arno_cfr',   lat:43.680, lon:10.270 },
      { id:'follonica',        lat:42.921, lon:10.762 },
      { id:'capalbio',         lat:42.459, lon:11.269 },
      { id:'bonifacio_mnw',    lat:41.366, lon:9.178  },
      { id:'vada_mnw',         lat:43.355, lon:10.428 }
    ];
    var ssResults = {};
    for (var ssi = 0; ssi < ssStations.length; ssi++) {
      var ssSt = ssStations[ssi];
      try {
        var ssSamples = await kvGet('bias_samples:' + ssSt.id, kvUrl, kvToken);
        if (!Array.isArray(ssSamples) || ssSamples.length === 0) continue;
        // Trova il campione più recente con dato stazione valido
        var ssLast = null;
        for (var ssj = 0; ssj < ssSamples.length; ssj++) {
          if (ssSamples[ssj].station && ssSamples[ssj].station.wind_kt !== null && ssSamples[ssj].station.wind_kt !== undefined) {
            ssLast = ssSamples[ssj];
            break;
          }
        }
        if (!ssLast) continue;
        var ssAgeMin = Math.round((Date.now() - new Date(ssLast.ts).getTime()) / 60000);
        ssResults[ssSt.id] = {
          lat: ssSt.lat, lon: ssSt.lon,
          wind_kt: ssLast.station.wind_kt,
          direction: ssLast.station.direction,
          gust_kt: ssLast.station.gust_kt || null,
          ts: ssLast.ts,
          age_min: ssAgeMin,
          om_wind_kt: ssLast.om ? ssLast.om.wind_kt : null,
          om_direction: ssLast.om ? ssLast.om.direction : null
        };
      } catch(ssE) { continue; }
    }
    return res.status(200).json({ stations: ssResults, generated_at: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'station_refresh') {
  try {
    var srStation = req.query.station || null;
    if (!srStation) return res.status(400).json({ error: 'station mancante' });

    // Rate limit: max 1 refresh ogni 60s per stazione
    var srRlKey = 'rl:station_refresh:' + srStation;
    var srRl = kvUrl ? await kvGet(srRlKey, kvUrl, kvToken) : null;
    if (srRl) return res.status(429).json({ error: 'Rate limit: riprova tra 60s' });

    var srDirMap = { 'N':0,'NNE':22,'NE':45,'ENE':67,'E':90,'ESE':112,'SE':135,'SSE':157,'S':180,'SSW':202,'SW':225,'WSW':247,'W':270,'WNW':292,'NW':315,'NNW':337 };
    var srTs = new Date().toISOString();
    var srResult = null;

    // Tutte le stazioni con lat/lon per fetch OM
    var srAllStations = {
      livorno:         { lat: 43.465, lon: 10.347, api: true,  sid: 'tsc265', quota: 244 },
      canale_piombino: { lat: 42.920, lon: 10.530, api: true,  sid: 'tsc228', quota: 8   },
      viareggio:       { lat: 43.870, lon: 10.230, api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc508-stazione-meteorologica-di-viareggio-lungomare' },
      livorno_cfr:     { lat: 43.546, lon: 10.300, api: false, cfr: 'TOS01005981' },
      viareggio_cfr:   { lat: 43.875, lon: 10.236, api: false, cfr: 'TOS03000481' },
      populonia_cfr:   { lat: 42.987731, lon: 10.537734, api: false, cfr: 'TOS03002300' },
      bocca_arno:      { lat: 43.680, lon: 10.270, api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc431-stazione-meteorologica-di-bocca-darno' },
      capraia_w:       { lat: 43.053, lon: 9.838,  api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc578-stazione-meteorologica-di-capraia-isola' },
      populonia:       { lat: 42.987731, lon: 10.537734, api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc539-stazione-meteorologica-di-populonia' },
      portoferraio:    { lat: 42.813, lon: 10.368, api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc621-stazione-meteorologica-di-portoferraio' },
      alberese:        { lat: 42.671, lon: 11.107, api: false, url: 'https://www.meteonetwork.eu/it/weather-station/tsc712-stazione-meteorologica-di-alberese' },
      luri:            { lat: 42.982, lon: 9.389,  api: false, url: 'https://www.meteonetwork.eu/it/weather-station/fr0370-stazione-meteorologica-di-luri' },
      // CFR Toscana - fetch pagina monitoraggio
      gorgona_cfr:       { lat: 43.429512, lon: 9.900141,  api: false, cfr: 'TOS11000107' },
      capraia_cfr:       { lat: 43.050, lon: 9.838,  api: false, cfr: 'TOS03003145' },
      giglio_porto:      { lat: 42.363, lon: 10.910, api: false, cfr: 'TOS03006000' },
      giglio_castello:   { lat: 42.364, lon: 10.920, api: false, cfr: 'TOS03003269' },
      montecristo:       { lat: 42.335, lon: 10.311, api: false, cfr: 'TOS03003267' },
      portoferraio_cfr:  { lat: 42.816, lon: 10.328, api: false, cfr: 'TOS11000012' },
      orbetello:         { lat: 42.441, lon: 11.216, api: false, cfr: 'TOS11000508' },
      svincenzo_porto:   { lat: 43.098, lon: 10.537, api: false, cfr: 'TOS03002283' },
      casotto_pescatori: { lat: 42.637, lon: 11.090, api: false, cfr: 'TOS11000013' },
      venturina:         { lat: 43.025308, lon: 10.603566, api: false, cfr: 'TOS11000004' },
      forte_dei_marmi:   { lat: 43.963, lon: 10.174, api: false, cfr: 'TOS02004055' },
      lido_camaiore:     { lat: 43.871, lon: 10.262, api: false, cfr: 'TOS11000011' },
      bocca_arno_cfr:    { lat: 43.680, lon: 10.270, api: false, cfr: 'TOS01005251' },
      follonica:         { lat: 42.919, lon: 10.765, api: false, cfr: 'TOS03002459' },
      capalbio:          { lat: 42.459, lon: 11.269, api: false, cfr: 'TOS11000006' },
      livorno_porto:      { lat: 43.5525, lon: 10.3014, api: false, url: 'https://www.windfinder.com/report/porto-di-livorno', parser: 'windfinder' },
      barcaggio:          { lat: 43.0058, lon: 9.4045, api: false, url: 'https://www.windfinder.com/report/barcaggio_corse', parser: 'windfinder' },
      bonifacio_pertusato:{ lat: 41.3739, lon: 9.1783, api: false, url: 'https://www.windfinder.com/report/bonifacio', parser: 'windfinder' },
      vada:               { lat: 43.3550, lon: 10.4280, api: false, url: 'http://www.meteosystem.com/wlip/vada/', parser: 'meteosystem' },
    };
    var srSt = srAllStations[srStation];
    if (!srSt) return res.status(404).json({ error: 'Stazione non trovata: ' + srStation });

    // Fetch OM per delta (stesso formato scrape_web/scrape_stations)
    var srOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + srSt.lat + '&longitude=' + srSt.lon + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
    var srOmJson = null;
    try {
      var srOmRes = await fetch(srOmUrl);
      if (srOmRes.ok) srOmJson = await srOmRes.json();
    } catch(e) { srOmJson = null; }
    var srOm = {
      wind_kt:     srOmJson && srOmJson.current ? Math.round(srOmJson.current.wind_speed_10m  * 10) / 10 : null,
      gust_kt:     srOmJson && srOmJson.current ? Math.round(srOmJson.current.wind_gusts_10m  * 10) / 10 : null,
      direction:   srOmJson && srOmJson.current ? srOmJson.current.wind_direction_10m : null,
      pressure_mb: srOmJson && srOmJson.current ? Math.round(srOmJson.current.surface_pressure * 10) / 10 : null
    };

    var srStation_data = null;
    if (srSt.api) {
      // MNW API
      var mnwToken = process.env.METEONETWORK_TOKEN || null;
      if (!mnwToken) return res.status(500).json({ error: 'METEONETWORK_TOKEN mancante' });
      var mnwRes2 = await fetch('https://api.meteonetwork.it/public/stazione/' + srSt.sid + '/misure', { headers: { 'Authorization': 'Bearer ' + mnwToken } });
      var mnwData2 = await mnwRes2.json();
      if (mnwData2 && mnwData2.wind_speed_ms !== undefined && mnwData2.wind_speed_ms !== null) {
        var srWKt = Math.round(mnwData2.wind_speed_ms * 1.94384 * 10) / 10;
        var srGKt = mnwData2.wind_gust_ms ? Math.round(mnwData2.wind_gust_ms * 1.94384 * 10) / 10 : null;
        srStation_data = { wind_kt: srWKt, gust_kt: srGKt, direction: mnwData2.wind_direction_degree || null, direction_txt: null, pressure_mb: mnwData2.pressure || null, source: 'mnw_api' };
      }
    } else if (srSt.cfr) {
      // CFR Toscana - fetch pagina monitoraggio e parsa stazione specifica
      var srCfrHtml = await fetch('https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=anemo', {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html', 'Cache-Control': 'no-cache' },
        signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
      }).then(function(r){ return r.text(); });
      var srCfrRe = new RegExp('new Array\\("' + srSt.cfr + '","([^"]+)","([A-Z]{2})","([^"]*)","([^"]*)","(\\d+)","([\\d.]+)","([\\d.]+)","(\\d+)","([\\d.]+)"');
      var srCfrM = srCfrHtml.match(srCfrRe);
      if (srCfrM) {
        var srCfrKt = Math.round(parseFloat(srCfrM[6]) * 1.94384 * 10) / 10;
        var srCfrGKt = Math.round(parseFloat(srCfrM[7]) * 1.94384 * 10) / 10;
        srStation_data = { wind_kt: srCfrKt, gust_kt: srCfrGKt, direction: parseInt(srCfrM[8]), direction_txt: null, pressure_mb: null, source: 'cfr' };
      }
    } else if (srSt.parser === 'windfinder' || srSt.parser === 'meteosystem') {
      var srHtml2 = await fetch(srSt.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' }, signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined }).then(function(r){ return r.text(); });
      if (srSt.parser === 'windfinder') {
        // fix 2026-08-28: stesso bug di scrape_web2 -- il campo "ws"/"wg" di
        // Windfinder e' in m/s, non gia' in nodi. Vedi nota estesa in scrape_web2.
        var srWfSpeedMatch = srHtml2.match(/&quot;ws&quot;:\[0,([\d.]+)\]/);
        var srWfDirMatch = srHtml2.match(/&quot;wd&quot;:\[0,([\d.]+)\]/);
        var srWfGustMatch = srHtml2.match(/&quot;wg&quot;:\[0,([\d.]+)\]/);
        var srWfKn = srWfSpeedMatch ? Math.round(parseFloat(srWfSpeedMatch[1]) * 1.94384 * 10) / 10 : null;
        var srWfDir = srWfDirMatch ? Math.round(parseFloat(srWfDirMatch[1])) : null;
        if (srWfKn !== null) {
          srStation_data = { wind_kt: srWfKn, gust_kt: srWfGustMatch ? Math.round(parseFloat(srWfGustMatch[1]) * 1.94384 * 10) / 10 : null, direction: srWfDir, direction_txt: srWfDir !== null ? degToCardEngine(srWfDir) : null, pressure_mb: null, source: 'mnw_web' };
        }
      } else {
        var srMsSpeedMatch = srHtml2.match(/Velocit&agrave;\s*attuale:?[\s\S]{0,200}?class="temp">([\d.]+)</i);
        var srMsDirMatch = srHtml2.match(/Velocit&agrave;\s*attuale:?[\s\S]{0,250}?class="valor2">\s*kt\s*<strong>\s*([NSEW]{1,3})\s*<\/strong>/i);
        var srMsGustMatch = srHtml2.match(/Raffica\s*giornaliera:?[\s\S]{0,250}?([\d.]+)\s*<\/strong>\s*kt/i);
        var srMsKn = srMsSpeedMatch ? parseFloat(srMsSpeedMatch[1]) : null;
        var srMsDirTxt = srMsDirMatch ? srMsDirMatch[1].trim().toUpperCase() : null;
        if (srMsKn !== null) {
          var srMsDir = (srMsDirTxt && srDirMap[srMsDirTxt] !== undefined) ? srDirMap[srMsDirTxt] : null;
          srStation_data = { wind_kt: srMsKn, gust_kt: srMsGustMatch ? parseFloat(srMsGustMatch[1]) : null, direction: srMsDir, direction_txt: srMsDirTxt, pressure_mb: null, source: 'mnw_web' };
        }
      }
    } else {
      var srHtml = await fetch(srSt.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' }, signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined }).then(function(r){ return r.text(); });
      var srMatch = srHtml.match(/Vento\s*<br>\s*([\d.]+)\s*km\/h\s*\(([^)]+)\)/i);
      if (srMatch) {
        var srKn = Math.round(parseFloat(srMatch[1]) / 1.852 * 10) / 10;
        var srDirTxt = srMatch[2].trim();
        var srDir = srDirMap[srDirTxt] !== undefined ? srDirMap[srDirTxt] : null;
        srStation_data = { wind_kt: srKn, direction: srDir, direction_txt: srDirTxt, pressure_mb: null, source: 'mnw_web' };
      }
    }

    // Costruisce sample nel formato identico a scrape_web/scrape_stations
    var srSample = {
      ts: srTs,
      station: srStation_data,
      om: srOm,
      delta: srStation_data && srStation_data.wind_kt !== null && srOm.wind_kt !== null ? {
        wind_kt: Math.round((srStation_data.wind_kt - srOm.wind_kt) * 10) / 10,
        dir_station: srStation_data.direction || null,
        dir_om: srOm.direction || null
      } : null
    };

    // Salva in Redis (prepend, max 100 campioni) -- stesso formato di scrape_web
    if (kvUrl) {
      var srKey = 'bias_samples:' + srStation;
      var srExisting = await kvGetList(srKey, kvUrl, kvToken);
      var srList = Array.isArray(srExisting) ? srExisting : [];
      srList.unshift(srSample);
      if (srList.length > 100) srList.length = 100;
      await kvSet(srKey, srList, 31536000, kvUrl, kvToken);
    }

    // Salva rate limit (60s TTL)
    if (kvUrl) await kvSet(srRlKey, { ttl: 60 }, 60, kvUrl, kvToken); // v2.14.76: argomenti nell'ordine giusto (chiave, valore, scadenza, url, token): prima il limite di 60 s non scadeva e non era un limite

    srResult = {
      station: srStation,
      wind_kt: srStation_data ? srStation_data.wind_kt : null,
      dir_deg: srStation_data ? srStation_data.direction : null,
      dir_txt: srStation_data ? srStation_data.direction_txt : null,
      pressure_mb: srStation_data ? srStation_data.pressure_mb : null,
      timestamp: srTs
    };
    return res.status(200).json({ ok: true, data: srResult });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

// /api/engine?action=scrape_cfr&k=<NAUTILUS_KEY>|secret=CRON_SECRET -- scraping CFR Toscana anemometria
if (action === 'scrape_cfr') {
  var scfKey = req.query.k || '';
  var scfSec = req.query.secret || '';
  var cronSecret = process.env.CRON_SECRET || null;
  if (!kOk(scfKey) && (!cronSecret || scfSec !== cronSecret)) return res.status(401).json({ error: 'Unauthorized' });
  try {
    // CFR stazioni di interesse con coordinate WGS84
    var CFR_STATIONS = [
      { id:'gorgona_cfr',       cfr:'TOS11000107', name:'Gorgona',           lat:43.429512, lon:9.900141,  quota:230 },
      { id:'capraia_cfr',       cfr:'TOS03003145', name:'Capraia Isola',     lat:43.050, lon:9.838,  quota:274 },
      { id:'giglio_porto',      cfr:'TOS03006000', name:'Giglio Porto',      lat:42.361401, lon:10.921193, quota:0   },
      { id:'giglio_castello',   cfr:'TOS03003269', name:'Giglio Castello',   lat:42.366456, lon:10.900401, quota:470 },
      { id:'montecristo',       cfr:'TOS03003267', name:'Montecristo',       lat:42.335, lon:10.311, quota:85  },
      { id:'portoferraio_cfr',  cfr:'TOS11000012', name:'Portoferraio CFR',  lat:42.816, lon:10.328, quota:10  },
      { id:'orbetello',         cfr:'TOS11000508', name:'Orbetello',         lat:42.441, lon:11.216, quota:0   },
      { id:'svincenzo_porto',   cfr:'TOS03002283', name:'S.Vincenzo Porto',  lat:43.098, lon:10.537, quota:1   },
      { id:'casotto_pescatori', cfr:'TOS11000013', name:'Foce Ombrone',       lat:42.637, lon:11.090, quota:2   },
      { id:'venturina',         cfr:'TOS11000004', name:'Venturina',         lat:43.025308, lon:10.603566, quota:8   },
      { id:'forte_dei_marmi',   cfr:'TOS02004055', name:'Forte dei Marmi',   lat:43.963, lon:10.174, quota:0   },
      { id:'lido_camaiore',     cfr:'TOS11000011', name:'Lido di Camaiore',  lat:43.871, lon:10.262, quota:1   },
      { id:'livorno_cfr',       cfr:'TOS01005981', name:'Livorno Mareografo', lat:43.546, lon:10.300, quota:2   },
      { id:'bocca_arno_cfr',    cfr:'TOS01005251', name:'Bocca d Arno CFR',  lat:43.680, lon:10.270, quota:1   },
      { id:'viareggio_cfr',     cfr:'TOS03000481', name:'Viareggio CFR',     lat:43.870, lon:10.230, quota:2   },
      { id:'populonia_cfr',     cfr:'TOS03002300', name:'Populonia CFR',     lat:42.987731, lon:10.537734, quota:164 },
      { id:'follonica',         cfr:'TOS03002459', name:'Follonica',          lat:42.919, lon:10.765, quota:15  },
      { id:'capalbio',          cfr:'TOS11000006', name:'Capalbio',           lat:42.459, lon:11.269, quota:12  },
    ];

    // Fetch pagina CFR
    var scfHtml = await fetch('https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=anemo', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html', 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
    }).then(function(r){ return r.text(); });

    // fix 2026-07-04: aggiunta pagina termometrica CFR (stesso sito, stesse
    // stazioni fisiche in 17 casi su 18 -- solo Livorno Mareografo TOS01005981 non
    // ha termometro). Fetch in parallelo, fallisce silenziosamente se non disponibile
    // (la temperatura reale resta un "di piu'", il resto del flusso non dipende da essa).
    var scfTermoHtml = await fetch('https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=termo', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html', 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
    }).then(function(r){ return r.text(); }).catch(function(){ return ''; });
    var scfTermoRe = /new Array\("(TOS\d+)","([^"]+)","([A-Z]{2})","([^"]*)","([^"]*)","(\d+)","([\d.\-]+)","([\d.\-]+)"([^)]*)\)/g;
    var scfTermoParsed = {};
    var scfTM;
    while ((scfTM = scfTermoRe.exec(scfTermoHtml)) !== null) {
      if (!scfTermoParsed[scfTM[1]]) {
        scfTermoParsed[scfTM[1]] = { temp_air_real: parseFloat(scfTM[7]), temp_time: scfTM[8] };
      }
    }

    // Parsa array dati completi (>10 campi per entry)
    var scfRe = /new Array\("(TOS\d+)","([^"]+)","([A-Z]{2})","([^"]*)","([^"]*)","(\d+)","([\d.]+)","([\d.]+)","(\d+)","([\d.]+)"([^)]*)\)/g;
    var scfParsed = {};
    var scfM;
    while ((scfM = scfRe.exec(scfHtml)) !== null) {
      if (!scfParsed[scfM[1]]) {
        scfParsed[scfM[1]] = {
          wind_ms: parseFloat(scfM[7]),
          wind_kt: Math.round(parseFloat(scfM[7]) * 1.94384 * 10) / 10,
          gust_ms: parseFloat(scfM[8]),
          gust_kt: Math.round(parseFloat(scfM[8]) * 1.94384 * 10) / 10,
          dir_deg: parseInt(scfM[9]),
          time_cfr: scfM[10],
          temp_air_real: scfTermoParsed[scfM[1]] ? scfTermoParsed[scfM[1]].temp_air_real : null
        };
      }
    }

    var scfTs = new Date().toISOString();

    // Filtra stazioni con dati validi
    var scfValid = CFR_STATIONS.filter(function(st) {
      return scfParsed[st.cfr] && scfParsed[st.cfr].wind_kt !== null;
    });

    // Fetch OM per tutte le stazioni in PARALLELO
    var scfOmPromises = scfValid.map(function(st) {
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + st.lat + '&longitude=' + st.lon + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn&elevation=' + (st.quota != null ? st.quota : 0);
      return fetch(url).then(function(r){ return r.json(); }).catch(function(){ return null; });
    });
    var scfOmResults = await Promise.all(scfOmPromises);

    // Fetch AROME (via Open-Meteo /v1/meteofrance) in PARALLELO, per confronto MAE vs OM (v2 - 16 giugno)
    // Nota: AROME France ha forecast max 2gg, qui usiamo solo il blocco 'current' tramite forecast_hours=1
    // elevation=quota stazione reale: aiuta Open-Meteo a scegliere la cella di griglia piu rappresentativa
    // (es. Capraia 274m, Giglio Castello 470m - senza questo, il default usa l'elevazione media della cella)
    var scfAromePromises = scfValid.map(function(st) {
      var url = 'https://api.open-meteo.com/v1/meteofrance?latitude=' + st.lat + '&longitude=' + st.lon + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1&elevation=' + (st.quota != null ? st.quota : 0);
      return fetch(url).then(function(r){ return r.json(); }).catch(function(){ return null; });
    });
    var scfAromeResults = await Promise.all(scfAromePromises);

    // Estrae il valore AROME piu vicino all'ora corrente dal blocco hourly (current non disponibile su questo endpoint)
    function scfAromeNearestNow(aJ) {
      if (!aJ || !aJ.hourly || !Array.isArray(aJ.hourly.time)) return { wind_kt: null, gust_kt: null, direction: null };
      var nowMs = Date.now();
      var bestIdx = -1, bestDiff = Infinity;
      for (var i = 0; i < aJ.hourly.time.length; i++) {
        var diff = Math.abs(new Date(aJ.hourly.time[i] + 'Z').getTime() - nowMs);
        if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
      }
      if (bestIdx === -1) return { wind_kt: null, gust_kt: null, direction: null };
      var w = aJ.hourly.wind_speed_10m ? aJ.hourly.wind_speed_10m[bestIdx] : null;
      var g = aJ.hourly.wind_gusts_10m ? aJ.hourly.wind_gusts_10m[bestIdx] : null;
      var d = aJ.hourly.wind_direction_10m ? aJ.hourly.wind_direction_10m[bestIdx] : null;
      return {
        wind_kt: (w !== null && w !== undefined) ? Math.round(w * 10) / 10 : null,
        gust_kt: (g !== null && g !== undefined) ? Math.round(g * 10) / 10 : null,
        direction: (d !== null && d !== undefined) ? Math.round(d) : null
      };
    }

    // 1) Salva prima tutti gli snapshot di zona (priorita alta, operazioni semplici)
    var CFR_TO_ZONE = {
      bocca_arno_cfr:'bocca_arno', giglio_porto:'giglio', montecristo:'montecristo',
      orbetello:'orbetello', svincenzo_porto:'svincenzo', follonica:'follonica',
      capalbio:'capalbio', alberese:'alberese', forte_dei_marmi:'forte_marmi',
      casotto_pescatori:'casotto_gr', venturina:'venturina',
      gorgona_cfr:'gorgona', capraia_cfr:'capraia', portoferraio_cfr:'elba_nord',
      livorno_cfr:'livorno', viareggio_cfr:'viareggio', populonia_cfr:'canale_piombino'
    };
    var snapSavePromises = scfValid.map(function(st, idx) {
      var scfData = scfParsed[st.cfr];
      var omJ = scfOmResults[idx];
      var scfOm = omJ && omJ.current ? {
        wind_kt: Math.round(omJ.current.wind_speed_10m  * 10) / 10,
        gust_kt: Math.round(omJ.current.wind_gusts_10m  * 10) / 10,
        direction: omJ.current.wind_direction_10m,
        pressure_mb: Math.round(omJ.current.surface_pressure * 10) / 10
      } : { wind_kt: null, gust_kt: null, direction: null, pressure_mb: null };
      var mappedZone = CFR_TO_ZONE[st.id];
      if (!mappedZone || scfOm.wind_kt === null) return Promise.resolve();
      var scfNow2 = new Date(scfTs);
      var scfMins2 = scfNow2.getMinutes() < 30 ? '00' : '30';
      var scfSlotKey2 = 'snap:' + mappedZone + ':' + scfNow2.toISOString().slice(0,13) + '-' + scfMins2;
      // fix 2026-07-05: legge prima lo snapshot esistente e aggiorna solo i campi
      // che scrape_cfr conosce (vento + temp_air_real), preservando onde/temp
      // mare/pressione se gia' scritti da un altro processo nello stesso slot.
      // Prima un kvSet diretto sovrascriveva l'intera chiave, cancellando
      // silenziosamente dati scritti da altri processi nello stesso slot da 30min.
      return kvGet(scfSlotKey2, kvUrl, kvToken).catch(function(){ return null; }).then(function(existingSnap){
        var merged = existingSnap && typeof existingSnap === 'object' ? Object.assign({}, existingSnap) : {};
        merged.ts = scfTs;
        // fix 2026-07-05 (parte 2): non sovrascrivere piu' wind_speed/wind_dir/
        // wind_gust se già presenti (scritti dal processo "ricco" al centro-zona).
        // fix 2026-07-11 (audit A5): prima obs_source='cfr' veniva marcato ANCHE
        // quando il vento CFR non era stato scritto (perche' lo slot conteneva
        // gia' il valore OM del processo ricco): saveZoneSnapshot poi "preservava
        // come reale" un valore OM, e il filtro cfrSnaps14 in action=predict
        // includeva snapshot col vento del modello credendoli osservazioni.
        // Ora: (1) il dato reale CFR viene SEMPRE salvato nei campi dedicati
        // wind_*_cfr, indipendentemente dall'ordine di scrittura; (2) obs_source
        // ='cfr' e wind_source='cfr' solo se i campi principali sono davvero CFR.
        // 2026-07-11: scrape_cfr gira solo quando il dato CFR reale c'e'
        // (scfData.wind_kt appena scaricato). Il vento reale ha SEMPRE priorita'
        // sul valore OM di ripiego eventualmente gia' scritto in questo slot da
        // cron_snap: lo sovrascrive e marca wind_source='cfr'. Cosi' la
        // visualizzazione mostra il dato reale (non rosso) e le statistiche lo
        // contano come osservazione.
        merged.wind_speed = scfData.wind_kt;
        merged.wind_dir = scfData.dir_deg;
        merged.wind_gust = scfData.gust_kt;
        // Campi dedicati: il dato reale non va mai perso, qualunque sia l'ordine
        merged.wind_speed_cfr = scfData.wind_kt;
        merged.wind_dir_cfr   = scfData.dir_deg;
        merged.wind_gust_cfr  = scfData.gust_kt;
        merged.wind_speed_om = scfOm.wind_kt;
        merged.wind_dir_om = scfOm.direction;
        if (merged.pressure == null) merged.pressure = scfOm.pressure_mb;
        if (scfData.temp_air_real != null && !isNaN(scfData.temp_air_real)) merged.temp_air_real = scfData.temp_air_real;
        merged.obs_source = 'cfr';
        merged.wind_source = 'cfr';
        merged.obs_station = st.id;
        merged.obs_quota = st.quota || null;
        if (merged.wave_height === undefined) merged.wave_height = null;
        if (merged.wave_period === undefined) merged.wave_period = null;
        if (merged.wave_direction === undefined) merged.wave_direction = null;
        if (merged.wind_speed_850 === undefined) merged.wind_speed_850 = null;
        if (merged.wind_dir_850 === undefined) merged.wind_dir_850 = null;
        if (merged.ifs_wind_speed === undefined) merged.ifs_wind_speed = null;
        if (merged.ifs_wind_dir === undefined) merged.ifs_wind_dir = null;
        // 2026-11-10: la scadenza era 3 giorni (86400 * 3). Ma action=predict chiede SEMPRE 14 giorni di fotografie (336 ore, 672 slot) per ogni zona, e questo
        // kvSet RISCRIVEVA la chiave ad ogni giro con la scadenza corta anche quando cron_snap l'aveva scritta con 14 giorni: le zone collegate a una stazione
        // CFR (16 su 17) avevano una finestra di 3 giorni invece di 14 (Orbetello: 142 punti dati contro i 315 di Livorno; history-check sotto il 30%).
        // Scoperto leggendo i dati dell'archivio orario (72 ore esatte dal 7/11). Ora 14 giorni (SCF_SNAP_TTL), come saveZoneSnapshot.
        // Poi il record orario compatto dell'archivio (HSETNX: non sovrascrive uno piu' completo gia' scritto da cron_snap).
        return kvSet(scfSlotKey2, merged, SCF_SNAP_TTL, kvUrl, kvToken).catch(function(){}).then(function() { return zhWriteHourlyNX(mappedZone, merged, scfNow2, kvUrl, kvToken); }).catch(function(){});
      });
    });
    await Promise.all(snapSavePromises);

    // 2) Costruisce samples e salva in Redis (bias_samples, secondaria)
    var scfSavePromises = scfValid.map(function(st, idx) {
      var scfData = scfParsed[st.cfr];
      var omJ = scfOmResults[idx];
      var scfOm = omJ && omJ.current ? {
        wind_kt: Math.round(omJ.current.wind_speed_10m  * 10) / 10,
        gust_kt: Math.round(omJ.current.wind_gusts_10m  * 10) / 10,
        direction: omJ.current.wind_direction_10m,
        pressure_mb: Math.round(omJ.current.surface_pressure * 10) / 10
      } : { wind_kt: null, gust_kt: null, direction: null, pressure_mb: null };
      var scfArome = scfAromeNearestNow(scfAromeResults[idx]);
      var scfSample = {
        ts: scfTs,
        station: { wind_kt: scfData.wind_kt, gust_kt: scfData.gust_kt, direction: scfData.dir_deg, direction_txt: null, pressure_mb: null, temp_air_real: scfData.temp_air_real != null && !isNaN(scfData.temp_air_real) ? scfData.temp_air_real : null, source: 'cfr', quota: st.quota || null },
        om: scfOm,
        arome: scfArome,
        delta: scfOm.wind_kt !== null ? { wind_kt: Math.round((scfData.wind_kt - scfOm.wind_kt) * 10) / 10, dir_station: scfData.dir_deg, dir_om: scfOm.direction } : null,
        delta_arome: scfArome.wind_kt !== null ? { wind_kt: Math.round((scfData.wind_kt - scfArome.wind_kt) * 10) / 10, dir_station: scfData.dir_deg, dir_arome: scfArome.direction } : null
      };
      var scfKey2 = 'bias_samples:' + st.id;
      return kvGetList(scfKey2, kvUrl, kvToken).then(function(existing) {
        var list = Array.isArray(existing) ? existing : [];
        list.unshift(scfSample);
        if (list.length > 100) list.length = 100;
        // fix 2026-08-12: archivio persistente (bias_archive) -- mancava in
        // scrape_cfr, l'unica scrittura reale di bias_samples per 18 delle
        // stazioni CFR (Populonia, Viareggio CFR, Capraia CFR, Forte dei Marmi,
        // Casotto, Follonica, ecc.). Stesso pattern di scrape_stations, in
        // parallelo, non blocca il ritorno principale, errori ignorati.
        // fix 2026-08-12 (stesso giorno): rallentato a ~1/ora invece di ogni
        // ciclo (~ogni 30min) -- l'archivio serve alla diversita' di giorni,
        // non alla granularita' fine, e la scrittura raddoppiata su ~18
        // stazioni ha contribuito a esaurire la quota comandi Redis del piano
        // gratuito (500K/mese). Salta se l'ultimo campione archiviato ha meno
        // di 50 minuti.
        var scfBaKey = 'bias_archive:' + st.id;
        var scfBaP = kvGetList(scfBaKey, kvUrl, kvToken).then(function(baExisting){ // v2.14.79 (punto 29): la promessa ora si aspetta (sotto), prima Vercel poteva fermare la funzione prima della scrittura
          var baList = Array.isArray(baExisting) ? baExisting : [];
          if (baList.length > 0 && baList[0] && baList[0].ts &&
              (Date.now() - new Date(baList[0].ts).getTime()) < 50 * 60000) {
            return null; // troppo recente, salta questo giro
          }
          baList.unshift(scfSample);
          if (baList.length > 3000) baList.length = 3000;
          return kvSet(scfBaKey, baList, 31536000, kvUrl, kvToken);
        }).catch(function(){});
        return Promise.all([scfBaP, kvSet(scfKey2, list, 31536000, kvUrl, kvToken)]).then(function() {
          return { id: st.id, name: st.name, ok: true, wind_kt: scfData.wind_kt, dir: scfData.dir_deg, delta: scfSample.delta };
        });
      }).catch(function(e) {
        return { id: st.id, name: st.name, ok: false, error: e.message };
      });
    });
    // Stazioni senza dati
    var scfNoData = CFR_STATIONS.filter(function(st) {
      return !scfParsed[st.cfr] || scfParsed[st.cfr].wind_kt === null;
    }).map(function(st) { return { id: st.id, name: st.name, ok: false, error: 'no_data' }; });

    var scfResults = await Promise.all(scfSavePromises);
    scfResults = scfResults.concat(scfNoData);

    return res.status(200).json({ ts: scfTs, parsed: Object.keys(scfParsed).length, results: scfResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

// action=scrape_cfr_termo_check -- DIAGNOSTICA TEMPORANEA (2026-07-04): verifica
// se le nostre 18 stazioni CFR anemometriche hanno anche un termometro nella rete
// CFR termometrica (pagina separata, type=termo). Se il codice TOS coincide,
// abbiamo un dato di temperatura reale da poter usare al posto del modello.
// Da rimuovere una volta ottenuta la risposta -- non e' pensata per girare a cron.
if (action === 'scrape_cfr_termo_check') {
  try {
    var ourCfrCodes = ['TOS11000107','TOS03003145','TOS03006000','TOS03003269','TOS03003267',
      'TOS11000012','TOS11000508','TOS03002283','TOS11000013','TOS11000004','TOS02004055',
      'TOS11000011','TOS01005981','TOS01005251','TOS03000481','TOS03002300','TOS03002459','TOS11000006'];

    var termoHtml = await fetch('https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=termo', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html', 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
    }).then(function(r){ return r.text(); });

    // Prova prima lo stesso pattern usato per l'anemometrica, poi un fallback piu generico
    var tRe1 = /new Array\("(TOS\d+)","([^"]+)","([A-Z]{2})","([^"]*)","([^"]*)","(\d+)","([\d.\-]+)","([\d.\-]+)"([^)]*)\)/g;
    var tRe2 = /new Array\("(TOS\d+)"([^)]*)\)/g;

    var termoStations = {};
    var tM;
    while ((tM = tRe1.exec(termoHtml)) !== null) {
      if (!termoStations[tM[1]]) termoStations[tM[1]] = { name: tM[2], raw: tM.slice(0, 9) };
    }
    // Se il pattern specifico non matcha nulla, usa il fallback grezzo per vedere la struttura reale
    var rawSampleMatches = [];
    if (Object.keys(termoStations).length === 0) {
      var count = 0;
      while ((tM = tRe2.exec(termoHtml)) !== null && count < 5) {
        rawSampleMatches.push(tM[0]);
        if (!termoStations[tM[1]]) termoStations[tM[1]] = { raw: tM[0] };
        count++;
      }
      // continua a raccogliere tutti i codici anche oltre i primi 5, solo senza salvarli come esempio
      while ((tM = tRe2.exec(termoHtml)) !== null) {
        if (!termoStations[tM[1]]) termoStations[tM[1]] = { raw: tM[0] };
      }
    }

    var overlap = ourCfrCodes.filter(function(c){ return termoStations[c] !== undefined; });
    var noOverlap = ourCfrCodes.filter(function(c){ return termoStations[c] === undefined; });

    return res.status(200).json({
      ok: true,
      termo_stations_found_total: Object.keys(termoStations).length,
      our_stations_with_thermometer: overlap.map(function(c){ return { code: c, data: termoStations[c] }; }),
      our_stations_without_thermometer: noOverlap,
      raw_sample_if_pattern_unknown: rawSampleMatches,
      html_length: termoHtml.length
    });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'scrape_web') {
  try {
    var swAdminKey = req.query.k || '';
    var swSec = req.query.secret || '';
    var swCronSecret = process.env.CRON_SECRET || null;
    if (!kOk(swAdminKey) && (!swCronSecret || swSec !== swCronSecret)) return res.status(401).json({ error: 'Unauthorized' });
    var swStations = [
      { id: 'viareggio',    name: 'Viareggio',      url: 'https://www.meteonetwork.eu/it/weather-station/tsc508-stazione-meteorologica-di-viareggio-lungomare', lat: 43.870, lon: 10.230 },
      { id: 'bocca_arno',   name: 'Bocca d Arno',   url: 'https://www.meteonetwork.eu/it/weather-station/tsc431-stazione-meteorologica-di-bocca-darno',          lat: 43.680, lon: 10.270 },
      { id: 'capraia_w',    name: 'Capraia Monte',  url: 'https://www.meteonetwork.eu/it/weather-station/tsc578-stazione-meteorologica-di-capraia-isola',         lat: 43.053, lon: 9.838  },
      { id: 'populonia',    name: 'Populonia',       url: 'https://www.meteonetwork.eu/it/weather-station/tsc539-stazione-meteorologica-di-populonia',             lat: 42.987731, lon: 10.537734 },
      { id: 'portoferraio', name: 'Portoferraio',    url: 'https://www.meteonetwork.eu/it/weather-station/tsc621-stazione-meteorologica-di-portoferraio',          lat: 42.813, lon: 10.368 },
      { id: 'alberese',     name: 'Alberese',        url: 'https://www.meteonetwork.eu/it/weather-station/tsc712-stazione-meteorologica-di-alberese',              lat: 42.671, lon: 11.107 },
      { id: 'luri',         name: 'Luri (Corsica)',  url: 'https://www.meteonetwork.eu/it/weather-station/fr0370-stazione-meteorologica-di-luri',                  lat: 42.982, lon: 9.389  }
    ];
    var swFilter = req.query.station || null;
    if (swFilter) swStations = swStations.filter(function(s){ return s.id === swFilter; });
    var swTs = new Date().toISOString();

    // Processa una singola stazione: fetch HTML+OM+AROME, parsing, salvataggio. Eseguito in parallelo per tutte le stazioni.
    async function swProcessStation(swSt) {
      try {
        var swCtrl = new AbortController();
        var swTimer = setTimeout(function(){ swCtrl.abort(); }, 6000);
        var swHtml;
        try {
          swHtml = await fetch(swSt.url, { signal: swCtrl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' } }).then(function(r){ return r.text(); });
        } finally { clearTimeout(swTimer); }
        var swKmh, swDirTxt, swKn, swDir, swGustKn;
        if (swSt.parser === 'windfinder') {
          // Formato Windfinder: "X kts" seguito da direzione testuale inglese (es. "Northwest", "North-Northeast")
          // NOTA: regex da verificare/affinare al primo test in produzione - markup HTML reale non ispezionabile da qui
          var swWfMatch = swHtml.match(/([\d.]+)\s*kts?[\s\S]{0,80}?(North-?North-?East|North-?North-?West|South-?South-?East|South-?South-?West|East-?North-?East|East-?South-?East|West-?North-?West|West-?South-?West|North-?East|North-?West|South-?East|South-?West|North|South|East|West)/i);
          swKn = swWfMatch ? parseFloat(swWfMatch[1]) : null;
          swDirTxt = swWfMatch ? swWfMatch[2].trim() : null;
          swKmh = null; // gia' in nodi, non serve conversione
          var swWfDirMap = {
            'north':0,'north-northeast':22,'northeast':45,'east-northeast':67,'east':90,'east-southeast':112,'southeast':135,'south-southeast':157,
            'south':180,'south-southwest':202,'southwest':225,'west-southwest':247,'west':270,'west-northwest':292,'northwest':315,'north-northwest':337
          };
          var swDirKey = swDirTxt ? swDirTxt.toLowerCase().replace(/\s+/g,'') : null;
          swDir = (swDirKey && swWfDirMap[swDirKey] !== undefined) ? swWfDirMap[swDirKey] : null;
        } else if (swSt.parser === 'meteosystem') {
          // Formato Meteo System (es. Vada): "Velocita attuale: 1.7 kt W" / "Raffica giornaliera: 13.9 kt"
          // NOTA: regex da verificare/affinare al primo test in produzione - markup HTML reale non ispezionabile da qui
          var swMsSpeedMatch = swHtml.match(/Velocit[a\u00e0]\s*attuale:?[\s\S]{0,150}?([\d.]+)\s*kt/i);
          var swMsDirMatch = swHtml.match(/Velocit[a\u00e0]\s*attuale:?[\s\S]{0,150}?[\d.]+\s*kt[\s\S]{0,60}?\b([NSEW]{1,3})\b/i);
          var swMsGustMatch = swHtml.match(/Raffica\s*giornaliera:?[\s\S]{0,150}?([\d.]+)\s*kt/i);
          swKn = swMsSpeedMatch ? parseFloat(swMsSpeedMatch[1]) : null;
          swDirTxt = swMsDirMatch ? swMsDirMatch[1].trim().toUpperCase() : null;
          swKmh = null;
          swGustKn = swMsGustMatch ? parseFloat(swMsGustMatch[1]) : null;
          var swMsDirMap = { 'N':0,'NNE':22,'NE':45,'ENE':67,'E':90,'ESE':112,'SE':135,'SSE':157,'S':180,'SSW':202,'SW':225,'WSW':247,'W':270,'WNW':292,'NW':315,'NNW':337 };
          swDir = (swDirTxt && swMsDirMap[swDirTxt] !== undefined) ? swMsDirMap[swDirTxt] : null;
        } else {
          // Pattern: Vento <br> 3.2 km/h (SSW)
          var swMatch = swHtml.match(/Vento\s*<br>\s*([\d.]+)\s*km\/h\s*\(([^)]+)\)/i);
          swKmh = swMatch ? parseFloat(swMatch[1]) : null;
          swDirTxt = swMatch ? swMatch[2].trim() : null;
          swKn = swKmh !== null ? Math.round(swKmh / 1.852 * 10) / 10 : null;
          // Converti direzione testuale in gradi
          var swDirMap = { 'N':0,'NNE':22,'NE':45,'ENE':67,'E':90,'ESE':112,'SE':135,'SSE':157,'S':180,'SSW':202,'SW':225,'WSW':247,'W':270,'WNW':292,'NW':315,'NNW':337 };
          swDir = (swDirTxt && swDirMap[swDirTxt] !== undefined) ? swDirMap[swDirTxt] : null;
        }
        // Fetch OM e AROME in parallelo tra loro (non sequenziali) per risparmiare tempo nel budget totale
        var swOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + swSt.lat + '&longitude=' + swSt.lon + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
        var swAromeUrl = 'https://api.open-meteo.com/v1/meteofrance?latitude=' + swSt.lat + '&longitude=' + swSt.lon + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1';
        var swOmPromise = fetch(swOmUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
        var swAromePromise = fetch(swAromeUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
        var swParallelResults = await Promise.all([swOmPromise, swAromePromise]);
        var swOmJson = swParallelResults[0];
        var swAromeJson = swParallelResults[1];
        var swOm = {
          wind_kt:     (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.wind_speed_10m  * 10) / 10 : null,
          gust_kt:     (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.wind_gusts_10m  * 10) / 10 : null,
          direction:   (swOmJson && swOmJson.current) ? swOmJson.current.wind_direction_10m : null,
          pressure_mb: (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.surface_pressure * 10) / 10 : null
        };
        var swArome = { wind_kt: null, gust_kt: null, direction: null };
        if (swAromeJson && swAromeJson.hourly && Array.isArray(swAromeJson.hourly.time)) {
          var swNowMs = Date.now();
          var swBestIdx = -1, swBestDiff = Infinity;
          for (var swJ = 0; swJ < swAromeJson.hourly.time.length; swJ++) {
            var swDiff = Math.abs(new Date(swAromeJson.hourly.time[swJ] + 'Z').getTime() - swNowMs);
            if (swDiff < swBestDiff) { swBestDiff = swDiff; swBestIdx = swJ; }
          }
          if (swBestIdx !== -1) {
            var swW = swAromeJson.hourly.wind_speed_10m ? swAromeJson.hourly.wind_speed_10m[swBestIdx] : null;
            var swG = swAromeJson.hourly.wind_gusts_10m ? swAromeJson.hourly.wind_gusts_10m[swBestIdx] : null;
            var swD = swAromeJson.hourly.wind_direction_10m ? swAromeJson.hourly.wind_direction_10m[swBestIdx] : null;
            swArome = {
              wind_kt: (swW !== null && swW !== undefined) ? Math.round(swW * 10) / 10 : null,
              gust_kt: (swG !== null && swG !== undefined) ? Math.round(swG * 10) / 10 : null,
              direction: (swD !== null && swD !== undefined) ? Math.round(swD) : null
            };
          }
        }
        var swStation = { wind_kt: swKn, gust_kt: (swGustKn !== undefined && swGustKn !== null && !isNaN(swGustKn)) ? swGustKn : null, direction: swDir, direction_txt: swDirTxt, source: 'mnw_web' };
        var swSample = {
          ts: swTs,
          station: swKn !== null ? swStation : null,
          om: swOm,
          arome: swArome,
          delta: swKn !== null ? {
            wind_kt: swOm.wind_kt !== null ? Math.round((swKn - swOm.wind_kt) * 10) / 10 : null
          } : null,
          delta_arome: swKn !== null ? {
            wind_kt: swArome.wind_kt !== null ? Math.round((swKn - swArome.wind_kt) * 10) / 10 : null
          } : null
        };
        // Salva in Redis
        var swKey = 'bias_samples:' + swSt.id;
        var swExisting = await kvGetList(swKey, kvUrl, kvToken);
        var swList = Array.isArray(swExisting) ? swExisting : [];
        swList.unshift(swSample);
        if (swList.length > 100) swList.length = 100;
        await kvSet(swKey, swList, 31536000, kvUrl, kvToken);
        // fix 2026-08-12: archivio persistente (bias_archive) -- mancava in
        // scrape_web (Alberese e le altre stazioni MeteoNetwork sito). Stesso
        // pattern di scrape_stations. Rallentato a ~1/ora (stesso giorno):
        // salta se l'ultimo campione archiviato ha meno di 50 minuti -- vedi
        // nota estesa in scrape_cfr sul motivo (quota comandi Redis).
        try {
          var swBaKey = 'bias_archive:' + swSt.id;
          var swBaExisting = await kvGetList(swBaKey, kvUrl, kvToken);
          var swBaList = Array.isArray(swBaExisting) ? swBaExisting : [];
          var swBaTooRecent = swBaList.length > 0 && swBaList[0] && swBaList[0].ts &&
            (Date.now() - new Date(swBaList[0].ts).getTime()) < 50 * 60000;
          if (!swBaTooRecent) {
            swBaList.unshift(swSample);
            if (swBaList.length > 3000) swBaList.length = 3000;
            await kvSet(swBaKey, swBaList, 31536000, kvUrl, kvToken);
          }
        } catch(swBaErr) {}
        return { id: swSt.id, name: swSt.name, ok: swKn !== null, sample: swSample };
      } catch(swE) {
        return { id: swSt.id, name: swSt.name, ok: false, error: swE.message };
      }
    }

    var swResults = [];
    for (var swI = 0; swI < swStations.length; swI++) {
      swResults.push(await swProcessStation(swStations[swI]));
    }
    // Ricalcola stats per stazioni web
    var swStats = {};
    for (var swSi = 0; swSi < swStations.length; swSi++) {
      var swSid = swStations[swSi].id;
      var swSamples = await kvGet('bias_samples:' + swSid, kvUrl, kvToken);
      if (!Array.isArray(swSamples)) { swStats[swSid] = null; continue; }
      var swValid = swSamples.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
      swStats[swSid] = swValid.length > 0 ? {
        n_wind: swValid.length,
        mean_delta_wind: Math.round(swValid.reduce(function(a,s){ return a + s.delta.wind_kt; }, 0) / swValid.length * 10) / 10
      } : null;
    }
    return res.status(200).json({ ts: swTs, results: swResults, stats: swStats });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// Utility: gradi -> sigla cardinale a 16 punti (usata da scrape_web2/windfinder)
function degToCardEngine(deg) {
  var dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  var idx = Math.round(deg / 22.5) % 16;
  if (idx < 0) idx += 16;
  return dirs[idx];
}

// action=scrape_web2&k=<NAUTILUS_KEY> -- stazioni Windfinder/Meteosystem (dominio diverso da MeteoNetwork, separate per non saturare il budget tempo della funzione insieme alle 6 stazioni MNW)
if (action === 'scrape_web2') {
  try {
    var sw2AdminKey = req.query.k || '';
    var sw2Sec = req.query.secret || '';
    var sw2CronSecret = process.env.CRON_SECRET || null;
    if (!kOk(sw2AdminKey) && (!sw2CronSecret || sw2Sec !== sw2CronSecret)) return res.status(401).json({ error: 'Unauthorized' });
    var sw2Stations = [
      { id: 'barcaggio',          name: 'Barcaggio (Corsica)',        url: 'https://www.windfinder.com/report/barcaggio_corse', lat: 43.0058, lon: 9.4045, parser: 'windfinder' },
      { id: 'bonifacio_pertusato', name: 'Bonifacio - Cap Pertusato', url: 'https://www.windfinder.com/report/bonifacio',        lat: 41.3739, lon: 9.1783, parser: 'windfinder' },
      { id: 'livorno_porto',      name: 'Livorno Porto',              url: 'https://www.windfinder.com/report/porto-di-livorno', lat: 43.5525, lon: 10.3014, parser: 'windfinder' },
      { id: 'vada', name: 'Vada (Camping Tripesce)', url: 'http://www.meteosystem.com/wlip/vada/', lat: 43.3550, lon: 10.4280, parser: 'meteosystem' }
    ];
    var sw2Filter = req.query.station || null;
    if (sw2Filter) sw2Stations = sw2Stations.filter(function(s){ return s.id === sw2Filter; });
    var sw2Ts = new Date().toISOString();

    async function sw2ProcessStation(swSt) {
      try {
        var swCtrl = new AbortController();
        var swTimer = setTimeout(function(){ swCtrl.abort(); }, 8000);
        var swHtml;
        try {
          swHtml = await fetch(swSt.url, { signal: swCtrl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' } }).then(function(r){ return r.text(); });
        } finally { clearTimeout(swTimer); }
        var swKn, swDirTxt, swDir, swGustKn;
        if (swSt.parser === 'windfinder') {
          // Formato reale confermato 18 giugno su pagina /report/: JSON embedded astro-island con initCC: {"wd":[0,11],"ws":[0,1],"wg":[0,...]}
          // fix 2026-08-28: il commento originale diceva "ws/wg gia' in nodi,
          // nessuna conversione necessaria" -- FALSO, mai verificato. Confermato
          // con 3 confronti indipendenti in giorni diversi (Livorno Porto e
          // Bonifacio Cap Pertusato) che il valore di Windfinder mostrato a
          // video e' sempre ~1.94x il valore che leggevamo -- il campo e' in
          // m/s, non in nodi. Corretto qui: moltiplicato per 1.94384 (fattore
          // esatto m/s->nodi), sia per il vento medio sia per la raffica
          // (stesso campo "wg", stessa unita' presunta).
          var swWfSpeedMatch = swHtml.match(/&quot;ws&quot;:\[0,([\d.]+)\]/);
          var swWfDirMatch = swHtml.match(/&quot;wd&quot;:\[0,([\d.]+)\]/);
          var swWfGustMatch = swHtml.match(/&quot;wg&quot;:\[0,([\d.]+)\]/);
          var swWfDtlMatch = swHtml.match(/&quot;dtl&quot;:\[0,&quot;([^&]+)&quot;\]/);
          swKn = swWfSpeedMatch ? Math.round(parseFloat(swWfSpeedMatch[1]) * 1.94384 * 10) / 10 : null;
          swDir = swWfDirMatch ? Math.round(parseFloat(swWfDirMatch[1])) : null;
          swDirTxt = (swDir !== null) ? degToCardEngine(swDir) : null;
          swGustKn = swWfGustMatch ? Math.round(parseFloat(swWfGustMatch[1]) * 1.94384 * 10) / 10 : null;
          var swObsTime = swWfDtlMatch ? swWfDtlMatch[1] : null;
        } else if (swSt.parser === 'meteosystem') {
          // Formato reale confermato 18 giugno: 'Velocit&agrave; attuale:<br /><strong><span class="temp">2.6</span></strong>... <span class="valor2">kt <strong>SSE</strong></span>'
          var swMsSpeedMatch = swHtml.match(/Velocit&agrave;\s*attuale:?[\s\S]{0,200}?class="temp">([\d.]+)</i);
          var swMsDirMatch = swHtml.match(/Velocit&agrave;\s*attuale:?[\s\S]{0,250}?class="valor2">\s*kt\s*<strong>\s*([NSEW]{1,3})\s*<\/strong>/i);
          var swMsGustMatch = swHtml.match(/Raffica\s*giornaliera:?[\s\S]{0,250}?([\d.]+)\s*<\/strong>\s*kt/i);
          swKn = swMsSpeedMatch ? parseFloat(swMsSpeedMatch[1]) : null;
          swDirTxt = swMsDirMatch ? swMsDirMatch[1].trim().toUpperCase() : null;
          swGustKn = swMsGustMatch ? parseFloat(swMsGustMatch[1]) : null;
          var swMsDirMap = { 'N':0,'NNE':22,'NE':45,'ENE':67,'E':90,'ESE':112,'SE':135,'SSE':157,'S':180,'SSW':202,'SW':225,'WSW':247,'W':270,'WNW':292,'NW':315,'NNW':337 };
          swDir = (swDirTxt && swMsDirMap[swDirTxt] !== undefined) ? swMsDirMap[swDirTxt] : null;
        }
        var swOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + swSt.lat + '&longitude=' + swSt.lon + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
        var swAromeUrl = 'https://api.open-meteo.com/v1/meteofrance?latitude=' + swSt.lat + '&longitude=' + swSt.lon + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1';
        var swOmPromise = fetch(swOmUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
        var swAromePromise = fetch(swAromeUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
        var swParallelResults = await Promise.all([swOmPromise, swAromePromise]);
        var swOmJson = swParallelResults[0];
        var swAromeJson = swParallelResults[1];
        var swOm = {
          wind_kt:     (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.wind_speed_10m  * 10) / 10 : null,
          gust_kt:     (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.wind_gusts_10m  * 10) / 10 : null,
          direction:   (swOmJson && swOmJson.current) ? swOmJson.current.wind_direction_10m : null,
          pressure_mb: (swOmJson && swOmJson.current) ? Math.round(swOmJson.current.surface_pressure * 10) / 10 : null
        };
        var swArome = { wind_kt: null, gust_kt: null, direction: null };
        if (swAromeJson && swAromeJson.hourly && Array.isArray(swAromeJson.hourly.time)) {
          var swNowMs = Date.now();
          var swBestIdx = -1, swBestDiff = Infinity;
          for (var swJ = 0; swJ < swAromeJson.hourly.time.length; swJ++) {
            var swDiff = Math.abs(new Date(swAromeJson.hourly.time[swJ] + 'Z').getTime() - swNowMs);
            if (swDiff < swBestDiff) { swBestDiff = swDiff; swBestIdx = swJ; }
          }
          if (swBestIdx !== -1) {
            var swW = swAromeJson.hourly.wind_speed_10m ? swAromeJson.hourly.wind_speed_10m[swBestIdx] : null;
            var swG = swAromeJson.hourly.wind_gusts_10m ? swAromeJson.hourly.wind_gusts_10m[swBestIdx] : null;
            var swD = swAromeJson.hourly.wind_direction_10m ? swAromeJson.hourly.wind_direction_10m[swBestIdx] : null;
            swArome = {
              wind_kt: (swW !== null && swW !== undefined) ? Math.round(swW * 10) / 10 : null,
              gust_kt: (swG !== null && swG !== undefined) ? Math.round(swG * 10) / 10 : null,
              direction: (swD !== null && swD !== undefined) ? Math.round(swD) : null
            };
          }
        }
        var swStation = { wind_kt: swKn, gust_kt: (swGustKn !== undefined && swGustKn !== null && !isNaN(swGustKn)) ? swGustKn : null, direction: swDir, direction_txt: swDirTxt, source: 'mnw_web', obs_time: (typeof swObsTime !== 'undefined' ? swObsTime : null) };
        var swSample = {
          ts: sw2Ts,
          station: swKn !== null ? swStation : null,
          om: swOm,
          arome: swArome,
          delta: swKn !== null ? { wind_kt: swOm.wind_kt !== null ? Math.round((swKn - swOm.wind_kt) * 10) / 10 : null } : null,
          delta_arome: swKn !== null ? { wind_kt: swArome.wind_kt !== null ? Math.round((swKn - swArome.wind_kt) * 10) / 10 : null } : null
        };
        var swKey = 'bias_samples:' + swSt.id;
        var swExisting = await kvGetList(swKey, kvUrl, kvToken);
        var swList = Array.isArray(swExisting) ? swExisting : [];
        // Anti-duplicato: se la stazione ha obs_time e coincide con l'ultimo campione salvato, e' la stessa osservazione gia' registrata - non duplicare
        var swIsDuplicate = swStation.obs_time && swList.length > 0 && swList[0].station && swList[0].station.obs_time === swStation.obs_time;
        if (swIsDuplicate) {
          return { id: swSt.id, name: swSt.name, ok: swKn !== null, sample: swSample, skipped_duplicate: true };
        }
        // 2026-10-27: osservazione con orario successivo alla cattura = riga di previsione, non una misura: non si salva.
        if (windfinderObsInFuture(swStation.obs_time, sw2Ts)) {
          return { id: swSt.id, name: swSt.name, ok: false, skipped_future_obs: true, obs_time: swStation.obs_time };
        }
        swList.unshift(swSample);
        if (swList.length > 100) swList.length = 100;
        await kvSet(swKey, swList, 31536000, kvUrl, kvToken);
        // fix 2026-08-12: archivio persistente (bias_archive) -- mancava in
        // scrape_web2 (Livorno Porto, Barcaggio, Bonifacio Cap Pertusato, Vada
        // da Windfinder/Meteosystem). Dopo il controllo anti-duplicato: se e'
        // un duplicato non si scrive nemmeno qui, stessa logica del principale.
        // Rallentato a ~1/ora (stesso giorno) -- vedi nota estesa in scrape_cfr.
        try {
          var sw2BaKey = 'bias_archive:' + swSt.id;
          var sw2BaExisting = await kvGetList(sw2BaKey, kvUrl, kvToken);
          var sw2BaList = Array.isArray(sw2BaExisting) ? sw2BaExisting : [];
          var sw2BaTooRecent = sw2BaList.length > 0 && sw2BaList[0] && sw2BaList[0].ts &&
            (Date.now() - new Date(sw2BaList[0].ts).getTime()) < 50 * 60000;
          if (!sw2BaTooRecent) {
            sw2BaList.unshift(swSample);
            if (sw2BaList.length > 3000) sw2BaList.length = 3000;
            await kvSet(sw2BaKey, sw2BaList, 31536000, kvUrl, kvToken);
          }
        } catch(sw2BaErr) {}
        return { id: swSt.id, name: swSt.name, ok: swKn !== null, sample: swSample };
      } catch(swE) {
        return { id: swSt.id, name: swSt.name, ok: false, error: swE.message };
      }
    }

    var sw2Results = await Promise.all(sw2Stations.map(sw2ProcessStation));
    // 2026-10-28: salvataggio orario dei modelli sui punti delle stazioni manuali, agganciato a questo giro
    // (ogni 30 minuti, leggero) per non chiedere a M un nuovo cron; fa qualcosa solo la prima volta di ogni ora
    // (chiave manual_models_last). Tetto di 5 secondi e nessun errore propagato: non deve mai ritardare o far
    // fallire la raccolta delle stazioni; se non finisce, la prossima chiamata riprova.
    var sw2Mm = null;
    try {
      sw2Mm = await Promise.race([
        manualModelsTick(kvUrl, kvToken, { source: 'scrape_web2', timeoutMs: 4000 }),
        new Promise(function(resolve){ setTimeout(function(){ resolve({ timeout: true }); }, 5000); })
      ]);
    } catch(sw2MmErr) { sw2Mm = { error: sw2MmErr.message }; }
    return res.status(200).json({ ts: sw2Ts, results: sw2Results, manual_models: sw2Mm });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=windfinder_raw_check&station=livorno_porto -- sola
// lettura, nessuna scrittura. Aggiunta 2026-08-26 dopo il sospetto che il
// campo "ws" letto oggi da scrape_web2 per Livorno Porto non sia il valore
// istantaneo mostrato a video. Confermato 28/8: la pagina contiene una
// grande tabella storica/previsionale (decine di coppie ws/wd, ciascuna
// presumibilmente con un proprio orario), non un singolo dato -- il primo
// "ws"/"wd" trovato nella pagina appartiene per puro caso a un widget di
// conversione unita' di misura di esempio (label "Wind speed tables and
// conversions"), non all'osservazione reale. v2.14.21: invece di prendere
// il primo ws/wd della pagina, cerca TUTTE le occorrenze di "dtl" (etichetta
// orario) e per ciascuna guarda il testo vicino (finestra 400 caratteri) per
// il ws/wd piu' prossimo -- poi sceglie il record con l'orario piu' vicino
// ad ADESSO. Nessuna certezza che la struttura sia questa (non verificabile
// senza vedere il sorgente pagina con strumenti sviluppatore, non disponibili
// da iPad) -- e' un tentativo di ricostruzione, da verificare a occhio
// confrontando closest_to_now con quello che si vede aprendo la pagina nello
// stesso momento. RISOLTO 2026-08-28: confermato con 3 confronti indipendenti
// in giorni diversi che il campo e' in m/s, non in nodi -- fix applicato in
// scrape_web2/station_refresh (moltiplicato per 1.94384). Questa diagnostica
// resta invariata (valori grezzi, non convertiti) per poter continuare a fare
// confronti diretti in futuro se servisse.
if (action === 'windfinder_raw_check') {
  try {
    var wrcStations = {
      livorno_porto: 'https://www.windfinder.com/report/porto-di-livorno',
      barcaggio: 'https://www.windfinder.com/report/barcaggio_corse',
      bonifacio_pertusato: 'https://www.windfinder.com/report/bonifacio'
    };
    var wrcStation = req.query.station || 'livorno_porto';
    var wrcUrl = Object.prototype.hasOwnProperty.call(wrcStations, wrcStation) ? wrcStations[wrcStation] : null; // v2.14.76: tolto url= libero (scaricava qualsiasi indirizzo dal server)
    if (!wrcUrl) return res.status(400).json({ error: 'stazione non riconosciuta', available: Object.keys(wrcStations) });
    var wrcHtml = await fetch(wrcUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined
    }).then(function(r){ return r.text(); });

    // Vecchio parsing (identico a scrape_web2) -- tenuto per confronto, ma
    // ormai sappiamo che prende il primo ws/wd della pagina, non "adesso"
    var wrcProdSpeed = wrcHtml.match(/&quot;ws&quot;:\[0,([\d.]+)\]/);
    var wrcProdDir = wrcHtml.match(/&quot;wd&quot;:\[0,([\d.]+)\]/);
    var wrcProdGust = wrcHtml.match(/&quot;wg&quot;:\[0,([\d.]+)\]/);

    // Nuovo tentativo: ogni "dtl" (orario) e il ws/wd piu' vicino a lei nel testo
    var wrcDtlRe = /&quot;dtl&quot;:\[0,&quot;([^&]+)&quot;\]/g;
    var wrcRecords = [];
    var wrcDtlM;
    while ((wrcDtlM = wrcDtlRe.exec(wrcHtml)) !== null) {
      var wrcIdx = wrcDtlM.index;
      var wrcWindow = wrcHtml.slice(Math.max(0, wrcIdx - 400), Math.min(wrcHtml.length, wrcIdx + 400));
      var wrcWsNear = wrcWindow.match(/&quot;ws&quot;:\[0,([\d.]+)\]/);
      var wrcWdNear = wrcWindow.match(/&quot;wd&quot;:\[0,([\d.]+)\]/);
      wrcRecords.push({
        time_text: wrcDtlM[1],
        wind_kt_nearby: wrcWsNear ? parseFloat(wrcWsNear[1]) : null,
        direction_nearby: wrcWdNear ? Math.round(parseFloat(wrcWdNear[1])) : null
      });
    }
    var wrcNowMs = Date.now();
    var wrcBest = null, wrcBestDiffMin = Infinity;
    wrcRecords.forEach(function(r){
      var t = Date.parse(r.time_text);
      if (isNaN(t)) return;
      var diffMin = Math.abs(t - wrcNowMs) / 60000;
      if (diffMin < wrcBestDiffMin) { wrcBestDiffMin = diffMin; wrcBest = r; }
    });

    return res.status(200).json({
      ts: new Date().toISOString(),
      station: wrcStation,
      url: wrcUrl,
      old_first_match_in_page: {
        wind_kt: wrcProdSpeed ? parseFloat(wrcProdSpeed[1]) : null,
        direction: wrcProdDir ? Math.round(parseFloat(wrcProdDir[1])) : null,
        gust_kt: wrcProdGust ? parseFloat(wrcProdGust[1]) : null,
        nota: 'quasi certamente NON il dato attuale -- vedi closest_to_now'
      },
      closest_to_now: wrcBest ? {
        time_text: wrcBest.time_text,
        wind_kt: wrcBest.wind_kt_nearby,
        direction: wrcBest.direction_nearby,
        minutes_from_now: Math.round(wrcBestDiffMin)
      } : null,
      records_found: wrcRecords.length,
      all_records: wrcRecords,
      html_length: wrcHtml.length,
      note: 'Confronta closest_to_now con quello mostrato APRENDO ' + wrcUrl + ' nel browser nello stesso momento (tocca il grafico sul punto piu recente). Se ancora diverso, guardare a occhio in all_records quale voce (per orario) corrisponde meglio.'
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=note_save -- POST, richiede k=<NAUTILUS_KEY> o secret. Salva un
// blocco di testo libero (report, dati grezzi, appunti) sotto un id a scelta,
// leggibile poi con action=note_get&id=X. Aggiunta 2026-09-14: invece di
// incollare ogni report in chat, M lo salva qui e da' l'URL di lettura a
// Claude (che puo' leggere URL forniti direttamente dall'utente). Corpo
// JSON richiesto: {"id":"nome-breve", "text":"..."}. Tetto 5MB per nota
// (limite reale di Upstash: 10MB/richiesta, 100MB/valore -- 5MB lascia
// margine per l'incapsulamento JSON. Il tetto sui comandi Redis, causa
// dell'incidente di agosto, riguardava il NUMERO di comandi, non la
// dimensione di uno singolo -- alzare questo valore non lo rischia).
// Indice separato (note_index, tetto 200 voci, le piu' vecchie escono) per action=note_list.
if (action === 'note_save') {
  try {
    var nsK = req.query.k || '';
    var nsSecret = req.query.secret || '';
    var nsCronSecret = process.env.CRON_SECRET || '';
    if (!kOk(nsK) && (!nsCronSecret || nsSecret !== nsCronSecret)) return res.status(401).json({ error: 'Unauthorized' });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Serve POST con corpo JSON {id, text}' });
    var nsBody = req.body || {};
    var nsId = (nsBody.id || '').toString().trim().slice(0, 64).replace(/[^a-zA-Z0-9_-]/g, '-');
    var nsText = (nsBody.text || '').toString();
    if (!nsId) return res.status(400).json({ error: 'Manca id' });
    if (!nsText) return res.status(400).json({ error: 'Manca text' });
    if (nsText.length > 5000000) return res.status(400).json({ error: 'Testo troppo lungo (tetto 5MB), spezzalo in piu note' });
    var nsSavedAt = new Date().toISOString();
    await kvSet('note:' + nsId, { id: nsId, text: nsText, saved_at: nsSavedAt, size: nsText.length }, 15552000, kvUrl, kvToken); // 180 giorni
    // Aggiorna indice
    var nsIndex = await kvGet('note_index', kvUrl, kvToken);
    nsIndex = Array.isArray(nsIndex) ? nsIndex : [];
    nsIndex = nsIndex.filter(function(n){ return n.id !== nsId; }); // rimuove vecchia voce se sovrascritta
    nsIndex.unshift({ id: nsId, saved_at: nsSavedAt, size: nsText.length });
    if (nsIndex.length > 200) nsIndex.length = 200;
    await kvSet('note_index', nsIndex, 15552000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, id: nsId, saved_at: nsSavedAt, size: nsText.length, read_url: '/api/engine?action=note_get&id=' + encodeURIComponent(nsId) });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=note_get&id=X -- sola lettura, pubblica (nessun secret
// -- sono report diagnostici del progetto, non dati sensibili). Restituisce
// il testo grezzo (text/plain), cosi' e' leggibile direttamente senza
// disincartare JSON.
if (action === 'note_get') {
  try {
    var ngId = (req.query.id || '').toString().trim().slice(0, 64).replace(/[^a-zA-Z0-9_-]/g, '-');
    if (!ngId) return res.status(400).json({ error: 'Manca id' });
    var ngNote = await kvGet('note:' + ngId, kvUrl, kvToken);
    if (!ngNote) return res.status(404).json({ error: 'Nota non trovata: ' + ngId });
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send('[' + ngNote.saved_at + ' -- id: ' + ngNote.id + ']\n\n' + ngNote.text);
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=note_list -- sola lettura, pubblica. Elenca tutte le
// note salvate (id, data, dimensione), piu' recenti prima.
if (action === 'note_list') {
  try {
    var nlIndex = await kvGet('note_index', kvUrl, kvToken);
    nlIndex = Array.isArray(nlIndex) ? nlIndex : [];
    return res.status(200).json({ count: nlIndex.length, notes: nlIndex });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=livornometeo_submit -- POST, richiede k=<NAUTILUS_KEY>. Aggiunta
// 2026-10-09: salva una lettura MANUALE di Livornometeo (velocita+direzione),
// estratta da M con un bookmarklet direttamente dal sito (mai scraping
// automatico -- il bookmarklet legge solo cio' che il browser di M ha gia'
// ricevuto per la sua visita, nessuna richiesta nuova al sito). Salvata sotto
// un id SEPARATO ('livornometeo_porto'), mai dentro 'livorno_porto'
// (Windfinder) -- principio del progetto: non mescolare mai due fonti fisiche
// diverse nello stesso contenitore. Stesso schema/forma di bias_samples usato
// da scrape_web2 e le altre fonti (station+om+arome+delta), cosi' questo nuovo
// "finto scraper manuale" si comporta come una fonte vera per tutti gli
// strumenti gia' esistenti (bias_history, confronto-modelli.html, ecc) --
// nessun ricalcolo necessario altrove per leggerlo.
if (action === 'livornometeo_submit') {
  try {
    var lsK = req.query.k || '';
    if (!kOk(lsK)) return res.status(401).json({ error: 'Unauthorized' });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Serve POST con corpo JSON {speed, direction}' });
    var lsBody = req.body || {};
    var lsSpeed = parseFloat(lsBody.speed);
    var lsDir = parseFloat(lsBody.direction);
    if (isNaN(lsSpeed) || isNaN(lsDir)) return res.status(400).json({ error: 'speed e direction richiesti, numerici' });
    if (lsSpeed < 0 || lsSpeed > 150 || lsDir < 0 || lsDir > 360) return res.status(400).json({ error: 'speed 0-150 kn e direction 0-360 gradi' }); // v2.14.79 (punto 25)
    var LS_LAT = 43.549682, LS_LON = 10.292348; // LivornoPorto# -- 19/11/2026: coordinate nuove indicate da M (prima 43.5497, 10.2950); stesse di mappa2

    var lsOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + LS_LAT + '&longitude=' + LS_LON + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
    var lsAromeUrl = 'https://api.open-meteo.com/v1/meteofrance?latitude=' + LS_LAT + '&longitude=' + LS_LON + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1';
    var lsOmPromise = fetch(lsOmUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
    var lsAromePromise = fetch(lsAromeUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
    var lsParallel = await Promise.all([lsOmPromise, lsAromePromise]);
    var lsOmJson = lsParallel[0], lsAromeJson = lsParallel[1];
    var lsOm = {
      wind_kt:     (lsOmJson && lsOmJson.current) ? Math.round(lsOmJson.current.wind_speed_10m  * 10) / 10 : null,
      gust_kt:     (lsOmJson && lsOmJson.current) ? Math.round(lsOmJson.current.wind_gusts_10m  * 10) / 10 : null,
      direction:   (lsOmJson && lsOmJson.current) ? lsOmJson.current.wind_direction_10m : null,
      pressure_mb: (lsOmJson && lsOmJson.current) ? Math.round(lsOmJson.current.surface_pressure * 10) / 10 : null
    };
    var lsArome = { wind_kt: null, gust_kt: null, direction: null };
    if (lsAromeJson && lsAromeJson.hourly && Array.isArray(lsAromeJson.hourly.time)) {
      var lsNowMs = Date.now();
      var lsBestIdx = -1, lsBestDiff = Infinity;
      for (var lsJ = 0; lsJ < lsAromeJson.hourly.time.length; lsJ++) {
        var lsDiff = Math.abs(new Date(lsAromeJson.hourly.time[lsJ] + 'Z').getTime() - lsNowMs);
        if (lsDiff < lsBestDiff) { lsBestDiff = lsDiff; lsBestIdx = lsJ; }
      }
      if (lsBestIdx !== -1) {
        var lsW = lsAromeJson.hourly.wind_speed_10m ? lsAromeJson.hourly.wind_speed_10m[lsBestIdx] : null;
        var lsG = lsAromeJson.hourly.wind_gusts_10m ? lsAromeJson.hourly.wind_gusts_10m[lsBestIdx] : null;
        var lsD = lsAromeJson.hourly.wind_direction_10m ? lsAromeJson.hourly.wind_direction_10m[lsBestIdx] : null;
        lsArome = {
          wind_kt: (lsW !== null && lsW !== undefined) ? Math.round(lsW * 10) / 10 : null,
          gust_kt: (lsG !== null && lsG !== undefined) ? Math.round(lsG * 10) / 10 : null,
          direction: (lsD !== null && lsD !== undefined) ? Math.round(lsD) : null
        };
      }
    }
    var lsSample = {
      ts: new Date().toISOString(),
      station: { wind_kt: lsSpeed, gust_kt: null, direction: lsDir, direction_txt: null, source: 'livornometeo_manual' },
      om: lsOm,
      arome: lsArome,
      delta: lsOm.wind_kt !== null ? { wind_kt: Math.round((lsSpeed - lsOm.wind_kt) * 10) / 10 } : null,
      delta_arome: lsArome.wind_kt !== null ? { wind_kt: Math.round((lsSpeed - lsArome.wind_kt) * 10) / 10 } : null
    };
    var lsKey = 'bias_samples:livornometeo_porto';
    var lsExisting = await kvGetList(lsKey, kvUrl, kvToken);
    var lsList = Array.isArray(lsExisting) ? lsExisting : [];
    lsList.unshift(lsSample);
    if (lsList.length > 100) lsList.length = 100;
    await kvSet(lsKey, lsList, 31536000, kvUrl, kvToken);
    // Archivio persistente -- nessun throttle (a differenza dei cron ogni 30
    // min): qui i campioni sono manuali e rari, ogni invio e' prezioso.
    var lsBaKey = 'bias_archive:livornometeo_porto';
    var lsBaExisting = await kvGetList(lsBaKey, kvUrl, kvToken);
    var lsBaList = Array.isArray(lsBaExisting) ? lsBaExisting : [];
    lsBaList.unshift(lsSample);
    if (lsBaList.length > 3000) lsBaList.length = 3000;
    await kvSet(lsBaKey, lsBaList, 31536000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, saved: lsSample });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_submit&station=<id> -- POST, richiede k=<NAUTILUS_KEY>. Versione
// generale di livornometeo_submit (che resta com'e', in produzione dal 9/10): salva una
// lettura manuale (velocita + direzione) della stazione <id> di MANUAL_STATIONS, con OM e
// AROME confrontati nello stesso punto, nello stesso formato di bias_samples. Una
// stazione sconosciuta viene rifiutata: e' la protezione contro il rischio di scrivere
// per sbaglio i dati di un sito nei contenitori di un altro.
if (action === 'manual_submit') {
  try {
    var msK = req.query.k || '';
    if (!kOk(msK)) return res.status(401).json({ error: 'Unauthorized' });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Serve POST con corpo JSON {speed, direction}' });
    var msStationId = (req.query.station || '').toString();
    var msSt = MANUAL_STATIONS[msStationId];
    if (!msSt) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + msStationId, known: Object.keys(MANUAL_STATIONS) });
    var msBody = req.body || {};
    var msSpeed = parseFloat(msBody.speed);
    var msDir = parseFloat(msBody.direction);
    if (isNaN(msSpeed) || isNaN(msDir)) return res.status(400).json({ error: 'speed e direction richiesti, numerici' });
    if (msSpeed < 0 || msSpeed > 150 || msDir < 0 || msDir > 360) return res.status(400).json({ error: 'speed 0-150 kn e direction 0-360 gradi' }); // v2.14.79 (punto 25)
    var MS_LAT = msSt.lat, MS_LON = msSt.lon;

    var msOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + MS_LAT + '&longitude=' + MS_LON + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
    var msAromeUrl = 'https://api.open-meteo.com/v1/meteofrance?latitude=' + MS_LAT + '&longitude=' + MS_LON + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1';
    var msOmPromise = fetch(msOmUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
    var msAromePromise = fetch(msAromeUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
    var msParallel = await Promise.all([msOmPromise, msAromePromise]);
    var msOmJson = msParallel[0], msAromeJson = msParallel[1];
    var msOm = {
      wind_kt:     (msOmJson && msOmJson.current) ? Math.round(msOmJson.current.wind_speed_10m  * 10) / 10 : null,
      gust_kt:     (msOmJson && msOmJson.current) ? Math.round(msOmJson.current.wind_gusts_10m  * 10) / 10 : null,
      direction:   (msOmJson && msOmJson.current) ? msOmJson.current.wind_direction_10m : null,
      pressure_mb: (msOmJson && msOmJson.current) ? Math.round(msOmJson.current.surface_pressure * 10) / 10 : null
    };
    var msArome = { wind_kt: null, gust_kt: null, direction: null };
    if (msAromeJson && msAromeJson.hourly && Array.isArray(msAromeJson.hourly.time)) {
      var msNowMs = Date.now();
      var msBestIdx = -1, msBestDiff = Infinity;
      for (var msJ = 0; msJ < msAromeJson.hourly.time.length; msJ++) {
        var msDiff = Math.abs(new Date(msAromeJson.hourly.time[msJ] + 'Z').getTime() - msNowMs);
        if (msDiff < msBestDiff) { msBestDiff = msDiff; msBestIdx = msJ; }
      }
      if (msBestIdx !== -1) {
        var msW = msAromeJson.hourly.wind_speed_10m ? msAromeJson.hourly.wind_speed_10m[msBestIdx] : null;
        var msG = msAromeJson.hourly.wind_gusts_10m ? msAromeJson.hourly.wind_gusts_10m[msBestIdx] : null;
        var msD = msAromeJson.hourly.wind_direction_10m ? msAromeJson.hourly.wind_direction_10m[msBestIdx] : null;
        msArome = {
          wind_kt: (msW !== null && msW !== undefined) ? Math.round(msW * 10) / 10 : null,
          gust_kt: (msG !== null && msG !== undefined) ? Math.round(msG * 10) / 10 : null,
          direction: (msD !== null && msD !== undefined) ? Math.round(msD) : null
        };
      }
    }
    var msSample = {
      ts: new Date().toISOString(),
      station: { wind_kt: msSpeed, gust_kt: null, direction: msDir, direction_txt: null, source: msSt.source },
      om: msOm,
      arome: msArome,
      delta: msOm.wind_kt !== null ? { wind_kt: Math.round((msSpeed - msOm.wind_kt) * 10) / 10 } : null,
      delta_arome: msArome.wind_kt !== null ? { wind_kt: Math.round((msSpeed - msArome.wind_kt) * 10) / 10 } : null,
      pt: { lat: MS_LAT, lon: MS_LON }  // 2026-10-22: punto usato per OM/AROME, per sapere a cosa si riferiscono le regole
    };
    var msKey = 'bias_samples:' + msStationId;
    var msExisting = await kvGetList(msKey, kvUrl, kvToken);
    var msList = Array.isArray(msExisting) ? msExisting : [];
    msList.unshift(msSample);
    if (msList.length > 100) msList.length = 100;
    await kvSet(msKey, msList, 31536000, kvUrl, kvToken);
    // Archivio persistente -- nessun throttle (a differenza dei cron ogni 30
    // min): qui i campioni sono manuali e rari, ogni invio e' prezioso.
    var msBaKey = 'bias_archive:' + msStationId;
    var msBaExisting = await kvGetList(msBaKey, kvUrl, kvToken);
    var msBaList = Array.isArray(msBaExisting) ? msBaExisting : [];
    msBaList.unshift(msSample);
    if (msBaList.length > 3000) msBaList.length = 3000;
    await kvSet(msBaKey, msBaList, 31536000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, saved: msSample });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=bias_archive_get&station=X[&from=ISO][&limit=N] -- sola
// lettura, pubblica (come bias_history). Aggiunta 2026-10-21: bias_history legge
// solo bias_samples (ultimi ~100 campioni, ~2 giorni) e non c'era nessun modo di
// leggere l'archivio lungo (bias_archive, fino a ~3000 campioni): serviva per
// accoppiare le letture manuali di Livornometeo (dal 9/10) con Windfinder e
// capire la forma della correzione (D22). Forma COMPATTA apposta (ts, velocita'
// w, direzione d, orario reale dell'osservazione o) per tenere la risposta
// leggibile su molti giorni; piu' recenti per primi. Una sola lettura Redis.
if (action === 'bias_archive_get') {
  try {
    var bgStation = (req.query.station || '').toString().replace(/[^a-zA-Z0-9_]/g, '');
    if (!bgStation) return res.status(400).json({ error: 'Manca station' });
    var bgLimit = Math.min(Math.max(parseInt(req.query.limit) || 300, 1), 3000);
    var bgFrom = req.query.from ? new Date(req.query.from).getTime() : null;
    var bgArr = await kvGet('bias_archive:' + bgStation, kvUrl, kvToken);
    bgArr = Array.isArray(bgArr) ? bgArr : [];
    var bgOut = [];
    for (var bgI = 0; bgI < bgArr.length && bgOut.length < bgLimit; bgI++) {
      var bgS = bgArr[bgI];
      if (!bgS || !bgS.station || bgS.station.wind_kt == null) continue;
      // continue e non break: non do per scontato che l'archivio sia sempre ordinato
      if (bgFrom !== null && !isNaN(bgFrom) && new Date(bgS.ts).getTime() < bgFrom) continue;
      bgOut.push({ ts: bgS.ts, w: bgS.station.wind_kt, d: bgS.station.direction, o: bgS.station.obs_time || null });
    }
    return res.status(200).json({ station: bgStation, total_in_archive: bgArr.length, returned: bgOut.length, samples: bgOut });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=model_dir_report[&from=ISO][&stations=a,b,c] -- sola
// lettura, pubblica. Aggiunta 2026-10-22: legge bias_archive di ogni stazione di
// riferimento delle zone (o di quelle indicate in stations=) e confronta
// direzione e velocita' di OM e AROME con quelle misurate, per fasce di vento
// (vedi computeModelDirReport). Default: ultimi 30 giorni. Costo: una lettura
// Redis per stazione (23 circa), a blocchi di 6 in parallelo.
if (action === 'model_dir_report') {
  try {
    var mdrFrom = req.query.from ? new Date(req.query.from).getTime() : NaN;
    if (isNaN(mdrFrom)) mdrFrom = Date.now() - 30 * 86400000;
    var mdrIds = [];
    if (req.query.stations) {
      mdrIds = req.query.stations.toString().split(',').map(function(x){ return x.replace(/[^a-zA-Z0-9_]/g, ''); }).filter(Boolean);
    } else {
      Object.keys(ZONES).forEach(function(zk){ var bsn = ZONES[zk].bias_station; if (bsn && mdrIds.indexOf(bsn) < 0) mdrIds.push(bsn); });
    }
    var mdrArchives = {};
    for (var mdrI = 0; mdrI < mdrIds.length; mdrI += 6) {
      var mdrChunk = mdrIds.slice(mdrI, mdrI + 6);
      var mdrRes = await Promise.all(mdrChunk.map(function(id){
        return kvGet('bias_archive:' + id, kvUrl, kvToken).catch(function(){ return null; });
      }));
      mdrChunk.forEach(function(id, j){ mdrArchives[id] = Array.isArray(mdrRes[j]) ? mdrRes[j] : []; });
    }
    var mdrOut = computeModelDirReport(mdrArchives, mdrFrom);
    mdrOut.from = new Date(mdrFrom).toISOString();
    return res.status(200).json(mdrOut);
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_series_submit&station=<id> -- POST, richiede k=<NAUTILUS_KEY>. Riceve la
// serie del grafico "Wind speed and direction - last 3 hours" della stazione <id> (corpo
// {pts:[[iso,speed,dir],...]}, da 1 a 500 punti), la fonde con quella gia' archiviata
// (chiave Redis manual_series:<id>, deduplica al minuto, tetto 30000 punti ~ 3 mesi).
// livornometeo_series_submit / _get restano come ALIAS della stazione livornometeo_porto,
// cosi' il segnalibro "LM serie" gia' installato continua a funzionare.
var msAct = action, msStationId2 = (req.query.station || '').toString();
if (action === 'livornometeo_series_submit') { msAct = 'manual_series_submit'; msStationId2 = 'livornometeo_porto'; }
if (action === 'livornometeo_series_get') { msAct = 'manual_series_get'; msStationId2 = 'livornometeo_porto'; }
if (msAct === 'manual_series_submit') {
  try {
    if (!kOk(req.query.k || '')) return res.status(401).json({ error: 'Unauthorized' });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Serve POST con corpo JSON {pts:[[iso,speed,dir],...]}' });
    if (!MANUAL_STATIONS[msStationId2]) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + msStationId2, known: Object.keys(MANUAL_STATIONS) });
    var msrPts = (req.body && req.body.pts) || [];
    if (!Array.isArray(msrPts) || msrPts.length === 0 || msrPts.length > 500) return res.status(400).json({ error: 'pts richiesto, da 1 a 500 punti' });
    // v2.14.79 (punti 24-25 del controllo): niente orari nel futuro (oltre 5 min) ne' velocita' o direzioni impossibili: un punto del 2074 restava in testa alla serie e risultava il piu' recente
    var msrNow = Date.now(), msrBad = 0;
    msrPts = msrPts.filter(function(pt) { var tt = Array.isArray(pt) ? Date.parse(pt[0]) : NaN, sp = Array.isArray(pt) ? parseFloat(pt[1]) : NaN, dr = Array.isArray(pt) ? parseFloat(pt[2]) : NaN; var ok = !isNaN(tt) && tt <= msrNow + 5 * 60000 && !isNaN(sp) && sp >= 0 && sp <= 150 && !isNaN(dr) && dr >= 0 && dr <= 360; if (!ok) msrBad++; return ok; });
    if (msrPts.length === 0) return res.status(400).json({ error: 'nessun punto valido (orario non futuro, velocita 0-150 kn, direzione 0-360)', scartati: msrBad });
    var msrKey = 'manual_series:' + msStationId2;
    var msrEx = await kvGet(msrKey, kvUrl, kvToken);
    var msrM = lmSeriesMerge(Array.isArray(msrEx) ? msrEx : [], msrPts, 30000);
    await kvSet(msrKey, msrM.arr, 31536000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, station: msStationId2, received: msrPts.length, scartati: msrBad, added: msrM.added, total: msrM.arr.length });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_series_get&station=<id>[&from=ISO][&to=ISO][&bucket=MIN][&limit=N]
// -- sola lettura, pubblica. Senza bucket: punti grezzi (ultimi limit, default 1000, max
// 5000); con bucket=30 (o 60...): una riga per fascia [inizio_UTC, n, media_kn, min, max,
// dir_media] -- molto piu' compatta.
if (msAct === 'manual_series_get') {
  try {
    if (!MANUAL_STATIONS[msStationId2]) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + msStationId2, known: Object.keys(MANUAL_STATIONS) });
    var msgArr = await kvGet('manual_series:' + msStationId2, kvUrl, kvToken);
    msgArr = Array.isArray(msgArr) ? msgArr : [];
    var msgFrom = req.query.from ? new Date(req.query.from).getTime() : NaN;
    var msgTo = req.query.to ? new Date(req.query.to).getTime() : NaN;
    var msgSel = msgArr.filter(function(p){ var t = new Date(p[0]).getTime(); return (isNaN(msgFrom) || t >= msgFrom) && (isNaN(msgTo) || t <= msgTo); });
    var msgBucket = parseInt(req.query.bucket) || 0;
    if (msgBucket > 0) {
      return res.status(200).json({ station: msStationId2, legend: '[inizio_fascia_UTC, n_punti, media_kn, min_kn, max_kn, direzione_media]', bucket_min: msgBucket, total_in_archive: msgArr.length, samples: lmSeriesBucket(msgSel, msgBucket) });
    }
    var msgLimit = Math.min(Math.max(parseInt(req.query.limit) || 1000, 1), 5000);
    return res.status(200).json({ station: msStationId2, legend: '[tempo_UTC, velocita_kn, direzione]', total_in_archive: msgArr.length, returned: Math.min(msgSel.length, msgLimit), samples: msgSel.slice(-msgLimit) });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_status -- sola lettura, pubblica. Aggiunta 2026-10-22: uno
// stato unico di tutte le stazioni MANUALI (Livornometeo, Capraiameteo, Rosignanometeo,
// Golfo Aranci), per controllare in un colpo solo che i segnalibri abbiano scritto:
// punto usato per i modelli, serie (totale, primo/ultimo punto, quanti nelle ultime 24
// ore, ultimi 5 punti) e letture singole (quante, ultima con scarti da OM/AROME).
// 3 letture Redis per stazione (12 in tutto). Non scrive niente.
if (action === 'manual_status') {
  try {
    var mstNow = Date.now();
    var mstOut = {};
    var mstIds = Object.keys(MANUAL_STATIONS);
    for (var mstI = 0; mstI < mstIds.length; mstI++) {
      var mstId = mstIds[mstI], mstSt = MANUAL_STATIONS[mstId];
      var mstSer = await kvGet('manual_series:' + mstId, kvUrl, kvToken); mstSer = Array.isArray(mstSer) ? mstSer : [];
      var mstRd = await kvGet('bias_samples:' + mstId, kvUrl, kvToken); mstRd = Array.isArray(mstRd) ? mstRd : [];
      var mstAr = await kvGet('bias_archive:' + mstId, kvUrl, kvToken); mstAr = Array.isArray(mstAr) ? mstAr : [];
      var mstMod = await kvGet('manual_models:' + mstId, kvUrl, kvToken); mstMod = (mstMod && typeof mstMod === 'object' && !Array.isArray(mstMod)) ? mstMod : {}; var mstModKeys = Object.keys(mstMod).sort();
      var mstLastT = mstSer.length ? new Date(mstSer[mstSer.length - 1][0]).getTime() : null;
      var mstLast = mstRd.length ? mstRd[0] : null;
      mstOut[mstId] = {
        name: mstSt.name,
        point: { lat: mstSt.lat, lon: mstSt.lon },
        series: {
          total: mstSer.length,
          first: mstSer.length ? mstSer[0][0] : null,
          last: mstSer.length ? mstSer[mstSer.length - 1][0] : null,
          age_min: mstLastT !== null ? Math.round((mstNow - mstLastT) / 60000) : null,
          n_last_24h: mstSer.filter(function(p){ return mstNow - new Date(p[0]).getTime() <= 86400000; }).length,
          last5: mstSer.slice(-5)
        },
        models: { hours: mstModKeys.length, first: mstModKeys[0] || null, last: mstModKeys.length ? mstModKeys[mstModKeys.length - 1] : null, with_om: mstModKeys.filter(function(k){ return mstMod[k].om; }).length, with_arome: mstModKeys.filter(function(k){ return mstMod[k].ar; }).length },
        readings: {
          in_list: mstRd.length,
          in_archive: mstAr.length,
          last: mstLast ? {
            ts: mstLast.ts,
            age_min: Math.round((mstNow - new Date(mstLast.ts).getTime()) / 60000),
            kn: mstLast.station && mstLast.station.wind_kt,
            dir: mstLast.station && mstLast.station.direction,
            vs_om: mstLast.delta ? mstLast.delta.wind_kt : null,
            vs_arome: mstLast.delta_arome ? mstLast.delta_arome.wind_kt : null,
            pt: mstLast.pt || null
          } : null
        }
      };
    }
    return res.status(200).json({ now: new Date(mstNow).toISOString(), legend: 'series.age_min = minuti dall ultimo punto della serie; readings.last.vs_om/vs_arome = lettura meno modello (kn); pt = punto usato per i modelli (assente nelle letture fatte prima della v2.14.35)', stations: mstOut });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=field_test[&from=ISO][&L=15,30,50,80][&lambda=0.3] -- sola lettura,
// pubblica. Aggiunta 2026-10-27: rispondere a "interpolando le stazioni, si ricostruisce un
// campo simile a OM/AROME?" -- vedi la nota estesa sopra fieldTest. Legge bias_archive delle
// 21 stazioni di FIELD_STATIONS (una lettura Redis ciascuna, a blocchi di 6). Non scrive.
if (action === 'field_test') {
  try {
    var ftFrom = req.query.from ? new Date(req.query.from).getTime() : NaN;
    if (isNaN(ftFrom)) ftFrom = Date.now() - 30 * 86400000;
    var ftLs = req.query.L ? req.query.L.toString().split(',').map(Number).filter(function(x){ return x > 0 && x <= 500; }) : [];
    if (!ftLs.length) ftLs = [15, 30, 50, 80];
    var ftLam = (req.query.lambda !== undefined) ? parseFloat(req.query.lambda) : 0.3;
    if (isNaN(ftLam) || ftLam < 0) ftLam = 0.3;
    var ftIds = Object.keys(FIELD_STATIONS), ftArch = {};
    for (var ftI = 0; ftI < ftIds.length; ftI += 6) {
      var ftChunk = ftIds.slice(ftI, ftI + 6);
      var ftRes = await Promise.all(ftChunk.map(function(id){ return kvGet('bias_archive:' + id, kvUrl, kvToken).catch(function(){ return null; }); }));
      ftChunk.forEach(function(id, j){ ftArch[id] = Array.isArray(ftRes[j]) ? ftRes[j] : []; });
    }
    var ftBuilt = buildFieldRecs(ftArch, ftFrom);
    var ftOut = fieldTest(ftBuilt.recs, FIELD_STATIONS, { Ls: ftLs, lambda: ftLam });
    ftOut.dal = new Date(ftFrom).toISOString();
    ftOut.stazioni_escluse = FIELD_EXCLUDED;
    ftOut.note_per_stazione = ftBuilt.notes;
    ftOut.legenda = 'rmse_vettore = errore quadratico medio del vettore vento (kn), comprende velocita e direzione; interpolazione = solo stazioni (peso gaussiano exp(-(d/L)^2)), le altre ore stesse; om_piu_correzione / arome_piu_correzione = modello + interpolazione dell errore delle stazioni vicine, restringimento lambda; somiglianza = distanza tra i campi, con OM-AROME come scala di riferimento; ore uniche per stazione, scartati dati congelati e osservazioni nel futuro';
    return res.status(200).json(ftOut);
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_models_tick&k=<NAUTILUS_KEY>[&force=1] -- salva ORA i modelli sui punti delle quattro stazioni
// manuali (di solito parte da solo dentro scrape_web2, una volta all'ora: qui si puo' forzare a mano).
if (action === 'manual_models_tick') {
  try {
    if (!kOk(req.query.k || '')) return res.status(401).json({ error: 'Unauthorized' });
    var mtRes = await manualModelsTick(kvUrl, kvToken, { force: req.query.force === '1', source: 'manuale' });
    return res.status(200).json(mtRes);
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_models_get&station=<id>[&from=YYYY-MM-DDTHH][&limit=N] -- sola lettura.
// Modelli salvati per una stazione manuale, in forma compatta. Senza from: le ultime N ore; con from: le N ore dopo.
if (action === 'manual_models_get') {
  try {
    var mgId = (req.query.station || '').toString(), mgSt = MANUAL_STATIONS[mgId];
    if (!mgSt) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + mgId, known: Object.keys(MANUAL_STATIONS) });
    var mgMap = await kvGet('manual_models:' + mgId, kvUrl, kvToken);
    mgMap = (mgMap && typeof mgMap === 'object' && !Array.isArray(mgMap)) ? mgMap : {};
    var mgKeys = Object.keys(mgMap).sort();
    var mgLimit = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 200, 1500));
    var mgFrom = (req.query.from || '').toString();
    var mgSel = mgFrom ? mgKeys.filter(function(k){ return k >= mgFrom; }).slice(0, mgLimit) : mgKeys.slice(-mgLimit);
    return res.status(200).json({
      station: mgId, point: { lat: mgSt.lat, lon: mgSt.lon }, hours_total: mgKeys.length,
      first: mgKeys[0] || null, last: mgKeys.length ? mgKeys[mgKeys.length - 1] : null,
      with_om: mgKeys.filter(function(k){ return mgMap[k].om; }).length, with_arome: mgKeys.filter(function(k){ return mgMap[k].ar; }).length,
      legend: '[ora_UTC, om_kn, om_gradi, om_raffica, arome_kn, arome_gradi, arome_raffica]',
      rows: mgSel.map(function(k){ var r = mgMap[k], o = r.om || [null, null, null], a = r.ar || [null, null, null]; return [k, o[0], o[1], o[2], a[0], a[1], a[2]]; })
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_models_backfill&station=<id>&from=YYYY-MM-DD&to=YYYY-MM-DD&k=<NAUTILUS_KEY>[&dry=1][&overwrite=1]
// Recupera il PASSATO dall'archivio delle previsioni di Open-Meteo (historical-forecast-api) per una stazione
// manuale, e lo unisce ai modelli salvati. Non sovrascrive le ore gia' presenti (quelle del salvataggio orario
// valgono di piu') salvo overwrite=1. dry=1: prova la chiamata e mostra l'esito senza scrivere. Massimo 31 giorni.
// ATTENZIONE: questa parte non e' stata provata contro il vero servizio (nessuna rete nel luogo dove e' stata
// scritta): l'esito diagnostico (stato HTTP, ore trovate, modello usato) dice cosa e' successo.
if (action === 'manual_models_backfill') {
  try {
    if (!kOk(req.query.k || '')) return res.status(401).json({ error: 'Unauthorized' });
    var bfId = (req.query.station || '').toString(), bfSt = MANUAL_STATIONS[bfId];
    if (!bfSt) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + bfId, known: Object.keys(MANUAL_STATIONS) });
    var bfFrom = (req.query.from || '').toString(), bfTo = (req.query.to || '').toString();
    var bfRe = /^\d{4}-\d{2}-\d{2}$/;
    if (!bfRe.test(bfFrom) || !bfRe.test(bfTo)) return res.status(400).json({ error: 'from e to richiesti, formato YYYY-MM-DD' });
    var bfDays = (Date.parse(bfTo + 'T00:00:00Z') - Date.parse(bfFrom + 'T00:00:00Z')) / 86400000;
    if (isNaN(bfDays) || bfDays < 0) return res.status(400).json({ error: 'to deve essere uguale o successivo a from' });
    if (bfDays > 30) return res.status(400).json({ error: 'Massimo 31 giorni per chiamata' });
    if (Date.parse(bfTo + 'T00:00:00Z') > Date.now()) return res.status(400).json({ error: 'to nel futuro' });
    var bfDry = req.query.dry === '1', bfOver = req.query.overwrite === '1';
    var bfBase = 'latitude=' + bfSt.lat + '&longitude=' + bfSt.lon + '&start_date=' + bfFrom + '&end_date=' + bfTo + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn';
    // OM: il modello "migliore" di Open-Meteo, lo stesso del dato 'om' dei campioni. AROME: stesso modello del
    // salvataggio orario e dei campioni (models=arome_france, la versione standard), cioe' meteofrance_arome_france
    // nell'archivio; la versione HD (piu' fine) solo come ripiego. Il 28/10 la prova a vuoto di M ha mostrato che
    // l'archivio accetta entrambe: con la HD per prima il passato sarebbe stato su un modello diverso dal futuro
    // (salto sistematico nella serie). L'esito dice quale e' stato usato.
    var bfPlan = [ { role: 'om', fields: 'om', models: ['best_match'] }, { role: 'ar', fields: 'ar', models: ['meteofrance_arome_france', 'meteofrance_arome_france_hd'] } ];
    var bfMap = await kvGet('manual_models:' + bfId, kvUrl, kvToken);
    bfMap = (bfMap && typeof bfMap === 'object' && !Array.isArray(bfMap)) ? bfMap : {};
    var bfOut = [], bfAdded = 0, bfNow = Date.now();
    for (var bfP = 0; bfP < bfPlan.length; bfP++) {
      var bfPl = bfPlan[bfP], bfDone = false;
      for (var bfM = 0; bfM < bfPl.models.length && !bfDone; bfM++) {
        var bfModel = bfPl.models[bfM];
        var bfR = await mmFetchJson('https://historical-forecast-api.open-meteo.com/v1/forecast?' + bfBase + '&models=' + bfModel, 12000);
        var bfHours = bfR.ok ? mmParseHourly(bfR.json, bfNow, 24 * 400, bfModel) : {};
        var bfN = Object.keys(bfHours).length, bfAd = 0;
        if (bfN > 0 && !bfDry) bfAd = mmMerge(bfMap, bfHours, bfPl.fields, bfOver);
        bfOut.push({ ruolo: bfPl.role, modello: bfModel, http: bfR.status, ok: bfR.ok, errore: bfR.error, ore_nella_risposta: bfN, ore_aggiunte: bfAd });
        bfAdded += bfAd;
        if (bfN > 0) bfDone = true;
      }
    }
    if (bfAdded > 0) { mmPrune(bfMap, bfNow, 400); await kvSet('manual_models:' + bfId, bfMap, 31536000, kvUrl, kvToken); }
    return res.status(200).json({ station: bfId, from: bfFrom, to: bfTo, dry: bfDry, overwrite: bfOver, tentativi: bfOut, ore_aggiunte_totali: bfAdded, ore_totali_salvate: Object.keys(bfMap).length });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=manual_hourly&station=<id>[&from=YYYY-MM-DD][&to=YYYY-MM-DD][&min_points=14][&rows=0][&singles=0]
// -- sola lettura, pubblica. Tabella oraria di una stazione manuale: serie osservata + OM e AROME per ogni ora,
// scarti, riepilogo per fascia di vento e per quadrante, e controllo di qualita' delle letture singole contro la
// serie. Vedi la nota estesa sopra buildHourlyTable. rows=0 omette le righe (solo riepilogo); singles=0 omette il
// dettaglio delle letture singole.
if (action === 'manual_hourly') {
  try {
    var hId = (req.query.station || '').toString(), hSt = MANUAL_STATIONS[hId];
    if (hId === 'all') {
      // 2026-10-28: le quattro stazioni e il loro insieme, solo fasce e quadranti sul valore del MODELLO (compatto).
      var haRe = /^\d{4}-\d{2}-\d{2}$/;
      var haFrom = haRe.test((req.query.from || '').toString()) ? req.query.from.toString() + 'T00' : null;
      var haTo = haRe.test((req.query.to || '').toString()) ? req.query.to.toString() + 'T23' : null;
      var haMin = Math.max(3, Math.min(parseInt(req.query.min_points, 10) || 14, 60)), haData = {};
      var haIds = Object.keys(MANUAL_STATIONS);
      for (var haI = 0; haI < haIds.length; haI++) {
        var haSer = await kvGet('manual_series:' + haIds[haI], kvUrl, kvToken), haMod = await kvGet('manual_models:' + haIds[haI], kvUrl, kvToken);
        haData[haIds[haI]] = { series: haSer, models: haMod };
      }
      return res.status(200).json(Object.assign({
        min_points: haMin, from: haFrom, to: haTo,
        legenda: 'Fasce e quadranti scelti sul valore e sulla direzione del MODELLO (OM e AROME a meta ora), quello che il sistema conosce: rapporto = osservato medio / modello medio nella fascia = quanto aspettarsi dato quel valore del modello (include il ritorno verso la media); bias = osservato - modello. n = ore. Ore con almeno min_points punti di serie, solo di giorno.'
      }, buildHourlyAll(haData, { minPoints: haMin, from: haFrom, to: haTo, validate: req.query.validate !== '0' })));
    }
    if (!hSt) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + hId, known: Object.keys(MANUAL_STATIONS).concat(['all']) });
    var hRe = /^\d{4}-\d{2}-\d{2}$/;
    var hFromQ = hRe.test((req.query.from || '').toString()) ? req.query.from.toString() : null;
    var hToQ = hRe.test((req.query.to || '').toString()) ? req.query.to.toString() : null;
    var hMin = Math.max(3, Math.min(parseInt(req.query.min_points, 10) || 14, 60));
    var hSeries = await kvGet('manual_series:' + hId, kvUrl, kvToken);
    var hModels = await kvGet('manual_models:' + hId, kvUrl, kvToken);
    var hSingles = await kvGet('bias_archive:' + hId, kvUrl, kvToken);
    var hT = buildHourlyTable(hSeries, hModels, hSingles, { minPoints: hMin, from: hFromQ ? hFromQ + 'T00' : null, to: hToQ ? hToQ + 'T23' : null });
    if (req.query.rows === '0') delete hT.rows;
    if (req.query.singles === '0') delete hT.letture_singole_dettaglio;
    return res.status(200).json(Object.assign({
      station: hId, point: { lat: hSt.lat, lon: hSt.lon }, min_points: hMin, from: hFromQ, to: hToQ,
      legenda_rows: '[ora_UTC, n_punti, kn_medio, kn_min, kn_max, dir_media, om_kn, om_gradi, om_raffica, arome_kn, arome_gradi, arome_raffica, scarto_om_kn (osservato-OM), scarto_arome_kn, scarto_dir_om (gradi con segno, osservato-OM), scarto_dir_arome]. OM e AROME sono il valore a meta ora (media tra l ora e la successiva).'
    }, hT));
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=forecast_monitor[&from=YYYY-MM-DD][&min_points=8][&half_min=30][&pairs=1] -- sola lettura,
// pubblica. Monitoraggio delle previsioni di Livorno (zona 'livorno', predict_history:livorno) contro le serie di
// Livornometeo (manual_series:livornometeo_porto): per orizzonte, fascia di vento, gruppo (fattore nuovo, +4.2
// vecchio), direzione, e tolleranza (entro 3 kn, 5 kn, 25%). Vedi la nota estesa sopra buildForecastMonitor.
// pairs=1 include l'elenco delle coppie (utile per controllare a mano).
if (action === 'forecast_monitor') {
  try {
    var fmHist = await kvGet('predict_history:livorno', kvUrl, kvToken);
    var fmSer = await kvGet('manual_series:livornometeo_porto', kvUrl, kvToken);
    var fmFromQ = /^\d{4}-\d{2}-\d{2}$/.test((req.query.from || '').toString()) ? Date.parse(req.query.from + 'T00:00:00Z') : 0;
    var fmMin = Math.max(3, Math.min(parseInt(req.query.min_points, 10) || 8, 30));
    var fmHalf = Math.max(10, Math.min(parseInt(req.query.half_min, 10) || 30, 90));
    var fmOut = buildForecastMonitor(fmHist, fmSer, { fromMs: fmFromQ, minPoints: fmMin, halfMin: fmHalf });
    if (req.query.pairs !== '1') delete fmOut.coppie;
    return res.status(200).json(Object.assign({
      zona: 'livorno', verita: 'manual_series:livornometeo_porto', finestra_osservato_min: fmHalf, punti_minimi: fmMin,
      record_nello_storico: Array.isArray(fmHist) ? fmHist.length : 0, punti_di_serie: Array.isArray(fmSer) ? fmSer.length : 0,
      legenda: 'osservato = media delle serie di Livornometeo entro +-finestra minuti dall orario di arrivo (generated_at + N ore); finale = previsione mostrata (col fattore); scala_windfinder_senza_fattore = la stessa previsione prima del fattore (forecast_hN_wf, o forecast_hN meno il vecchio offset); bias = osservato - previsto (negativo = previsione troppo alta); tolleranza: errore entro 3 kn, 5 kn, o il 25 per cento dell osservato; nuovo = fattore per direzione (v2.14.37 in poi), vecchio = +4.2 fisso (dal 15/9, in gran parte riassorbito dal bias).'
    }, fmOut));
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=health[&detail=1] -- sola lettura, pubblica. Vedi la nota sopra buildHealth. 503 se qualcosa e'
// rotto, 200 altrimenti. cron-job.org: lavoro GET ogni 30 minuti con avviso "in caso di errore".
if (action === 'health') {
  try {
    var hzKeys = Object.keys(ZONES).filter(function(k) { return ZONES[k].enabled; });
    var hlRes = await kvMGet(hzKeys.map(function(k) { return 'predict_last:' + k; }), kvUrl, kvToken);
    var hNow = Date.now();
    var hRomeStr = getNowRome(), hOff = hRomeStr ? Math.round((Date.parse(hRomeStr + 'Z') - Math.floor(hNow / 3600000) * 3600000) / 60000) : 60;
    if (hOff !== 60 && hOff !== 120) hOff = (hOff > 90) ? 120 : 60;
    // ripiego: zone senza etichetta (prima del primo giro dopo l'installazione): ultima voce dello storico, una lettura per zona
    var hZones = [];
    for (var hI = 0; hI < hzKeys.length; hI++) {
      var hLast = hlRes[hI] && typeof hlRes[hI] === 'object' ? hlRes[hI] : null;
      if (!hLast && !HEALTH_IGNORE[hzKeys[hI]]) { // le zone ignorate non hanno previsioni per scelta: inutile leggere il loro storico a ogni controllo
        var hHist = await kvGet('predict_history:' + hzKeys[hI], kvUrl, kvToken);
        if (Array.isArray(hHist)) {
          var hPred = hHist.filter(function(x) { return x && x.source !== 'situazione' && x.generated_at; });
          hPred.sort(function(a, b) { return new Date(b.generated_at) - new Date(a.generated_at); });
          if (hPred.length) hLast = { ts: hPred[0].generated_at, slot: hPred[0].slot || null, ai_fallback: hPred[0].ai_fallback, model_used: hPred[0].model_used || null };
        }
      }
      hZones.push({ key: hzKeys[hI], last: hLast, snapOk: null, ignore: !!HEALTH_IGNORE[hzKeys[hI]], ignoreReason: HEALTH_IGNORE[hzKeys[hI]] || null });
    }
    // fotografie: le ultime 4 mezz'ore (2 ore) per ogni zona attiva, in una sola lettura
    var hSnapKeys = [], hSnapIdx = [];
    hzKeys.forEach(function(zk, zi) {
      for (var s = 0; s < 4; s++) {
        var d = new Date(hNow - s * 1800000), mins = d.getUTCMinutes() < 30 ? '00' : '30';
        hSnapKeys.push('snap:' + zk + ':' + d.toISOString().slice(0, 13) + '-' + mins); hSnapIdx.push(zi);
      }
    });
    var hSnapVals = await kvMGet(hSnapKeys, kvUrl, kvToken);
    hZones.forEach(function(z) { z.snapOk = false; });
    hSnapVals.forEach(function(v, i) { if (v) hZones[hSnapIdx[i]].snapOk = true; });
    var hMl = await kvGet('manual_models_last', kvUrl, kvToken);
    var hArch = [];
    if (req.query.archivio !== '0' && ZH_ENABLED) { // campione di tre zone stabili: 1-2 comandi ciascuna
      var hArchZones = ['livorno', 'capraia', 'orbetello'];
      for (var hAi = 0; hAi < hArchZones.length; hAi++) hArch.push({ zona: hArchZones[hAi], ore: await zhLastHourAge(hArchZones[hAi], hNow, kvUrl, kvToken) });
    }
    var hOut = buildHealth({ nowMs: hNow, romeOffsetMin: hOff, zones: hZones, manualModelsLast: hMl, archivio: hArch });
    if (req.query.detail === '1') hOut.dettaglio_zone = hZones.map(function(z) { return { zona: z.key, ignorata: !!z.ignore, ultima_previsione: z.last ? z.last.ts : null, modello: z.last ? z.last.model_used || null : null, fotografie_ok: z.snapOk }; });
    // 2026-11-04: avviso su Telegram sul passaggio di stato; solo per le chiamate senza soft=1 (il lavoro di cron-job.org)
    if (req.query.soft !== '1' && req.query.alert !== '0') {
      try {
        var hPrev = await kvGet('health_alert_state', kvUrl, kvToken);
        var hFailAreas = [];
        hOut.problemi.forEach(function(p) { if (p.livello === 'fail' && hFailAreas.indexOf(p.area) < 0) hFailAreas.push(p.area); });
        var hType = healthAlertDecision(hPrev, { status: hOut.status, areas: hFailAreas }, hNow, HEALTH_REMINDER_HOURS);
        var hRes = hType ? await sendTelegramAlert(healthAlertText(hType, hOut, hPrev, hNow)) : null;
        var hSent = !!(hRes && hRes.sent), hPrevStatus = hPrev && hPrev.status ? hPrev.status : 'ok', hIso = new Date(hNow).toISOString();
        var hNewSt = { status: hOut.status, since: (!hPrev || !hPrev.since || hOut.status !== hPrevStatus) ? hIso : hPrev.since, areas: hOut.status === 'fail' ? hFailAreas : [], last_alert: hSent ? hIso : ((hOut.status !== hPrevStatus) ? null : ((hPrev && hPrev.last_alert) || null)) }; // l'orario dell'ultimo avviso appartiene all'episodio: a ogni cambio di stato si azzera, cosi' se il messaggio non parte (Telegram che risponde male) il controllo dopo riprova subito invece di aspettare 6 ore dall'avviso di un episodio precedente (trovato dal collaudo)
        if (!hPrev || hPrev.status !== hNewSt.status || hPrev.since !== hNewSt.since || hPrev.last_alert !== hNewSt.last_alert || ((hPrev.areas || []).join(',') !== hNewSt.areas.join(','))) {
          await kvSet('health_alert_state', hNewSt, 31536000, kvUrl, kvToken);
        }
        if (hOut.status !== hPrevStatus) { // registro dei cambi di stato (ultimi 100)
          var hLog = await kvGet('health_log', kvUrl, kvToken);
          hLog = healthLogAppend(hLog, { ts: hIso, da: hPrevStatus, a: hOut.status, problemi: hOut.problemi.slice(0, 3).map(function(p) { return p.area + ': ' + p.messaggio; }), avviso: hType, inviato: hRes ? hSent : null }, 100);
          await kvSet('health_log', hLog, 31536000, kvUrl, kvToken);
        }
        hOut.avviso = { tipo: hType, inviato: hRes ? hSent : null, configurato: hRes ? hRes.configured !== false : !!(process.env.ALERT_TELEGRAM_TOKEN && process.env.ALERT_TELEGRAM_CHAT), errore: (hRes && hRes.error) || null };
      } catch (eA) {
        hOut.avviso = { tipo: null, inviato: null, errore: 'avviso non valutato: ' + eA.message };
      }
    }
    // soft=1: risponde sempre 200 con lo stesso contenuto (per leggerlo con strumenti che scartano le risposte di errore); lo stato vero e' nel campo status
    return res.status((hOut.status === 'fail' && req.query.soft !== '1') ? 503 : 200).json(hOut);
  } catch(e) {
    return res.status(500).json({ status: 'fail', error: errOut(e, req) });
  }
}

// /api/engine?action=zone_hourly_backfill&secret=<CRON_SECRET>[&zones=a,b][&dry=1][&reset=1][&budget=ms] -- ARCHIVIO fase A: travasa le fotografie ancora vive
// (14 giorni) nei record orari compatti. Richiede SEMPRE il segreto. Lavora a zone, con un budget di tempo (7 s): si riapre lo stesso indirizzo finche'
// risponde "completato": true. Non sovrascrive i record gia' presenti (quelli scritti dal vivo hanno piu' dati). dry=1 conta senza scrivere.
if (action === 'zone_hourly_backfill') {
  var zbSecret = req.query.secret || '', zbExpected = process.env.CRON_SECRET || '';
  if (!zbExpected || zbSecret !== zbExpected) return res.status(401).json({ error: 'Unauthorized' });
  var zbT0 = Date.now(), zbBudget = Math.max(100, Math.min(parseInt(req.query.budget, 10) || 7000, 8000)), zbDry = req.query.dry === '1';
  var zbAll = Object.keys(ZONES);
  var zbWant = req.query.zones ? req.query.zones.toString().split(',').map(function(x) { return x.trim().toLowerCase(); }).filter(function(x) { return ZONES[x]; }) : zbAll;
  var zbState = (req.query.reset === '1' || zbDry) ? null : await kvGet('zh_backfill_state', kvUrl, kvToken);
  var zbDone = (zbState && Array.isArray(zbState.done)) ? zbState.done.slice() : [];
  var zbOut = {}, zbTot = 0, zbDoneNow = [];
  for (var zbI = 0; zbI < zbWant.length; zbI++) {
    var zbZone = zbWant[zbI];
    if (zbDone.indexOf(zbZone) >= 0) continue;
    if (Date.now() - zbT0 > zbBudget) break;
    var zbInfo = await zhBackfillZone(zbZone, zbT0, kvUrl, kvToken, zbDry);
    zbOut[zbZone] = zbInfo; zbTot += zbInfo.record_scritti; zbDoneNow.push(zbZone);
  }
  var zbAllDone = zbDone.concat(zbDry ? [] : zbDoneNow);
  if (!zbDry && zbDoneNow.length) await kvSet('zh_backfill_state', { done: zbAllDone, ts: new Date().toISOString() }, 604800, kvUrl, kvToken);
  var zbLeft = zbWant.filter(function(z) { return (zbDry ? zbDoneNow : zbAllDone).indexOf(z) < 0; });
  return res.status(200).json({ dry: zbDry, completato: !zbDry && zbLeft.length === 0, zone_questo_giro: zbDoneNow, zone_rimaste: zbLeft, record_scritti_questo_giro: zbTot, ms: Date.now() - zbT0, dettaglio: zbOut });
}
// /api/engine?action=zone_hourly_status[&mesi=N] -- per ogni zona: quante ore ci sono, la prima, l'ultima e quante ne mancano nelle ultime 48 (sola lettura)
if (action === 'zone_hourly_status') {
  var zsMonths = Math.max(1, Math.min(parseInt(req.query.mesi, 10) || 2, 6)), zsNow = Date.now(), zsOut = {}, zsTotal = 0;
  var zsKeys = Object.keys(ZONES);
  await Promise.all(zsKeys.map(async function(zk) {
    var hoursSet = {};
    for (var mi = 0; mi < zsMonths; mi++) {
      var d0 = new Date(zsNow); d0.setUTCDate(1); d0.setUTCMonth(d0.getUTCMonth() - mi);
      var key = zhKey(zk, d0), fields = await kvCmd(['HKEYS', key], kvUrl, kvToken);
      (Array.isArray(fields) ? fields : []).forEach(function(f) { hoursSet[zhHourIso(key, f)] = true; });
    }
    var hrs = Object.keys(hoursSet).sort();
    var missing = 0; for (var hh = 0; hh < 48; hh++) { var dd = new Date(zsNow - hh * 3600000); if (!hoursSet[dd.toISOString().slice(0, 13)]) missing++; }
    zsOut[zk] = { ore: hrs.length, prima: hrs[0] || null, ultima: hrs.length ? hrs[hrs.length - 1] : null, mancano_ultime_48h: hrs.length ? missing : null };
    zsTotal += hrs.length;
  }));
  return res.status(200).json({ ore_totali: zsTotal, mesi_letti: zsMonths, campi: ZH_FIELDS, abilitato: ZH_ENABLED, zone: zsOut });
}
// /api/engine?action=zone_hourly_get&zone=livorno[&month=AAAA-MM][&limit=12] -- gli ultimi record orari di una zona, decodificati (sola lettura)
if (action === 'zone_hourly_get') {
  var zgZone = (req.query.zone || '').toString();
  if (!ZONES[zgZone]) return res.status(400).json({ error: 'Zona sconosciuta', known: Object.keys(ZONES) });
  var zgMonth = /^\d{4}-\d{2}$/.test((req.query.month || '').toString()) ? req.query.month.toString() : new Date().toISOString().slice(0, 7);
  var zgLimit = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 12, 200));
  var zgAll = zhPairs(await kvCmd(['HGETALL', 'zh:' + zgZone + ':' + zgMonth], kvUrl, kvToken));
  var zgFields = Object.keys(zgAll).sort().reverse();
  var zgRows = zgFields.slice(0, zgLimit).map(function(f) { var arr = null; try { arr = JSON.parse(zgAll[f]); } catch (e) {} var row = zhDecode(arr); row.ora = zgMonth + '-' + f.slice(0, 2) + 'T' + f.slice(3, 5); return row; });
  return res.status(200).json({ zona: zgZone, mese: zgMonth, ore_nel_mese: zgFields.length, campi: ZH_FIELDS, ultimi: zgRows });
}

// /api/engine?action=lm_factor_report[&auto=<id archivio>][&manual=<id stazione manuale>][&from=ISO][&tol=MIN][&minpts=N][&rows=1] -- sola lettura, pubblica. Taratura del
// fattore con le tre settimane di dati (vedi il commento sopra buildLmFactorReport). Default: Livorno (auto=livorno_porto, manual=livornometeo_porto). Per esempio la stazione
// CFR di Capraia contro la stazione manuale: auto=capraia_cfr&manual=capraiameteo (il fattore attuale vale solo per Livorno). Due letture Redis. rows=1: ultime 400 coppie.
if (action === 'lm_factor_report') {
  try {
    var lfAuto = (req.query.auto || 'livorno_porto').toString().replace(/[^a-zA-Z0-9_]/g, ''), lfMan = (req.query.manual || 'livornometeo_porto').toString().replace(/[^a-zA-Z0-9_]/g, '');
    if (!MANUAL_STATIONS[lfMan]) return res.status(400).json({ error: 'Stazione manuale sconosciuta: ' + lfMan, known: Object.keys(MANUAL_STATIONS) });
    var lfSeries = await kvGet('manual_series:' + lfMan, kvUrl, kvToken), lfWf = await kvGet('bias_archive:' + lfAuto, kvUrl, kvToken);
    var lfFrom = req.query.from ? new Date(req.query.from).getTime() : Date.UTC(2026, 9, 23);
    var lfRep = buildLmFactorReport(lfSeries, lfWf, { fromMs: isNaN(lfFrom) ? Date.UTC(2026, 9, 23) : lfFrom, tolMin: Math.max(5, Math.min(parseInt(req.query.tol, 10) || 20, 60)), minPts: Math.max(2, Math.min(parseInt(req.query.minpts, 10) || 6, 30)), livorno: (lfAuto === 'livorno_porto' && lfMan === 'livornometeo_porto') });
    var lfPairs = lfRep._pairs || []; delete lfRep._pairs;
    lfRep.stazioni = { automatica: lfAuto, manuale: lfMan }; lfRep.campioni_automatica_in_archivio = Array.isArray(lfWf) ? lfWf.length : 0;
    if (req.query.rows === '1') lfRep.coppie_elenco = lfPairs.slice(-400).map(function(p) { return { t: new Date(p.t).toISOString(), auto: lmfR(p.wf, 1), autod: Math.round(p.wfd), man: lmfR(p.lm, 1), mand: Math.round(p.lmd), n: p.n, om: p.om === null ? null : lmfR(p.om, 1), arome: p.ar === null ? null : lmfR(p.ar, 1), eta_cattura_min: p.age }; });
    return res.status(200).json(lfRep);
  } catch (e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}
// /api/engine?action=archive_export&secret=<CRON_SECRET>&type=index|zone_hourly|manual_series -- ARCHIVIO fase B: esportazione per la copia settimanale su GitHub
// (repository privato, GitHub Action). Richiede SEMPRE il segreto. Sola lettura, risposte piccole (una zona-mese o una pagina di serie alla volta).
//  type=index                                  -> zone, stazioni manuali, campi del record orario
//  type=zone_hourly&zone=<z>&month=AAAA-MM     -> tutti i record orari della zona nel mese: {ora "GGTOO": [22 valori]}
//  type=manual_series&station=<id>[&after=ISO][&limit=N]  -> punti [ISO, kn, dir] STRETTAMENTE dopo 'after', in ordine crescente, al massimo N (default 10000, max 20000);
//                                                 has_more=true se ce ne sono altri: si riparte da ultimo_ts. Serve a ACCUMULARE: Redis ne tiene solo gli ultimi 30000.
if (action === 'archive_export') {
  var aeSecret = req.query.secret || '', aeExpected = process.env.CRON_SECRET || '';
  if (!aeExpected || aeSecret !== aeExpected) return res.status(401).json({ error: 'Unauthorized' });
  var aeType = (req.query.type || '').toString();
  if (aeType === 'index') {
    return res.status(200).json({ ora_utc: new Date().toISOString(), zone: Object.keys(ZONES), stazioni_manuali: Object.keys(MANUAL_STATIONS), campi_zone: ZH_FIELDS, stazioni_archivio: await aeScanNames('bias_archive:', kvUrl, kvToken) });
  }
  if (aeType === 'zone_hourly') {
    var aeZone = (req.query.zone || '').toString().toLowerCase(), aeMonth = (req.query.month || '').toString();
    if (!ZONES[aeZone]) return res.status(400).json({ error: 'Zona sconosciuta', known: Object.keys(ZONES) });
    if (!/^\d{4}-\d{2}$/.test(aeMonth)) return res.status(400).json({ error: 'month deve essere AAAA-MM' });
    var aeRaw = zhPairs(await kvCmd(['HGETALL', 'zh:' + aeZone + ':' + aeMonth], kvUrl, kvToken)), aeOre = {}, aeN = 0;
    Object.keys(aeRaw).sort().forEach(function(f) { try { aeOre[f] = JSON.parse(aeRaw[f]); aeN++; } catch (eJ) {} });
    return res.status(200).json({ zona: aeZone, mese: aeMonth, campi: ZH_FIELDS, n: aeN, ore: aeOre });
  }
  if (aeType === 'manual_series') {
    var aeSt = (req.query.station || '').toString();
    if (!MANUAL_STATIONS[aeSt]) return res.status(400).json({ error: 'Stazione manuale sconosciuta', known: Object.keys(MANUAL_STATIONS) });
    var aeArr = await kvGet('manual_series:' + aeSt, kvUrl, kvToken); aeArr = Array.isArray(aeArr) ? aeArr : [];
    var aeAfter = req.query.after ? new Date(req.query.after).getTime() : NaN;
    var aeLim = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 10000, 20000));
    var aeSel = aeArr.filter(function(p) { return p && p.length >= 3 && (isNaN(aeAfter) || new Date(p[0]).getTime() > aeAfter); });
    var aePage = aeSel.slice(0, aeLim);
    return res.status(200).json({ station: aeSt, legend: '[tempo_UTC, velocita_kn, direzione]', totale_in_redis: aeArr.length, n: aePage.length, has_more: aeSel.length > aeLim, ultimo_ts: aePage.length ? aePage[aePage.length - 1][0] : null, punti: aePage });
  }
  // 2026-11-18 (v2.14.60): fase C. bias_archive: campioni delle stazioni (ognuno scritto una volta e mai cambiato) -> si accumula con `after`, come le serie manuali.
  // La lista in Redis e' dal piu' recente al piu' vecchio con tetto 3000 (circa 4 mesi): qui esce in ordine di tempo, a pagine.
  if (aeType === 'bias_archive') {
    var aeBst = (req.query.station || '').toString();
    if (!/^[a-z0-9_]+$/.test(aeBst)) return res.status(400).json({ error: 'station non valida' });
    var aeBaArr = await kvGet('bias_archive:' + aeBst, kvUrl, kvToken); aeBaArr = Array.isArray(aeBaArr) ? aeBaArr : [];
    var aeBaAfter = req.query.after ? new Date(req.query.after).getTime() : NaN;
    var aeBaLim = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 2000, 3000));
    var aeBaSel = aeBaArr.filter(function(x) { return x && x.ts && !isNaN(new Date(x.ts).getTime()) && (isNaN(aeBaAfter) || new Date(x.ts).getTime() > aeBaAfter); })
      .sort(function(a, b) { return new Date(a.ts).getTime() - new Date(b.ts).getTime(); });
    var aeBaPage = aeBaSel.slice(0, aeBaLim);
    return res.status(200).json({ station: aeBst, totale_in_redis: aeBaArr.length, n: aeBaPage.length, has_more: aeBaSel.length > aeBaLim, ultimo_ts: aeBaPage.length ? aeBaPage[aeBaPage.length - 1].ts : null, punti: aeBaPage });
  }
  // predict_archive: previsioni di una zona SENZA il testo dell'AI (decisione di M, 18/11: il testo non serve al sistema e fa crescere il file). A differenza
  // di bias_archive i record CAMBIANO dopo: i valori reali (actual_*) si aggiungono col tempo. Per questo qui esce tutto l'archivio della zona (al massimo 1000
  // record, un paio di centinaia di KB) e chi lo copia deve unire per generated_at e aggiornare le righe che ha gia', non solo aggiungere in fondo.
  if (aeType === 'predict_archive') {
    var aePz = (req.query.zone || '').toString().toLowerCase();
    if (!ZONES[aePz]) return res.status(400).json({ error: 'Zona sconosciuta', known: Object.keys(ZONES) });
    var aePaArr = await kvGet('predict_archive:' + aePz, kvUrl, kvToken); aePaArr = Array.isArray(aePaArr) ? aePaArr : [];
    var aePaOut = aePaArr.filter(function(x) { return x && x.generated_at; }).map(function(x) { var c = Object.assign({}, x); delete c.prediction_text; return c; })
      .sort(function(a, b) { return String(a.generated_at) < String(b.generated_at) ? -1 : (String(a.generated_at) > String(b.generated_at) ? 1 : 0); });
    return res.status(200).json({ zona: aePz, totale_in_redis: aePaArr.length, n: aePaOut.length, previsioni: aePaOut });
  }
  return res.status(400).json({ error: 'type non valido', validi: ['index', 'zone_hourly', 'manual_series', 'bias_archive', 'predict_archive'] });
}
// /api/engine?action=health_alert_test&secret=<CRON_SECRET> -- manda un messaggio di prova su Telegram. Richiede il segreto
// SEMPRE (anche se CRON_SECRET non fosse impostato): altrimenti chiunque potrebbe riempire di messaggi il telefono di M.
if (action === 'health_alert_test') {
  var hatSecret = req.query.secret || '', hatExpected = process.env.CRON_SECRET || '';
  if (!hatExpected || hatSecret !== hatExpected) return res.status(401).json({ error: 'Unauthorized' });
  var hatRome = new Date().toLocaleTimeString('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit' });
  var hatRes = await sendTelegramAlert('🔔 Prova NAUTILUS delle ' + hatRome + ' (Roma): se leggi questo messaggio, gli avvisi del controllo di salute ti arrivano.');
  return res.status(200).json({ configurato: hatRes.configured !== false, inviato: !!hatRes.sent, errore: hatRes.error || null });
}
// /api/engine?action=health_log -- registro dei cambi di stato del controllo (ultimi 100), sola lettura
if (action === 'health_log') {
  var hlgLog = await kvGet('health_log', kvUrl, kvToken), hlgSt = await kvGet('health_alert_state', kvUrl, kvToken);
  return res.status(200).json({ stato_attuale: hlgSt || null, cambi: Array.isArray(hlgLog) ? hlgLog : [] });
}

if (action === 'mnw_web_test') {
  // Testa fetch pagine pubbliche MeteoNetwork per stazioni senza licenza API
  try {
    var mwtUrls = {
      viareggio:  'https://www.meteonetwork.eu/it/weather-station/tsc508-stazione-meteorologica-di-viareggio-lungomare',
      bocca_arno: 'https://www.meteonetwork.eu/it/weather-station/tsc431-stazione-meteorologica-di-bocca-darno'
    };
    var mwtResults = {};
    var mwtKeys = Object.keys(mwtUrls);
    for (var mwi = 0; mwi < mwtKeys.length; mwi++) {
      var mwtKey = mwtKeys[mwi];
      try {
        var mwtRes = await fetch(mwtUrls[mwtKey], {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' }
        });
        var mwtHtml = await mwtRes.text();
        // Cerca pattern di vento nel HTML (m/s, km/h, kn, wind)
        var mwtWindIdx = mwtHtml.search(/wind|vento|m\/s|km\/h/i);
        var mwtSnippet = mwtWindIdx > -1
          ? mwtHtml.slice(Math.max(0, mwtWindIdx - 50), mwtWindIdx + 400).replace(/\s+/g, ' ')
          : 'pattern_not_found';
        mwtResults[mwtKey] = {
          status: mwtRes.status,
          html_len: mwtHtml.length,
          snippet: mwtSnippet
        };
      } catch(mwtE) {
        mwtResults[mwtKey] = { error: mwtE.message };
      }
    }
    return res.status(200).json({ ok: true, results: mwtResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

// /api/engine?action=mnw_graphs_test&k=<NAUTILUS_KEY> - test pagine grafici storici MeteoNetwork
if (action === 'mnw_graphs_test') {
  try {
    var mgtUrl = 'https://www.meteonetwork.eu/it/weather-station/tsc508-stazione-meteorologica-di-viareggio-lungomare/graphs';
    var mgtRes = await fetch(mgtUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html' } });
    var mgtHtml = await mgtRes.text();
    var mgtOut = { html_len: mgtHtml.length };
    // Trova tutte le variabili last_24_ o last_48_
    var mgtVarMatches = mgtHtml.match(/(?:last_24|last_48|wind_data|windSpeed|wind_speed|series_wind)\w*\s*[=:][^;]{0,400}/gi) || [];
    mgtOut.last24_vars = mgtVarMatches.slice(0, 5).map(function(m){ return m.slice(0, 200); });
    // Cerca array di numeri decimali (dati serie temporale)
    var mgtNumArrays = mgtHtml.match(/\[\s*(?:\d+\.?\d*\s*,\s*){5,}\d+\.?\d*\s*\]/g) || [];
    mgtOut.numeric_arrays = mgtNumArrays.slice(0, 3).map(function(a){ return a.slice(0, 150); });
    // Cerca pattern fetch/ajax per capire se i dati sono caricati via API
    var mgtAjax = mgtHtml.match(/fetch\(['"][^'"]{10,100}['"]|ajax[^;]{0,200}url[^;]{0,100}/gi) || [];
    mgtOut.ajax_calls = mgtAjax.slice(0, 5).map(function(m){ return m.slice(0, 150); });
    // Cerca /api/ endpoint nel HTML
    var mgtApiUrls = mgtHtml.match(/['"][^'"]*\/api\/[^'"]{5,80}['"]/g) || [];
    mgtOut.api_urls = mgtApiUrls.slice(0, 5);
    return res.status(200).json(mgtOut);
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

// /api/engine?action=buoy_test&k=<NAUTILUS_KEY> - test endpoint boe pubblici
// /api/engine?action=buoy_cmems_index&k=<NAUTILUS_KEY> - cerca boe CMEMS nel Tirreno nord
// /api/engine?action=sir_test&k=<NAUTILUS_KEY> -- proba endpoint SIR/CFR Toscana anemometria
// /api/engine?action=cfr_anemo_stations&k=<NAUTILUS_KEY> -- stazioni anemometriche CFR costiere
// /api/engine?action=cfr_anemo_realtime&k=<NAUTILUS_KEY> -- dati realtime stazioni CFR anemometria
if (action === 'cfr_anemo_realtime') {
  try {
    var carRes = await fetch('https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=anemo', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'text/html', 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
    });
    var carHtml = await carRes.text();

    // L'array con dati completi ha il pattern:
    // varname[N] = new Array("TOS...", "NomeStazione", "PROV", "Luogo", "Cod", "quota", "vel", "raffica", "dir", "HH.MM", ...)
    // Cerca entries con almeno 10 campi (stazioni con dati reali)
    var carFullRe = /new Array\("(TOS\d+)","([^"]+)","([A-Z]{2})","([^"]*)","([^"]*)","(\d+)","([\d.]+)","([\d.]+)","(\d+)","([\d.]+)"([^)]*)\)/g;
    var carStations = {};
    var carMatch;
    while ((carMatch = carFullRe.exec(carHtml)) !== null) {
      var carId = carMatch[1];
      if (!carStations[carId]) {
        var carMsToKn = function(ms) { return ms ? Math.round(parseFloat(ms) * 1.94384 * 10) / 10 : null; };
        carStations[carId] = {
          id: carId,
          nome: carMatch[2],
          prov: carMatch[3],
          luogo: carMatch[4],
          quota: parseInt(carMatch[6]),
          wind_ms: parseFloat(carMatch[7]),
          wind_kt: carMsToKn(carMatch[7]),
          gust_ms: parseFloat(carMatch[8]),
          gust_kt: carMsToKn(carMatch[8]),
          dir_deg: parseInt(carMatch[9]),
          time: carMatch[10]
        };
      }
    }

    // Filtra stazioni costiere di interesse
    var carCoast = ['TOS11000107','TOS11000513','TOS11000103','TOS01005251','TOS03001963','TOS11000013','TOS03002300','TOS11000005','TOS03001965'];
    var carCoastData = carCoast.map(function(id) { return carStations[id] || { id: id, wind_kt: null }; });

    return res.status(200).json({
      ts: new Date().toISOString(),
      total_parsed: Object.keys(carStations).length,
      coastal: carCoastData,
      all_stations: Object.values(carStations)
    });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'cfr_anemo_stations') {
  try {
    var casRes = await fetch('https://geo.sir.toscana.it/geoserver/geo/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=geo:cf_anemometri&maxFeatures=300000&outputFormat=application/json', {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' },
      signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
    });
    var casGeo = await casRes.json();
    if (!casGeo.features) return res.status(200).json({ error: 'no features', raw: JSON.stringify(casGeo).slice(0,200) });

    // Leggi CRS dal GeoJSON
    var casCrs = casGeo.crs ? JSON.stringify(casGeo.crs) : 'non specificato';

    // Province costiere Tirreno toscano
    var casCoastProv = ['LI','GR','LU','PI','MS'];

    // Converti coordinate: se Gauss-Boaga Ovest (EPSG:3003) o Web Mercator (EPSG:3857)
    // Approssimazione per Gauss-Boaga: lon circa (X - 1500000) / 75000 + 9
    // Per ora restituiamo coordinate raw + provincia per filtrare manualmente
    var casCoastal = [];
    casGeo.features.forEach(function(f) {
      var p = f.properties;
      var coords = f.geometry ? f.geometry.coordinates : null;
      if (casCoastProv.indexOf(p.provin) >= 0 || (p.comune && ['Livorno','Piombino','Grosseto','Massa','Carrara','Lucca','Pisa','Livorno'].indexOf(p.comune) >= 0)) {
        casCoastal.push({
          id: p.id_stazione,
          nome: p.nome,
          comune: p.comune,
          prov: p.provin,
          coords_raw: coords,
          quota: p.quota || null,
          tipo: p.tipo_stazione || null
        });
      }
    });

    return res.status(200).json({
      crs: casCrs,
      total: casGeo.features.length,
      coastal_count: casCoastal.length,
      coastal_stations: casCoastal
    });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'sir_test') {
  try {
    var sirEndpoints = [
      // GeoJSON stazioni anemometriche (open data ufficiale)
      { name: 'geo_sir_anemometri', url: 'https://geo.sir.toscana.it/geoserver/geo/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=geo:cf_anemometri&maxFeatures=300000&outputFormat=application/json' },
      // Monitoring realtime CFR
      { name: 'cfr_monitoraggio_anemo', url: 'https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=anemo' },
      { name: 'cfr_monitoraggio_onda',  url: 'https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=onda' },
      { name: 'cfr_monitoraggio_mare',  url: 'https://www.cfr.toscana.it/monitoraggio/stazioni.php?type=mare' },
      // SIR realtime
      { name: 'sir_anemo_pub',    url: 'https://www.sir.toscana.it/monitoraggio/stazioni.php?type=anemo' },
      // GeoJSON stazioni ondametriche
      { name: 'geo_sir_ondametri', url: 'https://geo.sir.toscana.it/geoserver/geo/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=geo:cf_ondametri&maxFeatures=100&outputFormat=application/json' },
    ];
    var sirResults = [];
    for (var si2 = 0; si2 < sirEndpoints.length; si2++) {
      try {
        var sr2 = await fetch(sirEndpoints[si2].url, {
          headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json, text/html, */*' },
          signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined
        });
        var sb2 = await sr2.text();
        var isJson = sb2.trim().startsWith('{') || sb2.trim().startsWith('[');
        sirResults.push({ name: sirEndpoints[si2].name, status: sr2.status, len: sb2.length, isJson: isJson, ct: sr2.headers.get('content-type') || '', snippet: sb2.slice(0, 300) });
      } catch(e2) { sirResults.push({ name: sirEndpoints[si2].name, error: e2.message }); }
    }
    return res.status(200).json({ results: sirResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'buoy_cmems_index') {
  try {
    var cmUser = process.env.CMEMS_USER || null;
    var cmPass = process.env.CMEMS_PASS || null;
    var authHeader = cmUser ? 'Basic ' + Buffer.from(cmUser + ':' + cmPass).toString('base64') : null;

    // Tirreno nord + Arcipelago Toscano bounding box
    var LAT_MIN = 40.0, LAT_MAX = 44.5, LON_MIN = 7.5, LON_MAX = 12.5;

    // Index file piattaforme - piccolo CSV pubblico
    var indexUrls = [
      'https://nrt.cmems-du.eu/Core/INSITU_MED_PHYBGCWAV_DISCRETE_MYNRT_013_035/index_platform.txt',
      'https://nrt.cmems-du.eu/Core/INSITU_MED_PHYBGCWAV_DISCRETE_MYNRT_013_035/metadata/index_platform.txt'
    ];

    var indexText = null;
    var usedUrl = null;
    for (var ui = 0; ui < indexUrls.length; ui++) {
      try {
        var hdr = { 'User-Agent': 'NAUTILUS/1.0' };
        if (authHeader) hdr['Authorization'] = authHeader;
        var ir = await fetch(indexUrls[ui], { headers: hdr, signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined });
        if (ir.ok) { indexText = await ir.text(); usedUrl = indexUrls[ui]; break; }
      } catch(e2) {}
    }

    if (!indexText) return res.status(200).json({ error: 'Index non raggiungibile', auth_configured: !!(cmUser) });

    // Parsa CSV - cerca piattaforme nell'area
    var lines = indexText.split('\n').filter(function(l){ return l.trim() && !l.startsWith('#'); });
    var header = lines[0].split(',').map(function(h){ return h.trim().toLowerCase(); });
    var iLat = header.indexOf('last_latitude_observation') !== -1 ? header.indexOf('last_latitude_observation') : header.indexOf('geospatial_lat_min');
    var iLon = header.indexOf('last_longitude_observation') !== -1 ? header.indexOf('last_longitude_observation') : header.indexOf('geospatial_lon_min');
    var iType = header.indexOf('platform_category'); if (iType < 0) iType = header.indexOf('data_type');
    var iFile = header.indexOf('file_name'); if (iFile < 0) iFile = 0;
    var iPlatId = header.indexOf('platform_code'); if (iPlatId < 0) iPlatId = header.indexOf('platform_id');
    var iParam = header.indexOf('parameters');

    var found = [];
    for (var li = 1; li < lines.length; li++) {
      var cols = lines[li].split(',');
      if (cols.length < 3) continue;
      var lat = parseFloat(cols[iLat]);
      var lon = parseFloat(cols[iLon]);
      if (isNaN(lat) || isNaN(lon)) continue;
      if (lat >= LAT_MIN && lat <= LAT_MAX && lon >= LON_MIN && lon <= LON_MAX) {
        found.push({
          id: iPlatId >= 0 ? cols[iPlatId].trim() : '?',
          lat: lat, lon: lon,
          type: iType >= 0 ? cols[iType].trim() : '?',
          params: iParam >= 0 ? cols[iParam].trim() : '?',
          file: iFile >= 0 ? cols[iFile].trim() : '?'
        });
      }
    }

    return res.status(200).json({
      source: usedUrl,
      auth_configured: !!(cmUser),
      total_platforms: lines.length - 1,
      found_in_area: found.length,
      bbox: { lat_min: LAT_MIN, lat_max: LAT_MAX, lon_min: LON_MIN, lon_max: LON_MAX },
      platforms: found
    });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'buoy_test') {
  try {
    var btEndpoints = [
      // ISPRA RON - Rete Ondametrica Nazionale
      { name: 'ISPRA_RON_home',    url: 'https://www.isprambiente.gov.it/it/reti-e-sistemi-di-monitoraggio/dati-ambientali-ai-cittadini/ron-rete-ondametrica-nazionale' },
      { name: 'ISPRA_RON_data',    url: 'http://sgi2.isprambiente.it/ron/index.php' },
      { name: 'ISPRA_dati',        url: 'https://dati.isprambiente.it/' },
      // CMEMS in-situ observations (senza auth - solo verifica accessibilita)
      { name: 'CMEMS_catalog',     url: 'https://data.marine.copernicus.eu/api/metadata/products' },
      { name: 'CMEMS_insitu_med',  url: 'https://nrt.cmems-du.eu/motu-web/Motu?action=describeproduct&service=INSITU_MED_PHY_OBSERVATIONS_NRT_013_035-TDS' },
      // ARPA Toscana
      { name: 'ARPA_toscana',      url: 'https://www.arpat.toscana.it/dati-e-servizi/servizi-online' },
      // Protezione Civile meteo
      { name: 'PROTCIV_dpc',       url: 'https://maree.isprambiente.it/api.php?id=LIV&type=last' }
    ];
    var btResults = [];
    for (var bti = 0; bti < btEndpoints.length; bti++) {
      try {
        var btRes = await fetch(btEndpoints[bti].url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NAUTILUS/1.0)', 'Accept': 'application/json, text/html' },
          signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined
        });
        var btBody = await btRes.text();
        btResults.push({ name: btEndpoints[bti].name, status: btRes.status, len: btBody.length, snippet: btBody.slice(0, 150).replace(/\s+/g, ' ') });
      } catch(btE) {
        btResults.push({ name: btEndpoints[bti].name, error: btE.message });
      }
    }
    return res.status(200).json({ results: btResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'mnw_history_test') {
  if (!adminStrict(req)) return res.status(401).json({ error: 'Unauthorized' }); // v2.14.76: usa il token MeteoNetwork
  try {
    var mhtToken = process.env.METEONETWORK_TOKEN || '';
    if (!mhtToken) return res.status(400).json({ error: 'token mancante' });
    var mhtCode = String(req.query.code || 'tsc508'); if (!/^[a-z0-9]+$/i.test(mhtCode)) return res.status(400).json({ error: 'codice non valido' }); // v2.14.76
    var mhtHeaders = { 'Authorization': 'Bearer ' + mhtToken, 'User-Agent': 'NAUTILUS/1.0' };
    var mhtEndpoints = [
      'https://api.meteonetwork.it/v3/data-history/' + mhtCode + '?hours=24',
      'https://api.meteonetwork.it/v3/data/' + mhtCode + '?limit=24',
      'https://api.meteonetwork.it/v3/observations/' + mhtCode,
      'https://api.meteonetwork.it/v3/data-realtime/' + mhtCode + '?history=24'
    ];
    var mhtResults = [];
    for (var mhti = 0; mhti < mhtEndpoints.length; mhti++) {
      try {
        var mhtRes = await fetch(mhtEndpoints[mhti], { headers: mhtHeaders });
        var mhtBody = await mhtRes.text();
        mhtResults.push({ url: mhtEndpoints[mhti], status: mhtRes.status, body: mhtBody.slice(0, 2000) });
      } catch(mhtE) {
        mhtResults.push({ url: mhtEndpoints[mhti], error: mhtE.message });
      }
    }
    return res.status(200).json({ results: mhtResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'mnw_test') {
  // Testa tutte le stazioni MNW e restituisce risultato diretto
  var mnwTestToken = process.env.METEONETWORK_TOKEN || '';
  if (!mnwTestToken) return res.status(200).json({ error: 'METEONETWORK_TOKEN non configurato' });
  try {
    var mnwResults = {};
    var mnwKeys = Object.keys(MNW_STATIONS);
    for (var mki = 0; mki < mnwKeys.length; mki++) {
      var mkZone = mnwKeys[mki];
      var mkCode = MNW_STATIONS[mkZone];
      try {
        var mkUrl = 'https://api.meteonetwork.it/v3/data-realtime/' + mkCode;
        var mkRes = await fetch(mkUrl, { headers: { 'Authorization': 'Bearer ' + mnwTestToken, 'User-Agent': 'NAUTILUS/1.0' } });
        var mkStatus = mkRes.status;
        if (mkRes.ok) {
          var mkData = await mkRes.json();
          var mkObs = Array.isArray(mkData) ? mkData[0] : mkData;
          mnwResults[mkZone] = { code: mkCode, status: mkStatus, ok: true,
            wind_speed: mkObs ? mkObs.wind_speed : null,
            wind_dir: mkObs ? mkObs.wind_direction : null,
            pressure: mkObs ? mkObs.pressure : null,
            time: mkObs ? mkObs.observation_time : null };
        } else {
          mnwResults[mkZone] = { code: mkCode, status: mkStatus, ok: false };
        }
      } catch(mke) {
        mnwResults[mkZone] = { code: mkCode, ok: false, error: mke.message };
      }
    }
    return res.status(200).json({ ok: true, results: mnwResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'cron_lamma') {
  // Cron 23:50 -- raccoglie dati LaMMA giornalieri e calcola bias
  // v2.14.77 (punto 12 del controllo): era senza segreto e copriva il secondo blocco, che lo chiedeva. Nessun job di cron-job.org lo chiama (verificato il 23/12), ora vuole la chiave.
  if (!adminStrict(req)) return res.status(401).json({ error: 'Unauthorized' });
  try {
    var lammaResults = await runLammaBiasCron(kvUrl, kvToken);
    return res.status(200).json({ ok: true, zones: Object.keys(lammaResults).length, results: lammaResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'lamma_bias_get') {
  // Legge bias LaMMA per una zona
  var zona2 = req.query.zone || 'livorno';
  try {
    var biasRaw = await kvGet('lamma_bias:' + zona2, kvUrl, kvToken);
    if (!biasRaw) return res.status(200).json({ found: false });
    return res.status(200).json({ found: true, bias: (typeof biasRaw === 'string' ? JSON.parse(biasRaw) : biasRaw) }); // v2.14.79 (punto 30): kvGet restituisce gia' l'oggetto
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'cron_lamma') {
  var cronSecretL = process.env.CRON_SECRET || '';
  if (req.query.secret !== cronSecretL) return res.status(401).json({ error: 'Unauthorized' });
  try {
    var result = await updateLammaBias(kvUrl, kvToken);
    var summary = {};
    Object.keys(result).forEach(function(z) { summary[z] = { avg_kn: result[z].readings.reduce(function(a,b){return a+b;},0)/result[z].readings.length, stations: result[z].stations.length }; });
    return res.status(200).json({ ok: true, action: 'cron_lamma', zones: Object.keys(result).length, summary: summary, ts: Date.now() });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'cron_snap') {
var csSecret = req.query.secret || '';
var csExpected = process.env.CRON_SECRET || '';
if (!csExpected || !safeEq(csSecret, csExpected)) { // v2.14.76: senza CRON_SECRET configurato si chiude (prima restava aperta)
  return res.status(401).json({ error: 'Unauthorized' });
}
var csZones, csUnknown = [];
if (req.query.zones) {
  var csParsed = parseZonesParam(req.query.zones); // 2026-11-10: maiuscole tollerate, nomi sbagliati segnalati
  csZones = csParsed.zones; csUnknown = csParsed.unknown;
} else {
  csZones = Object.keys(ZONES).filter(function(zk) { return ZONES[zk].enabled !== false; });
}
var csResults = {};
var csPromises = csZones.map(function(zk) {
  var zone = ZONES[zk];
  var owmKeyCs = process.env.OWM_KEY || null;
  // Fetch OM, ICON and OWM in parallel
  return Promise.all([
    fetchOpenMeteo(zone.lat, zone.lon, 'best_match'),
    fetchOpenMeteo(zone.lat, zone.lon, 'icon_seamless'),
    owmKeyCs ? fetchOWM(zone.lat, zone.lon, owmKeyCs) : Promise.resolve(null),
    fetchECMWF(zone.lat, zone.lon, 'ifs04')
  ]).then(function(results) {
      var omData = results[0];
      var iconData = results[1];
      var owmData = results[2];
      var ifsData = results[3];
      if (!omData || !omData.hourly) throw new Error('OM fetch failed');
      var romeHour = getNowRome();
      var h = omData.hourly;
      var idx2 = h.time.findIndex(function(t) { return t === romeHour; });
      if (idx2 === -1) idx2 = 0;
      var iconH = iconData && iconData.hourly ? iconData.hourly : null;
      var snap = {
        wind_speed: h.windspeed_10m ? h.windspeed_10m[idx2] : null,
        wind_dir: h.winddirection_10m ? h.winddirection_10m[idx2] : null,
        wind_gust: h.windgusts_10m ? h.windgusts_10m[idx2] : null,
        pressure: h.surface_pressure ? h.surface_pressure[idx2] : null,
        temp_air: h.temperature_2m ? h.temperature_2m[idx2] : null,
        humidity: h.relativehumidity_2m ? h.relativehumidity_2m[idx2] : null,
        cloud_cover: h.cloudcover ? h.cloudcover[idx2] : null,
        wave_height: h.wave_height ? h.wave_height[idx2] : null,
        wave_period: h.wave_period ? h.wave_period[idx2] : null,
        wave_dir: h.wave_direction ? h.wave_direction[idx2] : null,
        swell_height: h.swell_wave_height ? h.swell_wave_height[idx2] : null,
        swell_period: h.swell_wave_period ? h.swell_wave_period[idx2] : null,
        swell_dir: h.swell_wave_direction ? h.swell_wave_direction[idx2] : null,
        wind_gust: h.windgusts_10m ? h.windgusts_10m[idx2] : null,
        wind_speed_om: h.windspeed_10m ? h.windspeed_10m[idx2] : null,
        wind_dir_om: h.winddirection_10m ? h.winddirection_10m[idx2] : null,
        icon_wind_speed: iconH && iconH.windspeed_10m ? iconH.windspeed_10m[idx2] : null,
        icon_wind_dir: iconH && iconH.winddirection_10m ? iconH.winddirection_10m[idx2] : null,
        icon_wind_gust: iconH && iconH.windgusts_10m ? iconH.windgusts_10m[idx2] : null, // v2.14.79 (punto 27): mancava, gust_icon restava vuoto nell'archivio
        wind_speed_obs: owmData ? owmData.wind_speed_obs : null,
        wind_dir_obs: owmData ? owmData.wind_dir_obs : null,
        wind_gust_obs: owmData ? owmData.wind_gust_obs : null,
        pressure_obs: owmData ? owmData.pressure_obs : null,
        obs_source: owmData ? owmData.source : null,
        obs_station: owmData ? owmData.station : null,
        obs_time: owmData ? owmData.obs_time : null,
        wind_speed_mnw: null,
        wind_dir_mnw:   null,
        wind_gust_mnw:  null,
        pressure_mnw:   null,
        station_mnw:    null,
        ifs_wind_speed: ifsData && ifsData.wind_speed !== undefined ? ifsData.wind_speed : null,
        ifs_wind_dir: ifsData && ifsData.wind_dir !== undefined ? ifsData.wind_dir : null,
        ifs_wind_gust: ifsData && ifsData.wind_gust !== undefined ? ifsData.wind_gust : null,
        ifs_pressure: ifsData && ifsData.pressure !== undefined ? ifsData.pressure : null
      };
      return saveZoneSnapshot(zk, snap, kvUrl, kvToken)
        .then(function() { csResults[zk] = { ok: true, icon: !!iconH, owm: !!owmData, ifs: !!ifsData }; });
    })
    .catch(function(e) { csResults[zk] = { ok: false, error: e.message }; });
});
await Promise.all(csPromises);
return res.status(200).json({ ok: true, ts: new Date().toISOString(), zones: csResults, unknown_zones: csUnknown });
}

if (action === 'cron') {
var cronSecret = req.query.secret || '';
var expectedSecret = process.env.CRON_SECRET || '';
if (!expectedSecret || !safeEq(cronSecret, expectedSecret)) { // v2.14.76: senza CRON_SECRET configurato si chiude
return res.status(401).json({ error: 'Unauthorized' });
}
// Support ?zones=livorno,viareggio for split cron jobs (avoids timeout)
var cronZones;
if (req.query.zones) {
  var requestedZones = req.query.zones.split(',').map(function(z) { return z.trim(); });
  cronZones = requestedZones.filter(function(zk) { return ZONES[zk] && ZONES[zk].enabled !== false; });
} else {
  cronZones = Object.keys(ZONES).filter(function(zk) { return ZONES[zk].enabled !== false; });
}
var cronResults = {};
var cronPromises = cronZones.map(function(zk) {
return calcZone(zk, null, kvUrl, kvToken, { query: { history: '1' } })
.then(function(r) { cronResults[zk] = { ok: true, case: r.diagnosis.case, alerts: r.alerts.length }; })
.catch(function(e) { cronResults[zk] = { ok: false, error: e.message }; });
});
await Promise.all(cronPromises);
// fix 2026-07-11 (audit A3): rimossa la chiamata a generateSituazioneForZone —
// la funzione NON esisteva (refactoring rimasto a meta'): il ReferenceError
// sincrono faceva rispondere 500 a ogni run di action=cron e le schede
// situazione da cron non venivano MAI generate. La generazione resta on-demand
// via action=situazione&zone=X (o va estratta in una funzione condivisa se si
// vuole davvero il cron — da fare come refactoring dedicato, non qui).
return res.status(200).json({ ok: true, ts: new Date().toISOString(), zones: cronResults });
}

// /api/engine?action=diag - test KV connection
// /api/engine?action=predict_debug&zone=livorno&k=<NAUTILUS_KEY>
if (action === 'predict_debug') {
  if (!adminStrict(req)) return res.status(401).json({ error: 'Unauthorized' }); // v2.14.76: ~190 comandi Redis a chiamata
  try {
    if (!zoneKey || !ZONES[zoneKey]) return res.status(404).json({ error: 'zona mancante' });
    var pdbNow = new Date();
    var pdbFound = [];
    // Cerca ultime 48h con chiavi Roma
    outer: for (var pdd = 0; pdd < 2; pdd++) {
      for (var phh = 0; phh < 24; phh++) {
        for (var pqq = 0; pqq < 4; pqq++) {
          var pdbT = new Date(pdbNow.getTime() - pdd*86400000 - phh*3600000 - pqq*900000);
          var pdbRome = pdbT.toLocaleString('sv-SE',{timeZone:'Europe/Rome'}).replace(' ','T').slice(0,13);
          var pdbSlot = ['00','15','30','45'][pqq];
          var pdbKey = 'predict:' + zoneKey + ':' + pdbRome + '-' + pdbSlot;
          var pdbVal = await kvGet(pdbKey, kvUrl, kvToken);
          if (pdbVal) {
            pdbFound.push({ key: pdbKey, forecast_h3: pdbVal.forecast_h3, forecast_h6: pdbVal.forecast_h6, forecast_h12: pdbVal.forecast_h12, generated_at: pdbVal.generated_at, text_snippet: pdbVal.prediction_text ? pdbVal.prediction_text.slice(0, 200) : null });
            if (pdbFound.length >= 3) break outer;
          }
        }
      }
    }
    return res.status(200).json({ zone: zoneKey, found: pdbFound.length, predictions: pdbFound });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'ifs_check') {
  // Diagnostica temporanea (2026-07-11): mostra gli ultimi snapshot ricchi di
  // una zona con solo i campi rilevanti per verificare il deploy dell'audit
  // (ifs_* da A6, wind_source da A5). Leggera, niente base64.
  if (!zoneKey || !ZONES[zoneKey]) return res.status(404).json({ error: 'Zona non valida', available: Object.keys(ZONES) });
  var icNow = new Date();
  var icOut = [];
  for (var icI = 0; icI < 8; icI++) {
    var icT = new Date(icNow.getTime() - icI * 30 * 60000);
    var icMins = icT.getMinutes() < 30 ? '00' : '30';
    var icKey = 'snap:' + zoneKey + ':' + icT.toISOString().slice(0,13) + '-' + icMins;
    var icSnap = await kvGet(icKey, kvUrl, kvToken);
    if (icSnap) {
      icOut.push({
        key: icKey,
        ts: icSnap.ts || null,
        wind_source: icSnap.wind_source !== undefined ? icSnap.wind_source : '(assente)',
        obs_source: icSnap.obs_source !== undefined ? icSnap.obs_source : null,
        wind_speed: icSnap.wind_speed,
        wind_speed_om: icSnap.wind_speed_om,
        ifs_wind_speed: icSnap.ifs_wind_speed !== undefined ? icSnap.ifs_wind_speed : '(campo assente)',
        ifs_wind_dir: icSnap.ifs_wind_dir !== undefined ? icSnap.ifs_wind_dir : '(campo assente)',
        icon_wind_speed: icSnap.icon_wind_speed !== undefined ? icSnap.icon_wind_speed : '(campo assente)',
        wave_height: icSnap.wave_height !== undefined ? icSnap.wave_height : null
      });
    }
  }
  return res.status(200).json({
    zone: zoneKey,
    note: 'ifs_wind_speed con un numero = A6 OK (ECMWF popolato). Se e\' null/(campo assente) su TUTTI = da verificare. wind_source presente = A5 OK.',
    snapshots_found: icOut.length,
    snapshots: icOut
  });
}

if (action === 'diag') {
var diagResult = {
kv_configured: !!(kvUrl && kvToken),
kv_url_prefix: (kvUrl && adminStrict(req)) ? kvUrl.slice(0, 30) : null, // v2.14.76: l'inizio dell'indirizzo Redis solo con chiave
kv_write: false, kv_read: false,
write_response: null, error: null
};
if (kvUrl && kvToken) {
try {
var testKey = 'diag:test:' + Date.now();
var testVal = JSON.stringify({ ts: new Date().toISOString(), test: true });
var setCmd = ['SET', testKey, testVal, 'EX', '60'];
var writeRes = await fetch(kvUrl, {
method: 'POST',
headers: { 'Authorization': 'Bearer ' + kvToken, 'Content-Type': 'application/json' },
body: JSON.stringify(setCmd)
});
var writeBody = await writeRes.text();
diagResult.write_status = writeRes.status;
diagResult.write_response = writeBody;
diagResult.kv_write = writeRes.ok;
if (writeRes.ok) {
var getCmd = ['GET', testKey];
var readRes = await fetch(kvUrl, {
method: 'POST',
headers: { 'Authorization': 'Bearer ' + kvToken, 'Content-Type': 'application/json' },
body: JSON.stringify(getCmd)
});
var readBody = await readRes.json();
diagResult.kv_read = readBody.result !== null;
diagResult.read_result = readBody.result;
}
} catch(e) {
diagResult.error = e.message;
}
}
return res.status(200).json(diagResult);
}

// /api/engine?action=stats&zone=xxx - get zone statistics
if (action === 'stats') {
if (!zoneKey || !ZONES[zoneKey]) {
return res.status(404).json({ error: 'Zona non trovata' });
}
try {
var stats = await getZoneStats(zoneKey, kvUrl, kvToken);
return res.status(200).json(stats);
} catch(e) {
return res.status(500).json({ error: errOut(e, req) });
}
}

// /api/engine?action=export - export all data for analysis
if (action === 'export') {
// v2.14.76: il pulsante Export della pagina index la chiama senza chiave, quindi non si chiude: al massimo una ogni 10 minuti (costa ~1900 comandi Redis).
if (!adminStrict(req)) {
  var exG = await rateGate('export', 1, 600, kvUrl, kvToken);
  if (!exG.ok) return res.status(429).json({ error: 'rate_limited', detail: 'Export una volta ogni 10 minuti', retry_after_s: exG.retry });
}
try {
var exportData = { zones: {}, generated: new Date().toISOString() };
var exportPromises = Object.keys(ZONES).filter(function(k) {
return ZONES[k].enabled !== false;
}).map(function(zk) {
return Promise.all([
getBias(zk, kvUrl, kvToken),
(function() {
var proms = [];
var now3 = new Date();
for (var h3 = 0; h3 < 72; h3++) {
(function(hh3) {
var d3 = new Date(now3.getTime() - hh3 * 3600000);
var mins3 = d3.getMinutes() < 30 ? '00' : '30';
var key3 = 'snap:' + zk + ':' + d3.toISOString().slice(0,13) + '-' + mins3;
proms.push(kvGet(key3, kvUrl, kvToken).then(function(v) { return v; }).catch(function() { return null; }));
})(h3);
}
return Promise.all(proms);
})()
]).then(function(results) {
var bias = results[0];
var snaps = results[1].filter(function(s) { return s !== null; });
exportData.zones[zk] = {
name: ZONES[zk].name,
bias: bias,
snapshots: snaps,
snapshot_count: snaps.length
};
});
});
await Promise.all(exportPromises);
return res.status(200).json(exportData);
} catch(e) {
return res.status(500).json({ error: errOut(e, req) });
}
}

// /api/engine?action=verify&zone=xxx - get forecast verification records
if (action === 'verify') {
if (!adminStrict(req)) return res.status(401).json({ error: 'Unauthorized' }); // v2.14.76: ~170 comandi Redis a chiamata
if (!zoneKey || !ZONES[zoneKey]) {
return res.status(404).json({ error: 'Zona non trovata' });
}
try {
var bias = await getBias(zoneKey, kvUrl, kvToken);
// Read last 7 days of verification records (h6 horizon)
var verRecords = [];
var now2 = new Date();
var verPromises = [];
for (var d2 = 0; d2 < 7; d2 = d2 + 1) {
for (var h2 = 0; h2 < 24; h2 = h2 + 1) {
(function(dd, hh) {
var t = new Date(now2.getTime() - dd * 86400000 - hh * 3600000);
// fix 2026-07-11 (audit A4): verifyForecasts scrive le chiavi verify: con ora
// Europe/Rome (pastRomeHour); questo scanner le leggeva con ora UTC — in ora
// legale perdeva le 2 ore piu' recenti. Ora legge con la stessa convenzione.
var ts = t.toLocaleString('sv-SE', {timeZone:'Europe/Rome'}).replace(' ','T').slice(0,13).replace(':','-');
var key = 'verify:' + zoneKey + ':' + ts + ':h6';
verPromises.push(kvGet(key, kvUrl, kvToken).then(function(v) {
return v ? v : null;
}));
})(d2, h2);
}
}
var allVer = await Promise.all(verPromises);
verRecords = allVer.filter(function(v) { return v !== null; });
// Sort by forecast_time descending
verRecords.sort(function(a, b) {
return new Date(b.forecast_time) - new Date(a.forecast_time);
});
return res.status(200).json({
zone: zoneKey,
name: ZONES[zoneKey].name,
bias: bias,
records: verRecords.slice(0, 50),
total: verRecords.length
});
} catch(e) {
return res.status(500).json({ error: errOut(e, req) });
}
}

// /api/engine?action=history&zone=xxx&hours=24 - get zone history
if (action === 'history') {
if (!zoneKey || !ZONES[zoneKey]) {
return res.status(404).json({ error: 'Zona non trovata' });
}
try {
var hours = parseInt(req.query.hours) || 24;
var minSlots = req.query.min_slots ? parseInt(req.query.min_slots) : 0;
var effectiveHours = (hours <= 1 && minSlots === 0) ? 1.5 : hours;
var cutoffH = new Date(Date.now() - effectiveHours * 3600000);
var snapshots = [];

// 2026-07-11: history preferisce gli SNAPSHOT VERI (getWindHistory) perche'
// portano wind_source (cfr reale / om ripiego) — indispensabile perche' mappa
// e app colorino di rosso il vento quando e' solo modello. bias_samples resta
// come fallback (piu' storico) se gli snapshot non ci sono. Prima history usava
// bias_samples per primo e non esponeva mai wind_source ne' gli slot 'om'.
var zoneObjH = ZONES[zoneKey];
var usedBiasSamples = false;
snapshots = await getWindHistory(zoneKey, kvUrl, kvToken, effectiveHours);
snapshots = snapshots.filter(function(s){ return new Date(s.ts) >= cutoffH; });
if (snapshots.length < 3 && zoneObjH && zoneObjH.bias_station) {
  var bsSamples = await kvGet('bias_samples:' + zoneObjH.bias_station, kvUrl, kvToken) || [];
  var cfrSamples = bsSamples.filter(function(bs) {
    return bs.ts && bs.station && bs.station.wind_kt !== null &&
           new Date(bs.ts) >= cutoffH;
  });
  if (cfrSamples.length >= 3) {
    usedBiasSamples = true;
    snapshots = cfrSamples.map(function(bs) {
      return {
        ts: bs.ts,
        wind_speed: bs.station.wind_kt,
        wind_dir: bs.station.direction,
        wind_gust: bs.station.gust_kt || null,
        pressure: bs.om ? bs.om.pressure_mb : null,
        wave_height: null, wave_period: null,
        wind_speed_om: bs.om ? bs.om.wind_kt : null,
        wind_dir_om: bs.om ? bs.om.direction : null,
        obs_source: 'cfr', obs_station: zoneObjH.bias_station, wind_source: 'cfr'
      };
    }).sort(function(a,b){ return new Date(a.ts) - new Date(b.ts); });
  }
}

// 2026-07-11: getWindHistory e' gia' stato chiamato all'inizio. Qui resta solo
// il taglio a 3 snapshot per richieste orarie brevi.
if (!usedBiasSamples && hours <= 1 && snapshots.length > 3) snapshots = snapshots.slice(-3);

var bias = await getBias(zoneKey, kvUrl, kvToken);
var rotation = analyzeWindRotation(snapshots);
return res.status(200).json({
zone: zoneKey, name: ZONES[zoneKey].name,
hours_requested: hours, hours_available: snapshots.length,
snapshots: snapshots, rotation: rotation, bias: bias,
data_source: usedBiasSamples ? 'cfr_station' : 'om_model'
});
} catch(e) {
return res.status(500).json({ error: errOut(e, req) });
}
}

// /api/engine?action=predict&zone=xxx - AI local forecast based on historical data
if (action === 'route_grid') {
  try {
    // Riceve waypoints array e divide la rotta in segmenti da ~15nm
    var bodyRG = await new Promise(function(resolve, reject) {
      var data = '';
      req.on('data', function(chunk) { data += chunk; });
      req.on('end', function() { try { resolve(JSON.parse(data)); } catch(e) { resolve({}); } });
      req.on('error', reject);
    });
    var waypoints = bodyRG.waypoints || []; // [{lat,lon,name}]
    if (waypoints.length < 2) return res.status(400).json({ error: 'Servono almeno 2 waypoint' });

    // Funzione distanza in nm
    function haversineNm(lat1, lon1, lat2, lon2) {
      var R = 3440.065;
      var dLat = (lat2-lat1)*Math.PI/180;
      var dLon = (lon2-lon1)*Math.PI/180;
      var a = Math.sin(dLat/2)*Math.sin(dLat/2) +
        Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)*Math.sin(dLon/2);
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    }

    // Genera punti griglia ogni ~15nm lungo la rotta
    var GRID_NM = 15;
    var gridPoints = [];
    var cumulativeNm = 0;
    gridPoints.push({ lat: waypoints[0].lat, lon: waypoints[0].lon, name: waypoints[0].name || 'Partenza', nm: 0 });

    for (var wi = 0; wi < waypoints.length - 1; wi++) {
      var p1 = waypoints[wi], p2 = waypoints[wi+1];
      var segNm = haversineNm(p1.lat, p1.lon, p2.lat, p2.lon);
      var steps = Math.floor(segNm / GRID_NM);
      for (var si = 1; si <= steps; si++) {
        var frac = si * GRID_NM / segNm;
        var lat = p1.lat + (p2.lat - p1.lat) * frac;
        var lon = p1.lon + (p2.lon - p1.lon) * frac;
        cumulativeNm += GRID_NM;
        gridPoints.push({ lat: lat, lon: lon, nm: Math.round(cumulativeNm),
          name: 'nm ' + Math.round(cumulativeNm) + ' (ore +' + (Math.round(cumulativeNm/6*10)/10).toFixed(1) + 'h a 6kn)' });
      }
      cumulativeNm += segNm - steps * GRID_NM;
    }
    // Aggiunge punto arrivo
    var lastWP = waypoints[waypoints.length-1];
    var totalNm = 0;
    for (var wj = 0; wj < waypoints.length-1; wj++) {
      totalNm += haversineNm(waypoints[wj].lat, waypoints[wj].lon, waypoints[wj+1].lat, waypoints[wj+1].lon);
    }
    gridPoints.push({ lat: lastWP.lat, lon: lastWP.lon,
      name: (lastWP.name || 'Arrivo') + ' nm ' + Math.round(totalNm) + ' (ore +' + (Math.round(totalNm/6*10)/10).toFixed(1) + 'h a 6kn)',
      nm: Math.round(totalNm) });

    // Fetch OM per ogni punto in parallelo
    var omPromises = gridPoints.map(function(gp) {
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + gp.lat.toFixed(4) +
        '&longitude=' + gp.lon.toFixed(4) +
        '&hourly=windspeed_10m,winddirection_10m,windgusts_10m,surface_pressure,wave_height&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=1';
      return fetch(url).then(function(r) { return r.json(); }).then(function(d) {
        var h = d.hourly;
        var romeNow = getNowRome();
        var idx = h && h.time ? h.time.findIndex(function(t){ return t === romeNow; }) : 0;
        if (idx === -1) idx = 0;
        return {
          lat: gp.lat.toFixed(2), lon: gp.lon.toFixed(2),
          name: gp.name || null, nm: gp.nm,
          wind_speed: h && h.windspeed_10m ? Math.round(h.windspeed_10m[idx]*10)/10 : null,
          wind_dir: h && h.winddirection_10m ? Math.round(h.winddirection_10m[idx]) : null,
          wind_gust: h && h.windgusts_10m ? Math.round(h.windgusts_10m[idx]*10)/10 : null,
          pressure: h && h.surface_pressure ? Math.round(h.surface_pressure[idx]*10)/10 : null,
          wave_height: h && h.wave_height ? Math.round(h.wave_height[idx]*100)/100 : null,
        };
      }).catch(function() { return { nm: gp.nm, error: true }; });
    });

    var gridResults = await Promise.all(omPromises);
    return res.status(200).json({ ok: true, total_nm: Math.round(totalNm), grid: gridResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'agent') {
  try {
    var anthropicKey = process.env.ANTHROPIC_KEY || null;
    if (!anthropicKey) return res.status(500).json({ error: 'ANTHROPIC_KEY non configurata' });
    // fix 2026-07-11 (audit C1): hardening del proxy LLM. Prima: (1) GET-poi-
    // INCR = race condition sul contatore; (2) limite solo globale, nessun
    // limite per IP; (3) se KV non rispondeva il limite SPARIVA in silenzio
    // (proxy aperto senza freni); (4) nessun vincolo su dimensioni di system/
    // messages. requireSecret non e' applicabile (chiamata dal client pubblico
    // index.html): restano vincoli di dimensione e rate, fail-closed.
    // TODO refactoring futuro: template di prompt lato server (id template +
    // testo utente vincolato) invece di system/messages arbitrari dal client.
    if (!kvUrl || !kvToken) return res.status(503).json({ error: 'Servizio temporaneamente non disponibile' });
    var agentHourKey = new Date().toISOString().slice(0,13);
    var agentIp = ((req.headers['x-forwarded-for'] || '').split(',')[0] || '').trim() || 'unknown';
    var agentIncr = async function(key, ttl) {
      var r1 = await fetch(kvUrl, { method:'POST', headers:{ Authorization:'Bearer '+kvToken, 'Content-Type':'application/json' }, body: JSON.stringify(['INCR', key]) });
      var j1 = await r1.json();
      await fetch(kvUrl, { method:'POST', headers:{ Authorization:'Bearer '+kvToken, 'Content-Type':'application/json' }, body: JSON.stringify(['EXPIRE', key, ttl]) });
      return parseInt(j1 && j1.result != null ? j1.result : 0, 10);
    };
    var agCountGlobal = await agentIncr('ratelimit:agent:' + agentHourKey, 3600);
    if (agCountGlobal > 30) return res.status(429).json({ error: 'Limite chiamate raggiunto, riprova tra qualche minuto' });
    var agCountIp = await agentIncr('ratelimit:agent_ip:' + agentIp + ':' + agentHourKey, 3600);
    if (agCountIp > 10) return res.status(429).json({ error: 'Limite chiamate per utente raggiunto, riprova tra qualche minuto' });
    var body = await new Promise(function(resolve, reject) {
      var data = '';
      req.on('data', function(chunk) {
        data += chunk;
        if (data.length > 30000) { req.destroy(); resolve(null); } // cap payload
      });
      req.on('end', function() { try { resolve(JSON.parse(data)); } catch(e) { resolve({}); } });
      req.on('error', reject);
    });
    if (!body) return res.status(413).json({ error: 'Payload troppo grande' });
    var agSystem = typeof body.system === 'string' ? body.system : '';
    var agMessages = Array.isArray(body.messages) ? body.messages : [];
    if (agSystem.length > 6000) return res.status(400).json({ error: 'System prompt troppo lungo' });
    if (agMessages.length > 20) return res.status(400).json({ error: 'Troppi messaggi' });
    var agTotalChars = agMessages.reduce(function(a, m){ return a + (m && typeof m.content === 'string' ? m.content.length : 0); }, 0);
    if (agTotalChars > 20000) return res.status(400).json({ error: 'Conversazione troppo lunga' });
    var agentRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': anthropicKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-haiku-5-5',
        max_tokens: 1800,
        system: agSystem,
        messages: agMessages
      })
    });
    if (!agentRes.ok) return res.status(500).json({ error: 'AI error ' + agentRes.status });
    var agentData = await agentRes.json();
    return res.status(200).json(agentData);
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'situazione') {
  if (!zoneKey || !ZONES[zoneKey]) {
    return res.status(404).json({ error: 'Zona non trovata' });
  }
  // v2.14.76: con skip_ai=0 la situazione chiama l'AI. Senza chiave: una per zona ogni 60 minuti.
  if (req.query.skip_ai === '0' && !adminStrict(req)) {
    var sgG = await rateGate('situazione:' + zoneKey, 1, 3600, kvUrl, kvToken);
    if (!sgG.ok) return res.status(429).json({ error: 'rate_limited', detail: 'Una situazione con AI per zona ogni 60 minuti', retry_after_s: sgG.retry });
  }
  try {
    var zObj = ZONES[zoneKey];
    var anthropicKey = process.env.ANTHROPIC_KEY || null;
    if (!anthropicKey) return res.status(500).json({ error: 'ANTHROPIC_KEY non configurata' });

    var isFast = req.query.fast === '1';
    var snapsSit = await getWindHistory(zoneKey, kvUrl, kvToken, 48);
    var rotSit = analyzeWindRotation(snapsSit.slice(-24)); // biasSit rimosso (audit A1)
    var currentSit = snapsSit[snapsSit.length - 1] || null;
    if (!currentSit) return res.status(500).json({ error: 'Nessun dato disponibile per la zona' });

    // Tendenza pressione
    var pressNow = currentSit.pressure || null;
    var press3h = snapsSit.length >= 6 ? snapsSit[snapsSit.length - 6].pressure : null;
    var pressTrend = (pressNow && press3h) ? (pressNow - press3h).toFixed(1) + ' hPa/3h' : 'nd';

    // Vento medio e max ultime 6h
    var last6 = snapsSit.slice(-6).filter(function(s){ return s.wind_speed != null; });
    var avgWind6 = last6.length ? (last6.reduce(function(a,s){ return a+s.wind_speed; },0)/last6.length).toFixed(1) : '--';
    var maxWind6 = last6.length ? Math.max.apply(null, last6.map(function(s){ return s.wind_speed; })).toFixed(1) : '--';

    // Diagnosi sinottica
    var diagSit = diagnoseSynopticCase(currentSit, rotSit);

    // Alert attivi
    var alertsSit = [];
    if (rotSit.trend !== 'stable' && rotSit.trend !== 'insufficient_data' && rotSit.total_path > 60) {
      alertsSit.push('Rotazione ' + rotSit.trend + ': percorso ' + rotSit.total_path + ' gradi in ' + rotSit.hours + 'h');
    }
    if (pressNow && press3h && (pressNow - press3h) < -2) {
      alertsSit.push('Caduta pressione rapida: ' + pressTrend);
    }
    if (currentSit.wind_speed_850 && currentSit.wind_dir_850 && currentSit.wind_dir) {
      var divSit850 = Math.abs(currentSit.wind_dir_850 - currentSit.wind_dir);
      if (divSit850 > 90) alertsSit.push('Divergenza vento quota/superficie: ' + Math.round(divSit850) + ' gradi');
    }

    // 2026-07-27: FASE RACCOLTA DATI - niente chiamata AI per situazione (costo
    // zero su questa azione, si risparmia sull'output che e' la parte piu' cara).
    // Salvo comunque un record minimale (stessa struttura chiave di sempre) cosi'
    // situazione_get continua a funzionare e non resta a mostrare testo vecchio
    // congelato, e la pipeline predict_history/stats non perde l'aggancio.
    // Per riattivare il testo completo: mettere skip_ai=0 in query, o rimuovere
    // questo blocco cosi' il codice prosegue verso la chiamata Anthropic sotto.
    // action=predict (i numeri di previsione) NON e' toccato da questo taglio.
    if (req.query.skip_ai !== '0') {
      var allertaLevelMin = alertsSit.length >= 2 ? 'GIALLO' : 'VERDE';
      var allertaColorMin = allertaLevelMin === 'GIALLO' ? '#ffaa00' : '#22dd88';
      var now3sMin = new Date();
      var mins15sMin = now3sMin.getMinutes() < 15 ? '00' : now3sMin.getMinutes() < 30 ? '15' : now3sMin.getMinutes() < 45 ? '30' : '45';
      var romeHourSMin = getNowRome().slice(0, 13);
      var sitKeyMin = 'situazione:' + zoneKey + ':' + romeHourSMin + '-' + mins15sMin;
      var sitRecordMin = {
        zone: zoneKey,
        generated_at: now3sMin.toISOString(),
        text: '[fase raccolta dati: solo numeri, testo AI sospeso]',
        allerta: allertaLevelMin,
        allerta_color: allertaColorMin,
        current_wind: currentSit.wind_speed,
        current_pressure: currentSit.pressure,
        rotation_trend: rotSit.trend,
        rotation_path: rotSit.total_path,
        mode: 'solo_dati_no_ai',
        alerts: alertsSit
      };
      if (kvUrl && kvToken) await kvSet(sitKeyMin, sitRecordMin, 86400 * 7, kvUrl, kvToken);
      if (kvUrl && kvToken) await kvSet('situazione_latest:' + zoneKey, sitRecordMin, 86400 * 7, kvUrl, kvToken);
      return res.status(200).json({ ok: true, zone: zoneKey, mode: 'solo_dati_no_ai', record: sitRecordMin });
    }


    // Prompt AI
    var dir16sit = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'];
    var sLines = [];
    sLines.push('Sei un meteorologo marino esperto del Tirreno settentrionale. Analizza i dati della zona ' + ZONES[zoneKey].name + ' e genera una SCHEDA SITUAZIONE strutturata.');
    sLines.push('');
    sLines.push('DATI ATTUALI:');
    sLines.push('- Vento: ' + (currentSit.wind_speed||'--') + 'kn da ' + (currentSit.wind_dir != null ? dir16sit[Math.round(currentSit.wind_dir/22.5)%16] : '--'));
    sLines.push('- Raffica: ' + (currentSit.wind_gust||'--') + 'kn');
    sLines.push('- Pressione: ' + (currentSit.pressure||'--') + ' hPa (tendenza ' + pressTrend + ')');
    sLines.push('- Onda: ' + (currentSit.wave_height||'--') + 'm');
    sLines.push('- T aria/acqua: ' + (currentSit.temp_air||'--') + '/' + (currentSit.temp_water||'--') + ' C');
    sLines.push('- Vento medio 6h: ' + avgWind6 + 'kn, max: ' + maxWind6 + 'kn');
    if (currentSit.wind_speed_850 != null) {
      sLines.push('- Vento 850hPa: ' + currentSit.wind_speed_850 + 'kn da ' + (currentSit.wind_dir_850 != null ? dir16sit[Math.round(currentSit.wind_dir_850/22.5)%16] : '--'));
    }
    sLines.push('');
    sLines.push('PATTERN SINOTTICO: ' + (diagSit.description || diagSit.case));
    sLines.push('ROTAZIONE: ' + rotSit.trend + ', percorso ' + (rotSit.total_path||0) + ' gradi in ' + rotSit.hours + 'h');
    // fix 2026-07-11 (audit A1): rimossa la riga "BIAS STORICO ... i modelli
    // tendono a..." — usava bias:zona, che misurava la deviazione delle
    // previsioni AI dal nowcast OM, non il bias dei modelli vs realta'.
    // L'etichetta era semanticamente falsa e fuorviava l'AI.
    if (alertsSit.length > 0) {
      sLines.push('');
      sLines.push('ALERT RILEVATI: ' + alertsSit.join(' | '));
    }
    // Legge snapshot zone vicine per visione d'insieme
    var neighborSnaps = await getNeighborSnapshots(zoneKey, kvUrl, kvToken);
    if (neighborSnaps.length > 0) {
      sLines.push('');
      sLines.push('ZONE VICINE (per gradiente e anticipazione):');
      neighborSnaps.forEach(function(nb) {
        var ns = nb.snap;
        var nbDir = ns.wind_dir != null ? dir16sit[Math.round(ns.wind_dir/22.5)%16] : '--';
        var nbPres = ns.pressure ? ns.pressure.toFixed(0) + 'hPa' : '--';
        var nbWind = ns.wind_speed != null ? ns.wind_speed.toFixed(1) + 'kn ' + nbDir : '--';
        var pressDiff = (ns.pressure && currentSit.pressure) ?
          (ns.pressure - currentSit.pressure).toFixed(1) : null;
        sLines.push('- ' + nb.name + ': vento ' + nbWind + ', pressione ' + nbPres +
          (pressDiff ? ' (diff ' + (pressDiff > 0 ? '+' : '') + pressDiff + 'hPa vs ' + ZONES[zoneKey].name + ')' : ''));
      });
      sLines.push('Usa il gradiente di pressione tra zone per anticipare direzione e intensita del vento.');
    }

    // Aggiungi track record accuratezza schede precedenti
    var sitAccuracy = await getSituazioneAccuracy(zoneKey, kvUrl, kvToken);
    if (sitAccuracy && sitAccuracy.total >= 3) {
      sLines.push('');
      sLines.push('TRACK RECORD SCHEDE PRECEDENTI (' + sitAccuracy.total + ' verifiche):');
      sLines.push('- Accuratezza previsione vento: ' + (sitAccuracy.accuracy_pct !== null ? sitAccuracy.accuracy_pct + '%' : 'nd'));
      if (sitAccuracy.avg_wind_error !== null) {
        var errDir = parseFloat(sitAccuracy.avg_wind_error) > 0 ? 'sovrastima' : 'sottostima';
        sLines.push('- Errore medio: ' + Math.abs(sitAccuracy.avg_wind_error) + 'kn (' + errDir + ')');
      }
      if (sitAccuracy.giallo_count > 0) {
        sLines.push('- Allerte GIALLO emesse: ' + sitAccuracy.giallo_count + ' (verifica se erano giustificate)');
      }
      sLines.push('Usa questi dati per calibrare la tua valutazione attuale.');
    }

    // === TREND CFR (ultime 3 ore) ===
    if (zObj.bias_station && kvUrl && kvToken) {
      var trendSamples = await kvGet('bias_samples:' + zObj.bias_station, kvUrl, kvToken) || [];
      var trendQuota = zObj.bias_quota || 0;
      var trendWeight = trendQuota <= 15 ? 1.0 : trendQuota <= 100 ? 0.85 : trendQuota <= 200 ? 0.65 : 0.45;
      var now3h = new Date(Date.now() - 3 * 3600000);
      var recentTrend = (trendSamples || []).filter(function(s) {
        return s && s.ts && s.station && s.station.wind_kt !== null && new Date(s.ts) >= now3h;
      }).slice(0, 8).reverse();
      if (recentTrend.length >= 2) {
        sLines.push('');
        sLines.push('OSSERVAZIONI REALI ULTIME 3 ORE (stazione ' + zObj.bias_station + (trendWeight < 1 ? ', quota ' + trendQuota + 'm, peso ' + trendWeight + ')' : ')'));
        recentTrend.forEach(function(s) {
          var t = new Date(s.ts).toLocaleTimeString('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit'});
          var wkt = Math.round(s.station.wind_kt * trendWeight * 10) / 10;
          var dir = s.station.direction_txt || '--';
          sLines.push(t + ': ' + wkt + 'kn ' + dir);
        });
        sLines.push('Usa il trend osservato per ancorare le previsioni H+3/H+6 alla realta misurata.');
      }
    }

    // === BIAS PREVISIONALE (contesto qualitativo) ===
    // storia: fix 2026-07-04 aveva corretto il segno della formula nel prompt;
    // fix 2026-07-11 (audit B2) ha eliminato del tutto la formula dal prompt.
    // fix 2026-07-11 (audit B2): rimossa la "CORREZIONE BIAS OBBLIGATORIA" con
    // formula aritmetica — delegare calcoli all'LLM e' la causa dei bug di segno
    // di luglio (lezione sezione 9 metodologia). Inoltre il bias e' misurato sui
    // record source:'predict' (audit B1): applicarlo numericamente alle schede
    // situazione significherebbe correggere un prodotto con gli errori di un
    // altro. Qui resta solo un'indicazione qualitativa di tendenza; la
    // correzione numerica vive in action=predict, deterministica, post-estrazione.
    if (kvUrl && kvToken) {
      var biasPred = await kvGet('predict_bias:' + zoneKey, kvUrl, kvToken);
      if (biasPred && biasPred.bias) {
        var bp = biasPred.bias;
        var bpLines = [];
        ['h1','h3','h6','h9','h12'].forEach(function(h) {
          var b = bp[h];
          if (!b || b.n < 5 || b.mean === null) return;
          var label = 'H+' + h.slice(1);
          var dir2 = b.mean > 0 ? 'sottostimare' : 'sovrastimare';
          bpLines.push(label + ': le previsioni per questa zona tendono a ' + dir2 + ' di ~' + Math.abs(b.mean) + 'kn (n=' + b.n + ')');
        });
        if (bpLines.length > 0) {
          sLines.push('');
          sLines.push('TENDENZA ERRORI RECENTI (solo contesto, NON applicare correzioni numeriche):');
          bpLines.forEach(function(l){ sLines.push('- ' + l); });
          sLines.push('Tienine conto qualitativamente nella valutazione della fascia di vento attesa.');
        }
      }
    }

    sLines.push('');
    sLines.push('Rispondi ESATTAMENTE in questo formato (usa questi titoli in maiuscolo):');
    sLines.push('');
    sLines.push('SITUAZIONE ATTUALE');
    sLines.push('[2-3 righe: descrivi cosa sta succedendo ora in linguaggio naturale]');
    sLines.push('');
    sLines.push('EVOLUZIONE ATTESA');
    sLines.push('[2-3 righe: cosa ci si aspetta nelle prossime 3-12 ore con valori indicativi]');
    sLines.push('');
    sLines.push('CONSIGLIO NAVIGAZIONE');
    sLines.push('[1-2 righe: indicazione operativa concreta per questa zona]');
    sLines.push('');
    sLines.push('MONITORARE');
    sLines.push('[2-4 punti specifici da tenere d occhio con soglie concrete]');
    sLines.push('');
    sLines.push('ALLERTA: VERDE o GIALLO o ROSSO');
    sLines.push('');
    sLines.push('Max ' + (isFast ? '200' : '300') + ' parole totali. Sii concreto e operativo.');

    var sitRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': anthropicKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: isFast ? 'claude-haiku-4-5-20251001' : 'claude-sonnet-4-6',
        max_tokens: isFast ? 400 : 600,
        messages: [{ role: 'user', content: sLines.join('\n') }]
      })
    });
    if (!sitRes.ok) return res.status(500).json({ error: 'AI error ' + sitRes.status });
    var sitData = await sitRes.json();
    var sitText = aiExtractText(sitData) || ''; // 2026-10-28: lettura robusta (primo blocco di testo), come in predict

    // Estrae livello allerta dal testo
    var allertaMatch = sitText.match(/ALLERTA:\s*(VERDE|GIALLO|ROSSO)/i);
    var allertaLevel = allertaMatch ? allertaMatch[1].toUpperCase() : 'VERDE';
    var allertaColor = allertaLevel === 'ROSSO' ? 'danger' : allertaLevel === 'GIALLO' ? 'warn' : 'safe';

    // Salva in KV
    var now3s = new Date();
    var mins15s = now3s.getMinutes() < 15 ? '00' : now3s.getMinutes() < 30 ? '15' : now3s.getMinutes() < 45 ? '30' : '45';
    var romeHourS = getNowRome().slice(0, 13); // "2026-04-30T09" senza :00
    var sitKey = 'situazione:' + zoneKey + ':' + romeHourS + '-' + mins15s;
    var sitRecord = {
      zone: zoneKey,
      generated_at: now3s.toISOString(),
      text: sitText,
      allerta: allertaLevel,
      allerta_color: allertaColor,
      current_wind: currentSit.wind_speed,
      current_pressure: currentSit.pressure,
      rotation_trend: rotSit.trend,
      rotation_path: rotSit.total_path
    };
    if (kvUrl && kvToken) await kvSet(sitKey, sitRecord, 86400 * 7, kvUrl, kvToken); // TTL 7 giorni
    if (kvUrl && kvToken) await kvSet('situazione_latest:' + zoneKey, sitRecord, 86400 * 7, kvUrl, kvToken); // indice rapido

    // Salva in lista unificata predict_history:zona (stessa di action=predict)
    var sitExtractWind = function(text, h) {
      var pats = [
        new RegExp('H\+?' + h + '[^0-9(]*([0-9]+\.?[0-9]*)\s*[-\u2013\u2014]\s*([0-9]+\.?[0-9]*)\s*kn', 'i'),
        new RegExp('H\+?' + h + '[^0-9(]*([0-9]+\.?[0-9]*)\s*kn', 'i')
      ];
      for (var pi = 0; pi < pats.length; pi++) {
        var m = text.match(pats[pi]);
        if (m) return pi === 0 ? Math.round((parseFloat(m[1]) + parseFloat(m[2])) / 2 * 10) / 10 : parseFloat(m[1]);
      }
      return null;
    };
    if (kvUrl && kvToken) {
      var sitPredRecord = {
        zone: zoneKey, generated_at: now3s.toISOString(),
        prediction_text: sitText, source: 'situazione',
        current_wind: currentSit.wind_speed, current_wind_dir: currentSit.wind_dir,
        current_pressure: currentSit.pressure, current_wave: currentSit.wave_height || null,
        forecast_h1: sitExtractWind(sitText, '1'),
        forecast_h3: sitExtractWind(sitText, '3'),
        forecast_h6: sitExtractWind(sitText, '6'),
        forecast_h9: sitExtractWind(sitText, '9'),
        forecast_h12: sitExtractWind(sitText, '12')
      };
      var phListSit = await kvGetList('predict_history:' + zoneKey, kvUrl, kvToken) || [];
      phListSit = Array.isArray(phListSit) ? phListSit : [];
      phListSit.unshift(sitPredRecord);
      // fix 2026-07-11 (audit C5): cap per-source (30+30), come in action=predict
      var phSitOnly = phListSit.filter(function(x){ return x && x.source === 'situazione'; }).slice(0, 30);
      var phPredOnly = phListSit.filter(function(x){ return x && x.source !== 'situazione'; }).slice(0, 30);
      phListSit = phPredOnly.concat(phSitOnly).sort(function(a,b){ return new Date(b.generated_at) - new Date(a.generated_at); });
      await kvSet('predict_history:' + zoneKey, phListSit, 2592000, kvUrl, kvToken);
    }

    return res.status(200).json({
      zone: zoneKey,
      name: ZONES[zoneKey].name,
      generated_at: sitRecord.generated_at,
      saved_key: sitKey,
      allerta: allertaLevel,
      allerta_color: allertaColor,
      text: sitText
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'predict') {
  if (!zoneKey || !ZONES[zoneKey]) {
    return res.status(404).json({ error: 'Zona non trovata' });
  }
  // v2.14.76 (punto 1 del controllo): predict e' aperta (la chiama anche il pulsante della pagina) ma paga l'AI e riscrive lo storico della zona.
  // Senza chiave: una previsione per zona ogni 60 minuti. Con NAUTILUS_KEY o CRON_SECRET: nessun limite (i cron possono usare secret=).
  if (!adminStrict(req)) {
    var pgG = await rateGate('predict:' + zoneKey, 1, 3600, kvUrl, kvToken);
    if (!pgG.ok) return res.status(429).json({ error: 'rate_limited', detail: 'Una previsione per zona ogni 60 minuti', retry_after_s: pgG.retry });
  }
  try {
    var anthropicKey = process.env.ANTHROPIC_KEY || null;
    if (!anthropicKey) return res.status(500).json({ error: 'ANTHROPIC_KEY non configurata' });

    // Get last 14 days of snapshots
    var snapshots14 = await getWindHistory(zoneKey, kvUrl, kvToken, req.query.fast === '1' ? 48 : 336, true);
    // Per zone con dati reali CFR, usa solo quelli per l'analisi storica
    // fix 2026-07-11 (audit A5): il filtro obs_source==='cfr' includeva anche
    // snapshot col vento OM nei campi principali (marcati 'cfr' per errore di
    // merge). Ora usa la provenienza per campo, e recupera il valore reale dai
    // campi dedicati wind_*_cfr quando i campi principali contengono OM.
    var snapshotsAll14 = snapshots14; // v2.14.75: copia prima del filtro CFR (per il vento attuale se la stazione tace)
    var cfrSnaps14 = snapshots14.filter(function(s){
      return s.wind_source === 'cfr' || s.obs_source === 'cfr' || s.wind_speed_cfr != null;
    }).map(function(s){
      if (s.wind_speed_cfr != null && s.wind_source !== 'cfr' && s.obs_source !== 'cfr') {
        return Object.assign({}, s, { wind_speed: s.wind_speed_cfr, wind_dir: s.wind_dir_cfr, wind_gust: s.wind_gust_cfr });
      }
      return s;
    });
    if (cfrSnaps14.length >= 3) snapshots14 = cfrSnaps14;
    var bias = await getBias(zoneKey, kvUrl, kvToken);
    var biasStatLivorno = await kvGet('bias_stats:livorno', kvUrl, kvToken);
    var biasStatPiombino = await kvGet('bias_stats:canale_piombino', kvUrl, kvToken);
    var biasStatViareggio = await kvGet('bias_stats:viareggio', kvUrl, kvToken);
    var biasStatCapraia = await kvGet('bias_stats:capraia_w', kvUrl, kvToken);
    var zoneObj = ZONES[zoneKey];
    var biasStatZone = null;
    if (zoneObj && zoneObj.bias_station) {
      biasStatZone = await kvGet('bias_stats:' + zoneObj.bias_station, kvUrl, kvToken);
    }
    // Quota stazione primaria - stazioni >100m hanno componente altimetrica nel bias
    var ALL_STATION_QUOTAS = {
      gorgona_cfr:230, capraia_cfr:274, giglio_porto:0, giglio_castello:470, montecristo:85,
      portoferraio_cfr:10, orbetello:0, svincenzo_porto:1, casotto_pescatori:2, venturina:8,
      forte_dei_marmi:0, lido_camaiore:1, bocca_arno_cfr:1, follonica:15, capalbio:12, livorno_cfr:2, viareggio_cfr:2, populonia_cfr:164,
      livorno:244, canale_piombino:8, viareggio:25, capraia_w:274, portoferraio:368,
      alberese:1, luri:50, barcaggio:4, bonifacio_pertusato:90, vada:8 // bonifacio_pertusato: stima falesia, da verificare
    };
    var zoneStationQuota = zoneObj && zoneObj.bias_station ? (ALL_STATION_QUOTAS[zoneObj.bias_station] || null) : null;
    var zoneStationHighAlt = zoneStationQuota !== null && zoneStationQuota > 100;

    // Carica ultimi campioni stazione reale (ground truth)
    var stSamples = [];
    var lastStSample = null;
    var stIsRecent = false;
    if (zoneObj && zoneObj.bias_station) {
      stSamples = await kvGet('bias_samples:' + zoneObj.bias_station, kvUrl, kvToken) || [];
      // campioni ordinati dal piu recente (indice 0) al piu vecchio
      if (stSamples.length > 0) {
        lastStSample = stSamples[0];
        var stAge = (new Date() - new Date(lastStSample.ts)) / 60000; // minuti
        stIsRecent = stAge < 45;
      }
    }

    // Fetch OM forecast H+3 H+6 H+12 bias-corretti
    // v2.14.75: timezone=UTC e forecast_days=2. Prima 'Europe/Rome' con gli orari letti come +02:00 fisso: da fine ottobre (ora solare, +01:00) ogni orizzonte leggeva il modello un'ora dopo; e con un solo giorno, nel pomeriggio +9 e +12 si fermavano alle 23 e coincidevano.
    var omForecastHours = {};
    try {
      var omFcUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + zoneObj.lat +
        '&longitude=' + zoneObj.lon +
        '&hourly=windspeed_10m,winddirection_10m,windgusts_10m&wind_speed_unit=kn&timezone=UTC&forecast_days=2';
      var omFcJ = await fetch(omFcUrl).then(function(r){ return r.json(); });
      if (omFcJ && omFcJ.hourly) {
        var omTimes = omFcJ.hourly.time; // formato "2026-05-22T15:00"
        var nowMs = Date.now();
        [1,3,6,9,12].forEach(function(th) {
          var targetMs = nowMs + th * 3600000;
          var bestIdx = 0, bestDiff = Infinity;
          for (var ti = 0; ti < omTimes.length; ti++) {
            var tMs = new Date(omTimes[ti] + ':00Z').getTime(); // v2.14.75: orari UTC
            var diff2 = Math.abs(tMs - targetMs);
            if (diff2 < bestDiff) { bestDiff = diff2; bestIdx = ti; }
          }
          omForecastHours['h' + th] = {
            wind_kt:  Math.round(omFcJ.hourly.windspeed_10m[bestIdx] * 10) / 10,
            dir:      omFcJ.hourly.winddirection_10m[bestIdx],
            gust_kt:  Math.round(omFcJ.hourly.windgusts_10m[bestIdx] * 10) / 10,
            time:     omTimes[bestIdx]
          };
        });
      }
    } catch(omFcErr) { /* silenzioso */ }
    // v2.14.81 (raccolta dati, richiesta di M 30/12): valori AROME per gli stessi orizzonti, nello stesso formato di omForecastHours. Una sola richiesta, massimo 4 secondi: se AROME non copre il punto
    // o non risponde, i campi restano vuoti e la previsione prosegue come prima. Non entra in nessun calcolo.
    var arForecastHours = {};
    try {
      var arFcR = await mmFetchJson('https://api.open-meteo.com/v1/meteofrance?latitude=' + zoneObj.lat + '&longitude=' + zoneObj.lon + '&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn&models=arome_france&timezone=UTC&forecast_days=2', 4000);
      var arH = arFcR.ok && arFcR.json ? arFcR.json.hourly : null;
      if (arH && Array.isArray(arH.time)) {
        var arSp = arH.wind_speed_10m || arH.wind_speed_10m_arome_france, arDr = arH.wind_direction_10m || arH.wind_direction_10m_arome_france;
        if (arSp && arDr) [1,3,6,9,12].forEach(function(th) {
          var tgt = Date.now() + th * 3600000, bi = -1, bd = Infinity;
          for (var ai = 0; ai < arH.time.length; ai++) { var dd = Math.abs(new Date(arH.time[ai] + ':00Z').getTime() - tgt); if (dd < bd && arSp[ai] !== null && arSp[ai] !== undefined) { bd = dd; bi = ai; } }
          if (bi >= 0 && bd <= 45 * 60000) arForecastHours['h' + th] = { wind_kt: Math.round(arSp[bi] * 10) / 10, dir: (arDr[bi] === null || arDr[bi] === undefined) ? null : Math.round(arDr[bi]) };
        });
      }
    } catch(arFcErr) { /* silenzioso: solo raccolta dati */ }

    var rotation = analyzeWindRotation(snapshots14.slice(-24));
    var currentSnap = snapshots14[snapshots14.length - 1] || null;
    // v2.14.75: limite di eta' al vento attuale (90 min). Se la stazione CFR tace, l'ultima lettura poteva avere giorni e finiva nel prompt e in
    // current_wind come 'vento attuale'. Ora: se e' piu' vecchia di 90 min si usa l'ultimo campione della zona (modello, dichiarato in
    // current_wind_src); se anche quello e' vecchio, current_wind resta vuoto (la previsione ombra allora non si calcola).
    var curAgeH = (currentSnap && currentSnap._h != null) ? currentSnap._h : null;
    var curWindSrc = (snapshots14 !== snapshotsAll14) ? 'stazione' : 'zona';
    var curWindStale = false;
    if (currentSnap && curAgeH !== null && curAgeH > 1.5) {
      var altSnap = snapshotsAll14[snapshotsAll14.length - 1] || null;
      if (altSnap && altSnap._h != null && altSnap._h <= 1.5) { currentSnap = altSnap; curAgeH = altSnap._h; curWindSrc = 'modello'; }
      else curWindStale = true;
    }

    // Build statistical summary of historical data
    var validSnaps = snapshots14.filter(function(s) {
      return s.wind_speed !== null && s.pressure !== null;
    });

    // Pressure trend analysis
    var pressureTrend = 'stabile';
    if (validSnaps.length >= 3) {
      var recentP = validSnaps.slice(-3).map(function(s) { return s.pressure; });
      var pDelta = recentP[recentP.length-1] - recentP[0];
      if (pDelta < -3) pressureTrend = 'in calo rapido';
      else if (pDelta < -1) pressureTrend = 'in calo';
      else if (pDelta > 3) pressureTrend = 'in rialzo rapido';
      else if (pDelta > 1) pressureTrend = 'in rialzo';
    }

    // Wind statistics last 24h
    var last24 = validSnaps.slice(-24);
    var avgWind24 = last24.length > 0 ? (last24.reduce(function(a,s){return a+s.wind_speed;},0)/last24.length).toFixed(1) : '--';
    var maxWind24 = last24.length > 0 ? Math.max.apply(null, last24.map(function(s){return s.wind_speed;})).toFixed(1) : '--';

    // Find similar historical patterns (last 14 days, same pressure trend)
    // fix 2026-07-11 (audit B3): "dopo 6h" era calcolato per indice
    // (futureSnaps[5] con cadenza 30min = ~2,5-3h, meta' del dichiarato; con
    // filtro CFR la serie e' anche irregolare). Ora il vento "6 ore dopo" si
    // cerca per TIMESTAMP (target ts+6h, tolleranza ±45min) — l'etichetta nel
    // prompt torna vera.
    var similarCases = [];
    for (var si = 24; si < validSnaps.length; si++) {
      if (!validSnaps[si].ts) continue;
      var histP = validSnaps.slice(Math.max(0,si-3), si).map(function(s){return s.pressure;});
      if (histP.length < 2) continue;
      var histPDelta = histP[histP.length-1] - histP[0];
      var histTrend = histPDelta < -1 ? 'calo' : histPDelta > 1 ? 'rialzo' : 'stabile';
      var currTrend = pressureTrend.indexOf('calo') >= 0 ? 'calo' : pressureTrend.indexOf('rialzo') >= 0 ? 'rialzo' : 'stabile';
      if (histTrend === currTrend) {
        var scTarget = new Date(validSnaps[si].ts).getTime() + 6 * 3600000;
        var scBest = null, scBestDiff = 45 * 60000;
        for (var sj = si + 1; sj < validSnaps.length; sj++) {
          if (!validSnaps[sj].ts) continue;
          var scDiff = Math.abs(new Date(validSnaps[sj].ts).getTime() - scTarget);
          if (scDiff < scBestDiff) { scBestDiff = scDiff; scBest = validSnaps[sj]; }
        }
        if (scBest && scBest.wind_speed != null) {
          similarCases.push({
            at: validSnaps[si].ts,
            wind_at: validSnaps[si].wind_speed,
            wind_6h: scBest.wind_speed,
            pressure_at: validSnaps[si].pressure,
            dir_at: validSnaps[si].wind_dir
          });
        }
      }
    }

    // v2.14.79 (punto 22 del controllo): i casi simili erano sempre i piu' vecchi (il ciclo parte dalle fotografie vecchie) e spesso dello stesso episodio, a ore di distanza.
    // Ora: ordinati dal piu' recente e al massimo uno per giorno (ora di Roma), cosi' i 3-5 mostrati all'AI sono episodi diversi e attuali.
    similarCases.sort(function(a, b) { return new Date(b.at) - new Date(a.at); });
    var scDays = {};
    similarCases = similarCases.filter(function(c) { var dk = new Date(c.at).toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' }); if (scDays[dk]) return false; scDays[dk] = true; return true; });

    // Build prompt for Claude Sonnet
    var dirs16p = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'];
    var pLines = [];
    pLines.push('Sei un meteorologo marino esperto del Tirreno settentrionale e Arcipelago Toscano.');
    pLines.push('');
    pLines.push('ZONA: ' + ZONES[zoneKey].name);
    pLines.push('ORA: ' + new Date().toLocaleString('it-IT', {timeZone:'Europe/Rome'}));
    pLines.push('');

    // LIVELLO 1: STAZIONE REALE (ground truth se disponibile)
    var biasCorr = biasStatZone && biasStatZone.n_wind >= 15 && !zoneStationHighAlt ? biasStatZone.mean_delta_wind : 0;
    if (stIsRecent && lastStSample && lastStSample.station && lastStSample.station.wind_kt !== null) {
      var stData = lastStSample.station;
      var stDirName = stData.direction !== null ? dirs16p[Math.round(stData.direction/22.5)%16] : '--';
      var stTimeStr = new Date(lastStSample.ts).toLocaleString('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit'});
      var quotaNote = zoneStationQuota !== null ? ' [quota ' + zoneStationQuota + 'm' + (zoneStationHighAlt ? ' - VENTO AMPLIFICATO DA ALTITUDINE, non usare come riferimento assoluto di superficie' : '') + ']' : '';
      pLines.push('DATI STAZIONE REALE [' + zoneObj.bias_station + ']' + quotaNote + ':');
      pLines.push('- ' + stTimeStr + ': ' + stData.wind_kt + ' kn da ' + stDirName + ' (' + (stData.direction||'--') + 'deg)' +
        (stData.gust_kt ? ', raffica ' + stData.gust_kt + ' kn' : ''));

      // Trend recente ultimi 4 campioni (ultime ~2h)
      var trendSamples = stSamples.slice(0, 5).filter(function(s){ return s.station && s.station.wind_kt !== null; });
      if (trendSamples.length >= 3) {
        var trendStr = trendSamples.slice(0,4).reverse().map(function(s) {
          var td = s.station.direction !== null ? dirs16p[Math.round(s.station.direction/22.5)%16] : '--';
          return s.station.wind_kt + 'kn ' + td;
        }).join(' -> ');
        pLines.push('- Trend ultime 2h: ' + trendStr + ' (piu recente a destra)');
      }
      pLines.push('');
      pLines.push('PREVISIONE OM' + (biasCorr !== 0 ? ' BIAS-CORRETTA' : ' (no stazione, dati OM grezzi)') + ':');
    } else {
      // Nessuna stazione recente: usa OM come prima
      pLines.push('SITUAZIONE ATTUALE (Open-Meteo' + (zoneObj && zoneObj.bias_station ? ' - stazione ' + zoneObj.bias_station + ' non recente' : '') + '):');
      if (currentSnap) {
        var dirNameP = currentSnap.wind_dir !== null ? dirs16p[Math.round(currentSnap.wind_dir/22.5)%16] : '--';
        pLines.push('- Vento OM: ' + (currentSnap.wind_speed||'--') + 'kn da ' + dirNameP + ' (' + (currentSnap.wind_dir||'--') + 'deg)');
        pLines.push('- Pressione: ' + (currentSnap.pressure||'--') + 'hPa - ' + pressureTrend);
      }
      pLines.push('');
      pLines.push('PREVISIONE OM' + (biasCorr !== 0 ? ' BIAS-CORRETTA' : '') + ':');
    }

    // LIVELLO 3: OM forecast bias-corretto
    var fcDirs = dirs16p;
    [1,3,6,9,12].forEach(function(th) {
      var fc = omForecastHours['h' + th];
      if (fc) {
        var rawW = fc.wind_kt;
        var corrW = biasCorr !== 0 ? Math.round((rawW + biasCorr) * 10) / 10 : rawW;
        var fcDirN = fc.dir !== null ? fcDirs[Math.round(fc.dir/22.5)%16] : '--';
        var conf = th >= 12 ? ' [confidenza minore]' : '';
        var corrNote = biasCorr !== 0 ? ' (OM raw: ' + rawW + ' kn, bias: ' + (biasCorr>=0?'+':'') + biasCorr + ' kn, n=' + biasStatZone.n_wind + ')' : '';
        pLines.push('- H+' + th + ': ' + corrW + ' kn da ' + fcDirN + corrNote + conf);
      }
    });
    pLines.push('');

    // Pressione e onde da currentSnap (OM)
    if (currentSnap) {
      pLines.push('DATI OM AGGIUNTIVI:');
      pLines.push('- Pressione: ' + (currentSnap.pressure||'--') + 'hPa - ' + pressureTrend);
      if (currentSnap.wave_height) pLines.push('- Onda: ' + currentSnap.wave_height + 'm, periodo: ' + (currentSnap.wave_period||'--') + 's');
      if (currentSnap.ifs_wind_speed !== null && currentSnap.ifs_wind_speed !== undefined) {
        var ifsDirName2 = currentSnap.ifs_wind_dir !== null ? dirs16p[Math.round(currentSnap.ifs_wind_dir/22.5)%16] : '--';
        pLines.push('- IFS ECMWF: ' + currentSnap.ifs_wind_speed + 'kn da ' + ifsDirName2);
      }
      if (currentSnap.cape != null && currentSnap.cape > 100) {
        pLines.push('- CAPE: ' + Math.round(currentSnap.cape) + ' J/kg' + (currentSnap.cape > 500 ? ' -- instabilita significativa' : ''));
      }
      pLines.push('');
    }
    if (similarCases.length > 0) {
      pLines.push('');
      pLines.push('CASI STORICI SIMILI (stessa tendenza barica):');
      var maxCases = req.query.fast === '1' ? 3 : 5;
      similarCases.slice(0, maxCases).forEach(function(c) {
        var cDate = new Date(c.at).toLocaleString('it-IT',{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
        pLines.push('- ' + cDate + ': vento ' + c.wind_at + 'kn -> dopo 6h: ' + c.wind_6h + 'kn');
      });
    }
    // Aggiunge contesto rotazione dal manuale operativo (tab Nuvole)
    if (rotation && rotation.trend !== 'insufficient_data' && rotation.trend !== 'stable') {
      pLines.push('');
      pLines.push('CONTESTO OPERATIVO PER QUESTO TIPO DI ROTAZIONE:');
      if (rotation.trend === 'veering') {
        var veeringRate = rotation.rotation && Math.abs(rotation.rotation) > 60 ? 'rapido' : 'lento';
        if (veeringRate === 'rapido') {
          pLines.push('Veering orario RAPIDO rilevato. Meccanismo tipico: fronte freddo in avvicinamento.');
          pLines.push('- Barometro: attendersi caduta rapida >1 hPa/h poi risalita brusca post-fronte');
          pLines.push('- Vento: aumento con raffiche, rotazione S->SW->W->NW->N in minuti-ore');
          pLines.push('- Mare: crescita rapida Hs con periodo che si accorcia (onde corte e ripide)');
          pLines.push('- Cross-sea probabile: swell da settore precedente + nuovo mare da W-NW');
          pLines.push('- Navigazione: reef anticipato, evitare andature portanti in raffiche convettive');
          pLines.push('- Timeline: segnali pre-frontali 1-3h prima, passaggio in minuti, condizioni ventose 6-12h post-fronte');
          pLines.push('- CASO CRITICO se rotazione via Ovest (SWN): linea di groppo + mare ancora formato = finestra piu pericolosa');
        } else {
          pLines.push('Veering orario LENTO rilevato. Meccanismo tipico: fronte caldo in avvicinamento.');
          pLines.push('- Barometro: calo lento e regolare nel corso di 12-24h');
          pLines.push('- Vento: aumento progressivo, rotazione N->NE->E->SE->S, gust spread contenuto');
          pLines.push('- Mare: swell lungo in arrivo ORE PRIMA che il vento rinforzi (segnale precoce)');
          pLines.push('- Rischio nebbia da avvezione se SST < T aria');
          pLines.push('- Navigazione: angolo d onda favorevole, radar/AIS attivi, segnalazioni foniche se nebbia');
          pLines.push('- Timeline: deterioramento lento 12-36h, piogge leggere/moderate per molte ore');
        }
      } else if (rotation.trend === 'backing') {
        pLines.push('Backing antiorario rilevato.');
        if (pressureTrend && pressureTrend.indexOf('calo') >= 0) {
          pLines.push('- Con pressione in calo: possibile ciclogenesi o movimento retrogrado del minimo');
          pLines.push('- Barometro: caduta continua, a tratti accelerata >3-4 hPa/3h');
          pLines.push('- Vento: direzione instabile, raffiche intermittenti, backing S->SE->E->NE->N');
          pLines.push('- Mare: molto confuso per onde da direzioni diverse, frangenti su corrente contraria');
          pLines.push('- Navigazione: heavy-weather, cercare ridosso, report regolari posizione');
          pLines.push('- Timeline: peggioramento prolungato e irregolare (ore-giorni)');
        } else {
          pLines.push('- Con pressione stabile/rialzo: rimonta anticiclonica (NES = miglioramento reale)');
          pLines.push('- Barometro: tendenza al rialzo costante');
          pLines.push('- Vento: attenuazione raffiche, direzione stabilizza verso W-S');
          pLines.push('- Mare: decadimento mare di vento, swell lungo residuo 24-72h');
          pLines.push('- Navigazione: attendere finestre di minima risacca, verificare ormeggi post-burrasca');
          pLines.push('- Timeline: schiarite e calo vento in poche ore, swell residuo 24-72h');
        }
      } else if (rotation.trend === 'variable') {
        pLines.push('Direzione VARIABILE rilevata. Incrociare queste leve diagnostiche:');
        pLines.push('- Barometro: calo rapido >2 hPa/h = fronte freddo | calo lento = fronte caldo | rialzo = rimonta');
        pLines.push('- Vento: aumento brusco + raffiche + veering rapido = fronte freddo (PERICOLOSO)');
        pLines.push('- Mare: swell lungo prima del vento = fronte caldo a distanza | onde corte + corrente contraria = passaggio frontale');
        pLines.push('- Attenzione effetti Venturi nei canali (Capraia, Elba, Piombino) e risacca su imboccature');
        pLines.push('- Verificare SEMPRE: trend barometrico, sequenza nuvolosa, radar/nowcasting');
      }
    }

    pLines.push('');
    pLines.push('Basandoti su questi dati, analizza la situazione e fornisci la previsione nel formato richiesto.');
    var prompt = pLines.join('\n');

        // Call Claude Sonnet
    var systemPrompt = 'Sei un meteorologo marino esperto del Tirreno settentrionale e Arcipelago Toscano. ' +
      'Rispondi SEMPRE con questo formato esatto, senza variazioni:\n' +
      'PREVISIONE_LOCALE:\n' +
      '- H+1: X kn da DIR\n' +
      '- H+3: X kn da DIR\n' +
      '- H+6: X kn da DIR\n' +
      '- H+9: X kn da DIR\n' +
      '- H+12: X kn da DIR\n' +
      'Raffica max: X kn (attesa a H+N)\n' +
      'Onda: Xm a H+3 | Xm a H+6 | Xm a H+12\n' +
      // SEZIONE DESCRITTIVA COMMENTATA - riattivarla quando serve
      // '\nCONFIDENZA: bassa/media/alta - motivazione in una riga\n' +
      // 'PATTERN: pattern sinottico in una riga\n' +
      // 'CONSIGLIO: indicazione operativa in una riga\n' +
      '\n' +
      'Usa sempre il formato "X kn" con numero decimale (es. 7.5 kn). ' +
      'Non usare range (es. 6-8 kn), scrivi il valore centrale (7.0 kn). ' +
      'Non aggiungere sezioni extra, analisi, commenti o spiegazioni. Solo i dati numerici nel formato indicato. Basati SOLO sui dati forniti.';

    var systemPromptFast = 'Sei un meteorologo marino esperto del Tirreno settentrionale. ' +
      'Rispondi SEMPRE con questo formato esatto:\n' +
      'PREVISIONE_LOCALE:\n' +
      '- H+1: X kn da DIR\n' +
      '- H+3: X kn da DIR\n' +
      '- H+6: X kn da DIR\n' +
      '- H+9: X kn da DIR\n' +
      '- H+12: X kn da DIR\n' +
      'Raffica max: X kn\n' +
      'Onda: Xm\n' +
      // SEZIONE DESCRITTIVA COMMENTATA - riattivarla quando serve
      // 'CONFIDENZA: bassa/media/alta - breve motivazione\n' +
      // 'PATTERN: una riga\n' +
      // 'CONSIGLIO: una riga\n' +
      'Usa valori singoli (non range). Nessuna analisi o commento. Solo i dati numerici nel formato indicato. Max 80 parole.';

    // 2026-10-28: tentativi in ordine. fast=1: Haiku 5.5 e, se non restituisce testo, Sonnet 4.6 (che ha sempre
    // funzionato); senza fast: solo Sonnet 4.6. Se nessuno restituisce testo NON si salva niente: prima, in
    // caso di errore dell'AI, il codice salvava un record vuoto ("Errore risposta AI") che inquinava lo storico.
    // Il primo tentativo veloce ha piu' spazio (1000 invece di 300 token) nel caso il modello ne consumi una
    // parte prima del testo.
    var aiIsFast = req.query.fast === '1';
    var aiModels = aiIsFast ? ['claude-haiku-5-5', 'claude-sonnet-4-6'] : ['claude-sonnet-4-6'];
    var aiText = null, aiModelUsed = null, aiTries = [];
    for (var aiI = 0; aiI < aiModels.length && aiText === null; aiI++) {
      var aiRes = null, aiData = null;
      try {
        aiRes = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: aiModels[aiI],
            max_tokens: (aiIsFast && aiI === 0) ? 1000 : (aiIsFast ? 600 : 600),
            system: aiIsFast ? systemPromptFast : systemPrompt,
            messages: [{ role: 'user', content: prompt }]
          })
        });
        aiData = await aiRes.json().catch(function() { return null; });
      } catch (aiErr) { aiTries.push({ modello: aiModels[aiI], errore_di_rete: aiErr.message }); continue; }
      aiText = aiRes.ok ? aiExtractText(aiData) : null;
      if (aiText === null) aiTries.push({ modello: aiModels[aiI], dettagli: aiDiag(aiRes, aiData) });
      else aiModelUsed = aiModels[aiI];
    }
    if (aiText === null) return res.status(502).json({ error: 'Risposta AI senza testo: previsione non salvata', zone: zoneKey, tentativi: aiTries });

    // Save prediction to KV for later verification
    var now3 = new Date();
    var predMins15 = now3.getMinutes() < 15 ? '00' : now3.getMinutes() < 30 ? '15' : now3.getMinutes() < 45 ? '30' : '45';
    var predRomeHour = getNowRome().slice(0, 13); // "2026-04-30T09" senza :00
    var predKey = 'predict:' + zoneKey + ':' + predRomeHour + '-' + predMins15;
    // Extract structured wind values from AI text for easy comparison later
    var extractWindVal = function(text, h) {
      // Formato atteso dal system prompt: "- H+N: X.X kn da DIR"
      // Pattern primario: H+N: X.X kn
      var m = text.match(new RegExp('H\\+?' + h + '\\s*:\\s*([0-9]+\\.?[0-9]*)\\s*kn', 'i'));
      if (m) return parseFloat(m[1]);
      // Fallback per range (risposta non conforme): "H+N: X-Y kn" -> media
      var mr = text.match(new RegExp('H\\+?' + h + '\\s*:\\s*([0-9]+\\.?[0-9]*)\\s*[-\u2013\u2014]\\s*([0-9]+\\.?[0-9]*)\\s*kn', 'i'));
      if (mr) return Math.round((parseFloat(mr[1]) + parseFloat(mr[2])) / 2 * 10) / 10;
      return null;
    };
    var predIsManual = req.query.manual === '1'; // v2.14.78: pulsante 'Aggiorna previsione' della pagina
    var predRecord = {
      generated_at: now3.toISOString(),
      zone: zoneKey,
      prediction_text: aiText,
      current_wind: (currentSnap && !curWindStale) ? currentSnap.wind_speed : null,
      current_wind_src: curWindStale ? 'vecchio' : curWindSrc,
      current_wind_age_h: curAgeH,
      engine_v: '2.14.81',
      current_wind_dir: currentSnap ? currentSnap.wind_dir : null,
      current_pressure: currentSnap ? currentSnap.pressure : null,
      current_wave: currentSnap ? currentSnap.wave_height : null,
      current_ifs_wind: currentSnap ? currentSnap.ifs_wind_speed : null,
      current_ifs_dir: currentSnap ? currentSnap.ifs_wind_dir : null,
      data_points: validSnaps.length,
      similar_cases: similarCases.length,
      forecast_h1: extractWindVal(aiText, '1'),
      forecast_h3: extractWindVal(aiText, '3'),
      forecast_h6: extractWindVal(aiText, '6'),
      forecast_h9: extractWindVal(aiText, '9'),
      forecast_h12: extractWindVal(aiText, '12'),
      slot: (function(){ var h = parseInt(getNowRome().slice(11,13),10); return h < 11 ? 'morning' : 'afternoon'; }()),
      model_used: aiModelUsed, ai_fallback: aiTries.length > 0
    };
    // v2.14.79 (punto 38 del controllo): il valore Open-Meteo dato all'AI non si salvava, quindi non si poteva sapere se l'AI migliora il modello. Ora ogni record lo porta (nodi e direzione per orizzonte).
    [1, 3, 6, 9, 12].forEach(function(omTh) { var omO = omForecastHours['h' + omTh]; predRecord['om_h' + omTh] = omO ? omO.wind_kt : null; predRecord['om_dir_h' + omTh] = omO ? omO.dir : null; });
    // v2.14.80 (punto 20, raccolta dati): direzione prevista dall'AI per ogni orizzonte (gradi). Non cambia nessuna previsione; serve a studiare il fattore di Livorno per fasce di vento e direzione.
    [1, 3, 6, 9, 12].forEach(function(arTh) { var arO = arForecastHours['h' + arTh]; predRecord['ar_h' + arTh] = arO ? arO.wind_kt : null; predRecord['ar_dir_h' + arTh] = arO ? arO.dir : null; }); // v2.14.81
    [1, 3, 6, 9, 12].forEach(function(fdTh) { var fdV = extractWindDirDeg(aiText, String(fdTh)); predRecord['forecast_dir_h' + fdTh] = (fdV === null || fdV === undefined || isNaN(fdV)) ? null : Math.round(fdV); });
    // fix 2026-07-11 (audit B2): correzione bias DETERMINISTICA post-estrazione.
    // L'aritmetica non si delega piu' all'LLM (lezione sezione 9 metodologia):
    // il prompt resta privo di istruzioni di calcolo, la somma la fa il codice,
    // verificabile a mano. forecast_hN = valore corretto (e' quello che
    // verifica/backfill misurano, quindi il bias futuro e' il residuo della
    // previsione FINALE — circuito coerente); forecast_hN_raw = estratto grezzo.
    var bpApplied = [];
    if (kvUrl && kvToken) {
      try {
        var bpPred2 = await kvGet('predict_bias:' + zoneKey, kvUrl, kvToken);
        if (bpPred2 && bpPred2.bias) {
          ['h1','h3','h6','h9','h12'].forEach(function(bh) {
            var bb = bpPred2.bias[bh];
            var bRaw = predRecord['forecast_' + bh];
            if (!bb || bb.n < 5 || bb.mean === null || bRaw === null || bRaw === undefined) return;
            predRecord['forecast_' + bh + '_raw'] = bRaw;
            var bCorr = Math.max(0, Math.round((bRaw + bb.mean) * 10) / 10);
            predRecord['forecast_' + bh] = bCorr;
            bpApplied.push('H+' + bh.slice(1) + ': ' + bRaw + ' -> ' + bCorr + ' kn (bias ' + (bb.mean >= 0 ? '+' : '') + bb.mean + ', n=' + bb.n + ')');
          });
          if (bpApplied.length > 0) {
            predRecord.bias_corrected = true;
            predRecord.prediction_text = aiText + '\n\nCORREZIONE BIAS (applicata dal motore, non dall\'AI):\n- ' + bpApplied.join('\n- ');
            aiText = predRecord.prediction_text;
          }
        }
      } catch(bpErr) {}
    }
    // fix 2026-09-15 (D16): correzione di riferimento verso Livornometeo --
    // applicata SOLO alla zona 'livorno', in aggiunta (non al posto) della
    // correzione bias sopra. Livornometeo (imboccatura del porto) e' il
    // punto di riferimento vero per chi e' in mare; Windfinder (la fonte di
    // bias_station per questa zona) legge sistematicamente piu' basso --
    // confermato su 22 punti raccolti a mano in 4 episodi (vento SW/NE/NW),
    // delta medio +4.2kn (range 0.8-7.6, vedi METODOLOGIA sezione 17-18).
    // Valore PROVVISORIO: nessun dato ancora con vento forte, nessun backtest
    // formale -- da monitorare con confronto-modelli.html e rivedere quando
    // arrivano piu' dati (specialmente vento sostenuto). Non tocca mai
    // bias_samples/il dato Windfinder grezzo -- principio del progetto, mai
    // manipolare silenziosamente il dato di una fonte esterna -- si applica
    // solo qui, sulla previsione finale, in modo dichiarato e tracciabile.
    if (zoneKey === 'livorno') {
      // v2.14.37: fattore per direzione (vedi applyLmReference). Al posto del +4.2 fisso.
      var refApplied = applyLmReference(predRecord, aiText);
      if (refApplied.length > 0) {
        predRecord.prediction_text = aiText + '\n\nCORREZIONE DI RIFERIMENTO (LivornoPorto#, per direzione, provvisoria):\n- ' + refApplied.join('\n- ');
        aiText = predRecord.prediction_text;
      }
    }
    // 2026-12-11 (v2.14.73): previsione ombra (vedi SHADOW_COEF). Si calcola DOPO bias e riferimento di Livorno, sui valori grezzi; non cambia nessun forecast_hN.
    try {
      var shNew = shadowCompute(zoneKey, predRecord);
      if (shNew) { Object.keys(shNew).forEach(function(hk) { predRecord['forecast_' + hk + '_new'] = shNew[hk]; }); predRecord.shadow_v = '2.14.73'; }
    } catch (eSh) { /* l'ombra non deve mai far fallire una previsione vera */ }
    if (kvUrl && kvToken) {
      var saveOk = await kvSet(predKey, predRecord, 2592000, kvUrl, kvToken); // 30 days TTL
      if (!saveOk) console.error('predict: kvSet failed for key', predKey);
      // 2026-11-03: etichetta piccola dell'ultima previsione per zona, letta da action=health (una lettura per zona
      // invece di caricare lo storico intero). 3 giorni di vita: se la zona smette di produrre, sparisce da sola.
      if (!predIsManual) try { await kvSet('predict_last:' + zoneKey, { ts: predRecord.generated_at, slot: predRecord.slot, model_used: predRecord.model_used || null, ai_fallback: predRecord.ai_fallback === true }, 259200, kvUrl, kvToken); } catch (eL) { console.error('predict_last:', eL.message); }
      // Salva anche in lista unificata predict_history:zona
      var phList = await kvGetList('predict_history:' + zoneKey, kvUrl, kvToken) || [];
      phList = Array.isArray(phList) ? phList : [];
      phList.unshift(Object.assign({}, predRecord, { source: 'predict' }, predIsManual ? { manual: true } : {}));
      // fix 2026-07-11 (audit C5): cap per-source (30+30), non globale — prima
      // le situazioni da cron potevano espellere le previsioni verificate prima
      // che il backfill le usasse per il bias.
      // v2.14.78: i record manuali hanno un tetto a parte (5), cosi' non spingono fuori le previsioni dei cron che servono al bias
      var phPred = phList.filter(function(x){ return x && x.source !== 'situazione' && !x.manual; }).slice(0, 30).concat(phList.filter(function(x){ return x && x.manual; }).slice(0, 5));
      var phSit  = phList.filter(function(x){ return x && x.source === 'situazione'; }).slice(0, 30);
      phList = phPred.concat(phSit).sort(function(a,b){ return new Date(b.generated_at) - new Date(a.generated_at); });
      await kvSet('predict_history:' + zoneKey, phList, 2592000, kvUrl, kvToken);
      // fix 2026-08-09: archivio persistente in parallelo, tetto molto piu' alto
      // (1000 invece di 30 -- ~500 giorni a 2 previsioni/giorno) -- predict_history
      // e' una finestra fissa di 15 giorni che scorre, non si accumula mai oltre
      // quello; senza questo, uno storico piu' lungo per orizzonte/slot non e' mai
      // possibile costruirlo. Nessun campo nuovo, stesso predRecord gia' salvato
      // sopra -- solo una seconda scrittura, solo le previsioni vere (non situazione).
      try {
        var paKey = 'predict_archive:' + zoneKey;
        var paExisting = await kvGetList(paKey, kvUrl, kvToken);
        var paList = Array.isArray(paExisting) ? paExisting : [];
        if (!predIsManual) paList.unshift(Object.assign({}, predRecord, { source: 'predict' })); // v2.14.78: i manuali non vanno nell'archivio (non devono pesare sulle statistiche)
        if (paList.length > 1000) paList.length = 1000;
        await kvSet(paKey, paList, 31536000, kvUrl, kvToken);
      } catch(paErr) {}
    }

    var result = {
      zone: zoneKey,
      name: ZONES[zoneKey].name,
      generated_at: now3.toISOString(),
      saved_key: predKey,
      save_ok: typeof saveOk !== 'undefined' ? saveOk : null,
      current: currentSnap,
      bias: bias,
      rotation: rotation,
      similar_cases: similarCases.length,
      similar_cases_detail: similarCases,
      prediction: aiText,
      data_points: validSnaps.length
    };
    return res.status(200).json(result);

  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=predict_history&zone=xxx - get saved predictions for verification
if (action === 'situazione_verify') {
  if (!zoneKey || !ZONES[zoneKey]) return res.status(404).json({ error: 'Zona non trovata' });
  try {
    var verKeys = [];
    var verResults = [];
    // Cerca verifiche ultime 14 giorni
    var nowV = new Date();
    for (var dv = 0; dv < 14; dv++) {
      var dayTime = new Date(nowV.getTime() - dv * 86400000);
      for (var hv = 0; hv < 24; hv++) {
        var t = new Date(dayTime);
        t.setUTCHours(hv, 0, 0, 0);
        var tStr = t.toLocaleString('en-CA', {
          timeZone:'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit',
          hour:'2-digit', hour12:false
        });
        var tm = tStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}), ([0-9]{2})/) ||
                 tStr.match(/([0-9]{4})-([0-9]{2})-([0-9]{2}),([0-9]{2})/);
        if (!tm) continue;
        var th = tm[1]+'-'+tm[2]+'-'+tm[3]+'T'+tm[4];
        var hvns = [6, 12]; for (var hvni = 0; hvni < hvns.length; hvni++) { var hvn = hvns[hvni];
          var vk = 'sit_verify:' + zoneKey + ':' + th + ':h' + hvn;
          verKeys.push(vk);
        }
      }
    }
    // Fetch in parallel batch
    var batchV = [];
    for (var ki = 0; ki < Math.min(verKeys.length, 100); ki++) {
      batchV.push(kvGet(verKeys[ki], kvUrl, kvToken).then(function(r){ return r; }));
    }
    var verRaw = await Promise.all(batchV);
    verResults = verRaw.filter(function(r){ return r !== null; });
    return res.status(200).json({ zone: zoneKey, count: verResults.length, verifications: verResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'situazione_get') {
  if (!zoneKey || !ZONES[zoneKey]) {
    return res.status(404).json({ error: 'Zona non trovata' });
  }
  try {
    // Prima cerca l'indice rapido (1 chiamata)
    var latestSit = await kvGet('situazione_latest:' + zoneKey, kvUrl, kvToken);
    if (latestSit) {
      return res.status(200).json({ zone: zoneKey, found: true, situazione: latestSit });
    }
    // Fallback: batch MGET di tutte le chiavi (48h x 2 slot) in una sola richiesta
    var slots2 = ['00','30'];
    var allKeys = [];
    for (var hh2 = 0; hh2 <= 47; hh2++) {
      var st2 = new Date(new Date().getTime() - hh2 * 3600000);
      var sh2 = st2.toLocaleString('sv-SE', {timeZone:'Europe/Rome'})
        .replace(' ','T').slice(0,13).replace(':','-');
      slots2.forEach(function(sl){ allKeys.push('situazione:' + zoneKey + ':' + sh2 + '-' + sl); });
    }
    var batchResults = await kvMGet(allKeys, kvUrl, kvToken);
    var sitFound = null;
    for (var bi = 0; bi < batchResults.length && !sitFound; bi++) {
      if (batchResults[bi]) { sitFound = batchResults[bi]; sitFound._key = allKeys[bi]; }
    }
    if (sitFound && kvUrl && kvToken) await kvSet('situazione_latest:' + zoneKey, sitFound, 86400 * 7, kvUrl, kvToken);
    if (!sitFound) return res.status(200).json({ zone: zoneKey, found: false });
    return res.status(200).json({ zone: zoneKey, found: true, situazione: sitFound });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=backfill_actuals -- riempie actual_3h/6h/12h in predict_history per tutte le zone
if (action === 'migrate_history') {
  var mhSecret = req.query.secret || '';
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var mhZone = req.query.zone;
  if (!mhZone || !ZONES[mhZone]) return res.status(400).json({ error: 'Zona non valida' });
  // Controlla se la chiave esiste gia'
  var mhExists = await fetch(kvUrl, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + kvToken, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EXISTS', 'predict_history:' + mhZone])
  });
  var mhExistsData = await mhExists.json();
  if (mhExistsData.result > 0) return res.status(200).json({ ok: false, msg: 'Chiave gia esistente - usa reset_history prima se necessario' });
  // Migra dai vecchi predict:zona:*
  var mhPromises = [];
  var mhNow = new Date();
  for (var mhD = 0; mhD < 20; mhD++) {
    for (var mhH = 0; mhH < 24; mhH++) {
      (function(dd, hh) {
        var t = new Date(mhNow.getTime() - dd*86400000 - hh*3600000);
        var tRome = t.toLocaleString('sv-SE', {timeZone:'Europe/Rome'}).replace(' ','T').slice(0,13).replace(':','-');
        ['00','15','30','45'].forEach(function(mm) {
          mhPromises.push(kvGet('predict:' + mhZone + ':' + tRome + '-' + mm, kvUrl, kvToken));
        });
      })(mhD, mhH);
    }
  }
  var mhResults = await Promise.all(mhPromises);
  var mhSeen = {};
  var mhList = mhResults.filter(function(p) {
    if (!p || !p.generated_at) return false;
    if (mhSeen[p.generated_at]) return false;
    mhSeen[p.generated_at] = true;
    return true;
  }).sort(function(a,b) { return new Date(b.generated_at) - new Date(a.generated_at); }).slice(0, 30);
  // Arricchisci con actual da snap
  var mhEnriched = await Promise.all(mhList.map(async function(p) {
    if (!p || !p.generated_at) return p;
    var gen = new Date(p.generated_at);
    var enriched = Object.assign({}, p);
    var hors = [['actual_1h','actual_1h_dir',1],['actual_3h','actual_3h_dir',3],['actual_6h','actual_6h_dir',6],['actual_9h','actual_9h_dir',9],['actual_12h','actual_12h_dir',12]];
    for (var hi = 0; hi < hors.length; hi++) {
      var hor = hors[hi];
      if (enriched[hor[0]] != null) continue;
      var target = new Date(gen.getTime() + hor[2] * 3600000);
      if (target > new Date()) continue;
      // fix 2026-07-11 (audit A4): chiavi snap: in UTC, non Roma
      var tr = target.toISOString().slice(0, 13);
      var m2 = target.getMinutes() < 30 ? '00' : '30';
      var snap = await kvGet('snap:' + mhZone + ':' + tr + '-' + m2, kvUrl, kvToken);
      // 2026-07-11: solo vento reale CFR come actual, mai il ripiego OM
      if (snap && snap.wind_speed != null && snap.wind_source === 'cfr') { enriched[hor[0]] = snap.wind_speed; enriched[hor[1]] = snap.wind_dir; }
    }
    return enriched;
  }));
  await kvSet('predict_history:' + mhZone, mhEnriched, 2592000, kvUrl, kvToken);
  var nActuals = mhEnriched.filter(function(p){ return p.actual_3h != null || p.actual_6h != null; }).length;
  return res.status(200).json({ ok: true, zone: mhZone, migrated: mhEnriched.length, with_actuals: nActuals });
}

if (action === 'reset_history') {
  var rhSecret = req.query.secret || '';
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var rhZone = req.query.zone;
  if (!rhZone || !ZONES[rhZone]) return res.status(400).json({ error: 'Zona non valida' });
  await fetch(kvUrl, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + kvToken, 'Content-Type': 'application/json' },
    body: JSON.stringify(['DEL', 'predict_history:' + rhZone])
  });
  return res.status(200).json({ ok: true, deleted: 'predict_history:' + rhZone });
}

// action=reset_history_all -- pulisce predict_history + predict_bias + bias (il
// sistema legacy usato da applyBias) per TUTTE le zone in un colpo solo.
// Introdotta il 2026-07-04 dopo aver trovato DUE bug di segno indipendenti: uno
// nel prompt AI (predict_bias, gia' corretto), uno nella correzione deterministica
// applyBias() che usa bias:zona (accumulo permanente, mai scaduto, probabilmente
// attivo da mesi su ogni zona con >=10 campioni storici). Entrambi sottraevano
// il bias invece di sommarlo, peggiorando le previsioni con bias negativo
// (sovrastima) invece di correggerle. Tutto lo storico accumulato sotto i due bug
// va scartato, non mescolato con i dati nuovi post-fix.
if (action === 'reset_history_all') {
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var rhaZones = Object.keys(ZONES).filter(function(k){ return ZONES[k].enabled !== false; });
  var rhaResults = [];
  for (var rhai = 0; rhai < rhaZones.length; rhai++) {
    var rhaZk = rhaZones[rhai];
    try {
      await fetch(kvUrl, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + kvToken, 'Content-Type': 'application/json' },
        body: JSON.stringify(['DEL', 'predict_history:' + rhaZk, 'predict_bias:' + rhaZk, 'bias:' + rhaZk])
      });
      rhaResults.push({ zone: rhaZk, ok: true });
    } catch(e) {
      rhaResults.push({ zone: rhaZk, ok: false, error: errOut(e, req) });
    }
  }
  return res.status(200).json({ ok: true, zones_cleared: rhaResults.length, results: rhaResults });
}

// action=archive_backfill -- una tantum, richiede secret. Unisce dentro
// predict_archive tutto quello che c'e' oggi in predict_history (le previsioni
// accumulate nei mesi prima del 9/8, prima che l'archivio esistesse) -- senza
// questo, quelle ~25-30 previsioni per zona escono dalla finestra fissa di 30
// nelle prossime settimane e sono perse per sempre, non sono mai state
// salvate nell'archivio. Confronta per generated_at per non duplicare le
// poche gia' presenti (quelle scritte da action=predict dal 9/8 in poi).
// Puro salvataggio: non cambia nulla in predict_history, non tocca il
// comportamento delle previsioni -- nessun programma legge predict_archive.
if (action === 'archive_backfill') {
  var abK = req.query.k || '';
  var abSecret = req.query.secret || '';
  var abCronSecret = process.env.CRON_SECRET || '';
  // fix 2026-08-12: era requireSecret() (solo Authorization header, pensato
  // per i cron) -- questa action va lanciata a mano dal browser una tantum,
  // stesso controllo ibrido k=<NAUTILUS_KEY>/secret usato da bias_reset e grid_rules_init.
  if (!kOk(abK) && (!abCronSecret || abSecret !== abCronSecret)) return res.status(401).json({ error: 'Unauthorized' });
  var abZones = Object.keys(ZONES).filter(function(k){ return ZONES[k].enabled !== false; });
  var abResults = [];
  for (var abi = 0; abi < abZones.length; abi++) {
    var abZk = abZones[abi];
    try {
      var abHist = await kvGet('predict_history:' + abZk, kvUrl, kvToken) || [];
      var abArch = await kvGet('predict_archive:' + abZk, kvUrl, kvToken) || [];
      abHist = Array.isArray(abHist) ? abHist : [];
      abArch = Array.isArray(abArch) ? abArch : [];
      var abSeen = {};
      abArch.forEach(function(it){ if (it && it.generated_at) abSeen[it.generated_at] = true; });
      var abAdded = 0;
      abHist.forEach(function(it){
        if (it && it.generated_at && !abSeen[it.generated_at]) {
          abArch.push(it);
          abSeen[it.generated_at] = true;
          abAdded++;
        }
      });
      abArch.sort(function(a,b){ return new Date(b.generated_at) - new Date(a.generated_at); });
      if (abArch.length > 1000) abArch.length = 1000;
      if (abAdded > 0) {
        await kvSet('predict_archive:' + abZk, abArch, 31536000, kvUrl, kvToken);
      }
      abResults.push({ zone: abZk, added: abAdded, total_now: abArch.length });
    } catch(e) {
      abResults.push({ zone: abZk, error: errOut(e, req) });
    }
  }
  return res.status(200).json({ ok: true, zones_processed: abResults.length, results: abResults });
}

if (action === 'forecast_stats') {
  if (!zoneKey || !ZONES[zoneKey]) return res.status(404).json({ error: 'Zona non trovata' });
  try {
    var fsList = await kvGet('predict_history:' + zoneKey, kvUrl, kvToken) || [];
    if (!Array.isArray(fsList)) fsList = [];

    // Arricchisci con actual da snap se mancanti (stesso meccanismo di predict_history)
    var fsZoneObj = ZONES[zoneKey] || {};
    var fsBsSamples = fsZoneObj.bias_station ? await kvGet('bias_samples:' + fsZoneObj.bias_station, kvUrl, kvToken) || [] : [];
    var fsEnriched = await Promise.all(fsList.map(async function(p) {
      if (!p || !p.generated_at) return p;
      var hasActuals = p.actual_3h !== undefined || p.actual_6h !== undefined || p.actual_12h !== undefined;
      if (hasActuals) return p;
      var gen = new Date(p.generated_at);
      var cfrV = (fsBsSamples || []).filter(function(b){ return b.station && b.station.wind_kt !== null; });
      var snapActuals = {};
      if (cfrV.length > 0) {
        [['actual_3h','actual_3h_dir',3],['actual_6h','actual_6h_dir',6],['actual_12h','actual_12h_dir',12]].forEach(function(hor) {
          var target = new Date(gen.getTime() + hor[2] * 3600000);
          if (target > new Date()) return;
          var best = null, bestDiff = 25*60*1000;
          cfrV.forEach(function(b) {
            var diff = Math.abs(new Date(b.ts) - target);
            if (diff < bestDiff) { bestDiff = diff; best = b; }
          });
          if (best) { snapActuals[hor[0]] = best.station.wind_kt; snapActuals[hor[1]] = best.station.direction; }
        });
      } else {
        // Fallback snap
        var snapRes = await Promise.all([3,6,12].map(function(hh) {
          var t = new Date(gen.getTime() + hh * 3600000);
          if (t > new Date()) return Promise.resolve(null);
          // fix 2026-07-11 (audit A4): chiavi snap: in UTC, non Roma — prima
          // in ora legale leggeva lo snapshot di 2 ore DOPO il target (gli
          // actual_3h diventavano di fatto actual_5h)
          var tr = t.toISOString().slice(0, 13);
          var m = t.getMinutes() < 30 ? '00' : '30';
          return kvGet('snap:' + zoneKey + ':' + tr + '-' + m, kvUrl, kvToken);
        }));
        [['actual_3h','actual_3h_dir',0],['actual_6h','actual_6h_dir',1],['actual_12h','actual_12h_dir',2]].forEach(function(hor) {
          var s = snapRes[hor[2]];
          if (s && s.wind_speed != null) { snapActuals[hor[0]] = s.wind_speed; snapActuals[hor[1]] = s.wind_dir; }
        });
      }
      return Object.assign({}, p, snapActuals);
    }));
    fsList = fsEnriched;

    var verified = fsList.filter(function(p) {
      if (!p) return false;
      var a1  = p.actual_1h  != null ? p.actual_1h  : (p.prediction && p.prediction.actual_1h  != null ? p.prediction.actual_1h  : null);
      var a3  = p.actual_3h  != null ? p.actual_3h  : (p.prediction && p.prediction.actual_3h  != null ? p.prediction.actual_3h  : null);
      var a6  = p.actual_6h  != null ? p.actual_6h  : (p.prediction && p.prediction.actual_6h  != null ? p.prediction.actual_6h  : null);
      var a9  = p.actual_9h  != null ? p.actual_9h  : (p.prediction && p.prediction.actual_9h  != null ? p.prediction.actual_9h  : null);
      var a12 = p.actual_12h != null ? p.actual_12h : (p.prediction && p.prediction.actual_12h != null ? p.prediction.actual_12h : null);
      return a1 != null || a3 != null || a6 != null || a9 != null || a12 != null;
    });
    // Raggruppa per settimana ISO
    var weekMap = {};
    verified.forEach(function(p) {
      var ga = p.generated_at || (p.prediction && p.prediction.generated_at) || new Date().toISOString();
      var d = new Date(ga);
      var jan1 = new Date(d.getFullYear(), 0, 1);
      var week = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
      var wk = d.getFullYear() + '-W' + String(week).padStart(2, '0');
      if (!weekMap[wk]) weekMap[wk] = { week: wk, h1: [], h3: [], h6: [], h9: [], h12: [], n: 0 };
      var w = weekMap[wk];
      w.n++;
      var getA = function(p, k){ return p[k] != null ? p[k] : (p.prediction && p.prediction[k] != null ? p.prediction[k] : null); };
      var getF = function(p, k){ return fcStationScale(p, k); }; // v2.14.37: scala della stazione
      if (getA(p,'actual_1h') != null && getF(p,'forecast_h1') != null) w.h1.push(Math.abs(getA(p,'actual_1h') - getF(p,'forecast_h1')));
      if (getA(p,'actual_3h') != null && getF(p,'forecast_h3') != null) w.h3.push(Math.abs(getA(p,'actual_3h') - getF(p,'forecast_h3')));
      if (getA(p,'actual_6h') != null && getF(p,'forecast_h6') != null) w.h6.push(Math.abs(getA(p,'actual_6h') - getF(p,'forecast_h6')));
      if (getA(p,'actual_9h') != null && getF(p,'forecast_h9') != null) w.h9.push(Math.abs(getA(p,'actual_9h') - getF(p,'forecast_h9')));
      if (getA(p,'actual_12h') != null && getF(p,'forecast_h12') != null) w.h12.push(Math.abs(getA(p,'actual_12h') - getF(p,'forecast_h12')));
    });
    var avg = function(arr) { return arr.length ? Math.round(arr.reduce(function(a,b){return a+b;},0)/arr.length*10)/10 : null; };
    var weekly = Object.keys(weekMap).sort().map(function(wk) {
      var w = weekMap[wk];
      return { week: wk, h1_mae: avg(w.h1), h3_mae: avg(w.h3), h6_mae: avg(w.h6), h9_mae: avg(w.h9), h12_mae: avg(w.h12), n: w.n };
    });
    // Trend generale (prima meta vs seconda meta)
    var half = Math.floor(verified.length / 2);
    var calcMae = function(arr, key, fkey) {
      var errs = arr.filter(function(p){
        var av = p[key] != null ? p[key] : (p.prediction && p.prediction[key] != null ? p.prediction[key] : null);
        var fv = fcStationScale(p, fkey);
        return av != null && fv != null;
      }).map(function(p){
        var av = p[key] != null ? p[key] : p.prediction[key];
        var fv = fcStationScale(p, fkey);
        return Math.abs(av - fv);
      });
      return avg(errs);
    };
    var early = verified.slice(half), late = verified.slice(0, half);
    var trend = {
      early_h6_mae: calcMae(early, 'actual_6h', 'forecast_h6'),
      late_h6_mae: calcMae(late, 'actual_6h', 'forecast_h6'),
      improving: null
    };
    if (trend.early_h6_mae !== null && trend.late_h6_mae !== null) {
      trend.improving = trend.late_h6_mae < trend.early_h6_mae;
    }
    var biasPred = await kvGet('predict_bias:' + zoneKey, kvUrl, kvToken);
    // Se bias non in Redis, calcolalo inline dai dati verificati
    var currentBias = biasPred ? biasPred.bias : null;
    if (!currentBias && verified.length >= 3) {
      var inlineErrors = {h1:[],h3:[],h6:[],h9:[],h12:[]};
      // fix 2026-07-11 (audit B1): solo record source:'predict', come nel backfill
      verified.filter(function(p){ return p && p.source !== 'situazione' && !p.manual; }).forEach(function(p) {
        var getA = function(k){ return p[k] != null ? p[k] : (p.prediction && p.prediction[k] != null ? p.prediction[k] : null); };
        var getF = function(k){ return fcStationScale(p, k); }; // v2.14.37: scala della stazione
        ['h1','h3','h6','h9','h12'].forEach(function(h) {
          var hNum = h.slice(1); // '1','3','6','9','12'
          var av = getA('actual_' + hNum + 'h'); var fv = getF('forecast_' + h);
          if (av != null && fv != null) inlineErrors[h].push(av - fv);
        });
      });
      currentBias = {};
      ['h1','h3','h6','h9','h12'].forEach(function(h) {
        var errs = inlineErrors[h];
        if (errs.length < 3) { currentBias[h] = {n:errs.length, mean:null, mae:null, std:null}; return; }
        var mean = errs.reduce(function(a,b){return a+b;},0)/errs.length;
        var mae = errs.map(function(e){return Math.abs(e);}).reduce(function(a,b){return a+b;},0)/errs.length;
        var std = Math.sqrt(errs.map(function(e){return (e-mean)*(e-mean);}).reduce(function(a,b){return a+b;},0)/errs.length);
        currentBias[h] = {n:errs.length, mean:Math.round(mean*10)/10, mae:Math.round(mae*10)/10, std:Math.round(std*10)/10};
      });
    }
    return res.status(200).json({
      zone: zoneKey, name: ZONES[zoneKey].name,
      total: fsList.length, verified: verified.length,
      weekly_mae: weekly,
      current_bias: currentBias,
      trend: trend
    });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'backfill_actuals') {
  var bfSecret = req.query.secret || '';
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var bfZones = Object.keys(ZONES).filter(function(k){ return ZONES[k].enabled !== false && ZONES[k].bias_station; });
  var bfResults = [];
  for (var bfi = 0; bfi < bfZones.length; bfi++) {
    var bfZk = bfZones[bfi];
    var bfZone = ZONES[bfZk];
    try {
      var bfList = await kvGet('predict_history:' + bfZk, kvUrl, kvToken) || [];
      if (!Array.isArray(bfList) || bfList.length === 0) { bfResults.push({zone:bfZk, skipped:'no_predictions'}); continue; }
      // Carica bias_samples per questa zona (ultime 100 osservazioni)
      var bfSamples = await kvGet('bias_samples:' + bfZone.bias_station, kvUrl, kvToken) || [];
      // fix 2026-07-11 (audit A2): bfWeight NON e' un peso di affidabilita' ma
      // una RIDUZIONE A VENTO DI SUPERFICIE (il vento misurato a 100-470m e'
      // fisicamente piu' forte che a 10m; lo stesso fattore e' applicato alle
      // osservazioni recenti nel prompt situazione, per coerenza). Un peso di
      // fiducia non deve mai moltiplicare la misura. Il valore grezzo viene ora
      // salvato accanto a quello ridotto (actual_Nh_raw + actual_quota_factor),
      // cosi' la trasformazione e' esplicita, verificabile e reversibile.
      // TODO futuro: sostituire i 4 gradini con profilo logaritmico del vento.
      var bfQuota = bfZone.bias_quota || 0;
      var bfWeight = bfQuota <= 15 ? 1.0 : bfQuota <= 100 ? 0.85 : bfQuota <= 200 ? 0.65 : 0.45;
      // Se bias_samples vuoto, prova con snapshot zona (wind_speed osservato)
      var bfSnapSources = [];
      var bfSamplesValid = (bfSamples || []).filter(function(s){ return s && s.station && s.station.wind_kt != null; });
      if (bfSamplesValid.length === 0 && kvUrl && kvToken) {
        // Legge ultimi 48 snapshot orari della zona (entrambi gli slot :00 e :30)
        var bfSnapKeys = [];
        var bfNow2 = new Date();
        for (var bfSi = 0; bfSi < 48; bfSi++) {
          var bfSt = new Date(bfNow2.getTime() - bfSi * 3600000);
          // fix 2026-07-11 (audit A4): chiavi snap: scritte in UTC da
          // saveZoneSnapshot/scrape_cfr — qui si leggeva in ora Roma (+2h estate)
          var bfSUtc = bfSt.toISOString().slice(0, 13);
          bfSnapKeys.push('snap:' + bfZk + ':' + bfSUtc + '-00');
          bfSnapKeys.push('snap:' + bfZk + ':' + bfSUtc + '-30');
        }
        var bfSnapResults = await kvMGet(bfSnapKeys, kvUrl, kvToken);
        bfSnapResults.forEach(function(snap) {
          if (!snap || snap.wind_speed == null) return;
          // 2026-07-11: accetta come "actual" SOLO snapshot con vento reale CFR.
          // snap.wind_speed puo' essere OM (ripiego) quando manca il dato reale:
          // usarlo come ground-truth falserebbe l'accuratezza. Se non e' cfr, salta.
          if (snap.wind_source !== 'cfr') return;
          bfSnapSources.push({
            ts: snap.ts || snap.time || new Date().toISOString(),
            station: { wind_kt: snap.wind_speed, direction: snap.wind_dir }
          });
        });
      }
      var bfSourceData = bfSamplesValid.length > 0 ? bfSamplesValid : bfSnapSources;
      var bfUpdated = 0;
      bfList = bfList.map(function(item) {
        if (!item.generated_at) return item;
        var gen = new Date(item.generated_at);
        [['actual_1h','actual_1h_dir',1], ['actual_3h','actual_3h_dir',3], ['actual_6h','actual_6h_dir',6], ['actual_9h','actual_9h_dir',9], ['actual_12h','actual_12h_dir',12]].forEach(function(hor) {
          if (item[hor[0]] !== undefined && item[hor[0]] !== null) return;
          var target = new Date(gen.getTime() + hor[2] * 3600000);
          if (target > new Date()) return;
          var best = null, bestDiff = 25 * 60 * 1000;
          (bfSourceData || []).forEach(function(s) {
            if (!s || !s.ts || !s.station || s.station.wind_kt === null || s.station.wind_kt === undefined) return;
            var diff = Math.abs(new Date(s.ts) - target);
            if (diff < bestDiff) { bestDiff = diff; best = s; }
          });
          if (best) {
            item[hor[0]] = Math.round(best.station.wind_kt * bfWeight * 10) / 10;
            item[hor[0] + '_raw'] = best.station.wind_kt; // valore misurato, non trasformato (audit A2)
            item[hor[1]] = best.station.direction;
            item.actual_quota_factor = bfWeight;
            bfUpdated++;
          }
        });
        return item;
      });
      if (bfUpdated > 0) {
        await kvSet('predict_history:' + bfZk, bfList, 2592000, kvUrl, kvToken);
      }
      // fix 2026-08-09: sincronizza gli stessi actual sull'archivio persistente
      // (predict_archive), abbinando per generated_at -- riusa il match appena
      // fatto su bfList sopra, nessun nuovo calcolo. Gira sempre (non solo se
      // bfUpdated>0 in questo giro), perche' l'archivio puo' avere buchi vecchi
      // da riempire anche quando predict_history non cambia in questo ciclo.
      try {
        var paSyncKey = 'predict_archive:' + bfZk;
        var paSyncList = await kvGet(paSyncKey, kvUrl, kvToken) || [];
        if (Array.isArray(paSyncList) && paSyncList.length > 0) {
          var bfByGen = {};
          bfList.forEach(function(it){ if (it && it.generated_at) bfByGen[it.generated_at] = it; });
          var paSyncUpdated = 0;
          var actualFields = ['actual_1h','actual_1h_dir','actual_1h_raw','actual_3h','actual_3h_dir','actual_3h_raw',
                               'actual_6h','actual_6h_dir','actual_6h_raw','actual_9h','actual_9h_dir','actual_9h_raw',
                               'actual_12h','actual_12h_dir','actual_12h_raw','actual_quota_factor'];
          paSyncList = paSyncList.map(function(aItem){
            if (!aItem || !aItem.generated_at) return aItem;
            var match = bfByGen[aItem.generated_at];
            if (!match) return aItem;
            actualFields.forEach(function(f){
              if ((aItem[f] === undefined || aItem[f] === null) && match[f] !== undefined && match[f] !== null) {
                aItem[f] = match[f]; paSyncUpdated++;
              }
            });
            return aItem;
          });
          if (paSyncUpdated > 0) await kvSet(paSyncKey, paSyncList, 31536000, kvUrl, kvToken);
        }
      } catch(paSyncErr) {}
      bfResults.push({zone:bfZk, updated:bfUpdated, samples:bfSamples.length, weight:bfWeight});
    } catch(e) { bfResults.push({zone:bfZk, error:e.message}); }
  }
  // Dopo backfill ricalcola bias per tutte le zone aggiornate
  for (var bfi2 = 0; bfi2 < bfZones.length; bfi2++) {
    var bfZk2 = bfZones[bfi2];
    try {
      var bfList2 = await kvGet('predict_history:' + bfZk2, kvUrl, kvToken) || [];
      var bfErrors = {h1:[], h3:[], h6:[], h9:[], h12:[]};
      // fix 2026-07-11 (audit B1): il bias era calcolato sull'unione di due
      // popolazioni (record source:'predict' e source:'situazione', prompt e
      // formati diversi) ma la correzione veniva applicata a un solo prodotto.
      // Ora predict_bias misura SOLO i record di action=predict: il circuito
      // corregge lo stesso prodotto che misura.
      (bfList2 || []).filter(function(item){ return item && item.source !== 'situazione' && !item.manual; }).forEach(function(item) {
        var getAct = function(item, k){ return item[k] != null ? item[k] : (item.prediction && item.prediction[k] != null ? item.prediction[k] : null); };
        var getFc = function(item, k){ return fcStationScale(item, k); }; // v2.14.37: il bias si impara nella scala della stazione, non sul valore col fattore Livornometeo
        if (getAct(item,'actual_1h') !== null && getFc(item,'forecast_h1') !== null) bfErrors.h1.push(getAct(item,'actual_1h') - getFc(item,'forecast_h1'));
        if (getAct(item,'actual_3h') !== null && getFc(item,'forecast_h3') !== null) bfErrors.h3.push(getAct(item,'actual_3h') - getFc(item,'forecast_h3'));
        if (getAct(item,'actual_6h') !== null && getFc(item,'forecast_h6') !== null) bfErrors.h6.push(getAct(item,'actual_6h') - getFc(item,'forecast_h6'));
        if (getAct(item,'actual_9h') !== null && getFc(item,'forecast_h9') !== null) bfErrors.h9.push(getAct(item,'actual_9h') - getFc(item,'forecast_h9'));
        if (getAct(item,'actual_12h') !== null && getFc(item,'forecast_h12') !== null) bfErrors.h12.push(getAct(item,'actual_12h') - getFc(item,'forecast_h12'));
      });
      var bfBias = {};
      ['h1','h3','h6','h9','h12'].forEach(function(h) {
        var errs = bfErrors[h];
        if (errs.length < 3) { bfBias[h] = {n:errs.length, mean:null, mae:null, std:null}; return; }
        // bias medio con segno: positivo = sottostima, negativo = sovrastima
        var mean = errs.reduce(function(a,b){return a+b;},0) / errs.length;
        // MAE: media degli errori assoluti - misura l'entita' reale dell'errore
        var mae = errs.map(function(e){return Math.abs(e);}).reduce(function(a,b){return a+b;},0) / errs.length;
        var std = Math.sqrt(errs.map(function(e){return (e-mean)*(e-mean);}).reduce(function(a,b){return a+b;},0) / errs.length);
        bfBias[h] = {n:errs.length, mean:Math.round(mean*10)/10, mae:Math.round(mae*10)/10, std:Math.round(std*10)/10};
      });
      await kvSet('predict_bias:' + bfZk2, {zone:bfZk2, bias:bfBias, ts:new Date().toISOString()}, 2592000, kvUrl, kvToken);
    } catch(e) {}
  }
  return res.status(200).json({ok:true, zones_processed:bfZones.length, results:bfResults});
}

if (action === 'predict_history') {
  if (!zoneKey || !ZONES[zoneKey]) {
    return res.status(404).json({ error: 'Zona non trovata' });
  }
  try {
    // Legge dalla lista unificata predict_history:zona (1 GET invece di 672)
    var phRaw = await kvGet('predict_history:' + zoneKey, kvUrl, kvToken) || [];
    var predictions4 = Array.isArray(phRaw) ? phRaw : [];

    // fix 2026-07-04: rimossa la migrazione automatica dai vecchi 'predict:zona:*'
    // -- serviva solo per il passaggio iniziale alla lista unificata predict_history,
    // ma resuscitava silenziosamente lo storico vecchio ogni volta che la lista
    // veniva svuotata intenzionalmente (es. reset_history_all dopo il fix dei bug
    // di segno). Da oggi una lista vuota resta vuota finche' non si accumulano
    // nuove previsioni reali.

    predictions4.sort(function(a,b) { return new Date(b.generated_at) - new Date(a.generated_at); });

    // fix 2026-07-04: prima restituiva solo le ultime 10 (con lookup live su Redis
    // per gli actual mancanti). Con backfill_actuals che ormai scrive gli actual
    // direttamente su ogni item della lista, non serve piu' limitare — restituiamo
    // tutto lo storico (o il limite richiesto via ?limit=), usando gli actual gia'
    // salvati. Il lookup live via Redis resta solo come fallback per le poche
    // previsioni piu' recenti che il prossimo backfill non ha ancora processato.
    var phLimit = Math.min(parseInt(req.query.limit) || 500, 500);
    var allItems = predictions4.slice(0, phLimit);
    var LIVE_LOOKUP_MAX = 10; // solo le piu' recenti, se prive di actual, fanno lookup live

    var actualPromises = allItems.map(function(p, i) {
      var hasEmbedded = p.actual_3h !== undefined || p.actual_6h !== undefined || p.actual_12h !== undefined;
      if (hasEmbedded) {
        return Promise.resolve([
          p.actual_3h !== null && p.actual_3h !== undefined ? {wind_speed: p.actual_3h, wind_dir: p.actual_3h_dir} : null,
          p.actual_6h !== null && p.actual_6h !== undefined ? {wind_speed: p.actual_6h, wind_dir: p.actual_6h_dir} : null,
          p.actual_12h !== null && p.actual_12h !== undefined ? {wind_speed: p.actual_12h, wind_dir: p.actual_12h_dir} : null
        ]);
      }
      if (i >= LIVE_LOOKUP_MAX) {
        // Fuori dalla finestra di lookup live: nessun actual embedded, il prossimo
        // backfill lo riempira'. Evita di bombardare Redis su tutto lo storico.
        return Promise.resolve([null, null, null]);
      }
      var genTime = new Date(p.generated_at);
      return (async function(zone, gen) {
        var results = [null, null, null];
        var zObjV = ZONES[zone];
        if (zObjV && zObjV.bias_station) {
          var bsSamplesV = await kvGet('bias_samples:' + zObjV.bias_station, kvUrl, kvToken) || [];
          var cfrV = bsSamplesV.filter(function(b){ return b.station && b.station.wind_kt !== null; });
          [3,6,12].forEach(function(hh, idx) {
            var target = new Date(gen.getTime() + hh * 3600000);
            var best = null, bestDiff = 25 * 60 * 1000;
            cfrV.forEach(function(b) {
              var diff = Math.abs(new Date(b.ts) - target);
              if (diff < bestDiff) { bestDiff = diff; best = b; }
            });
            if (best) results[idx] = { wind_speed: best.station.wind_kt, wind_dir: best.station.direction };
          });
          return results;
        }
        var snapResults = await Promise.all([3,6,12].map(function(hh) {
          var t = new Date(gen.getTime() + hh * 3600000);
          var m = t.getMinutes() < 30 ? '00' : '30';
          // fix 2026-07-11 (audit A4): chiavi snap: in UTC, non Roma
          var tr = t.toISOString().slice(0, 13);
          return kvGet('snap:' + zone + ':' + tr + '-' + m, kvUrl, kvToken);
        }));
        return snapResults.map(function(s){ return s ? {wind_speed: s.wind_speed, wind_dir: s.wind_dir} : null; });
      })(zoneKey, genTime);
    });
    var actuals = await Promise.all(actualPromises);

    var withActual = allItems.map(function(p, i) {
      var res = actuals[i] || [null, null, null];
      var snap3 = res[0], snap6 = res[1], snap12 = res[2];
      return {
        prediction: p,
        actual_3h: snap3 ? snap3.wind_speed : null,
        actual_3h_dir: snap3 ? snap3.wind_dir : null,
        actual_6h: snap6 ? snap6.wind_speed : null,
        actual_6h_dir: snap6 ? snap6.wind_dir : null,
        actual_12h: snap12 ? snap12.wind_speed : null,
        actual_12h_dir: snap12 ? snap12.wind_dir : null
      };
    });

    return res.status(200).json({
      zone: zoneKey,
      name: ZONES[zoneKey].name,
      total: predictions4.length,
      predictions: withActual
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

  // /api/engine?action=backfill&zone=xxx&days=30&secret=xxx
  if (action === 'backfill') {
    var bSecret = req.query.secret || '';
    var expectedSecret = process.env.CRON_SECRET || '';
    if (!expectedSecret || !safeEq(bSecret, expectedSecret)) { // v2.14.76: senza CRON_SECRET configurato si chiude
      return res.status(401).json({ error: 'Unauthorized' });
    }
    if (!zoneKey || !ZONES[zoneKey]) {
      return res.status(404).json({ error: 'Zona non trovata' });
    }
    try {
      var days = Math.min(parseInt(req.query.days) || 7, 30);
      var zone = ZONES[zoneKey];
      // fix 2026-07-11 (audit A4): timezone=UTC (era Europe/Rome). Le chiavi
      // snap: seguono la convenzione UTC di saveZoneSnapshot; con hh.time in
      // ora Roma questo writer creava chiavi sfasate di +1/+2h rispetto a
      // tutti gli altri scrittori/lettori, e anche il campo ts era sbagliato
      // (new Date("...T09:00") interpretata come UTC sul server Vercel).
      var atmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + zone.lat + '&longitude=' + zone.lon +
        '&hourly=temperature_2m,relativehumidity_2m,surface_pressure,windspeed_10m,winddirection_10m,windgusts_10m' +
        '&wind_speed_unit=kn&timezone=UTC&forecast_days=1&past_days=' + days + '&models=best_match';
      var waveUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + zone.lat + '&longitude=' + zone.lon +
        '&hourly=wave_height,wave_period,wave_direction,swell_wave_height,swell_wave_period,swell_wave_direction' +
        '&length_unit=metric&timezone=UTC&forecast_days=1&past_days=' + days;
      var res2 = await Promise.all([fetch(atmUrl), fetch(waveUrl)]);
      var atmData = await res2[0].json();
      if (!atmData.hourly) return res.status(500).json({ error: 'OM error' });
      if (res2[1].ok) {
        var waveData = await res2[1].json();
        if (waveData.hourly) {
          var wh2 = waveData.hourly;
          atmData.hourly.wave_height = wh2.wave_height;
          atmData.hourly.wave_period = wh2.wave_period;
          atmData.hourly.swell_wave_height = wh2.swell_wave_height;
          atmData.hourly.swell_wave_direction = wh2.swell_wave_direction;
        }
      }
      var hh = atmData.hourly;
      var written = 0;
      var nowBf = new Date();
      var writePromises = [];
      for (var ti2 = 0; ti2 < hh.time.length; ti2++) {
        var slotTime = new Date(hh.time[ti2]);
        if (slotTime >= nowBf) continue;
        (function(i2) {
          var snap2 = {
            ts: new Date(hh.time[i2]).toISOString(),
            wind_dir: sn(hh.winddirection_10m[i2]),
            wind_speed: sn(hh.windspeed_10m[i2]),
            wind_speed_om: sn(hh.windspeed_10m[i2]),
            wind_dir_om: sn(hh.winddirection_10m[i2]),
            pressure: sn(hh.surface_pressure[i2], 1013),
            wave_height: sn(hh.wave_height && hh.wave_height[i2]),
            swell_height: sn(hh.swell_wave_height && hh.swell_wave_height[i2]),
            temp_air: sn(hh.temperature_2m[i2], 15),
            humidity: sn(hh.relativehumidity_2m[i2], 70),
            wind_speed_obs: null,
            wind_dir_obs: null,
            obs_source: 'backfill_om'
          };
          var keyBf = 'snap:' + zoneKey + ':' + hh.time[i2].slice(0, 13) + '-00';
          writePromises.push(kvSet(keyBf, snap2, 2592000, kvUrl, kvToken));
          written++;
        })(ti2);
      }
      await Promise.all(writePromises);
      return res.status(200).json({ ok: true, zone: zoneKey, days: days, written: written });
    } catch(e) {
      return res.status(500).json({ error: errOut(e, req) });
    }
  }

if (action === 'meteo') {
  // Proxy fetch dati meteo completi per il tab Meteo - evita 429 dall'IP del browser
  // Parametri: lat, lon
  var mlat = req.query.lat ? parseFloat(req.query.lat) : null;
  var mlon = req.query.lon ? parseFloat(req.query.lon) : null;
  if (!mlat || !mlon) {
    return res.status(400).json({ error: 'lat e lon richiesti' });
  }
  try {
    var atmUrl  = 'https://api.open-meteo.com/v1/forecast?latitude=' + mlat + '&longitude=' + mlon +
      '&hourly=temperature_2m,relativehumidity_2m,visibility,cloudcover,precipitation_probability,' +
      'windspeed_10m,winddirection_10m,windgusts_10m,surface_pressure' +
      '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2&models=best_match';
    var iconUrl  = 'https://api.open-meteo.com/v1/forecast?latitude=' + mlat + '&longitude=' + mlon +
      '&hourly=windspeed_10m,winddirection_10m,windgusts_10m' +
      '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2&models=icon_seamless';
    var ifsUrl   = 'https://api.open-meteo.com/v1/ecmwf?latitude=' + mlat + '&longitude=' + mlon +
      '&hourly=windspeed_10m,winddirection_10m,windgusts_10m' +
      '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2';
    var marineUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + mlat + '&longitude=' + mlon +
      '&hourly=wave_height,wave_period,wave_direction,swell_wave_height,swell_wave_period,swell_wave_direction,sea_surface_temperature' +
      '&length_unit=metric&timezone=Europe/Rome&forecast_days=2';
    var [atmRes, iconRes, ifsRes, marineRes] = await Promise.all([
      fetch(atmUrl), fetch(iconUrl), fetch(ifsUrl), fetch(marineUrl)
    ]);
    var atmData    = atmRes.ok    ? await atmRes.json()    : null;
    var iconData   = iconRes.ok   ? await iconRes.json()   : null;
    var ifsData    = ifsRes.ok    ? await ifsRes.json()    : null;
    var marineData = marineRes.ok ? await marineRes.json() : null;
    if (!atmData || atmData.error) {
      return res.status(502).json({ error: atmData ? atmData.reason : 'OM error' });
    }
    return res.status(200).json({
      atm:    atmData,
      icon:   iconData,
      ifs:    ifsData,
      marine: marineData
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}


if (action === 'grid') {
  // Fetch vento griglia per la mappa - proxy verso Open-Meteo per evitare 429 dal browser
  // Parametri: lats=lat1,lat2,...  lons=lon1,lon2,...
  var glats = req.query.lats ? req.query.lats.split(',').map(Number) : [];
  var glons = req.query.lons ? req.query.lons.split(',').map(Number) : [];
  if (glats.length === 0 || glats.length !== glons.length) {
    return res.status(400).json({ error: 'lats e lons richiesti e devono avere stessa lunghezza' });
  }
  try {
    var latStr = glats.join(',');
    var lonStr = glons.join(',');
    // fix 2026-07-31: forecast_days alzato da 1 a 2 -- con 1 solo giorno l'array
    // orario copre solo la giornata corrente (mezzanotte-mezzanotte); una chiamata
    // nel tardo pomeriggio poteva far uscire l'indice +12h fuori dai limiti
    // dell'array. Necessario per esporre il campo "forecast" (previsioni.html).
    var gridUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + latStr +
      '&longitude=' + lonStr +
      '&hourly=windspeed_10m,winddirection_10m,windgusts_10m' +
      '&wind_speed_unit=kn&timezone=Europe/Rome&forecast_days=2';
    var gridRes = await fetch(gridUrl);
    if (!gridRes.ok) {
      return res.status(gridRes.status).json({ error: 'Open-Meteo error: ' + gridRes.status });
    }
    var gridData = await gridRes.json();
    var items = Array.isArray(gridData) ? gridData : [gridData];
    // Trova indice ora corrente Europe/Rome
    var nowRome2 = getNowRome();
    // fix 2026-07-31: espone anche gli orizzonti futuri (+1/+3/+6/+9/+12h), gia'
    // presenti nell'array orario scaricato da Open-Meteo ma finora scartati.
    // Campo additivo "forecast" -- i campi esistenti (speed/dir/gust/time a
    // livello punto) restano identici, nessun consumatore esistente (mappa.html)
    // si accorge del cambiamento. Usato da previsioni.html.
    var gridPoints = items.map(function(d, idx) {
      if (!d.hourly) return null;
      var h = d.hourly;
      var tidx = h.time ? h.time.findIndex(function(t){ return t === nowRome2; }) : 0;
      if (tidx < 0) tidx = 0;
      var pickAt = function(offset) {
        var i = tidx + offset;
        var maxLen = h.windspeed_10m ? h.windspeed_10m.length : 0;
        if (i >= maxLen) return null;
        var spd = h.windspeed_10m ? h.windspeed_10m[i] : null;
        var dir = h.winddirection_10m ? h.winddirection_10m[i] : null;
        var gst = h.windgusts_10m ? h.windgusts_10m[i] : null;
        if (spd === null && dir === null) return null;
        return { speed: spd, dir: dir, gust: gst, time: h.time[i] ? h.time[i].slice(11,16) : null };
      };
      var forecastAll = {};
      // fix 2026-07-31 v2.14.12: prima solo 5 ore discrete (h1/h3/h6/h9/h12), ora
      // tutte le 12 -- previsioni.html ha bottoni ora per ora (14,15,16...), non
      // solo sui 5 orizzonti che ha la previsione AI. Dato gia' scaricato, solo
      // esposto per intero invece che a "salti".
      for (var _fh = 1; _fh <= 12; _fh++) { forecastAll['h' + _fh] = pickAt(_fh); }
      return {
        lat: glats[idx],
        lon: glons[idx],
        speed: h.windspeed_10m    ? h.windspeed_10m[tidx]    : null,
        dir:   h.winddirection_10m ? h.winddirection_10m[tidx] : null,
        gust:  h.windgusts_10m   ? h.windgusts_10m[tidx]   : null,
        time:  nowRome2.slice(11, 16),
        forecast: forecastAll
      };
    }).filter(function(p){ return p !== null; });
    return res.status(200).json({ points: gridPoints, ts: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=scrape_stations - campiona stazioni MeteoNetwork e confronta con OM
// Stazioni attive: livorno (tsc265), canale_piombino (tsc228)
// Capraia tsc578: no licenza  -  Elba tsc621, Viareggio tsc431: rate limit
if (action === 'scrape_stations') {
  try {
    var bsSecret = req.query.secret || '';
    var bsAdminKey = req.query.k || '';
    var bsCronSecret = process.env.CRON_SECRET || '';
    var bsAdminOk = kOk(bsAdminKey);
    if (!bsAdminOk && (!bsCronSecret || bsSecret !== bsCronSecret)) return res.status(401).json({ error: 'Unauthorized' });
    var bsToken = process.env.METEONETWORK_TOKEN || '';
    var bsStations = [
      { id: 'livorno',         name: 'Quercianella (MNW)',  mnwKey: 'livorno',         lat: 43.465, lon: 10.347 },
      { id: 'canale_piombino', name: 'Piombino',            mnwKey: 'canale_piombino', lat: 42.920, lon: 10.530 },
      { id: 'elba_nord',       name: 'Elba Nord',           mnwKey: 'elba_nord',       lat: 42.850, lon: 10.320 },
      { id: 'viareggio',       name: 'Viareggio',           mnwKey: 'viareggio',       lat: 43.870, lon: 10.230 }
    ];
    // Elba Nord tsc621, Viareggio tsc508: api_error (no licenza MNW al momento)
    // Filtro opzionale: ?station=livorno chiama solo quella stazione
    var bsFilter = req.query.station || null;
    if (bsFilter) bsStations = bsStations.filter(function(s){ return s.id === bsFilter; });
    var bsTs = new Date().toISOString();
    var bsResults = [];
    for (var bsI = 0; bsI < bsStations.length; bsI++) {
      var bsSt = bsStations[bsI];
      try {
        var bsMnwRaw = await fetchMeteoNetwork(bsSt.mnwKey, bsToken);
        var bsMnwErr = (bsMnwRaw && bsMnwRaw._error) ? bsMnwRaw._error : null;
        var bsMnw = (bsMnwRaw && !bsMnwRaw._error) ? bsMnwRaw : null;
        var bsOmUrl = 'https://api.open-meteo.com/v1/forecast'
          + '?latitude=' + bsSt.lat + '&longitude=' + bsSt.lon
          + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure'
          + '&wind_speed_unit=kn';
        var bsOmJson = await fetch(bsOmUrl).then(function(r){ return r.json(); });
        var bsOm = {
          wind_kt:     bsOmJson.current ? Math.round(bsOmJson.current.wind_speed_10m  * 10) / 10 : null,
          gust_kt:     bsOmJson.current ? Math.round(bsOmJson.current.wind_gusts_10m  * 10) / 10 : null,
          direction:   bsOmJson.current ? bsOmJson.current.wind_direction_10m : null,
          pressure_mb: bsOmJson.current ? Math.round(bsOmJson.current.surface_pressure * 10) / 10 : null
        };
        // AROME (via Open-Meteo /v1/meteofrance), per confronto MAE vs OM (v2 - 16 giugno)
        var bsAromeUrl = 'https://api.open-meteo.com/v1/meteofrance'
          + '?latitude=' + bsSt.lat + '&longitude=' + bsSt.lon
          + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&models=arome_france&forecast_days=1';
        var bsArome = { wind_kt: null, gust_kt: null, direction: null };
        try {
          var bsAromeJson = await fetch(bsAromeUrl).then(function(r){ return r.json(); });
          if (bsAromeJson && bsAromeJson.hourly && Array.isArray(bsAromeJson.hourly.time)) {
            var bsNowMs = Date.now();
            var bsBestIdx = -1, bsBestDiff = Infinity;
            for (var bsJ = 0; bsJ < bsAromeJson.hourly.time.length; bsJ++) {
              var bsDiff = Math.abs(new Date(bsAromeJson.hourly.time[bsJ] + 'Z').getTime() - bsNowMs);
              if (bsDiff < bsBestDiff) { bsBestDiff = bsDiff; bsBestIdx = bsJ; }
            }
            if (bsBestIdx !== -1) {
              var bsW = bsAromeJson.hourly.wind_speed_10m ? bsAromeJson.hourly.wind_speed_10m[bsBestIdx] : null;
              var bsG = bsAromeJson.hourly.wind_gusts_10m ? bsAromeJson.hourly.wind_gusts_10m[bsBestIdx] : null;
              var bsD = bsAromeJson.hourly.wind_direction_10m ? bsAromeJson.hourly.wind_direction_10m[bsBestIdx] : null;
              bsArome = {
                wind_kt: (bsW !== null && bsW !== undefined) ? Math.round(bsW * 10) / 10 : null,
                gust_kt: (bsG !== null && bsG !== undefined) ? Math.round(bsG * 10) / 10 : null,
                direction: (bsD !== null && bsD !== undefined) ? Math.round(bsD) : null
              };
            }
          }
        } catch(bsAromeE) {}
        var bsStation = bsMnw ? {
          wind_kt:     bsMnw.wind_speed_mnw,
          direction:   bsMnw.wind_dir_mnw,
          gust_kt:     bsMnw.wind_gust_mnw,
          pressure_mb: bsMnw.pressure_mnw,
          ts_station:  bsMnw.ts_mnw,
          source:      'meteonetwork'
        } : null;
        var bsSample = {
          ts: bsTs,
          station: bsStation,
          om: bsOm,
          arome: bsArome,
          delta: bsStation ? {
            wind_kt: (bsStation.wind_kt != null && bsOm.wind_kt != null)
              ? Math.round((bsStation.wind_kt - bsOm.wind_kt) * 10) / 10 : null,
            gust_kt: (bsStation.gust_kt != null && bsOm.gust_kt != null)
              ? Math.round((bsStation.gust_kt - bsOm.gust_kt) * 10) / 10 : null
          } : null,
          delta_arome: bsStation ? {
            wind_kt: (bsStation.wind_kt != null && bsArome.wind_kt != null)
              ? Math.round((bsStation.wind_kt - bsArome.wind_kt) * 10) / 10 : null,
            gust_kt: (bsStation.gust_kt != null && bsArome.gust_kt != null)
              ? Math.round((bsStation.gust_kt - bsArome.gust_kt) * 10) / 10 : null
          } : null
        };
        var bsKey = 'bias_samples:' + bsSt.id;
        var bsExisting = await kvGetList(bsKey, kvUrl, kvToken);
        var bsList = Array.isArray(bsExisting) ? bsExisting : [];
        bsList.unshift(bsSample);
        if (bsList.length > 100) bsList.length = 100;
        await kvSet(bsKey, bsList, 31536000, kvUrl, kvToken);
        // fix 2026-08-09: archivio persistente in parallelo, tetto molto piu' alto
        // (3000 invece di 100 -- ~62 giorni a 48 campioni/giorno) -- bias_samples
        // e' una finestra fissa che scorre, non si accumula mai oltre ~2 giorni;
        // senza questo, un cambio di regime di vento che rientra nella calma dopo
        // pochi giorni non resta mai visibile tutto insieme. Nessun campo nuovo,
        // stesso bsSample gia' calcolato sopra -- solo una seconda scrittura.
        // fix 2026-08-12: rallentato a ~1/ora -- vedi nota estesa in scrape_cfr
        // (quota comandi Redis piano gratuito esaurita, contributo di questa
        // scrittura raddoppiata su ogni ciclo).
        try {
          var baKey = 'bias_archive:' + bsSt.id;
          var baExisting = await kvGetList(baKey, kvUrl, kvToken);
          var baList = Array.isArray(baExisting) ? baExisting : [];
          var baTooRecent = baList.length > 0 && baList[0] && baList[0].ts &&
            (Date.now() - new Date(baList[0].ts).getTime()) < 50 * 60000;
          if (!baTooRecent) {
            baList.unshift(bsSample);
            if (baList.length > 3000) baList.length = 3000;
            await kvSet(baKey, baList, 31536000, kvUrl, kvToken);
          }
        } catch(baErr) {}
        bsResults.push({ id: bsSt.id, name: bsSt.name, ok: !!bsStation, mnw_error: bsMnwErr || undefined, sample: bsSample });
      } catch(bsE) {
        bsResults.push({ id: bsSt.id, name: bsSt.name, ok: false, error: bsE.message });
      }
    }
    var bsStats = await biasComputeStations(kvUrl, kvToken);
    // Filtra stats solo alle stazioni effettivamente campionate
    var bsStatsFilt = {};
    bsResults.forEach(function(r){ if (bsStats[r.id] !== undefined) bsStatsFilt[r.id] = bsStats[r.id]; });
    return res.status(200).json({ ts: bsTs, results: bsResults, stats: bsStatsFilt });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=snap_debug&zone=bocca_arno&k=<NAUTILUS_KEY> -- verifica chiavi snap in Redis
if (action === 'snap_debug') {
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  var sdZone = req.query.zone || 'bocca_arno';
  try {
    var sdNow = new Date();
    var sdResults = [];
    for (var sdI = 0; sdI < 12; sdI++) {
      var sdD = new Date(sdNow.getTime() - sdI * 1800000);
      var sdMins = sdD.getMinutes() < 30 ? '00' : '30';
      var sdKey = 'snap:' + sdZone + ':' + sdD.toISOString().slice(0,13) + '-' + sdMins;
      var sdVal = await kvGet(sdKey, kvUrl, kvToken);
      sdResults.push({ key: sdKey, found: sdVal !== null, wind_speed: sdVal ? sdVal.wind_speed : null, obs_source: sdVal ? (sdVal.obs_source || 'om') : null });
    }
    return res.status(200).json({ zone: sdZone, slots: sdResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

// /api/engine?action=bias_history&station=livorno&limit=20
if (action === 'bias_history') {
  try {
    var bhStation = req.query.station || 'livorno';
    var bhLimit = Math.min(parseInt(req.query.limit || '20'), 300);
    var bhKey = 'bias_samples:' + bhStation;
    var bhList = await kvGet(bhKey, kvUrl, kvToken);
    var bhSamples = Array.isArray(bhList) ? bhList.slice(0, bhLimit) : [];
    return res.status(200).json({ station: bhStation, samples: bhSamples });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=archive_check&station=X&zone=Y -- sola lettura, nessuna
// scrittura. Aggiunta 2026-08-09 per verificare che bias_archive/predict_archive
// (introdotti in v2.14.13) stiano davvero accumulando oltre la vecchia finestra
// fissa (bias_samples tetto 100, predict_history tetto 30) -- non c'era prima
// nessun modo di leggerli da URL, solo la scrittura era stata fatta. Mostra
// finestra fissa e archivio fianco a fianco, stessa chiave, per confronto diretto.
if (action === 'archive_check') {
  try {
    var acStation = req.query.station || null;
    var acZone = req.query.zone || null;
    if (!acStation && !acZone) return res.status(400).json({ error: 'serve almeno uno tra station e zone' });
    var acResult = {};
    if (acStation) {
      var acBs = await kvGet('bias_samples:' + acStation, kvUrl, kvToken) || [];
      var acBa = await kvGet('bias_archive:' + acStation, kvUrl, kvToken) || [];
      acBs = Array.isArray(acBs) ? acBs : [];
      acBa = Array.isArray(acBa) ? acBa : [];
      acResult.station = acStation;
      acResult.bias_samples = { length: acBs.length, newest_ts: acBs[0] ? acBs[0].ts : null, oldest_ts: acBs[acBs.length-1] ? acBs[acBs.length-1].ts : null };
      acResult.bias_archive  = { length: acBa.length, newest_ts: acBa[0] ? acBa[0].ts : null, oldest_ts: acBa[acBa.length-1] ? acBa[acBa.length-1].ts : null };
    }
    if (acZone) {
      var acPh = await kvGet('predict_history:' + acZone, kvUrl, kvToken) || [];
      var acPa = await kvGet('predict_archive:' + acZone, kvUrl, kvToken) || [];
      acPh = Array.isArray(acPh) ? acPh : [];
      acPa = Array.isArray(acPa) ? acPa : [];
      acResult.zone = acZone;
      acResult.predict_history = { length: acPh.length, newest_gen: acPh[0] ? acPh[0].generated_at : null, oldest_gen: acPh[acPh.length-1] ? acPh[acPh.length-1].generated_at : null };
      acResult.predict_archive = { length: acPa.length, newest_gen: acPa[0] ? acPa[0].generated_at : null, oldest_gen: acPa[acPa.length-1] ? acPa[acPa.length-1].generated_at : null };
    }
    return res.status(200).json(acResult);
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=history_check_get -- sola lettura. Legge l'ultimo esito
// del controllo di consistenza scritto da getWindHistory per ogni zona
// (2026-08-12, insieme all'ottimizzazione kvMGet). Una chiamata batch sola
// (kvMGet), non una per zona.
if (action === 'history_check_get') {
  try {
    var hcgZones = Object.keys(ZONES).filter(function(k){ return ZONES[k].enabled !== false; });
    var hcgKeys = hcgZones.map(function(zk){ return 'history_check:' + zk; });
    var hcgValues = await kvMGet(hcgKeys, kvUrl, kvToken);
    var hcgResults = hcgZones.map(function(zk, idx){
      var v = hcgValues[idx];
      if (!v) return { zone: zk, name: ZONES[zk].name, checked: false };
      return {
        zone: zk, name: ZONES[zk].name, checked: true,
        hours_requested: v.hours_requested, slots_expected: v.slots_expected,
        slots_found: v.slots_found, ratio: v.ratio, ok: v.ok, checked_at: v.checked_at
      };
    });
    return res.status(200).json({ results: hcgResults, generated_at: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=bias_reset&station=livorno - svuota campioni stazione (richiede secret)
if (action === 'bias_reset') {
  try {
    var brSecret = req.query.secret || '';
    var cronSecret = process.env.CRON_SECRET || '';
    var brK = req.query.k || '';
    if (!kOk(brK) && (!cronSecret || brSecret !== cronSecret)) return res.status(401).json({ error: 'Unauthorized' });
    var brStation = req.query.station || 'livorno';
    await kvSet('bias_samples:' + brStation, [], 31536000, kvUrl, kvToken);
    await kvSet('bias_stats:' + brStation, null, 1, kvUrl, kvToken);
    return res.status(200).json({ ok: true, station: brStation, message: 'Campioni azzerati' });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// /api/engine?action=bias_stats - mostra statistiche calcolate per tutte le stazioni
if (action === 'compute_bias') {
  if (!requireSecret(req)) return res.status(401).json({ error: 'Unauthorized' });
  try {
    var cbResults = await biasComputeStations(kvUrl, kvToken);
    return res.status(200).json({ ok: true, results: cbResults });
  } catch(e) { return res.status(500).json({ error: errOut(e, req) }); }
}

if (action === 'bias_stats') {
  try {
    var btsLiv = await kvGet('bias_stats:livorno', kvUrl, kvToken);
    var btsPio = await kvGet('bias_stats:canale_piombino', kvUrl, kvToken);
    return res.status(200).json({
      livorno:         btsLiv  || null,
      canale_piombino: btsPio  || null
    });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=mae_compare -- confronto MAE OM vs AROME per tutte le stazioni con bias_samples
// action=bias_matrix -- bias storico stratificato per stazione × fascia velocità × settore × slot orario
// Usato da OI in mappa.html per correggere la griglia con bias storici invece del singolo campione istantaneo
// action=compute_scores -- calcola e salva score affidabilità OM vs AROME per ogni stazione
// Chiamato da cron orario. Salva in model_score:<stazione> senza influenzare OI (accumulo dati puro).
// action=score_get -- legge model_score per una stazione o tutte
if (action === 'score_get') {
  try {
    var sgFull    = req.query.full === '1';
    var sgStation = req.query.station || null;
    if (sgStation) {
      var sgScore = await kvGet('model_score:' + sgStation, kvUrl, kvToken);
      return res.status(200).json({ station: sgStation, score: sgScore || null });
    }
    var sgStations = [
      'livorno','canale_piombino','viareggio','capraia_w','portoferraio','alberese','luri',
      'barcaggio','gorgona_cfr','capraia_cfr','giglio_porto','giglio_castello','montecristo',
      'portoferraio_cfr','orbetello','svincenzo_porto','casotto_pescatori','venturina',
      'forte_dei_marmi','lido_camaiore','bocca_arno_cfr','follonica','capalbio'
    ];
    var sgResults = {};
    for (var sgi = 0; sgi < sgStations.length; sgi++) {
      var sgId = sgStations[sgi];
      var sgVal = await kvGet('model_score:' + sgId, kvUrl, kvToken);
      if (sgVal) {
        sgResults[sgId] = {
          computed_at: sgVal.computed_at,
          n_total: sgVal.n_total,
          global_best: sgVal.global ? sgVal.global.best : null,
          global_mae_om: sgVal.global ? sgVal.global.mae_om : null,
          global_mae_arome: sgVal.global ? sgVal.global.mae_arome : null,
          current_best: sgVal.current_best,
          current_conditions: sgVal.current_conditions,
          current_n: sgVal.current_n
        };
        // Includi matrice completa se richiesto con full=1
        if (sgFull) sgResults[sgId].matrix = sgVal.matrix || null;
      }
    }
    return res.status(200).json({ scores: sgResults, generated_at: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'compute_scores') {
  try {
    var csSecret = req.query.secret || req.query.k || '';
    var csCronSecret = process.env.CRON_SECRET || null;
    if (!kOk(csSecret) && (!csCronSecret || csSecret !== csCronSecret)) return res.status(401).json({ error: 'Unauthorized' });

    var csStations = [
      'livorno','canale_piombino','viareggio','capraia_w','portoferraio','alberese','luri',
      'barcaggio','bonifacio_pertusato','vada',
      'gorgona_cfr','capraia_cfr','giglio_porto','giglio_castello','montecristo','portoferraio_cfr',
      'orbetello','svincenzo_porto','casotto_pescatori','venturina','forte_dei_marmi','lido_camaiore',
      'bocca_arno_cfr','follonica','capalbio'
    ];

    var csSpeeds  = [
      { key:'low',  min:0,  max:8   },
      { key:'mid',  min:8,  max:15  },
      { key:'high', min:15, max:999 }
    ];
    var csSectors = [
      { key:'N', min:315, max:360, min2:0,   max2:45  },
      { key:'E', min:45,  max:135, min2:null           },
      { key:'S', min:135, max:225, min2:null           },
      { key:'W', min:225, max:315, min2:null           }
    ];

    function csInSector(dir, sec) {
      if (dir === null || dir === undefined) return false;
      if (sec.min2 !== null) return (dir >= sec.min && dir <= 360) || (dir >= 0 && dir <= sec.max2);
      return dir >= sec.min && dir < sec.max;
    }

    function csSlot(ts) {
      var h = romeHourOf(ts); // v2.14.79 (punto 28): era UTC+2 fisso, sbagliato in ora solare
      return h >= 6 && h < 14 ? 'morning' : 'afternoon';
    }

    var csResults = {};
    var csNow = new Date().toISOString();

    for (var csi = 0; csi < csStations.length; csi++) {
      var csId = csStations[csi];
      try {
        var csSamples = await kvGet('bias_samples:' + csId, kvUrl, kvToken);
        if (!Array.isArray(csSamples) || csSamples.length === 0) continue;

        // Campioni validi con entrambi i delta
        var csValid = csSamples.filter(function(s) {
          return s.delta && s.delta.wind_kt !== null &&
                 s.om && s.om.wind_kt !== null && s.om.direction !== null;
        });
        if (csValid.length === 0) continue;

        // Score globale: MAE OM e AROME su tutti i campioni
        var csOmAll  = csValid.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
        var csArAll  = csValid.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
        var csMaeOmGlobal = csOmAll.length > 0
          ? csOmAll.reduce(function(a,s){ return a + Math.abs(s.delta.wind_kt); }, 0) / csOmAll.length : null;
        var csMaeArGlobal = csArAll.length > 0
          ? csArAll.reduce(function(a,s){ return a + Math.abs(s.delta_arome.wind_kt); }, 0) / csArAll.length : null;

        // Score contestuale: matrice fascia × settore × slot
        var csMatrix = {};
        csSpeeds.forEach(function(spd) {
          csSectors.forEach(function(sec) {
            ['morning','afternoon'].forEach(function(slot) {
              var key = spd.key + '_' + sec.key + '_' + slot;
              var filtered = csValid.filter(function(s) {
                return s.om.wind_kt >= spd.min && s.om.wind_kt < spd.max &&
                       csInSector(s.om.direction, sec) &&
                       csSlot(s.ts) === slot;
              });
              if (filtered.length === 0) { csMatrix[key] = null; return; }
              var omVals = filtered.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
              var arVals = filtered.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
              var maeOm = omVals.length > 0 ? omVals.reduce(function(a,s){ return a + Math.abs(s.delta.wind_kt); }, 0) / omVals.length : null;
              var maeAr = arVals.length > 0 ? arVals.reduce(function(a,s){ return a + Math.abs(s.delta_arome.wind_kt); }, 0) / arVals.length : null;
              var best = null;
              if (maeOm !== null && maeAr !== null) best = maeAr < maeOm ? 'arome' : 'om';
              else if (maeOm !== null) best = 'om';
              else if (maeAr !== null) best = 'arome';
              var advantage = null;
              if (maeOm !== null && maeAr !== null && (maeOm + maeAr) > 0) {
                advantage = Math.round(Math.abs(maeOm - maeAr) / (maeOm + maeAr) * 100) / 100;
              }
              csMatrix[key] = { n: filtered.length, mae_om: maeOm !== null ? Math.round(maeOm*100)/100 : null, mae_arome: maeAr !== null ? Math.round(maeAr*100)/100 : null, best: best, advantage: advantage };
            });
          });
        });

        // Matrice parallela classificata per condizioni STAZIONE REALE (invece di OM)
        var csMatrixSt = {};
        csSpeeds.forEach(function(spd) {
          csSectors.forEach(function(sec) {
            ['morning','afternoon'].forEach(function(slot) {
              var key = spd.key + '_' + sec.key + '_' + slot;
              // Filtra per condizioni STAZIONE (wind_kt e direction della stazione reale)
              var filtered = csValid.filter(function(s) {
                if (!s.station || s.station.wind_kt === null || s.station.direction === null) return false;
                return s.station.wind_kt >= spd.min && s.station.wind_kt < spd.max &&
                       csInSector(s.station.direction, sec) &&
                       csSlot(s.ts) === slot;
              });
              if (filtered.length === 0) { csMatrixSt[key] = null; return; }
              var omVals = filtered.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
              var arVals = filtered.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
              var maeOm = omVals.length > 0 ? omVals.reduce(function(a,s){ return a + Math.abs(s.delta.wind_kt); }, 0) / omVals.length : null;
              var maeAr = arVals.length > 0 ? arVals.reduce(function(a,s){ return a + Math.abs(s.delta_arome.wind_kt); }, 0) / arVals.length : null;
              var best = null;
              if (maeOm !== null && maeAr !== null) best = maeAr < maeOm ? 'arome' : 'om';
              else if (maeOm !== null) best = 'om';
              else if (maeAr !== null) best = 'arome';
              var advantage = null;
              if (maeOm !== null && maeAr !== null && (maeOm + maeAr) > 0) {
                advantage = Math.round(Math.abs(maeOm - maeAr) / (maeOm + maeAr) * 100) / 100;
              }
              csMatrixSt[key] = { n: filtered.length, mae_om: maeOm !== null ? Math.round(maeOm*100)/100 : null, mae_arome: maeAr !== null ? Math.round(maeAr*100)/100 : null, best: best, advantage: advantage };
            });
          });
        });

        // Score corrente: leggi le condizioni OM più recenti per determinare il best model NOW
        var csLatest = csValid[0];
        var csCurrSpd = csLatest ? csLatest.om.wind_kt : null;
        var csCurrDir = csLatest ? csLatest.om.direction : null;
        var csCurrSlot = csLatest ? csSlot(csLatest.ts) : null;
        var csCurrKey = null, csCurrCell = null;
        if (csCurrSpd !== null && csCurrDir !== null) {
          var csCurrSpdKey = csCurrSpd < 8 ? 'low' : csCurrSpd < 15 ? 'mid' : 'high';
          var csCurrSecKey = csCurrDir >= 315 || csCurrDir < 45 ? 'N' :
                             csCurrDir < 135 ? 'E' : csCurrDir < 225 ? 'S' : 'W';
          csCurrKey = csCurrSpdKey + '_' + csCurrSecKey + '_' + csCurrSlot;
          csCurrCell = csMatrix[csCurrKey];
        }

        var csScore = {
          station: csId,
          computed_at: csNow,
          n_total: csValid.length,
          global: {
            mae_om: csMaeOmGlobal !== null ? Math.round(csMaeOmGlobal * 100) / 100 : null,
            mae_arome: csMaeArGlobal !== null ? Math.round(csMaeArGlobal * 100) / 100 : null,
            best: (csMaeOmGlobal !== null && csMaeArGlobal !== null)
              ? (csMaeArGlobal < csMaeOmGlobal ? 'arome' : 'om') : null
          },
          current_conditions: csCurrKey,
          current_best: csCurrCell ? csCurrCell.best : null,
          current_advantage: csCurrCell ? csCurrCell.advantage : null,
          current_n: csCurrCell ? csCurrCell.n : 0,
          matrix: csMatrix,
          matrix_by_station: csMatrixSt
        };

        await kvSet('model_score:' + csId, csScore, 31536000, kvUrl, kvToken);
        csResults[csId] = { ok: true, n: csValid.length, current_best: csScore.current_best, current_n: csScore.current_n };
      } catch(csE) {
        csResults[csId] = { ok: false, error: csE.message };
      }
    }

    return res.status(200).json({ ok: true, computed_at: csNow, stations: csResults });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=grid_rules_get -- legge le regole OI per tutte le celle o una specifica
if (action === 'grid_rules_get') {
  try {
    var grKey = req.query.cell || null; // es. "43.25_10.65"
    if (grKey) {
      var grVal = await kvGet('grid_rules:' + grKey, kvUrl, kvToken);
      return res.status(200).json({ cell: grKey, rules: grVal || null });
    }
    // Tutte le regole
    var grAll = await kvGet('grid_rules', kvUrl, kvToken);
    return res.status(200).json({ rules: grAll || {} });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=grid_rules_init -- inizializza le regole di default basate sui pattern osservati
// Chiamata manualmente una volta per popolare Redis
if (action === 'grid_rules_init') {
  try {
    var grSecret = req.query.secret || req.query.k || '';
    if (!kOk(grSecret)) return res.status(401).json({ error: 'Unauthorized' });

    var defaultRules = {
      '43.25_10.65': {
        allowed_stations: ['svincenzo_porto'],
        min_weight: 0.95,
        reason: 'San Vincenzo N/NE, flusso opposto a OM — stazione comanda'
      },
      '43.00_10.40': {
        allowed_stations: ['svincenzo_porto'],
        min_weight: 0.95,
        reason: 'San Vincenzo (15.6km) — stazione comanda'
      },
      '43.25_10.40': {
        allowed_stations: ['svincenzo_porto'],
        min_weight: 0.9,
        reason: 'San Vincenzo (20.2km) — stazione comanda'
      },
      '43.00_10.65': {
        allowed_stations: ['populonia_cfr', 'venturina'],
        min_weight: 0.9,
        reason: 'Populonia+Venturina, zona risente del territorio — stazioni comandano (agg. 03/07 dopo fix coordinate)'
      },
      '44.00_10.15': {
        excluded_stations: ['forte_dei_marmi'], // fix 2026-07-31: allineato al rename bias_station forte_marmi -> forte_dei_marmi
        reason: 'Forte dei Marmi esclusa (dati da rivalutare), matrice a zone assegna la seconda piu vicina (agg. 07/07)'
      },
      '43.50_9.90': {
        allowed_stations: ['gorgona_cfr'],
        min_weight: 0.85,
        reason: 'Gorgona a 7.6km — peso insufficiente senza regola, stazione affidabile'
      },
      '43.00_9.90': {
        allowed_stations: ['capraia_cfr'],
        min_weight: 0.85,
        reason: 'Capraia CFR a 7.5km — comportamento instabile senza regola'
      },
      '43.00_9.65': {
        allowed_stations: ['capraia_mnw'],
        min_weight: 0.7,
        reason: 'Capraia MNW a 15.4km — stabilizza direzione zona'
      },
      '42.75_10.65': {
        excluded_stations: ['follonica'],
        reason: 'Follonica bias anomalo su questa cella, direzione opposta'
      }
    };

    await kvSet('grid_rules', defaultRules, 31536000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, rules_count: Object.keys(defaultRules).length, rules: defaultRules });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'bias_matrix') {
  try {
    var bmStations = [
      'livorno','canale_piombino','viareggio','capraia_w','portoferraio','alberese','luri',
      'barcaggio','bonifacio_pertusato','vada',
      'gorgona_cfr','capraia_cfr','giglio_porto','giglio_castello','montecristo','portoferraio_cfr',
      'orbetello','svincenzo_porto','casotto_pescatori','venturina','forte_dei_marmi','lido_camaiore',
      'bocca_arno_cfr','follonica','capalbio'
    ];
    var bmSpeeds = [
      { key:'low',  min:0,  max:8   },
      { key:'mid',  min:8,  max:15  },
      { key:'high', min:15, max:999 }
    ];
    var bmSectors = [
      { key:'N', min:315, max:360, min2:0,   max2:45  },
      { key:'E', min:45,  max:135, min2:null           },
      { key:'S', min:135, max:225, min2:null           },
      { key:'W', min:225, max:315, min2:null           }
    ];

    function bmInSector(dir, sec) {
      if (dir === null || dir === undefined) return false;
      if (sec.min2 !== null) return (dir >= sec.min && dir <= 360) || (dir >= 0 && dir <= sec.max2);
      return dir >= sec.min && dir < sec.max;
    }

    function bmSlot(ts) {
      if (!ts) return 'unknown';
      var h = romeHourOf(ts); // v2.14.79 (punto 28): era UTC+2 fisso, sbagliato in ora solare
      return h >= 6 && h < 14 ? 'morning' : 'afternoon';
    }

    var bmResults = {};
    for (var bmi = 0; bmi < bmStations.length; bmi++) {
      var bmId = bmStations[bmi];
      try {
        var bmSamples = await kvGet('bias_samples:' + bmId, kvUrl, kvToken);
        if (!Array.isArray(bmSamples) || bmSamples.length === 0) {
          bmResults[bmId] = null;
          continue;
        }

        // Filtra campioni con delta valido
        var bmValid = bmSamples.filter(function(s) {
          return s.delta && s.delta.wind_kt !== null &&
                 s.om && s.om.wind_kt !== null && s.om.direction !== null;
        });

        if (bmValid.length === 0) { bmResults[bmId] = null; continue; }

        // Costruisce matrice stratificata
        var bmMatrix = {};
        bmSpeeds.forEach(function(spd) {
          bmSectors.forEach(function(sec) {
            ['morning','afternoon'].forEach(function(slot) {
              var key = spd.key + '_' + sec.key + '_' + slot;
              var filtered = bmValid.filter(function(s) {
                var v = s.om.wind_kt;
                var d = s.om.direction;
                var sl = bmSlot(s.ts);
                return v >= spd.min && v < spd.max && bmInSector(d, sec) && sl === slot;
              });
              if (filtered.length === 0) { bmMatrix[key] = null; return; }
              var biasOm = filtered.reduce(function(a,s){ return a + s.delta.wind_kt; }, 0) / filtered.length;
              var biasAr = null;
              var filteredAr = filtered.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
              if (filteredAr.length > 0) {
                biasAr = filteredAr.reduce(function(a,s){ return a + s.delta_arome.wind_kt; }, 0) / filteredAr.length;
              }
              bmMatrix[key] = {
                n: filtered.length,
                bias_om: Math.round(biasOm * 100) / 100,
                bias_arome: biasAr !== null ? Math.round(biasAr * 100) / 100 : null,
                // Usa AROME se ha meno bias assoluto di OM e ha abbastanza campioni
                preferred: (biasAr !== null && filteredAr.length >= 5 && Math.abs(biasAr) < Math.abs(biasOm)) ? 'arome' : 'om',
                bias_preferred: (biasAr !== null && filteredAr.length >= 5 && Math.abs(biasAr) < Math.abs(biasOm)) ? Math.round(biasAr * 100) / 100 : Math.round(biasOm * 100) / 100
              };
            });
          });
        });

        // Bias globale come fallback per celle senza dati sufficienti
        var bmGlobalBiasOm = bmValid.reduce(function(a,s){ return a + s.delta.wind_kt; }, 0) / bmValid.length;
        var bmGlobalMaeOm  = bmValid.reduce(function(a,s){ return a + Math.abs(s.delta.wind_kt); }, 0) / bmValid.length;
        var bmValidAr = bmValid.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
        var bmGlobalBiasAr = bmValidAr.length > 0 ? bmValidAr.reduce(function(a,s){ return a + s.delta_arome.wind_kt; }, 0) / bmValidAr.length : null;
        var bmGlobalMaeAr  = bmValidAr.length > 0 ? bmValidAr.reduce(function(a,s){ return a + Math.abs(s.delta_arome.wind_kt); }, 0) / bmValidAr.length : null;
        // reliability_weight: inversamente proporzionale al MAE globale OM (0.1=inaffidabile, 1.0=perfetta)
        // Formula: 1 / (1 + MAE) normalizzata — stazione con MAE=0.5 pesa ~0.67, MAE=3 pesa ~0.25, MAE=6 pesa ~0.14
        var bmReliability = Math.round((1 / (1 + bmGlobalMaeOm)) * 100) / 100;

        bmResults[bmId] = {
          n_total: bmValid.length,
          global_bias_om: Math.round(bmGlobalBiasOm * 100) / 100,
          global_bias_arome: bmGlobalBiasAr !== null ? Math.round(bmGlobalBiasAr * 100) / 100 : null,
          global_mae_om: Math.round(bmGlobalMaeOm * 100) / 100,
          global_mae_arome: bmGlobalMaeAr !== null ? Math.round(bmGlobalMaeAr * 100) / 100 : null,
          global_preferred: (bmGlobalBiasAr !== null && Math.abs(bmGlobalBiasAr) < Math.abs(bmGlobalBiasOm)) ? 'arome' : 'om',
          global_bias_preferred: (bmGlobalBiasAr !== null && Math.abs(bmGlobalBiasAr) < Math.abs(bmGlobalBiasOm)) ? Math.round(bmGlobalBiasAr * 100) / 100 : Math.round(bmGlobalBiasOm * 100) / 100,
          reliability_weight: bmReliability,
          matrix: bmMatrix
        };
      } catch(bmE) { bmResults[bmId] = null; }
    }
    return res.status(200).json({ stations: bmResults, generated_at: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=obs_save -- salva osservazione manuale (pin + velocità + direzione + lat/lon + ts)
if (action === 'obs_save') {
  try {
    var oPin  = (req.query.pin  || '').replace(/[^0-9a-zA-Z]/g, '').slice(0,8);
    var oLat  = parseFloat(req.query.lat  || '');
    var oLon  = parseFloat(req.query.lon  || '');
    var oSpd  = parseFloat(req.query.spd  || '');
    var oDir  = parseFloat(req.query.dir  || '');
    // v2.14.76 (punto 4): testo ripulito (niente < > & virgolette e caratteri di controllo) e al massimo 20 invii all'ora senza chiave (la lista tiene 200 voci:
    // 200 invii falsi cancellavano le osservazioni vere).
    var oClean = function(t, n) { return String(t || '').replace(/[<>&"'`\u0000-\u001f]/g, '').slice(0, n); };
    var oNote = oClean(req.query.note, 120);
    var oName = oClean(req.query.name, 60);
    if (!adminStrict(req)) {
      var obG = await rateGate('obs_save', 20, 3600, kvUrl, kvToken);
      if (!obG.ok) return res.status(429).json({ error: 'rate_limited', retry_after_s: obG.retry });
    }
    var oTs   = req.query.ts ? new Date(req.query.ts).toISOString() : new Date().toISOString();
    if (!oPin) return res.status(400).json({ error: 'Pin mancante' });
    if (isNaN(oLat) || isNaN(oLon)) return res.status(400).json({ error: 'Coordinate non valide' });
    if (isNaN(oSpd) || oSpd < 0 || oSpd > 100) return res.status(400).json({ error: 'Velocita non valida' });
    if (isNaN(oDir) || oDir < 0 || oDir > 360) return res.status(400).json({ error: 'Direzione non valida' });
    // Fetch OM per le coordinate al momento dell'osservazione
    var oOmUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + oLat + '&longitude=' + oLon + '&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&wind_speed_unit=kn';
    var oOmJson = await fetch(oOmUrl).then(function(r){ return r.json(); }).catch(function(){ return null; });
    var oOm = oOmJson && oOmJson.current ? {
      wind_kt: Math.round(oOmJson.current.wind_speed_10m * 10) / 10,
      gust_kt: Math.round(oOmJson.current.wind_gusts_10m * 10) / 10,
      direction: oOmJson.current.wind_direction_10m,
      pressure_mb: Math.round(oOmJson.current.surface_pressure * 10) / 10
    } : null;
    var oSample = {
      ts: oTs,
      ts_saved: new Date().toISOString(),
      pin: oPin,
      name: oName || null,
      lat: Math.round(oLat * 10000) / 10000,
      lon: Math.round(oLon * 10000) / 10000,
      wind_kt: Math.round(oSpd * 10) / 10,
      direction: Math.round(oDir),
      note: oNote || null,
      om: oOm
    };
    // Salva in lista globale obs_manual (max 200 osservazioni totali)
    var oList = await kvGetList('obs_manual', kvUrl, kvToken);
    if (!Array.isArray(oList)) oList = [];
    oList.unshift(oSample);
    if (oList.length > 200) oList.length = 200;
    await kvSet('obs_manual', oList, 31536000, kvUrl, kvToken);
    return res.status(200).json({ ok: true, saved: oSample });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

// action=obs_list -- legge le ultime N osservazioni manuali
if (action === 'obs_list') {
  try {
    var olLimit = Math.min(parseInt(req.query.limit || '50'), 200);
    var olPin   = req.query.pin || null;
    var oList2  = await kvGet('obs_manual', kvUrl, kvToken);
    if (!Array.isArray(oList2)) oList2 = [];
    if (olPin) oList2 = oList2.filter(function(o){ return o.pin === olPin; });
    return res.status(200).json({ observations: oList2.slice(0, olLimit), total: oList2.length });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'mae_compare') {
  try {
    var mcStations = [
      'livorno','canale_piombino','viareggio','capraia_w','portoferraio','alberese','luri',
      'barcaggio','bonifacio_pertusato','vada',
      'gorgona_cfr','capraia_cfr','giglio_porto','giglio_castello','montecristo','portoferraio_cfr',
      'orbetello','svincenzo_porto','casotto_pescatori','venturina','forte_dei_marmi','lido_camaiore',
      'bocca_arno_cfr','follonica','capalbio'
    ];
    var mcResults = {};
    for (var mci = 0; mci < mcStations.length; mci++) {
      var mcId = mcStations[mci];
      try {
        var mcSamples = await kvGet('bias_samples:' + mcId, kvUrl, kvToken);
        if (!Array.isArray(mcSamples) || mcSamples.length === 0) { mcResults[mcId] = null; continue; }
        // Campioni con dato reale e OM
        var mcValidOm = mcSamples.filter(function(s){ return s.delta && s.delta.wind_kt !== null; });
        // Campioni con dato reale e AROME
        var mcValidArome = mcSamples.filter(function(s){ return s.delta_arome && s.delta_arome.wind_kt !== null; });
        var mcMaeOm = mcValidOm.length > 0
          ? Math.round(mcValidOm.reduce(function(a,s){ return a + Math.abs(s.delta.wind_kt); }, 0) / mcValidOm.length * 100) / 100 : null;
        var mcMaeArome = mcValidArome.length > 0
          ? Math.round(mcValidArome.reduce(function(a,s){ return a + Math.abs(s.delta_arome.wind_kt); }, 0) / mcValidArome.length * 100) / 100 : null;
        var mcBiasOm = mcValidOm.length > 0
          ? Math.round(mcValidOm.reduce(function(a,s){ return a + s.delta.wind_kt; }, 0) / mcValidOm.length * 100) / 100 : null;
        var mcBiasArome = mcValidArome.length > 0
          ? Math.round(mcValidArome.reduce(function(a,s){ return a + s.delta_arome.wind_kt; }, 0) / mcValidArome.length * 100) / 100 : null;
        mcResults[mcId] = {
          n: mcSamples.length,
          n_om: mcValidOm.length,
          n_arome: mcValidArome.length,
          mae_om: mcMaeOm,
          mae_arome: mcMaeArome,
          bias_om: mcBiasOm,
          bias_arome: mcBiasArome,
          winner: (mcMaeOm !== null && mcMaeArome !== null) ? (mcMaeArome < mcMaeOm ? 'arome' : mcMaeOm < mcMaeArome ? 'om' : 'tie') : null
        };
      } catch(e) { mcResults[mcId] = null; }
    }
    return res.status(200).json({ stations: mcResults, generated_at: new Date().toISOString() });
  } catch(e) {
    return res.status(500).json({ error: errOut(e, req) });
  }
}

if (action === 'zones') {
var list = Object.keys(ZONES).filter(function(k) {
return ZONES[k].enabled !== false;
}).map(function(k) {
return { key: k, name: ZONES[k].name, lat: ZONES[k].lat, lon: ZONES[k].lon, bias_station: ZONES[k].bias_station || null, ports: Object.keys(ZONES[k].ports).length };
});
return res.status(200).json({ zones: list });
}

if (action === 'zone') {
if (!zoneKey || !ZONES[zoneKey]) {
return res.status(404).json({ error: 'Zona non trovata', available: Object.keys(ZONES) });
}
try {
// Accept client-side weatherData from POST body for data consistency
var clientWeatherData = null;
if (req.method === 'POST' && req.body && req.body.weatherData) {
clientWeatherData = req.body.weatherData;
}
var result = await calcZone(zoneKey, null, kvUrl, kvToken, req, clientWeatherData);
return res.status(200).json(result);
} catch (err) {
return res.status(500).json({ error: err.message, zone: zoneKey });
}
}

return res.status(200).json({
engine: 'nautilus-engine v2.14.81 - by mdisailor engine',
endpoints: ['/api/engine?action=ping', '/api/engine?action=zones', '/api/engine?action=zone&zone={key}']
});
};

//  LAMMA BIAS CRON 
// Chiamato dal cron 23:50 -- raccoglie dati LaMMA della giornata e calcola bias vs OM

var LAMMA_STATIONS = [
  { nome: 'BOCCA_D_ARNO',      id: 430,  zona: 'viareggio'       },
  { nome: 'CAPRAIA',            id: 4652, zona: 'capraia'          },
  { nome: 'VIAREGGIO',          id: 4636, zona: 'viareggio'        },
  { nome: 'SAN_VINCENZO',       id: 467,  zona: 'canale_piombino'  },
  { nome: 'FOLLONICA__LAMMA_',  id: 2420, zona: 'punta_ala'        },
  { nome: 'GIGLIO_PORTO',       id: 3927, zona: 'giglio'           },
  { nome: 'GIGLIO_CASTELLO',    id: 3931, zona: 'giglio'           },
  { nome: 'PORTOFERRAIO',       id: 466,  zona: 'elba_nord'        },
  { nome: 'GORGONA',            id: 1656, zona: 'livorno'          },
  { nome: 'MONTECRISTO__LAMMA_',id: 2424, zona: 'giglio'           },
  { nome: 'MONTE_ARGENTARIO',   id: 1529, zona: 'giglio'           },
  { nome: 'GROSSETO__LAMMA_',   id: 3954, zona: 'punta_ala'        },
  { nome: 'CECINA',             id: 462,  zona: 'livorno'          },
  { nome: 'DONORATICO',         id: 463,  zona: 'canale_piombino'  },
  { nome: 'QUERCIANELLA',       id: 2475, zona: 'livorno'          },
  { nome: 'LIDO_DI_CAMAIORE',   id: 507,  zona: 'viareggio'        },
  { nome: 'FORTE_DEI_MARMI',    id: 2530, zona: 'viareggio'        },
  { nome: 'TORRE_DEL_LAGO',     id: 363,  zona: 'viareggio'        },
  { nome: 'CAPALBIO',           id: 531,  zona: 'giglio'           },
  { nome: 'ALBERESE',           id: 551,  zona: 'punta_ala'        },
  { nome: 'PIETRASANTA',        id: 9338, zona: 'viareggio'        },
  { nome: 'AVENZA',             id: 2526, zona: 'la_spezia'        },
  { nome: 'VADA',                id: 3950, zona: 'vada'             }, // sistema giornaliero secondario - WFS lento/irraggiungibile, bias puntuale ora via scrape_web (meteosystem)
];

async function fetchLammaDayData(stazione) {
  // Scarica tutti i dati della giornata per una stazione
  var url = 'https://geoportale.lamma.rete.toscana.it/geoserver/ows' +
    '?service=WFS&version=2.0.0&request=GetFeature' +
    '&typeName=lamma_stazioni:vento' +
    '&outputFormat=application/json' +
    '&CQL_FILTER=nome=' + encodeURIComponent(stazione.nome);
  try {
    var res = await fetch(url);
    if (!res.ok) return null;
    var data = await res.json();
    if (!data.features || data.features.length === 0) return null;
    // Calcola media vento della giornata
    var valori = data.features
      .filter(function(f) { return f.properties.vven_ms != null; })
      .map(function(f) { return f.properties.vven_ms * 1.944; }); // m/s -> kn
    if (valori.length === 0) return null;
    var media = valori.reduce(function(a, b) { return a + b; }, 0) / valori.length;
    var max = Math.max.apply(null, valori);
    // Ultima lettura
    var ultima = data.features[data.features.length - 1].properties;
    return {
      nome: stazione.nome,
      zona: stazione.zona,
      wind_avg_kn: Math.round(media * 10) / 10,
      wind_max_kn: Math.round(max * 10) / 10,
      wind_last_kn: Math.round(ultima.vven_ms * 1.944 * 10) / 10,
      wind_dir: ultima.dven_gr,
      samples: valori.length,
      last_ts: ultima.data_ora
    };
  } catch(e) {
    return null;
  }
}

async function runLammaBiasCron(kvUrl, kvToken) {
  console.log('LAMMA BIAS CRON start');
  var results = {};

  // Fetch tutte le stazioni in parallelo
  var fetches = LAMMA_STATIONS.map(function(s) { return fetchLammaDayData(s); });
  var datas = await Promise.all(fetches);

  // Raggruppa per zona e calcola media
  var byZona = {};
  datas.forEach(function(d) {
    if (!d) return;
    if (!byZona[d.zona]) byZona[d.zona] = [];
    byZona[d.zona].push(d);
  });

  // Per ogni zona calcola media LaMMA e confronta con OM snapshot
  var zonaKeys = Object.keys(byZona);
  for (var zi = 0; zi < zonaKeys.length; zi++) {
    var zona = zonaKeys[zi];
    var staz = byZona[zona];
    var lammaAvg = staz.reduce(function(s, d) { return s + d.wind_avg_kn; }, 0) / staz.length;
    var lammaMax = Math.max.apply(null, staz.map(function(d) { return d.wind_max_kn; }));

    // Legge snapshot OM per confronto
    try {
      // fix 2026-07-11 (audit A4): chiavi snap: in UTC, non Roma (getNowRome)
      var snapKey = 'snap:' + zona + ':' + new Date().toISOString().slice(0, 13) + '-00';
      var snapRaw = await kvGet(snapKey, kvUrl, kvToken);
      var snap = snapRaw ? JSON.parse(snapRaw) : null;
      // fix 2026-07-11: era (snap.wind_speed || 0), ma ora wind_speed e' null
      // quando non c'e' dato reale CFR — il || 0 avrebbe calcolato un bias contro
      // un vento reale "0" inventato. Ora se non c'e' vento reale, niente bias.
      var omAvg = snap && snap.wind_speed != null ? snap.wind_speed : null;
      var bias = (omAvg != null && omAvg > 0) ? Math.round((lammaAvg - omAvg) * 10) / 10 : null;

      // Salva bias in KV
      var biasKey = 'lamma_bias:' + zona;
      var biasRecord = {
        zona: zona,
        lamma_avg: Math.round(lammaAvg * 10) / 10,
        lamma_max: Math.round(lammaMax * 10) / 10,
        om_avg: omAvg,
        bias_kn: bias,
        stazioni: staz.map(function(d) { return d.nome; }),
        samples: staz.reduce(function(s, d) { return s + d.samples; }, 0),
        updated: new Date().toISOString()
      };
      await kvSet(biasKey, biasRecord, 2592000, kvUrl, kvToken); // v2.14.79 (punto 30): gli argomenti erano sbagliati (l'indirizzo Redis finiva al posto della durata) e il valore veniva serializzato due volte
      results[zona] = biasRecord;
      console.log('LAMMA bias ' + zona + ': LaMMA=' + lammaAvg.toFixed(1) + 'kn OM=' + omAvg + 'kn bias=' + bias);
    } catch(ez) {
      console.error('LAMMA bias error zona ' + zona + ':', ez.message);
    }
  }
  console.log('LAMMA BIAS CRON done', Object.keys(results).length, 'zone');
  return results;
}



// Fine codice - NAUTILUS ENGINE v2.14.81
