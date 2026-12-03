# Scheda dati del festival Segnale

## Fonte dei dati

I dati di eventi e sedi sono conservati in un foglio Google pubblicato sul web
in formato CSV. La pagina `programma.html` legge le schede `eventi` e `sedi`
dal foglio; non legge i file JSON della repository. I JSON possono restare
nella cartella `dati/` come copia.

Chi cura il sito aggiorna eventi e sedi modificando le rispettive schede del
foglio. Le modifiche non richiedono di cambiare il codice o fare un commit.
I dati pubblicati sono leggibili da chiunque abbia i relativi indirizzi CSV.

Nel CSV tutti i valori vengono letti come testo, inclusi gli identificativi
`id` e `sede_id`. Per date e orari si usano i formati `AAAA-MM-GG` e `HH:MM`.

## Entità: Evento

La scheda `eventi` ha queste colonne, con i nomi riportati nella prima riga:

| Campo | Tipo logico | Esempio |
|---|---|---|
| `id` | identificativo intero, letto dal CSV come testo | `1` |
| `titolo` | testo | `Lettere in movimento` |
| `data` | data in formato `AAAA-MM-GG` | `2026-06-12` |
| `orario` | ora in formato `HH:MM` | `10:00` |
| `categoria` | testo | `Incontro` |
| `descrizione` | testo | `Come cambia un messaggio quando cambiano le lettere? Un incontro su tipografia, ritmo e comunicazione visiva.` |
| `immagine` | percorso di un file | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | testo alternativo | `Lettere geometriche disposte su una griglia` |
| `sede_id` | identificativo della sede, letto dal CSV come testo | `1` |

**Chiave primaria:** `id`, univoco e stabile.

## Entità: Sede

La scheda `sedi` ha queste colonne, con i nomi riportati nella prima riga:

| Campo | Tipo logico | Esempio |
|---|---|---|
| `id` | identificativo intero, letto dal CSV come testo | `1` |
| `nome` | testo | `Spazio Forma — Sede centrale` |
| `indirizzo` | testo | `Corso Duca degli Abruzzi 24, Torino` |

**Chiave primaria:** `id`, univoco e stabile.

## Relazione

Una sede può ospitare più eventi; ogni evento si svolge in una sola sede.
Il campo `Evento.sede_id` fa riferimento a `Sede.id`.

Se un evento fa riferimento a un `sede_id` che non esiste nella scheda `sedi`,
il programma mostra «Sede da definire».

## Quantità

I dati attualmente previsti comprendono sei eventi e tre sedi.

## Contenuto del sito

La pagina del programma mostra gli eventi con titolo, data, orario, categoria,
descrizione, immagine e sede. La pagina delle informazioni mostra le sedi con
nome e indirizzo.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        string id PK
        string nome
        string indirizzo
    }
    EVENTO {
        string id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine\_alt
        string sede\_id FK
    }

## Dove sono i dati

I dati di eventi e sedi sono archiviati nel progetto Supabase e si aggiornano
dal pannello, senza modificare il codice o fare un commit.

### Tabella `sedi`

Contiene una riga per ogni sede.

- `id`: numero intero, chiave primaria.
- `luogo`: testo, nome della sede mostrato nel sito.
- `indirizzo`: testo.
- `immagine`: testo, URL della fotografia.
- `immagine_alt`: testo, descrizione alternativa della fotografia.
- `latitudine`: numero decimale.
- `longitudine`: numero decimale.
- Gli eventuali altri campi già presenti nella tabella sono descritti nella
  scheda dati del progetto.

### Tabella `eventi`

Contiene una riga per ogni evento.

- `id`: numero intero, chiave primaria.
- `titolo`, `data`, `orario`, `categoria`: testo.
- `sede_id`: numero intero; chiave esterna che fa riferimento a `sedi.id`.
- Gli altri campi della tabella mantengono i nomi e i tipi definiti nei dati
  del progetto.

### Accesso

La Row Level Security è attiva. Gli utenti anonimi possono leggere i dati,
ma non inserirli, modificarli o cancellarli. Le modifiche si fanno dal
pannello di Supabase.
