# Dispensa v1.0.0 - installazione

Nuovi file: `api/dispensa.js`, `dispensa.html`. Modificato: `vercel.json` (una riga: maxDuration 30 s per dispensa.js, perche' la chiamata a Claude puo' superare i 10 s predefiniti). Nessun file di Nautilus toccato, nessuna chiave Redis di Nautilus usata (tutto sotto il prefisso `dispensa:`).

## 1. Caricamento su GitHub (repository Nautilus)
Add file -> Upload files. Trascina `dispensa.html` e `vercel.json` (sostituisce quello esistente) nella radice, e il file `dispensa.js` dentro la cartella `api` (trascina la cartella `api` dello zip: GitHub la riconosce e la unisce a quella esistente). Controlla nel commit che siano 3 file e che `api/` contenga solo `dispensa.js` come nuovo.

## 2. Chiavi personali (Vercel -> Settings -> Environment Variables)
Nome: `DISPENSA_KEYS`. Valore: `M:chiave1,Nome2:chiave2` (nome, due punti, chiave; le persone separate da virgola). Ogni persona ha la sua chiave: serve a sapere chi ha inserito cosa, e a togliere l'accesso a una sola persona.
Chiave casuale (PowerShell): `-join ((48..57)+(97..122) | Get-Random -Count 32 | % {[char]$_})`
Poi Redeploy. Opzionale: `DISPENSA_MODEL` (predefinito `claude-sonnet-4-6`, lo stesso che gia' funziona in Nautilus).
Gia' presenti e usate: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `ANTHROPIC_KEY`.

## 3. Prima prova
`https://nautilus-red.vercel.app/api/dispensa?action=ping` deve rispondere `v: 1.0.0`.
Poi, su ogni telefono: `https://nautilus-red.vercel.app/dispensa.html#k=LA_TUA_CHIAVE` (la chiave viene salvata e tolta dall'indirizzo). Safari -> Condividi -> Aggiungi alla schermata Home.
Prova dalla pagina: scrivi nella casella "latte, scade il 22 dicembre, frigo" e premi Aggiungi.

## 4. Comando Rapido "Spesa" (iPhone, app Comandi)
Questi passi non li ho potuti provare su un iPhone: i nomi delle azioni in italiano possono differire leggermente.
1. Nuovo comando, nome **Spesa**.
2. Variabile: azione "Testo" vuoto -> "Imposta variabile" `Lista`.
3. "Ripeti" 20 volte, dentro:
   - "Detta testo": lingua Italiano, Interrompi: **Dopo pausa**.
   - "Se" `Testo dettato` **contiene** `fine`:
       - "Ottieni contenuti URL": `https://nautilus-red.vercel.app/api/dispensa?action=add&fmt=text`, Metodo POST, Intestazione `x-dispensa-key` = la tua chiave, Corpo richiesta JSON con campo Testo `text` = variabile `Lista`.
       - "Pronuncia testo": `Contenuti URL`.
       - "Interrompi questo comando".
   - "Altrimenti": "Aggiungi alla variabile" `Lista` il `Testo dettato` (con a capo).
4. Avvio senza mani: "Ehi Siri, Spesa". In alternativa Impostazioni -> Accessibilita' -> Tocco -> Tocco sul retro -> Doppio tocco -> Spesa.
Come si usa: avvii, detti un prodotto alla volta ("latte, scade il 22 dicembre, frigo"), alla fine dici "fine": viene mandato tutto in un'unica richiesta e il telefono risponde "Aggiunti N prodotti, K da confermare".
Comando **Usato**: uguale ma con `action=use`, una sola dettatura ("ho finito il latte, meta' mozzarella").

## 5. Avviso mattutino
Comandi -> Automazione -> Ora del giorno -> 08:00, ogni giorno, **Esegui subito**. Azioni: "Ottieni contenuti URL" `https://nautilus-red.vercel.app/api/dispensa?action=brief&fmt=text` (GET, intestazione con la chiave) -> "Pronuncia testo" + "Mostra notifica" con lo stesso testo. Da provare se la voce parte a telefono bloccato; la notifica scritta resta come promemoria.

## Note
- Gli inserimenti con data o posizione mancante o dubbia finiscono in "Da confermare" in cima alla pagina; la data stimata dal server (nessuna scadenza detta) e' segnata con ~.
- Lo scarico per voce toglie sempre un solo articolo, quello piu' vicino a scadere, salvo che tu dica "tutti".
- Il testo dettato di ogni operazione resta nel registro (`action=log`, ultime 50): se una dettatura non viene capita non si perde.
