# Chalet del Benessere

Proposta visuale per il restyling del [sito attuale](https://chaletdelbenessere.com/) a Roma EUR. La [demo pubblica](https://01121987r-beep.github.io/chalet-del-benessere-demo/) riprende la gerarchia e i percorsi delle 21 pagine del menu, con testi e listini sintetizzati per la presentazione.

## Aprire la demo

Estrarre l’intera cartella e aprire [index.html](index.html). HTML, immagini, font, CSS e JavaScript sono locali. Non servono compilazione, server o installazioni. Le destinazioni esterne come Google Maps, i tour, WhatsApp e Facebook richiedono la rete. Telefono e posta aprono l’applicazione configurata sul dispositivo.

Il modulo di disponibilità resta compilabile per la demo. Il pulsante «Prepara la richiesta» è disattivato anche a campi completi. Nessun dato viene inviato e nessuna data viene bloccata. Le pagine includono `noindex, nofollow` per la fase di proposta.

## Percorsi

- La testata resta fissa. È trasparente all’inizio della pagina e diventa avorio allo scorrimento o all’apertura del menu. Il logo riporta alla home.
- La testata contiene i collegamenti a [Facebook](https://www.facebook.com/ChaletdelBenessere/) e [WhatsApp](https://wa.me/393932970465) presenti sul [sito dello Chalet](https://chaletdelbenessere.com/). Il pulsante fluttuante in basso a destra apre la stessa chat, senza invio automatico. Al passaggio del mouse o con il focus da tastiera compare «Scrivici».
- La copertina della home alterna festa, parco e catering ogni otto secondi con una dissolvenza incrociata. Ogni scena ha una foto, un titolo, un testo e due collegamenti. Nei caroselli si sceglie una scena tramite i puntini, con un gesto laterale o con i tasti direzionali. La selezione manuale ferma la rotazione. Il puntino attivo permette di fermarla o riattivarla. Durante la navigazione da tastiera la rotazione resta sospesa finché il focus è nel carosello. Con la riduzione del movimento attiva sul dispositivo, il cambio è solo manuale e immediato.
- [Lo Chalet](locations/lo-chalet.html) e [il Roof Garden](locations/il-roof-garden.html) presentano gli spazi reali. «Gli spazi della festa» mostra una foto alla volta. I puntini e il gesto laterale permettono di scegliere la foto. Il collegamento «Tutte le foto» porta alla [galleria](locations/foto.html), dove si possono filtrare e ingrandire le immagini. «Precedente» e «Successiva» scorrono la selezione. Esc chiude la vista.
- [Pacchetti](index.html#pacchetti) raggruppa le dieci pagine del listino per occasione. Restano distinti i due pacchetti per bambini. L’intrattenimento ha tre pagine per fasce d’età e i servizi includono il [catering](servizi/catering.html).
- Le immagini dei pacchetti cambiano quando si apre una voce. Su desktop la sezione riserva lo spazio per due righe di pulsanti affiancati. Su smartphone ogni pulsante occupa una riga. La sezione Servizi mostra un’anteprima fotografica al passaggio del mouse o con il focus da tastiera. Con un tocco si apre direttamente la pagina del servizio.
- Da ciascun pacchetto o sala il pulsante principale conserva la scelta in [Prenota online](prenota-on-line.html) tramite un codice non personale.
- [Dove siamo](dove-siamo.html) spiega come arrivare in auto. [Contatti](contatti.html) riunisce i recapiti e gli orari. Entrambe le pagine mostrano la stessa mappa anche offline. Selezionandola si apre il percorso in Google Maps quando si è connessi.

## Caricamento su smartphone e tablet

Le foto in `assets/images/mobile/` sono varianti AVIF leggere. La torta e l'aperitivo hanno un taglio dedicato per schermi fino a 520 pixel e uno più ampio fino a 1024 pixel. I tag `picture` mantengono le versioni WebP per i browser che ne hanno bisogno. Le varianti del logo da 72 e 100 pixel sono pensate per la testata sui dispositivi mobili.

Su schermi sotto i 760 pixel la galleria usa miniature AVIF da 320 × 240 pixel in `assets/images/miniature/`. La vista «Tutte» dispone le foto su tre colonne. Fino a 520 pixel, selezionando una categoria si passa a due colonne. Un lettore di schermo può annunciare quante foto restano dopo il filtro. Toccando una miniatura si apre la foto grande in formato WebP.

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
| Dove siamo e Contatti | Blocco Copertina per la foto di Dove siamo. Mappa condivisa tramite un pattern sincronizzato con segnaposto, credito e link alle indicazioni |
| Pacchetti, Intrattenimento e Servizi | Lo stesso blocco Copertina di Dove siamo, con foto in evidenza, categoria, titolo, pulsante di disponibilità e onda SVG del tema. Sotto, un blocco Colonne con descrizione e listino a sinistra e rimandi a destra. Conservare la preselezione dei pacchetti e i percorsi storici con estensione .html o predisporre reindirizzamenti verificati |
| Foto, filtri, carosello e menu | Media nella libreria di WordPress e adattamento di [site.js](scripts/site.js) ai blocchi. Sostituire i nomi di file statici con URL generati dal tema |
| Richiesta di disponibilità | Conservare la preselezione con identificativi stabili. Definire con il cliente destinatario, gestione date, privacy, validazione lato server, antispam e messaggi di esito |

## Materiali e punti da confermare

La copertina di Dove siamo usa la [foto della terrazza del Roof Garden](https://www.chaletdelbenessere.com/images/FOTOGALLERY/20240421_103607.jpg) della galleria ufficiale. I due file `dove-siamo.avif` in `assets/images/` e `assets/images/mobile/` offrono un taglio panoramico e uno verticale.

La [mappa di Roma EUR](assets/images/mappa-roma-eur.svg) usa dati © [OpenStreetMap e contributori](https://www.openstreetmap.org/copyright), disponibili con [licenza ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Il segnaposto corrisponde alle coordinate 41.79143, 12.42768 indicate nella mappa di [Dove siamo](https://www.chaletdelbenessere.com/dove-siamo.html). Conservare il credito visibile anche nel tema WordPress.

Il simbolo albero e pianeta deriva dal PNG fornito. Lo sfondo bianco è stato rimosso conservando il disegno. La trasparenza delle foglie più fini è approssimata. Per la stampa serve un master a risoluzione superiore.

Le immagini delle sale e del parco e le foto della galleria provengono dalle pagine pubbliche e dalla [galleria del cliente](https://chaletdelbenessere.com/locations/foto.html). Quattro dettagli illustrativi generati per la proposta sono `torta-festa`, `aperitivo`, `colori` e `disco`, incluse le relative versioni ridotte. Non documentano allestimenti realmente realizzati. Marchio e foto originali restano dei rispettivi titolari. Verificare autorizzazioni e materiali prima del riuso in produzione.

I font [Fraunces](https://fonts.google.com/specimen/Fraunces) e DM Sans sono distribuiti localmente, con le licenze [OFL Fraunces](assets/fonts/OFL-Fraunces.txt) e [OFL DM Sans](assets/fonts/OFL-DM-Sans.txt). Per ridurre i tempi di apertura, il tema usa Fraunces Semibold per i titoli e una variante Bold limitata alle lettere del nome dello Chalet per la testata. Il file variabile completo rimane disponibile per il progetto grafico. Se cambia il nome del sito occorre aggiornare la variante della testata.

I tracciati SVG [Facebook](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/facebook-f.svg) e [WhatsApp](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/whatsapp.svg) provengono da [Font Awesome Free 6.7.2](https://fontawesome.com/license/free), © 2024 Fonticons, Inc., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le icone sono integrate nell’HTML, con dimensioni e colori adattati alla demo.

Confermare prezzi, fasce orarie, condizioni, recapiti e tour prima di andare online. Per il Roof Garden il [dettaglio sala](https://chaletdelbenessere.com/locations/il-roof-garden.html) indica il civico 3, mentre [Dove siamo](https://chaletdelbenessere.com/dove-siamo.html) indica il 13. Nella demo il 13 è il recapito generale e si suggerisce la verifica dell’ingresso con lo staff.

