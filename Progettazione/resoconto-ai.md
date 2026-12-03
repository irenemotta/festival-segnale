Sessione 1

Ho usato l’AI per completare il sito Segnale: caricamento degli eventi e delle sedi da JSON, gestione di errori e sedi mancanti, sezione meteo con Open-Meteo e revisione della struttura HTML.

Ho organizzato i dati in eventi.json e sedi.json e documentato la relazione tra eventi e sedi in dati/SCHEMA.md.

Ho chiesto un miglioramento grafico per il meteo, coerente con lo stile del sito: la proposta usa un fondo crema, un accento arancione e riquadri responsive per i dati.

La difficoltà principale è stata capire dove aggiungere il codice; l’AI ha indicato la riga esatta da modificare.

## Sessione 2 — Lettura dei dati dal foglio Google

Ho chiesto assistenza all’AI per convertire i dati di `eventi.json` e
`sedi.json` in CSV, mantenendo i nomi dei campi e controllando che i dati
comprendessero sei eventi e tre sedi. Ho poi usato gli indirizzi CSV pubblicati
per aggiornare `programma.html`, in modo che legga eventi e sedi dal foglio
Google con Papa Parse invece che dai file JSON. Il codice mantiene le schede
degli eventi, il nome della sede e i messaggi di caricamento, elenco vuoto ed
errore; se una sede non viene trovata mostra «Sede da definire».

Ho chiesto all’AI di aggiornare anche `dati/SCHEMA.md`, specificando che i dati
vengono letti dalle schede pubblicate `eventi` e `sedi` e che nel CSV tutti i
valori, compresi gli identificativi, sono letti come testo.

### Verifiche

- [ ] Ho controllato che il CSV associato a `URL_EVENTI` contenga gli eventi e
      quello associato a `URL_SEDI` contenga le sedi.
- [ ] Ho verificato con Live Preview che il Programma carichi eventi e sedi.
- [ ] Ho cambiato temporaneamente il nome di una sede nel foglio e verificato
      che il Programma mostri il nome aggiornato.
- [ ] Ho provato un `sede_id` inesistente e verificato che compaia
      «Sede da definire».
- [ ] Ho lasciato la scheda degli eventi con la sola riga delle intestazioni e
      verificato il messaggio di elenco vuoto.
- [ ] Ho provato un indirizzo CSV errato e verificato il messaggio d’errore;
      poi ho ripristinato l’indirizzo corretto.
- [ ] Ho controllato il sito a larghezza telefono e computer, compreso il meteo.
- [ ] Ho pubblicato il sito e verificato il Programma nella versione pubblica.

La sezione facoltativa «Notizie da Torino» non è stata realizzata.

## Sessione 3

### Obiettivo
Completare e rifinire la migrazione delle pagine “Programma” e “Info e luoghi” a Supabase.

### Attività
- Verificato il funzionamento della pagina “Info e luoghi” dopo la migrazione a Supabase.
- Rifinito l’aspetto delle schede delle sedi con CSS coerente con la palette del sito, mantenendo uno stile distinto dalle altre sezioni.
- Preparati gli aggiornamenti da riportare in `dati/SCHEMA.md`: tabelle `sedi` ed `eventi`, campi, relazione tra `eventi.sede_id` e `sedi.id` e regole di accesso in sola lettura.

### Verifica
L’utente ha confermato che le schede delle sedi funzionano dopo l’applicazione dello stile. L’aggiornamento di `dati/SCHEMA.md` e la verifica della versione pubblica su GitHub Pages restano da controllare.
