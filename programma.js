// 1. Elementi della pagina e dati caricati.
const elenco = document.getElementById('event-grid');
const messaggio = document.getElementById('eventi-stato');
let eventi = [];
let sedi = [];

const SUPABASE_URL = 'https://wvqqdixgiojyykyzqopt.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_TX1jWUKTFalpGA9LoHfGcQ_zGHR95-l';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function dataLeggibile(data) {
  const giorno = new Date(data + 'T12:00:00');
  return giorno.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
}

// Legge un CSV pubblicato sul web. I valori, inclusi gli ID, restano testo.
async function leggiTabella(nomeTabella) {
  const { data, error } = await db
    .from(nomeTabella)
    .select('*');

  if (error) {
    throw error;
  }

  return data ?? [];
}


// Ogni evento trova la propria sede attraverso la chiave esterna.
function creaScheda(evento) {
  const sede = sedi.find(sede => sede.id === evento.sede_id);
  if (!sede) {
    console.warn('Sede inesistente per evento', evento.id, evento.sede_id);
  }

  const scheda = creaElemento('article', 'event-card');
  const immagine = creaElemento('img');
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;

  const corpo = creaElemento('div', 'event-body');
  const meta = creaElemento(
    'p',
    'event-meta',
    dataLeggibile(evento.data) + ' · ' + evento.orario + ' · ' + evento.categoria
  );
  const titolo = creaElemento('h3', '', evento.titolo);
  const descrizione = creaElemento('p', '', evento.descrizione);
  const luogo = creaElemento('p', 'event-place');
  const etichetta = creaElemento('strong', '', 'Sede: ');

  luogo.appendChild(etichetta);
  luogo.appendChild(
    document.createTextNode(sede ? sede.nome : 'Sede da definire')
  );

  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(immagine, corpo);
  return scheda;
}

// Elenco vuoto oppure una scheda per ogni evento.
function mostraProgramma() {
  elenco.replaceChildren();

  if (eventi.length === 0) {
    messaggio.textContent = 'Nessun evento in programma.';
    return;
  }

  messaggio.textContent = eventi.length === 1
    ? '1 evento in programma.'
    : eventi.length + ' eventi in programma.';

  for (const evento of eventi) {
    elenco.appendChild(creaScheda(evento));
  }
}

// Carica eventi e sedi da Supabase.

async function caricaProgramma() {
  elenco.replaceChildren();
  messaggio.textContent = 'Caricamento del programma…';

  try {
    const [datiEventi, datiSedi] = await Promise.all([
      leggiTabella('eventi'),
      leggiTabella('sedi')
    ]);

    eventi = datiEventi;
    sedi = datiSedi;
    mostraProgramma();
  } catch (errore) {
    elenco.replaceChildren();
    messaggio.textContent =
      'Il programma non è disponibile. Riprova più tardi.';
    console.error(errore);
  }
}
caricaProgramma();
