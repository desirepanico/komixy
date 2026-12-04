---
paths:
  - 'src/**/*.html'
  - 'src/index.html'
---

# Regole sugli skeleton

- **Due strumenti, in quest'ordine di scelta**: `app-image` per ogni immagine che arriverà dal backend (le copertine dei volumi: card, righe, dettaglio, miniature della ricerca). Le copertine decorative e fisse di login e schede Manga/Fumetti restano `<img>` senza skeleton, `app-skeleton` per i blocchi di dati di una chiamata (e nessuno skeleton di avvio). Non si ricostruisce a mano il contenitore con `loaded` + `<img>` + `app-skeleton`: è ciò che fa `app-image` (resta lo skeleton finché `load` o `error`, e si riaccende se cambia `src`).
- **Un solo mattone generico, `app-skeleton`** (il blocco: misure e raggio con le classi sul tag). Una pagina non scrive `animate-pulse` né un markup suo. Lo skeleton di un componente dinamico sta **dove serve**: se lo usa una sola feature, nella sua cartella `components/` (es. `discover/components/comic-card-skeleton`, usato da `app-discover-row` con `loading`), composto con `app-skeleton` e con le stesse misure del componente vero; in `shared/components` solo se lo usano due o più feature.
- Lo skeleton va **solo su ciò che è dinamico**: immagini che arrivano da `coverUrl` o da un'API, dati di una richiesta. Mai su testi traduzioni, icone, loghi e immagini statiche in `public/img` (`NgOptimizedImage`), e nemmeno su dati già in memoria.
- Un contenuto che arriva in ritardo (immagini remote, dati da una richiesta) mostra uno skeleton al suo posto, non un vuoto né un salto di layout. Si usa `app-skeleton` (`shared/components/skeleton`): non riscrivere `animate-pulse` e `bg-surface-800` nelle pagine.
- Lo skeleton ha le stesse misure del contenuto vero (le classi di larghezza, altezza e raggio vanno sul tag `app-skeleton` o sul suo contenitore), così quando il contenuto arriva nulla si sposta.
- Si mostra con `@if` su un signal (`loaded`, `loading`) e sparisce quando il contenuto è pronto, anche in caso di errore: non resta mai acceso.
- Per i dati di una chiamata al backend lo `loading` si accende prima della richiesta e si spegne nel `finally`: esempio completo in `chiamate-api.md`, sezione «Skeleton mentre la chiamata è in corso».
- È solo decorativo (`aria-hidden`, già nel componente). Se serve annunciare il caricamento, lo fa il contenitore con `aria-busy`.
- Non serve sulle pagine con contenuto statico o già in memoria (es. i segnaposto con `app-empty-state`): lo skeleton si aggiunge quando compare un caricamento vero.
- **Non c'è uno skeleton di avvio.** Mentre il browser scarica il codice dell'app (prima pagina, chunk lazy) si vede lo sfondo scuro di `index.html`, senza un finto contenuto: uno skeleton non va su pagine statiche (login, 404) né sul solo caricamento del codice, e un `index.html` leggero parte prima e non nasconde `<app-root>`. Gli skeleton compaiono solo sui dati e sulle immagini che arrivano.
