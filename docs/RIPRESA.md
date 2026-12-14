# RIPRESA.md — per riprendere NAUTILUS in una chat nuova (aggiornata 14/12/2026: vedi le sezioni 9, 10 e 11)

Questo file non ripete i fatti (sono in CLAUDE.md, ROADMAP.md, METODOLOGIA.md). Dice **come lavorare con M** e **cosa fare esattamente** adesso e alla prossima tappa. Leggerlo per primo.

## 1. Come lavora M (e quindi come rispondergli)

- **Mai due consegne con lo stesso nome**: ogni zip o file nuovo, anche una correzione di una riga, ha un nome nuovo (es. `-r2`, `-b`). Se M dice 'non lo rifare', non si rimanda nulla: si dice cosa resta da correggere e lo si fa alla revisione successiva.

- Sviluppatore solo e velista in Toscana. Lavora **da iPad e iPhone**, con github.dev. Carica i file come **zip** (di solito l'allegato dall'iPhone arriva vuoto: chiedere di incollare il testo). Risponde in italiano; rispondere in italiano. Manda anche **screenshot**: guardarli con attenzione (versione, ora, zoom, contatori).
- **Un indirizzo alla volta, scritto come testo nel messaggio**: lo strumento di lettura apre solo gli URL che M scrive. Mai chiedere quattro URL insieme. **Ogni richiesta ha un parametro nuovo** (`&v=N`): con lo stesso indirizzo lo strumento puo' restituire la pagina gia' letta.
- **Lo strumento di lettura scarta le risposte di errore (5xx)**: per le azioni che rispondono 503 (come `health`) usare `&soft=1`, oppure far aprire l'indirizzo a M nel browser e incollare il testo.
- **"Si puo' fare?" e' una domanda.** Rispondere (fattibilita', limiti, cosa servirebbe) e chiedere se partire. Per richieste grosse M dice lui stesso **"prima di partire con il codice riparliamone"**: proporre un piano, fare le domande che servono (poche, con una raccomandazione), e partire solo dopo il suo "si" o "vai".
- **M valuta l'utilita'**: "lo facciamo solo se ha utilita', se poi il sistema li rilegge". Dire onestamente quando una cosa serve a noi e non al sistema, e proporre il passo piu' piccolo che lascia la porta aperta.
- M conosce il posto e corregge con osservazioni locali (es. "Orbetello non e' sulla costa", "Casotto dei Pescatori e' molto lontano"): verificarle sui dati, e dire quando i dati le confermano e quando no. Non e' un problema essere corretti; lo e' non dirlo.
- Non fare commenti sospettosi sui nomi dei file (es. `vuoto.zip` era uno scherzo, rivelato dopo): aprire e guardare.
- Nel codice, quando si toglie o si cambia qualcosa, **il commento dice il perche'**, non solo cosa.
- I file consegnati: zip in `/mnt/user-data/outputs/`, nome con la versione (es. `engine-v21447.zip`), e **sostituire** lo zip vecchio. Prima di consegnare: sintassi (`node --check`), collaudo con dati finti, regressioni dei collaudi precedenti, e dove serve un confronto con il codice originale su casi casuali.
- **I segreti non passano in chat** (token del bot, `CRON_SECRET`): spiegare dove va ogni cosa (variabili di Vercel: tipo Secret o Config; indirizzi dei lavori) senza mai vederli. M lavora anche da un **PC Windows**, a volte su reti che bloccano indirizzi (es. `api.telegram.org`): se un indirizzo non si apre, dirgli di aspettare una rete libera, senza fretta.
- M usa anche il **sito di GitHub** (repository privato `mdisailor/nautilus-archivio`, secrets, scheda Actions): dare le operazioni nell'ordine in cui vanno fatte, con l'esito atteso di ciascuna e il nome esatto dei file (**`.github/workflows/export.yml` comincia con un punto**: senza, la Action e' invisibile). Se M incolla l'esito di un passaggio, il registro utile e' quello del passaggio "Esporta dal motore", non di "Esito", che fallisce apposta.
- M cambia modello quando serve (questa sessione e' con Sonnet 5.5: "va molto bene"); il confronto con Fable 5.2 e' in CLAUDE.md (costi, classificatori cyber, raccomandazione Opus 5.5 per la sicurezza).
- Non ho strumenti per creare promemoria in questa chat: M li crea a mano (e i lavori di cron-job.org li crea lui, io do indirizzo e parametri verificati nel codice).
- M ha un limite d'uso: le chat lunghissime consumano la sessione. In chat nuova: leggere questi documenti, non riaprire il passato.

## 2. Dove siamo (13/11) in 12 righe

1. App NAUTILUS (nautilus-red.vercel.app). **Versioni**: engine **v2.14.51**; index v5.7.47; mappa2 **v1.18** (deployata e verificata da M); previsioni **v3.15**; la mappa di riferimento e' mappa2 (mappa.html e' ferma).
2. Quattro **stazioni manuali** (4 tocchi al giorno + tocco delle 10:05 di sola serie per Livorno e Rosignano + serale verso mezzanotte): Livornometeo, Capraia, Rosignano, Golfo Aranci. Capraia: aprire `livornometeo.it/capraiameteo/index_test.php`, non `capraiameteo.it`. Le serie sono al sicuro nel repository dell'archivio (27.829 punti al 13/11).
3. **Controllo di salute** (`action=health`) in linea; lavoro su cron-job.org ogni 30 minuti. **cron-job.org non manda le email di errore** (provato): l'**avviso parte dal motore su Telegram** (v2.14.48, bot `@Nautilus_avvisi_bot`, messaggio di prova arrivato; il messaggio rosso non e' mai stato provato con Telegram vero). Il controllo campiona anche l'archivio dei record orari (solo avviso).
4. **Archivio (10-13/11)**. **Record orari compatti** per zona: hash `zh:<zona>:<AAAA-MM>`, 22 campi, permanenti, scritti da `saveZoneSnapshot` (HSET) e da `scrape_cfr` (HSETNX); recupero dei 14 giorni fatto (3.606 ore). **Copia settimanale su GitHub**: Action `Esporta archivio`, **ogni lunedi' alle 05:30 UTC** (prossimo: 16/11); primo giro del 13/11 riuscito, `problemi` vuoto.
5. **Scoperta del 10/11**: `scrape_cfr` scriveva le fotografie con scadenza di **3 giorni** sopra i 14 di `cron_snap`: 16 zone su 17 collegate a una stazione CFR avevano il 20% della storia che la previsione chiede. **Corretto** (v2.14.50, 14 giorni): le finestre si riempiono in 14 giorni; **verifica il 14/11** (`dry=1` su Orbetello, oltre 72). **10 zone non hanno un lavoro `cron_snap`** (gorgona, orbetello, svincenzo, montecristo, bocca_arno, forte_marmi, casotto_gr, capalbio, follonica, venturina): niente onde, pressione, ICON, IFS: **proposta C fatta da M il 13/11 e verificata** (cinque lavori `cron_snap`, due zone ciascuno, ogni ora: onde, ICON e IFS pieni dal record delle 07 UTC).
6. **Fermo di ottobre**: toccava solo le 13 zone con Haiku 5.5; corretto in v2.14.43, verificato. Zone attive 26 (due ignorate dal controllo: vada e bonifacio); 13 con Haiku 5.5 (`fast=1`), 11 con Sonnet 4.6.
7. Livorno: Windfinder x fattore per direzione (provvisorio). Monitoraggio del 2/11 (35 coppie): bias −2.0 col fattore, errore 2.4 kn, 91% entro 5 kn; giusto col vento forte, alto col debole: **non modificare prima di 80-100 coppie** (D38).
8. Analisi dei modelli: **nessuna correzione generale validata** un giorno fuori; solo Livorno su OM migliora (5.0→3.5 kn). Stato consolidato: resta da accumulare dati (D42).
9. **Orbetello**: stazione poco rappresentativa col vento debole; riferimento della zona resta; nella mappa v1.15 (rampa della direzione) e v1.16 (fiducia in rampa 0.3→1 tra 3 e 8 kn). In osservazione.
10. **Regola di M valida per tutta l'app**: un numero sulla mappa e' il dato vero, o il ricalcolato, o il modello, e il popup dice lo stesso numero (numeri bianchi = vero o ricalcolato, azzurri = modello). Un'etichetta come "dato vero" va messa solo se il valore lo e'.
11. **Decisioni di M**: dopo l'archivio il **PDF di `previsioni`** (domande aperte), mappa2 offline dopo; scheda mensile e statistiche rimandate verso marzo, solo se il sistema le rilegge; Vada resta finche' Rosignanometeo non da' un correttore piu' affidabile; nessun cambio di modello dell'AI ora (Sonnet 4.6 → 5.5 un'idea).
12. Piano di lavoro: **un punto per volta** (sezione 3).

