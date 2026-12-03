const SUPABASE_URL = 'https://wvqqdixgiojyykyzqopt.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_TX1jWUKTFalpGA9LoHfGcQ_zGHR95-l';
const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

async function caricaInfoLuoghi() {
  const stato = document.getElementById('sedi-stato');
  const schede = document.getElementById('sedi-cards');
  const statoGalleria = document.getElementById('galleria-stato');
  const galleria = document.querySelector('.luoghi-swiper .swiper-wrapper');

  try {
    const [risultatoSedi, risultatoEventi] = await Promise.all([
      db.from('sedi').select('*'),
      db.from('eventi').select('*')
    ]);

    if (risultatoSedi.error) throw risultatoSedi.error;
    if (risultatoEventi.error) throw risultatoEventi.error;

    const sedi = risultatoSedi.data ?? [];
    const eventi = risultatoEventi.data ?? [];

    if (sedi.length === 0) {
      stato.textContent = 'Nessuna sede disponibile.';
      statoGalleria.textContent = 'Nessuna fotografia disponibile.';
      return;
    }

    stato.textContent = '';
    statoGalleria.textContent = '';
    schede.replaceChildren();
    galleria.replaceChildren();

    for (const sede of sedi) {
      const nome = sede.luogo || 'Sede';
      const card = document.createElement('article');
      card.className = 'venue-card';

      const titolo = document.createElement('h3');
      titolo.textContent = nome;

      const indirizzo = document.createElement('p');
      indirizzo.textContent = sede.indirizzo || 'Indirizzo non disponibile';

      card.append(titolo, indirizzo);

      if (sede.indirizzo) {
        const link = document.createElement('a');
        link.href =
          'https://www.google.com/maps/dir/?api=1&destination=' +
          encodeURIComponent(sede.indirizzo + ', Torino');
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Indicazioni per ' + nome;
        card.append(link);
      }

      const eventiSede = eventi.filter(
        evento => String(evento.sede_id) === String(sede.id)
      );

      const titoloEventi = document.createElement('h4');
      titoloEventi.textContent = 'Eventi ospitati';
      card.append(titoloEventi);

      if (eventiSede.length === 0) {
        const nessunEvento = document.createElement('p');
        nessunEvento.textContent = 'Nessun evento in questa sede.';
        card.append(nessunEvento);
      } else {
        const lista = document.createElement('ul');
        for (const evento of eventiSede) {
          const voce = document.createElement('li');
          voce.textContent = evento.titolo;
          lista.append(voce);
        }
        card.append(lista);
      }

      schede.append(card);

      if (sede.immagine) {
        const figura = document.createElement('figure');
        figura.className = 'swiper-slide';

        const immagine = document.createElement('img');
        immagine.src = sede.immagine;
        immagine.alt = sede.immagine_alt || nome;
        immagine.width = 1200;
        immagine.height = 675;

        const didascalia = document.createElement('figcaption');
        const nomeDidascalia = document.createElement('strong');
        nomeDidascalia.textContent = nome;
        const indirizzoDidascalia = document.createElement('span');
        indirizzoDidascalia.textContent =
          sede.indirizzo || 'Indirizzo non disponibile';

        didascalia.append(nomeDidascalia, indirizzoDidascalia);
        figura.append(immagine, didascalia);
        galleria.append(figura);
      }
    }

    if (galleria.children.length > 0 && typeof Swiper !== 'undefined') {
      const elementoSwiper = document.querySelector('.luoghi-swiper');
      new Swiper(elementoSwiper, {
        slidesPerView: 1,
        navigation: {
          nextEl: elementoSwiper.querySelector('.swiper-button-next'),
          prevEl: elementoSwiper.querySelector('.swiper-button-prev')
        }
      });
    }
  } catch (errore) {
    console.error('Errore nel caricamento delle sedi:', errore);
    stato.textContent = 'Non è stato possibile caricare le sedi. Riprova più tardi.';
    statoGalleria.textContent =
      'Non è stato possibile caricare la galleria. Riprova più tardi.';
  }
}

caricaInfoLuoghi();
