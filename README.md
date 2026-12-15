# Chalet del Benessere

Proposta visuale per il restyling del [sito attuale](https://chaletdelbenessere.com/) a Roma EUR. La [demo pubblica](https://01121987r-beep.github.io/chalet-del-benessere-demo/) riprende la gerarchia e i percorsi delle 21 pagine del menu, con testi e listini sintetizzati per la presentazione.

## Aprire la demo

Estrarre l’intera cartella e aprire [index.html](index.html). HTML, immagini, font, CSS e JavaScript sono locali. Non servono compilazione, server o installazioni. Le destinazioni esterne come Google Maps, i tour, WhatsApp e Facebook richiedono la rete. Telefono e posta aprono l’applicazione configurata sul dispositivo.

La richiesta di disponibilità mostra un riepilogo sul dispositivo. Non trasmette dati, non memorizza le scelte e non conferma prenotazioni. Le pagine includono `noindex, nofollow` per la fase di proposta.

## Percorsi

- La testata resta fissa. È trasparente all’inizio della pagina e diventa avorio allo scorrimento o all’apertura del menu. Il logo riporta alla home.
- La testata contiene i collegamenti a [Facebook](https://www.facebook.com/ChaletdelBenessere/) e [WhatsApp](https://wa.me/393932970465) presenti sul [sito dello Chalet](https://chaletdelbenessere.com/). Il pulsante fluttuante in basso a destra apre la stessa chat, senza invio automatico. Al passaggio del mouse o con il focus da tastiera compare «Scrivici».
- La copertina della home alterna festa, parco e catering ogni otto secondi con una dissolvenza incrociata. Ogni scena ha una foto, un titolo, un testo e due collegamenti. Per scegliere una scena si possono usare i tre puntini o un gesto laterale sullo schermo tattile. Con la riduzione del movimento attiva sul dispositivo, il cambio è solo manuale e immediato.
- [Lo Chalet](locations/lo-chalet.html), [il Roof Garden](locations/il-roof-garden.html) e [la galleria](locations/foto.html) presentano gli spazi reali. Nella galleria si possono filtrare e ingrandire le foto. «Precedente» e «Successiva» scorrono la selezione. Esc chiude la vista.
- [Pacchetti](index.html#pacchetti) raggruppa le dieci pagine del listino per occasione. Restano distinti i due pacchetti per bambini. L’intrattenimento ha tre pagine per fasce d’età e i servizi includono il [catering](servizi/catering.html).
- Le immagini dei pacchetti cambiano quando si apre una voce. La sezione Servizi mostra un’anteprima fotografica al passaggio del mouse o con il focus da tastiera. Con un tocco si apre direttamente la pagina del servizio.
- Da ciascun pacchetto o sala il pulsante principale conserva la scelta in [Prenota online](prenota-on-line.html) tramite un codice non personale. [Dove siamo](dove-siamo.html) e [Contatti](contatti.html) completano il percorso.

## Caricamento su smartphone e tablet

Le foto in `assets/images/mobile/` sono varianti AVIF leggere. I tag `picture` mantengono le versioni WebP per i browser che ne hanno bisogno. La galleria carica la foto grande quando si apre l’ingrandimento. Il logo ha una variante WebP da 100 pixel di larghezza.

La home dà priorità alla foto iniziale e prepara la successiva poco prima della dissolvenza. Quando il browser segnala il risparmio dati evita il precaricamento delle scene successive. Su schermi fino a 1024 pixel il pulsante fluttuante si nasconde mentre è visibile il modulo di disponibilità. WhatsApp resta raggiungibile dalla testata.

## Riproduzione in WordPress

La cartella è una demo statica. La fase WordPress richiede la realizzazione di un tema e il collegamento dei servizi operativi.

| Elemento della demo | Implementazione proposta |
| --- | --- |
| Palette, spazi, font e scale in [site.css](styles/site.css) | Impostazioni globali in [theme.json](https://developer.wordpress.org/themes/global-settings-and-styles/introduction-to-theme-json/), font locali e CSS del tema |
| Intestazione e piè di pagina | Parti di template comuni e blocco Navigazione a due livelli |
| Social e chat | Blocco [Icone social](https://wordpress.org/documentation/article/social-icons/) in modalità solo loghi nella testata. Link WhatsApp nella parte di template del footer, con classe `chat-link`, icona, etichetta e posizione fissa gestite dal CSS del tema |
| Copertina della home | Un [pattern](https://developer.wordpress.org/themes/patterns/introduction-to-patterns/) con un blocco Gruppo per scena. Foto, titolo, testo e pulsanti restano modificabili nell’editor. Il tema [carica CSS e JavaScript](https://developer.wordpress.org/themes/core-concepts/including-assets/) per il movimento e gestisce i controlli comuni al di fuori dei singoli gruppi |
| Home e sale | [Pattern di blocchi](https://developer.wordpress.org/themes/patterns/introduction-to-patterns/) con Titolo, Gruppo, Immagine, Colonne, Dettagli e Pulsanti. Gruppi a larghezza piena per le foto di pacchetti e servizi. Associare a ogni voce l’immagine di anteprima scelta nella libreria media |
| Pacchetti, catering, animazione | Pagine gerarchiche con modello comune, listino e rimandi editabili. Mappare i percorsi storici con estensione .html o predisporre reindirizzamenti verificati |
| Foto, filtri, carosello e menu | Media nella libreria di WordPress e adattamento di [site.js](scripts/site.js) ai blocchi. Sostituire i nomi di file statici con URL generati dal tema |
| Richiesta di disponibilità | Conservare la preselezione con identificativi stabili. Definire con il cliente destinatario, gestione date, privacy, validazione lato server, antispam e messaggi di esito |

## Materiali e punti da confermare

Il simbolo albero e pianeta deriva dal PNG fornito. Lo sfondo bianco è stato rimosso conservando il disegno. La trasparenza delle foglie più fini è approssimata. Per la stampa serve un master a risoluzione superiore.

Le immagini delle sale e del parco e le foto della galleria provengono dalle pagine pubbliche e dalla [galleria del cliente](https://chaletdelbenessere.com/locations/foto.html). Quattro dettagli illustrativi generati per la proposta sono `torta-festa`, `aperitivo`, `colori` e `disco`, incluse le relative versioni ridotte. Non documentano allestimenti realmente realizzati. Marchio e foto originali restano dei rispettivi titolari. Verificare autorizzazioni e materiali prima del riuso in produzione.

I font Fraunces e DM Sans sono distribuiti localmente, con le licenze [OFL Fraunces](assets/fonts/OFL-Fraunces.txt) e [OFL DM Sans](assets/fonts/OFL-DM-Sans.txt).

I tracciati SVG [Facebook](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/facebook-f.svg) e [WhatsApp](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/whatsapp.svg) provengono da [Font Awesome Free 6.7.2](https://fontawesome.com/license/free), © 2024 Fonticons, Inc., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le icone sono integrate nell’HTML, con dimensioni e colori adattati alla demo.

Confermare prezzi, fasce orarie, condizioni, recapiti e tour prima di andare online. Per il Roof Garden il [dettaglio sala](https://chaletdelbenessere.com/locations/il-roof-garden.html) indica il civico 3, mentre [Dove siamo](https://chaletdelbenessere.com/dove-siamo.html) indica il 13. Nella demo il 13 è il recapito generale e si suggerisce la verifica dell’ingresso con lo staff.