## 3. Cosa fare adesso, in ordine (un punto per volta, come ha chiesto M)

0000. **24/11: piccole correzioni fatte, documenti aggiornati.** Consegnati index 5.7.53 e mappa2 1.24 (M li carica e prova il filo del punto di Capraia# a zoom basso). Prossimi: confronto Capraia# contro CFR (`lm_factor_report&auto=capraia_cfr&manual=capraiameteo`), secondo confronto della serie di Livornometeo e confronto con la CFR di Livorno, ISPRA (mareografico.it) da guardare, revisione di sicurezza con Opus 5.5, punto esclamativo per gli errori (D54). Lezione: non descrivere uno strumento senza guardare cosa vede M (il grafico di Livornometeo non c'e' piu').

000. **19/11: Livornometeo chiuso (utente e password) e PDF fatto.** Modello di Livorno confermato con i dati fino al 18/11 (METODOLOGIA 32), nessuna modifica al codice. previsioni v3.19 ha il tasto PDF (M: funziona). Resta la lista 'Da sistemare' in ROADMAP, da fare alla prossima revisione insieme ai punti nuovi (commento in cima a previsioni, frecce del PDF).

00. **Stazioni manuali (D66, 18/11).** Fatti: engine v2.14.61 (`manual_now`), mappa2 v1.21, index v5.7.51. M ha provato il popup di mappa2 (bene) e l'index (tasti aggiunti dopo). **Da sistemare** (lista in ROADMAP, sezione 'Da sistemare'): gruppi dei tasti dell'index (Golfo Aranci va in Corsica/Sardegna, Vada in Toscana), sottotitolo del popup solo 'Stazione manuale', numero dei punti solo con Nodi acceso. Indirizzo di verifica: `https://nautilus-red.vercel.app/api/engine?action=manual_now&v=N`.
0. **Livorno, valore unico (D65, 16/11).** M carica `index.html` v5.7.49, `mappa2.html` v1.20, `previsioni.html` v3.17 (zip `pagine-ln161126.zip`; l'engine v2.14.57 e' gia' in produzione) e confronta il numero di Livorno nelle tre pagine con Livornometeo. Poi incolla l'URL di verifica: `https://nautilus-red.vercel.app/api/engine?action=livorno_now&v=N` (N nuovo ogni volta, un indirizzo alla volta): controllare `valore.fonte`, `eta_min`, `componenti` e `motivo`. Dopo 1-2 settimane rifare `lm_factor_report` (~250 coppie) per vedere se la media serve. Fatti: `triple_wind` v2.14.58 (zeri e `eta_min`) e fusione dell'osservato v2.14.59 (verificata su Orbetello). Da fare dopo: marker Rosignano e Golfo Aranci (D66), guardia sui vicini (D67).

1. **14/11 (M): verifica della scadenza di 14 giorni.** Apri, con il segreto, `…/api/engine?action=zone_hourly_backfill&secret=IL_SEGRETO&zones=orbetello&dry=1&v=N`: `snapshot_trovati` deve superare 72 (circa 100). Poi cancellare la cronologia del browser (contiene il segreto).
2. **Proposta C: fatta e verificata** (13/11): i cinque lavori `cron_snap` per le 10 zone girano e le fotografie hanno onde e IFS. Controllare in `predict_history&zone=orbetello&limit=1` che `current_wave` non sia vuoto dopo il giro delle 13:15.
3. **16/11 (M): il primo giro automatico dell'archivio**: scheda Actions di `nautilus-archivio`, dopo le 6:30 italiane, giro avviato da `schedule` con la spunta verde. Se manca entro la tarda mattinata: **Run workflow** a mano e capire perche'.
4. **Fase C dell'archivio: fatta (18/11, D63).** Engine v2.14.60 e script nuovo gia' in produzione; il primo giro ha scritto 34 stazioni e 24 zone con previsioni. **Lunedi' 23/11 (M)**: incollare `STATUS.json` e dire a che ora e' partito il giro (il 16/11 e' partito alle 14:54 italiane, circa otto ore dopo il previsto): controllare che i campioni per stazione salgano e che `previsioni.*.nuove` sia diverso da zero. Se il ritardo si ripete, spostare l'orario o aggiungere un secondo giro di riserva. Opzionale: M guarda quanto pesa il repository su GitHub (stima: qualche decina di MB).
5. **PDF di `previsioni`** (D47): chiedere a M le tre cose aperte (tutte le 26 zone? valori delle stazioni? cartina con le coste?) e costruirlo.
6. **Punto esclamativo in app** (D54): M decide se mostrare solo gli errori e se aggiungere la scritta con l'ora dell'ultimo giro.
7. **Segnalibro "LM serie" con l'ultimo punto come lettura attuale** (solo Livorno, D58): serve il codice del segnalibro; chiederlo a M. **Pulsante "Inserisci osservazione" nel popup di griglia** (D57): M deve dire cosa vuole.
8. Piu' avanti: `predict_history&zone=barcaggio&limit=1` (e alberese): `data_points` e `similar_cases` devono salire; M cancella il lavoro di prova verso `/api/nonesiste` se non l'ha ancora fatto.

## 4. Alla prossima tappa (circa 15 giorni di dati: dal 12-13/11)

Base: `https://nautilus-red.vercel.app/api/engine?action=...`. Una chiamata per messaggio, `&v=N` nuovo.

1. `manual_status&v=N` — punti di serie, ore di modelli (`models.last` deve avanzare da solo), eta' dell'ultimo punto.
2. `health&detail=1&soft=1&v=N` — stato complessivo e dettaglio per zona (ultima previsione, modello, fotografie).
3. `forecast_monitor&v=N` (poi `&pairs=1`): gruppo `nuovo` per orizzonte e fascia di vento; **bias di Livorno nella scala di Windfinder vicino a zero** e rapporto col vento debole. Con 80-100 coppie rivedere la forma del fattore (ridotto col vento debole) con la validazione un giorno fuori.
4. `manual_hourly&station=all&v=N` — in fondo `validazione_un_giorno_fuori`: leggere l'errore su **tutte le ore** (non la colonna "ore deboli"). Criterio per una correzione: errore corretto sotto il grezzo (suggerito almeno −5%) senza peggiorare le ore forti.
5. Tabella dei costi dell'AI di M: Haiku 5.5 sale? Sonnet sale (ripiego)? Un giorno intero a 0 = lavori non partiti.
6. `zone_hourly_status&v=N` — per zona: ore, prima, ultima (deve essere l'ora corrente), ore mancanti nelle ultime 48. `STATUS.json` del repository dell'archivio (apri **Raw** e incolla): punti per serie e ultima ora delle zone.

## 5. Cosa NON rifare (decisioni gia' prese, e perche')

- **Non correggere OM o AROME con fattori generali**: provato, non migliora l'errore sulle singole ore. Non riproporre senza ≥15 giorni di dati.
- **Non cambiare il fattore di Livorno** prima di 80-100 coppie di monitoraggio (D38).
- **Non sostituire Windfinder x fattore con AROME** per Livorno (errore 4.3-4.9 contro 2.1) (D37).
- **Non costruire una mappa solo dalle stazioni** (17% dell'alto Tirreno entro 15 km da una stazione; errori in parte locali).
- **Non usare fasce scelte sull'osservato per correggere**: effetto statistico; si usano quelle sul modello.
- **Non estendere la rampa della direzione con vento debole a tutte le stazioni** (`OI_DIR_WEAK_ALL`): riaprirebbe il fix del 1/7 (Bocca d'Arno, Viareggio). Montecristo e le altre solo se i dati lo mostrano.
- **Non usare Casotto dei Pescatori come riferimento di zona** (entroterra, M: "molto lontano"). Orbetello resta il riferimento per la velocita'.
- **Non costruire ora scheda mensile e statistiche**: si ricavano dall'archivio in qualunque momento; si riprendono verso marzo, e solo se il sistema le rilegge.
- **Non riportare a 3 giorni la scadenza delle fotografie di `scrape_cfr`** (`SCF_SNAP_TTL` = 14): `predict` ne chiede 14.
- **Non riscrivere da zero i file di serie dell'archivio** (`manual_series/*.jsonl`): si **aggiungono** dall'ultimo punto; Redis tiene solo gli ultimi 30.000 punti.
- **Non cambiare il percorso `.github/workflows/export.yml`** (comincia con un punto) ne' mettere il segreto in un file del repository (solo tra i secrets).
- **Non usare Fable 5.2 per la revisione di sicurezza** (i suoi classificatori cyber bloccano la maggior parte di quei compiti): Opus 5.5, dopo aver tolto la chiave corta dal codice.
- Non applicare il +4.2 (superato); non cambiare le coordinate delle stazioni manuali.

## 6. Trappole note (gia' successe)

0. **Un'impostazione giusta non e' un avviso che funziona**: le email di errore di cron-job.org non sono mai arrivate. Provare ogni canale con un guasto simulato. **Le frequenze si controllano con i conteggi reali** (le fotografie erano orarie, non ogni 30 minuti).
1. **Cambio di modello dell'AI senza provare il percorso che elabora la risposta** = previsioni ferme (13 zone, 19 giorni). Provare end-to-end con risposte finte e controllare l'ultimo record scritto, **per ogni gruppo di zone** (Haiku e Sonnet seguono percorsi diversi).
2. **Costi costanti non provano che il sistema salvi.** Segnale di salute: `health` (data dell'ultima previsione per zona).
3. Un risultato "zero" di un report nuovo e' una scoperta, non un errore del report.
4. URL uguale a uno gia' letto = risposta dalla memoria dello strumento: parametro nuovo. Risposte 5xx scartate: `soft=1`.
5. Un'azione lenta (es. `predict_debug`, 190 letture in fila) va in timeout nello strumento: usare controlli leggeri.
6. Se un collaudo fallisce: prima chiedersi se e' colpa del test (la maggior parte delle volte lo era: firma sbagliata, versione sbagliata del confronto, zona sbagliata), poi se il codice e' fragile.
7. Il bias medio non e' l'errore: valutare l'errore medio assoluto sulle singole ore, un giorno fuori. La colonna "ore deboli" selezionata sull'osservato e' falsata.
8. **Generalizzare da pochi casi**: elencare come il sistema divide i casi e controllare un campione per gruppo.
9. **Istruzioni operative a memoria**: leggere i parametri nel codice prima di darli.
10. **Cambiare un'etichetta senza controllare il dato sotto** ("dato vero" su un valore di modello) e **attribuire una causa non verificata** ("non aveva un dato vivo"): il 6/11 M li ha trovati cliccando in mezzo al mare. Prima si controlla il dato (`bias_history`, `predict_history`), poi si scrive; le ipotesi si scrivono come ipotesi.
11. **Chi scrive per ultimo comanda**: `scrape_cfr` (3 giorni) sovrascriveva la scadenza di `cron_snap` (14). Per ogni chiave scritta da piu' percorsi, elencare tutti i percorsi. **Una tabella di copertura per zona** ha rivelato il difetto: guardarla subito dopo aver costruito un archivio.
12. **Primo giro di una Action fallito**: il motore non era ancora aggiornato (l'azione `archive_export` non esisteva). Prima il deploy, poi il lancio. E nomi di zona con la maiuscola (probabile autocorrezione): il motore ora li tollera e segnala `unknown_zones`.

## 7. Mappa delle azioni dell'engine (sola lettura salvo dove indicato)

`ping` (versione) · `zone_hourly_status[&mesi=N]` · `zone_hourly_get&zone=&month=&limit=` · `health[&detail=1][&soft=1][&alert=0]` (senza `soft` valuta anche l'avviso Telegram) · `health_log` (registro dei cambi di stato) · `predict_history&zone=&limit=` · `forecast_monitor[&pairs=1]` · `manual_status` · `manual_series_get&station=&bucket=60` · `manual_hourly&station=<id>|all[&rows=0][&singles=0][&validate=0]` · `manual_models_get&station=` · `bias_archive_get&station=&from=&limit=` · `bias_history&station=&limit=` · `model_dir_report[&stations=a,b,c]` · `field_test`. **Scrivono** (chiave `k=mdi` o `secret=`): `manual_models_tick`, `manual_models_backfill`, `manual_submit`, `manual_series_submit` (questi ultimi due li usano i segnalibri), `cron_snap` (`secret=<CRON_SECRET>&zones=a,b`; risponde con `unknown_zones`), `zone_hourly_backfill` (`secret=`, `zones=`, `dry=1`, `reset=1`, `budget=`: si riapre finche' `completato: true`), `archive_export` (`secret=`, `type=index|zone_hourly|manual_series`: lo usa l'Action), `health_alert_test` (`secret=<CRON_SECRET>`, manda un messaggio di prova su Telegram; richiede sempre il segreto). `predict` e' **pubblico** e chiama l'AI (D34).
**Bot Telegram del vento (dal 3-4/12, motore v2.14.64-72)**: `wind_bot` (webhook di Telegram, POST; segreto derivato da `CRON_SECRET`, intestazione `x-telegram-bot-api-secret-token`; risponde sempre 200), `wind_bot_setup` (con `CRON_SECRET`: registra il webhook, si fa una volta dopo il deploy), `scheda&zone=<chiave>` (pubblica, sola lettura: stessi valori del bot piu' 24 ore di serie; la usa `scheda.html`). Variabili in Vercel: `WIND_TELEGRAM_TOKEN` (il bot creato con @BotFather); la chat di M e' `ALERT_TELEGRAM_CHAT` (gia' presente per gli avvisi di salute). Accessi: gli altri scrivono al bot, M riceve la richiesta con il numero e risponde `ok <numero>`; `revoca <numero>`, `abilitati`; lista in Redis `windbot:allow`; limite 20 richieste/ora per chat (`windbot:rate:<chat>`). Si scrive `a`, `b`, `c`, `d`, `elba` (`e`), `capraia` (`cap`), `giglio` (`g`), `nord` (`n`) o il nome di una zona. Abbinamento delle zone (da rivedere con M): A = viareggio, bocca_arno, livorno; B = livorno, svincenzo, canale_piombino (Vada esclusa); C = canale_piombino, follonica, punta_ala; D = alberese, orbetello, capalbio; Quercianella, Rosignano e Venturina non hanno una zona abbinata nei gruppi. Livorno nel bot: LivornoPorto# fresca (<30 min), poi AROME dalla copia `ln_arome` (tenuta calda dal cron su `livorno_now`), poi l'ultima lettura con la sua eta'. Codice: `wbZoneBlock` (un punto solo, riempie anche `scheda`), `wbHandleUpdate`, `wbRecent`.
Stazioni manuali: `livornometeo_porto`, `capraiameteo`, `rosignanometeo`, `golfoaranci_lm`. Zone attive: 26 (due ignorate dal controllo: vada e bonifacio); 13 con Haiku 5.5 (`fast=1`), 11 con Sonnet 4.6.

## 8. Messaggio da incollare per riprendere

> Riprendiamo NAUTILUS. Allego CLAUDE.md, ROADMAP.md, METODOLOGIA.md e RIPRESA.md. Seguiamo la sezione 3 di RIPRESA.md, un punto per volta: parti dal punto [N] e dimmi cosa serve da me.


## 9. Ripresa del 4/12 (sera): ripartire dalle previsioni

Stato: motore **v2.14.72** (bot del vento, `scheda`, Windfinder spento per Livorno), `scheda.html` **v1.2**, pagine index v5.7.53, mappa2 v1.24, previsioni v3.20. Cron su `livorno_now` ogni 20 minuti attivo (M). M sta provando il bot su Telegram.

**Si riparte dal punto 1 della lista (modalita' ombra), nell'ordine:**
1. **Previsioni, modalita' ombra (motore v2.14.73).** Per ogni zona e orizzonte (+1, +3, +6, +9, +12): coefficienti `reale = a + b*modello + c*vento_adesso` (ridge verso b=1, c=0), calcolati con `analisi/an3_*.py` sull'archivio (`predict_archive/*.jsonl`: campi `forecast_hN_raw`, `current_wind`, `actual_hN`; escludere Livorno dal 6/11). Il motore salva `forecast_hN_new` nel record di previsione **senza cambiare** `forecast_hN`. Tabella dei coefficienti dentro il motore con il commento del perche' e della data di calcolo. Nessuna lettura in piu' di Redis oltre alla tabella.
2. **Confronto in 2-3 settimane**: errore di `forecast_hN_new` contro `forecast_hN` e contro il grezzo, per zona, fascia di vento e orizzonte, con la prova 'solo passato'. Un'azione di sola lettura per il report.
3. **Valore 'possibile massimo'** (80 percentile dell'errore, per fascia di vento previsto) accanto al valore piu' probabile: gli eventi con vento reale >=15 kn sono sottovalutati da tutti i metodi (previsto ~14-15 contro ~20 reale).
4. Se regge: la previsione mostrata (previsioni, scheda, bot) usa il valore nuovo; poi ricalcolo mensile dei coefficienti con l'archivio.
5. **Livorno**: prima rifare il confronto contro LivornoPorto# (la serie `manual_series/livornometeo_porto.jsonl` dell'archivio), poi aggiungerla.

**Altro in sospeso**: scheda pubblica o con chiave; icona vera per la scheda; soglie e notifiche programmate nel bot; estendere la lettura fresca a Capraia#; verifica di Livorno dal 6/11 (D72); sicurezza con Opus 5.5 (D59); `!` per gli errori in mappa2/previsioni (D54); minigrafico della pressione gia' con scala minima 4 hPa (fatto).

**Numeri di riferimento** (da non rifare, solo da confrontare): MAE nodi, solo passato dal 1/10, +1/+3/+6/+9/+12 h: grezzo 2.61/3.10/3.13/3.05/2.98; nostra attuale 2.47/2.96/3.04/2.98/2.91; retta per zona 2.15/2.51/2.66/2.56/2.50; retta + vento adesso 1.86/2.36/2.62/2.58/2.53.

**Regole viste oggi** (M): ogni consegna ha un numero di versione nuovo, **senza lettere**, aggiornato in **tutti** i punti del file (intestazione, `ping`, `engine:` in fondo, ultima riga); mai la parola 'nostra' nei testi ('Previsione', non 'Previsione nostra'); riepiloghi asciutti, niente lunghe spiegazioni. Un invio di file puo' fallire la prima volta ('could not be vouched for'): si riprova una volta.


## 10. Stato dell'11/12 e piano: si rivede tutto a inizio 2027 (M, 11/12)

- **Fatto**: motore **v2.14.73** in produzione (11/12): previsione ombra. A ogni previsione si salva `forecast_hN_new` (e `shadow_v`) accanto a `forecast_hN`, che **non cambia**; tabella `SHADOW_COEF` nel motore (22 zone, Livorno esclusa); `action=shadow_report&v=N` (sola lettura) confronta grezza, attuale e nuova sulle previsioni con il misurato (finestra ~15 giorni, 30 per zona). Al primo controllo, subito dopo il deploy, era vuoto (normale). Lo script della tabella e' in `analisi/coef_tabella_previsione_ombra.py`.
- **Attenzione sui nomi**: nell'archivio `forecast_hN_raw` e' la stima dell'AI PRIMA del bias, non il modello Open-Meteo (nell'analisi del 4/12 era chiamata 'modello grezzo': le cifre valgono, la parola no).
- **Inizio 2027, in ordine**: (1) scaricare di nuovo l'archivio (zip da GitHub, Code > Download ZIP in versione desktop, o da github.dev con tasto lungo sulla cartella > Download) e aprire `shadow_report`; (2) confronto sul campo grezza/attuale/nuova per zona, fascia di vento (letta sul PREVISTO e sul REALE) e orizzonte, con la prova 'solo passato'; (3) ricalcolare la tabella con tutto l'archivio (stagione diversa), e rifare **Livorno** contro la serie `livornometeo_porto` (LivornoPorto#) dell'archivio; (4) il valore 'possibile massimo' (80 percentile) per gli eventi forti; (5) solo se regge, la previsione nuova diventa quella mostrata (previsioni, scheda, bot).
- **Nel frattempo** non si cambia niente sulle previsioni mostrate. Windfinder-Livorno resta spento (`LN_WF_ENABLED=false`): la stazione non trasmette ancora all'11/12; si riattiva solo se i campioni tornano con i minuti.

## 11. Stato del 14/12

- **Versioni**: motore **v2.14.74**, `scheda.html` v1.2, **mappa2 v1.28**, previsioni v3.20, index v5.7.53.
- **Inviti al bot (v2.14.74)**: vedi D74 in ROADMAP. Comandi di M: `invito`, `inviti`, `annulla <codice>`, `abilitati`, `revoca <id>`, `ok <id>`. Max 3 persone oltre a M, senza scadenza. Il link si puo' incollare anche in WhatsApp: apre Telegram, o l'app da installare.
- **mappa2 v1.25-v1.28**: popup delle stazioni manuali piu' brevi e tecnici. Voci: 'Lettura ultimo dato' (senza VECCHIO); 'Modelli delle HH:MM (a N min dal dato)'; '(scarto +x)'; 'Modelli: non ancora disponibili' (dato < 60 min, record orario non ancora scritto) o 'Modelli: non disponibili'; ultima riga 'Mappa: dato reale' oppure 'Mappa: dato recente, modello AROME delle HH:MM'. Etichetta di Livorno 'LivornoPorto#, N min fa' senza 'diretto' e senza VECCHIA/VECCHIO. **Le etichette Windfinder di Livorno non sono state toccate** (si rivedono se riprende). La 1.26 non esiste: lo zip `mappa2-v126` conteneva la 1.25.
- **Ipotesi da verificare**: 'Modelli: non ancora disponibili' sparisce da solo dopo qualche decina di minuti. Se resta su dati recenti il difetto e' nel motore (`manual_now`, `modello_al_dato`).
- **Costi**: ~0,13 USD/giorno piatti dal 15/11 (ROADMAP 7.5).
- **Consegna dei file**: M ha il portatile Windows e non puo' installare GitHub Desktop; github.dev da lui da' 'Unable to resolve resource' (non risolto). Usa *Add file > Upload files* su github.com (carica piu' file e cartelle in un commit; gli zip vanno estratti prima). I nomi dei file dentro lo zip restano uguali (`mappa2.html`...), il numero di versione e' solo nel nome dello zip e dentro il file.
- **Cartella docs**: contiene `analisi/` come sottocartella (script `.py`, da non eseguire: servono a ricalcolare a inizio 2027, `coef_tabella_previsione_ombra.py` e' il principale).
- **Si riparte come da sezione 10** (revisione di tutto a inizio 2027). Prima: leggere `shadow_report` dopo qualche giorno di previsioni.
