# Scheda dati del festival Segnale

## Entità: Evento

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero intero | `1` |
| `titolo` | testo | `"Lettere in movimento"` |
| `data` | data in formato `AAAA-MM-GG` | `"2026-06-12"` |
| `orario` | ora in formato `HH:MM` | `"10:00"` |
| `categoria` | testo | `"Incontro"` |
| `descrizione` | testo | `"Come cambia un messaggio quando cambiano le lettere? Un incontro su tipografia, ritmo e comunicazione visiva."` |
| `immagine` | percorso di un file | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | testo alternativo | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | numero intero | `1` |

**Chiave primaria:** `id`, numerico, univoco nell’entità e stabile.

## Entità: Sede

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero intero | `1` |
| `nome` | testo | `"Officina Nord — Sede di Mirafiori"` |
| `indirizzo` | testo | `"Corso Luigi Settembrini 178, Torino"` |

**Chiave primaria:** `id`, numerico, univoco nell’entità e stabile.

## Relazione

Una sede può ospitare più eventi; ogni evento si svolge in una sola sede. Il campo `Evento.sede_id` fa riferimento a `Sede.id`.

## Quantità

I dati comprendono sei eventi e tre sedi.

## Aggiornamento dei dati

Chi cura il sito aggiorna i dati modificando i file JSON nella repository e pubblica le modifiche insieme al sito.

## Contenuto della pagina

La pagina del programma mostra i sei eventi con titolo, data, orario, categoria, descrizione, immagine e sede. La pagina delle informazioni mostra le tre sedi con nome, indirizzo e indicazioni.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        int id PK
        string nome
        string indirizzo
    }
    EVENTO {
        int id PK
        string titolo
        date data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine\_alt
        int sede\_id FK
    }
