# Chalet del Benessere

Proposta visuale per il restyling del [sito attuale](https://chaletdelbenessere.com/) a Roma EUR. La demo riprende la gerarchia e i percorsi delle 21 pagine del menu, con testi e listini sintetizzati per la presentazione.

## Aprire la demo

Estrarre l’intera cartella e aprire [index.html](index.html). HTML, immagini, font, CSS e JavaScript sono locali. Non servono compilazione, server o installazioni. Le destinazioni esterne come Google Maps, i tour, WhatsApp e Facebook richiedono la rete. Telefono e posta aprono l’applicazione configurata sul dispositivo.

La richiesta di disponibilità mostra un riepilogo sul dispositivo. Non trasmette dati, non memorizza le scelte e non conferma prenotazioni. Le pagine includono `noindex, nofollow` per la fase di proposta.

## Percorsi

- La home presenta tre scatti a scorrimento manuale, la scelta dell’occasione, le sale e i servizi. Le frecce e il gesto laterale cambiano foto. Il logo riporta alla home.
- [Lo Chalet](locations/lo-chalet.html), [il Roof Garden](locations/il-roof-garden.html) e [la galleria](locations/foto.html) presentano gli spazi reali. Nella galleria si possono filtrare e ingrandire le foto. Le frecce navigano nella selezione ed Esc chiude la vista.
- [Pacchetti](index.html#pacchetti) raggruppa le dieci pagine del listino per occasione. Restano distinti i due pacchetti per bambini. L’intrattenimento ha tre pagine per fasce d’età e i servizi includono il [catering](servizi/catering.html).
- Da ciascun pacchetto o sala il pulsante principale conserva la scelta in [Prenota online](prenota-on-line.html) tramite un codice non personale. [Dove siamo](dove-siamo.html) e [Contatti](contatti.html) completano il percorso.

## Riproduzione in WordPress

La cartella è una demo statica. La fase WordPress richiede la realizzazione di un tema e il collegamento dei servizi operativi.

| Elemento della demo | Implementazione proposta |
| --- | --- |
| Palette, spazi, font e scale in [site.css](styles/site.css) | Impostazioni globali in [theme.json](https://developer.wordpress.org/themes/global-settings-and-styles/introduction-to-theme-json/), font locali e CSS del tema |
| Intestazione e piè di pagina | Parti di template comuni e blocco Navigazione a due livelli |
| Home e sale | [Pattern di blocchi](https://developer.wordpress.org/themes/patterns/introduction-to-patterns/) con Titolo, Gruppo, Immagine, Colonne, Dettagli e Pulsanti. Separatore ondulato e illustrazioni come elementi del tema |
| Pacchetti, catering, animazione | Pagine gerarchiche con modello comune, listino e rimandi editabili. Mappare i percorsi storici con estensione .html o predisporre reindirizzamenti verificati |
| Foto, filtri, carosello e menu | Media nella libreria di WordPress e adattamento di [site.js](scripts/site.js) ai blocchi. Sostituire i nomi di file statici con URL generati dal tema |
| Richiesta di disponibilità | Conservare la preselezione con identificativi stabili. Definire con il cliente destinatario, gestione date, privacy, validazione lato server, antispam e messaggi di esito |

## Materiali e punti da confermare

Il simbolo albero e pianeta deriva dal PNG fornito. Lo sfondo bianco è stato rimosso conservando il disegno. La trasparenza delle foglie più fini è approssimata. Per la stampa serve un master a risoluzione superiore.

Le immagini delle sale e del parco e le foto della galleria provengono dalle pagine pubbliche e dalla [galleria del cliente](https://chaletdelbenessere.com/locations/foto.html). Quattro dettagli illustrativi generati per la proposta sono `torta-festa`, `aperitivo`, `colori` e `disco`, incluse le relative versioni ridotte. Non documentano allestimenti realmente realizzati. Marchio e foto originali restano dei rispettivi titolari. Verificare autorizzazioni e materiali prima del riuso in produzione.

I font Fraunces e DM Sans sono distribuiti localmente, con le licenze [OFL Fraunces](assets/fonts/OFL-Fraunces.txt) e [OFL DM Sans](assets/fonts/OFL-DM-Sans.txt).

Confermare prezzi, fasce orarie, condizioni, recapiti e tour prima di andare online. Per il Roof Garden il [dettaglio sala](https://chaletdelbenessere.com/locations/il-roof-garden.html) indica il civico 3, mentre [Dove siamo](https://chaletdelbenessere.com/dove-siamo.html) indica il 13. Nella demo il 13 è il recapito generale e si suggerisce la verifica dell’ingresso con lo staff.

