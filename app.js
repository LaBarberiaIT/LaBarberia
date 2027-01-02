import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// ---------- CONFIGURAZIONE ----------
const SUPABASE_URL = 'https://zqpdzhauirembfcphzdg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RiqlAyj7qLzz77cDwecwcQ_a0DPem7H';
const VAPID_PUBLIC = 'BLvs-fIdOsrvxWN3uP_uogtObIWI7PF7VL23d6W9fxjEvF8Fny2M_HB-GbS-SKaUfqiG05JBJ6Qpz1QIpgfzhbg'; // chiave pubblica notifiche
const EMAIL_DOMAIN = 'clienti.labarberia.app'; // il cliente non la vede mai
const FALLBACK_ORIGIN = { lat: 41.8029386, lng: 12.226222 }; // punto di partenza fisso: WWG Fuel, Viale Coccia di Morto 215, Focene

const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const root = document.getElementById('app');

const S = { loading: true, session: null, profile: null, tab: null, form: {}, data: {}, modal: null, clientId: null, busy: false };

// ---------- UTILITA ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const B = (n) => `${esc(n)}<span class="coin">B</span>`;
/*I18N-START*/
// ---------- LINGUE (italiano predefinito, inglese, spagnolo) ----------
const I18N = {"en":{"+ Aggiungi cliente":"+ Add client","+ Aggiungi premio":"+ Add reward","+ Aggiungi prodotto":"+ Add product","+ Aggiungi servizio":"+ Add service","+ Nuovo appuntamento":"+ New appointment","+ trasferta":"+ travel fee","← Tutti i clienti":"← All clients","A domicilio":"At your home","Accetta":"Accept","Accetta comunque":"Accept anyway","Account approvato.":"Account approved.","Account eliminato.":"Account deleted.","Account in attesa":"Account pending","Account non ancora approvato":"Account not approved yet","Account rifiutato.":"Account refused.","Aggiungi a Google Calendar":"Add to Google Calendar","Aggiungi a schermata Home":"Add to Home Screen","Aggiungi alla schermata Home":"Add to Home Screen","Aggiungi chiusura":"Add closure","Aggiungi l'app al telefono":"Add the app to your phone","Aggiungi":"Add","Agenda":"Schedule","Ancora nessun cliente registrato.":"No registered clients yet.","Cerca cliente per nome o telefono":"Search client by name or phone","Nessun cliente trovato.":"No client found.","Ancora nessun movimento.":"No activity yet.","Ancora nessuna recensione.":"No reviews yet.","Ancora niente in questo periodo.":"Nothing in this period yet.","Annulla appuntamento":"Cancel appointment","Annulla richiesta":"Cancel request","Annulla":"Cancel","Annullare l'appuntamento?":"Cancel the appointment?","Annullata":"Cancelled","App già installata su questo telefono.":"App already installed on this phone.","Appuntamento annullato.":"Appointment cancelled.","Appuntamento creato e confermato.":"Appointment created and confirmed.","Apertura":"Opening","Apri il percorso in Maps ·":"Open the route in Maps ·","Apri in Maps":"Open in Maps","Apri questa pagina con":"Open this page with","Approva":"Approve","Area barbiere":"Barber area","Arrivano quando il cliente valuta un servizio completato.":"They arrive when a client rates a completed service.","Attiva le notifiche":"Turn on notifications","B incluso":"B included","Backup dati":"Data backup","Backup scaricato.":"Backup downloaded.","Blocca orari":"Block times","Blocca tutta la giornata":"Block the whole day","Cancella per sempre prenotazioni, punti e indirizzi. Potrai registrarti di nuovo da zero.":"Permanently deletes bookings, points and addresses. You can sign up again from scratch.","Cancella prenotazioni, punti e note. Il cliente potrà registrarsi di nuovo da zero.":"Deletes bookings, points and notes. The client can sign up again from scratch.","Caricamento…":"Loading…","Chi lo inquadra o apre il link può registrarsi. Ogni nuovo account viene approvato dal barbiere.":"Anyone who scans it or opens the link can sign up. Every new account is approved by the barber.","Chiama":"Call","Chiusura":"Closing","Città":"City","Cliente aggiornato.":"Client updated.","Cliente aggiunto.":"Client added.","Cliente eliminato.":"Client deleted.","Clienti":"Clients","Cliente":"Client","Cognome":"Surname","Com'è andata?":"How did it go?","Compila il campo \"":"Fill in the field \"","Compila inizio e fine della seconda pausa, oppure lasciali vuoti.":"Fill in start and end of the second break, or leave them empty.","Compila inizio e fine pausa, oppure lasciali vuoti.":"Fill in start and end of the break, or leave them empty.","Completata":"Completed","Completate":"Completed","Condividi il link":"Share the link","Condividi l'app":"Share the app","Condividi":"Share","Conferma spostamento":"Confirm change","Confermata":"Confirmed","Confermate":"Confirmed","Connessione assente. Controlla internet e riprova.":"No connection. Check your internet and try again.","Contano solo gli appuntamenti segnati come completati, trasferta inclusa.":"Only appointments marked as completed count, travel fee included.","Continua":"Continue","Controlla di nuovo":"Check again","Controlla il campo \"":"Check the field \"","Controlla il prezzo della":"Check the price of the","Controlla lo sconto della":"Check the discount of the","Copia il link:":"Copy the link:","Copia il link":"Copy the link","Costo (B)":"Cost (B)","Crea appuntamento":"Create appointment","Da approvare (":"To approve (","Da concordare":"To be agreed","Da confermare (":"To confirm (","Da confermare":"To confirm","Da registrare":"To register","Data e ora":"Date and time","Data o ora non valide.":"Invalid date or time.","Data":"Date","Distanza da Focene":"Distance from Focene","Distanza in linea d'aria: circa":"Straight-line distance: about","Domani ·":"Tomorrow ·","Dopo lo spostamento il barbiere dovrà confermare di nuovo.":"After the change the barber will have to confirm again.","Dove ti raggiungo":"Where I'll meet you","Durata (minuti)":"Duration (minutes)","Durata totale:":"Total duration:","Elimina account":"Delete account","Elimina dal registro":"Delete from the log","Elimina il mio account":"Delete my account","Elimina":"Delete","Eliminare per sempre il tuo account con prenotazioni e punti?":"Permanently delete your account with bookings and points?","Eliminare questo appuntamento dal registro? Non si può annullare.":"Delete this appointment from the log? This can't be undone.","Eliminare? Le prenotazioni già fatte restano nello storico.":"Delete? Bookings already made stay in the history.","Eliminare":"Delete","Eliminato dal registro.":"Deleted from the log.","Eliminazione non riuscita.":"Deletion failed.","Entra":"Log in","Esci":"Log out","Esiste già un cliente con questo numero.":"A client with this number already exists.","Fallo ogni tanto e conserva i file in un posto sicuro.":"Do it now and then and keep the files somewhere safe.","Fidelity card":"Loyalty card","File scaricati.":"Files downloaded.","Gestione":"Manage","Giornata bloccata.":"Day blocked.","Giornata bloccata: il cliente non può prenotare.":"Day blocked: clients can't book.","Giornata sbloccata.":"Day unblocked.","Giorni di chiusura":"Closing days","Giorni di lavoro":"Working days","Giorno":"Day","Gratis":"Free","Grazie per la recensione!":"Thanks for your review!","Hai":"You have","I miei punti":"My points","I tuoi dati":"Your details","Il barbiere a casa tua":"The barber at your door","Il barbiere deve approvare il tuo account prima che tu possa prenotare. Ti avviseremo appena è pronto.":"The barber must approve your account before you can book. We'll notify you as soon as it's ready.","Il barbiere riceverà una notifica con il motivo.":"The barber will get a notification with the reason.","Il cliente vedrà i prezzi della linea scelta, senza sapere quale sia.":"The client will see the prices of the chosen line, without knowing which one it is.","Il saldo punti non può diventare negativo.":"The points balance can't go negative.","Imposta password":"Set password","In attesa":"Pending","Incassi":"Earnings","Indirizzo non indicato":"Address not given","Indirizzo":"Address","Inserisci il tuo cognome.":"Enter your surname.","Inserisci il tuo nome.":"Enter your first name.","Inserisci l'indirizzo.":"Enter the address.","Inserisci un numero di telefono valido.":"Enter a valid phone number.","Installa app":"Install app","Installa l'app":"Install the app","Invia richiesta":"Send request","L'apertura deve essere prima della chiusura.":"Opening must be before closing.","La Barberia ·":"La Barberia ·","La funzione \"push\" non risponde: controlla che esista con quel nome, che Verify JWT sia disattivato e guarda i Logs in Supabase.":"The \"push\" function isn't responding: check it exists with that name, that Verify JWT is off, and look at the Logs in Supabase.","La password deve avere almeno 6 caratteri.":"The password must have at least 6 characters.","La pausa 1 deve stare dentro gli orari di lavoro.":"Break 1 must be within working hours.","La pausa 2 deve stare dentro gli orari di lavoro.":"Break 2 must be within working hours.","La tua valutazione:":"Your rating:","Lascia vuoto per \"da concordare\".":"Leave empty for \"to be agreed\".","Le due pause non possono sovrapporsi.":"The two breaks can't overlap.","Le mie prenotazioni":"My bookings","Le notifiche sono bloccate. Abilitale dalle impostazioni del sito nel browser.":"Notifications are blocked. Enable them from the site settings in your browser.","Linea amici stretti":"Close friends line","Linea clienti":"Clients line","Linea cugini e familiari":"Cousins & family line","Linea prezzi · visibile solo a te":"Price line · visible only to you","Linea turista":"Tourist line","linea amici stretti":"close friends line","linea clienti":"clients line","linea cugini e familiari":"cousins & family line","linea turista":"tourist line","Linea":"Line","Link copiato.":"Link copied.","Link e QR code":"Link and QR code","Link troppo lungo per il QR.":"Link too long for the QR.","Manda il link o il QR a un amico: scaricando l'app riceve 100 punti.":"Send the link or QR to a friend: downloading the app gets them 100 points.","Mancano":"Missing","Maps accetta al massimo 10 tappe: le ultime vanno aggiunte a mano.":"Maps accepts at most 10 stops: add the last ones by hand.","Mattina":"Morning","Mese":"Month","Migliori clienti ·":"Top clients ·","Modifica cliente":"Edit client","Modifica nome e telefono":"Edit name and phone","Modifica non riuscita.":"Edit failed.","Modifica prenotazione":"Edit booking","Modifica":"Edit","Motivazione":"Reason","Motivo (facoltativo)":"Reason (optional)","Motivo (obbligatorio)":"Reason (required)","Motivo":"Reason","Movimenti":"Activity","Nessun appuntamento confermato in questo giorno.":"No confirmed appointments on this day.","Nessun appuntamento confermato.":"No confirmed appointments.","Nessun appuntamento non completato.":"No uncompleted appointments.","Nessun dispositivo registrato: riattiva le notifiche.":"No device registered: turn notifications on again.","Nessun giorno di lavoro impostato.":"No working days set.","Nessun orario in questo giorno.":"No times on this day.","Nessun orario libero in questo giorno.":"No free times on this day.","Nessun premio disponibile.":"No rewards available.","Nessun premio":"No reward","Nessun servizio completato.":"No completed services.","Nessun servizio disponibile.":"No services available.","Nessuna richiesta in attesa.":"No pending requests.","Nessuna richiesta rifiutata.":"No refused requests.","Nessuno (vale su qualsiasi prenotazione)":"None (valid on any booking)","Nome e cognome":"First and last name","Nome":"First name","Non ancora approvato.":"Not approved yet.","Non completata":"Not completed","Non completate":"Not completed","Non hai ancora prenotazioni.":"You have no bookings yet.","Non mostrare più":"Don't show again","Non riesco a leggere la posizione: scegli la distanza a mano.":"I can't read the position: choose the distance by hand.","Non venuti":"No-shows","non venuti":"no-shows","Non è stato possibile usare i punti:":"Couldn't use the points:","Note cliente":"Client notes","Note private":"Private notes","Note salvate.":"Notes saved.","Note":"Notes","Notifica inviata.":"Notification sent.","Notifiche attivate.":"Notifications turned on.","Notifiche attive su questo dispositivo":"Notifications on for this device","Notifiche attive. Ti avvisiamo quando il barbiere risponde e 30 minuti prima dell'appuntamento.":"Notifications on. We'll tell you when the barber replies and 30 minutes before your appointment.","Notifiche non disponibili qui. Su iPhone aggiungi prima l'app alla schermata Home e aprila da lì.":"Notifications aren't available here. On iPhone, first add the app to the Home Screen and open it from there.","Notifiche":"Notifications","Numero di telefono":"Phone number","Nuova password":"New password","Nuovo appuntamento":"New appointment","Nuovo cliente":"New client","Nuovo":"New","Oggi ·":"Today ·","Oggi":"Today","Ogni appuntamento riserva un'ora.":"Each appointment reserves one hour.","Operazione non riuscita.":"Operation failed.","Orari salvati.":"Hours saved.","Orario a mano (facoltativo)":"Time by hand (optional)","Orario":"Time","Ora":"Time","Password cambiata. Comunicala al cliente.":"Password changed. Tell it to the client.","Password errata per questo numero.":"Wrong password for this number.","Password per":"Password for","Password":"Password","Pausa 1 alle":"Break 1 to","Pausa 1 dalle":"Break 1 from","Pausa 2 alle":"Break 2 to","Pausa 2 dalle":"Break 2 from","Per chiudere a mezzanotte metti 00:00 come chiusura. Gli orari di prenotazione sono ogni ora e saltano le pause. Lascia vuote le pause che non fai.":"To close at midnight, set 00:00 as closing. Booking times are every hour and skip the breaks. Leave empty the breaks you don't take.","Per mandare l'app su WhatsApp o stampare il QR sul biglietto da visita.":"To send the app on WhatsApp or print the QR on your business card.","Per usare il premio scegli anche il servizio collegato.":"To use the reward, also choose the linked service.","Permesso notifiche non concesso.":"Notification permission not granted.","Poi comunicala tu al cliente: potrà entrare con il suo numero e questa password.":"Then tell it to the client yourself: they can log in with their number and this password.","Pomeriggio":"Afternoon","Posizione non disponibile: scegli la distanza a mano.":"Position not available: choose the distance by hand.","Posizione trovata. Controlla via, civico e zona: puoi modificarli.":"Position found. Check street, number and area: you can edit them.","Posizione trovata. Scrivi via e civico a mano.":"Position found. Write street and number by hand.","Premi fidelity":"Loyalty rewards","Premio (B)":"Reward (B)","Premio con punti:":"Reward with points:","Premio riscattato! Mostralo al barbiere.":"Reward redeemed! Show it to the barber.","Premi":"Rewards","Premio":"Reward","Prenota il tuo taglio":"Book your haircut","Prenota per questo cliente":"Book for this client","Prenota per":"Book for","Prenota":"Book","Prenotazione aggiornata.":"Booking updated.","Prenotazioni":"Bookings","Prepara l'app in 1 minuto":"Set up the app in 1 minute","Preparo i file…":"Preparing the files…","Preparo il backup…":"Preparing the backup…","Prezzo (B)":"Price (B)","Prezzo linea clienti (B)":"Clients line price (B)","Prezzo non valido.":"Invalid price.","Prezzo":"Price","Prima aggiungi l'app alla schermata Home, aprila da lì e poi attiva le notifiche.":"First add the app to the Home Screen, open it from there and then turn on notifications.","Prima volta? Bastano numero e password: il tuo account si crea da solo e il barbiere lo approva.":"First time? Just a number and password: your account is created automatically and the barber approves it.","Prodotti in vendita · facoltativo":"Products for sale · optional","Prodotti in vendita":"Products for sale","Prodotti più venduti ·":"Top-selling products ·","Prodotti":"Products","Prodotto":"Product","Profilo non trovato. Riprova tra un attimo.":"Profile not found. Try again in a moment.","Profilo":"Profile","Prova non riuscita.":"Test failed.","Prova":"Test","Punti fidelity":"Loyalty points","Punti necessari":"Points needed","Punti":"Points","Puoi prenotare al massimo":"You can book at most","Puoi riscattare un premio":"You can redeem a reward","QR scaricato.":"QR downloaded.","Qualcosa non ha funzionato. Riprova.":"Something went wrong. Try again.","Quando il cliente aprirà l'app e inserirà questo numero con una password, ritroverà prenotazioni e punti.":"When the client opens the app and enters this number with a password, they'll find their bookings and points.","Quanti punti":"How many points","Quantità disponibile":"Quantity available","Quell'orario è appena stato occupato. Scegline un altro.":"That time was just taken. Choose another one.","Questo orario è già occupato da un'altra prenotazione confermata.":"This time is already taken by another confirmed booking.","Recensioni · visibili solo a te":"Reviews · visible only to you","Registrati e ricevi subito il bonus benvenuto.":"Sign up and get your welcome bonus right away.","Registrazione non riuscita. Riprova tra un attimo.":"Sign-up failed. Try again in a moment.","Registrato":"Registered","Reimposta password":"Reset password","Richiesta inviata! Il barbiere la confermerà a breve.":"Request sent! The barber will confirm it shortly.","Richieste":"Requests","Rifiutare e cancellare questo account? Potrà registrarsi di nuovo.":"Refuse and delete this account? They can sign up again.","Rifiutare la richiesta?":"Refuse the request?","Rifiuta":"Refuse","Rifiutata":"Refused","Rifiutate":"Refused","Rimetti tra le confermate":"Put back among confirmed","Riscattare questo premio? I punti verranno scalati.":"Redeem this reward? The points will be deducted.","Riscatta":"Redeem","Salva cliente":"Save client","Salva note":"Save notes","Salva orari":"Save hours","Salva trasferta":"Save travel fees","Salva":"Save","Sblocca la giornata":"Unblock the day","Scarica backup completo (.json)":"Download full backup (.json)","Scarica clienti, prenotazioni e punti (.csv)":"Download clients, bookings and points (.csv)","Scarica il QR":"Download the QR","Scarica l'app La Barberia e ricevi 100 punti. Prenota il tuo taglio a domicilio:":"Download the La Barberia app and get 100 points. Book your haircut at home:","Scarica l'app per ottenere 100 punti":"Download the app to get 100 points","Scegli almeno un servizio.":"Choose at least one service.","Scegli data e ora.":"Choose date and time.","Scegli giorno e orario.":"Choose day and time.","Scegli la data.":"Choose the date.","Scegli la distanza da Focene.":"Choose the distance from Focene.","Scegli prima:":"Choose first:","Scegli un cliente…":"Choose a client…","Scegli un cliente.":"Choose a client.","Sconto linea clienti (B)":"Clients line discount (B)","Sconto":"Discount","Scrivi il motivo dell'annullamento.":"Write the reason for cancelling.","Scrivi il nome del cliente.":"Write the client's name.","Scrivi quanti punti.":"Write how many points.","Se il cliente ha già un account, cambia anche il numero con cui entra: avvisalo tu del nuovo numero.":"If the client already has an account, this also changes the number they log in with: tell them the new number yourself.","Se lo compili, vale al posto di giorno e orario scelti sopra.":"If you fill it in, it replaces the day and time chosen above.","Se non sei sicuro scegli la fascia più vicina: il barbiere verifica insieme a te.":"If you're not sure, choose the nearest range: the barber will check with you.","Segnare come non completato (il cliente non è venuto)?":"Mark as not completed (the client didn't show up)?","Sei sicuro? Non si può annullare.":"Are you sure? This can't be undone.","Senza motivazione":"No reason","Senza nome":"No name","Sera":"Evening","Servizi più venduti ·":"Top-selling services ·","Servizi · puoi sceglierne più di uno":"Services · you can choose more than one","Servizi":"Services","Servizio collegato":"Linked service","Servizio":"Service","Settimana":"Week","Sono bloccate: abilitale dalle impostazioni del sito nel browser.":"They're blocked: enable them from the site settings in your browser.","Speso (B)":"Spent (B)","Speso":"Spent","Sposta appuntamento":"Move appointment","Sposta":"Move","Spostamento inviato: il barbiere deve riconfermare.":"Change sent: the barber must confirm again.","Stato":"Status","Storico punti":"Points history","Sì, annulla":"Yes, cancel","Telefono":"Phone","Tocca da 1 a 5 stelle. Lo vede solo il barbiere.":"Tap 1 to 5 stars. Only the barber sees it.","Tocca i":"Tap the","Tocca un orario per bloccarlo (rosso): il cliente lo vede occupato. Tocca di nuovo per sbloccarlo. Gli orari barrati sono già prenotati o passati.":"Tap a time to block it (red): clients see it as taken. Tap again to unblock. Crossed-out times are already booked or past.","Togli":"Remove","Totale":"Total","Trasferta (B) · vuoto = da concordare":"Travel fee (B) · empty = to be agreed","Trasferta (B)":"Travel fee (B)","Trasferta da Focene":"Travel from Focene","Trasferta da concordare":"Travel fee to be agreed","Trasferta gratuita":"Free travel","Trasferta salvata.":"Travel fees saved.","Trasferta":"Travel fee","Tutto pronto":"All set","Ultime":"Latest","Usa i tuoi punti · facoltativo":"Use your points · optional","Usa la mia posizione":"Use my location","Vai su Prenota per la prima.":"Go to Book to make your first one.","Via e numero civico":"Street and number","Visite":"Visits","Zona pericolosa":"Danger zone","visite ·":"visits ·","visite":"visits","spesi":"spent","min · riserva un'ora in agenda":"min · reserves an hour in the schedule","min ·":"min ·","· fino a":"· up to","· premio −":"· reward −","premio −":"reward −","· richiede":"· requires","· sconto":"· discount","· tappa":"· stop","tappa":"stop","tappe":"stops","da concordare":"to be agreed","da confermare":"to confirm","esaurito (il cliente non lo vede)":"sold out (the client can't see it)","disponibili":"available","giorni da oggi.":"days from today.","giorni da oggi":"days from today","il cliente":"the client","il servizio":"the service","questo cliente":"this client","punti al prossimo premio":"points to the next reward","punti. Il premio si può usare solo se scegli anche il servizio collegato. Se la prenotazione viene annullata o rifiutata, i punti tornano sul tuo conto.":"points. The reward can only be used if you also choose the linked service. If the booking is cancelled or refused, the points go back to your account.","punti":"points","in alto a destra nel browser e scegli":"at the top right of the browser and choose","tre puntini":"three dots","(il quadrato con la freccia verso l'alto), scorri e scegli":"(the square with the up arrow), scroll and choose",", poi":", then","(oppure":"(or","). Poi apri La Barberia dall'icona.":"). Then open La Barberia from its icon.",". Da quel momento apri La Barberia dall'icona.":". From then on, open La Barberia from its icon.",". Tocca":". Tap","? Verranno cancellati prenotazioni, punti e note. Potrà ricreare un profilo da zero.":"? Bookings, points and notes will be deleted. They can create a new profile from scratch.","Bonus benvenuto":"Welcome bonus","Punti restituiti (annullato)":"Points returned (cancelled)","Premio:":"Reward:","vuoto = come linea clienti":"empty = same as clients line","Linea clienti impostata.":"Clients line set.","impostata.":"set.","Lingua":"Language","Più":"More","Meno":"Less","Es. imprevisto di lavoro":"E.g. work emergency","Es. taglio e barba":"E.g. haircut and beard","Es. 20":"E.g. 20","Ferie":"Holiday","Citofono, scala, piano":"Doorbell, staircase, floor","Almeno 6 caratteri":"At least 6 characters","Calendario":"Calendar","Account":"Account","recensioni":"reviews","recensione":"review","volte":"times","serv.":"serv.","Nome in inglese · vuoto = traduzione automatica":"Name in English · empty = automatic translation","Nome in spagnolo · vuoto = traduzione automatica":"Name in Spanish · empty = automatic translation","Traduci i nomi di servizi e prodotti":"Translate service and product names","Genera in automatico inglese e spagnolo per i nomi che non li hanno ancora. Puoi correggerli dentro ogni servizio o prodotto.":"Automatically generates English and Spanish for names that don't have them yet. You can correct them inside each service or product.","Traduco i nomi…":"Translating the names…","Nomi tradotti:":"Names translated:","Niente da tradurre.":"Nothing to translate.","Esegui prima lo script 10_traduzioni_nomi.sql su Supabase.":"First run the 10_traduzioni_nomi.sql script on Supabase.","Hotel o struttura (facoltativo)":"Hotel or accommodation (optional)","Camera (facoltativo)":"Room (optional)","Istruzioni di accesso (facoltativo)":"Access instructions (optional)","Es. Hotel Mare":"E.g. Hotel Mare","Es. 214":"E.g. 214","Citofono, scala, piano, codice portone":"Doorbell, staircase, floor, entrance code","Camera:":"Room:","Accesso:":"Access:","QR clienti":"Clients QR","QR turisti":"Tourists QR","Per hotel e B&B: chi si registra con questo QR entra subito, senza aspettare la tua approvazione, e viene messo nella linea turista.":"For hotels and B&Bs: anyone who signs up with this QR gets in right away, without waiting for your approval, and is put in the tourist line.","Esegui prima lo script 11_lingua_turisti.sql su Supabase per attivare il QR turisti.":"First run the 11_lingua_turisti.sql script on Supabase to turn on the tourists QR.","Lingua:":"Language:","Rigenera tutte le traduzioni":"Regenerate all translations","Rigenerare tutte le traduzioni? Quelle che hai scritto a mano verranno sostituite.":"Regenerate all translations? The ones you wrote by hand will be replaced.","Genera in automatico inglese e spagnolo per i nomi che non li hanno ancora. In italiano i nomi restano sempre come li hai scritti tu. Puoi correggere le traduzioni dentro ogni servizio o prodotto.":"Automatically generates English and Spanish for names that don't have them yet. In Italian, names always stay as you wrote them. You can correct the translations inside each service or product.","Promemoria taglio":"Haircut reminder","Ogni 5 giorni ti ricordiamo di prenotare il taglio, se non hai appuntamenti in arrivo.":"Every 5 days we remind you to book your haircut, if you have no appointments coming up.","Attivo":"On","Disattivato":"Off","Promemoria attivato.":"Reminder turned on.","Promemoria disattivato.":"Reminder turned off.","Invia promemoria taglio ora":"Send haircut reminder now","Promemoria inviato.":"Reminder sent.","Il cliente non ha le notifiche attive.":"The client doesn't have notifications on.","Motivo dello spostamento (obbligatorio)":"Reason for the change (required)","Motivo dello spostamento (facoltativo)":"Reason for the change (optional)","Dopo lo spostamento il barbiere dovrà confermare di nuovo e riceverà il motivo.":"After the change the barber will have to confirm again and will receive the reason.","Scrivi il motivo dello spostamento.":"Write the reason for the change.","Motivo annullamento":"Cancellation reason","Motivo spostamento":"Change reason","Calcolo la distanza…":"Calculating the distance…","Scrivi l'indirizzo o usa la tua posizione: la distanza da Focene si calcola da sola.":"Type the address or use your location: the distance from Focene is calculated automatically.","Distanza da Focene:":"Distance from Focene:","Non riesco a calcolare la distanza dall'indirizzo: la verifichiamo insieme.":"I can't calculate the distance from the address: we'll check it together.","La distanza da Focene si calcola da sola dall'indirizzo.":"The distance from Focene is calculated automatically from the address.","Non riesco a calcolare la distanza: controlla l'indirizzo.":"I can't calculate the distance: check the address.","La distanza si calcola da sola dall'indirizzo: puoi cambiarla a mano.":"The distance is calculated automatically from the address: you can change it by hand.","Servizio a domicilio":"Home service","Calcola la distanza":"Calculate the distance","Scrivi l'indirizzo o usa la tua posizione, poi calcola la distanza.":"Type the address or use your location, then calculate the distance.","Distanza:":"Distance:","Premi “Calcola la distanza” per vedere la trasferta.":"Press “Calculate the distance” to see the travel fee.","Scrivi prima l'indirizzo o usa la tua posizione.":"Type the address or use your location first.","Distanza calcolata.":"Distance calculated.","Non riesco a calcolarla dall'indirizzo: la verifichiamo insieme.":"I can't calculate it from the address: we'll check it together.","Distanza su strada:":"Driving distance:","Ricevuta":"Received","Ricorda l'appuntamento":"Remind about the appointment","Credito usato":"Credit used","Credito restituito (annullato)":"Credit returned (cancelled)","Usato per una prenotazione":"Used for a booking","Credito aggiunto.":"Credit added.","Credito tolto.":"Credit removed.","Credito in B":"Credit in B","Credito":"Credit","Il tuo credito":"Your credit","Da pagare":"To pay","Usa il tuo credito · facoltativo":"Use your credit · optional"," di credito. Scegli quanti B usare: il resto lo paghi come sempre. Se la prenotazione viene annullata o rifiutata, il credito torna sul tuo conto.":" of credit. Choose how many B to use: you pay the rest as usual. If the booking is cancelled or rejected, the credit goes back to your account.","Quanti B vuoi usare":"How many B do you want to use","Quanti B":"How many B","Nessuno":"None","Usa il massimo":"Use the maximum","Lo scegli quando prenoti: puoi usarlo tutto o in parte.":"You choose when you book: you can use all of it or part of it.","Movimenti credito":"Credit movements","Storico credito":"Credit history","Es. ha lasciato 10 B in anticipo":"E.g. left 10 B in advance","Es. 10":"E.g. 10","Scrivi quanti B.":"Enter how many B.","Funzione crediti non ancora attiva: esegui il file SQL 17 in Supabase.":"Credit feature not active yet: run SQL file 17 in Supabase.","Servizio a domicilio · scelto da te":"Home service · set by you","Automatico":"Automatic","Se ne scegli una, per questo cliente vale sempre quella e lui non deve calcolare la distanza. “Automatico” la calcola dal suo indirizzo.":"If you pick one, it always applies to this client and they don't need to calculate the distance. “Automatic” calculates it from their address.","Servizio a domicilio impostato.":"Home service set.","Ora si calcola dall'indirizzo.":"Now it is calculated from the address.","Funzione non ancora attiva: esegui il file SQL 18 in Supabase.":"Feature not active yet: run SQL file 18 in Supabase.","Incasso stimato del giorno":"Estimated earnings for the day","appuntamento confermato":"confirmed appointment","appuntamenti confermati":"confirmed appointments","Sono in ritardo":"I'm running late","Avviso di ritardo inviato.":"Late notice sent.","Galleria":"Gallery","Tutti":"All","Tagli":"Haircuts","La barberia":"The barbershop","Il barbiere":"The barber","Ancora nessuna foto.":"No photos yet.","Tocca per chiudere":"Tap to close","La galleria non è disponibile al momento.":"The gallery isn't available right now.","Zona":"Area","Registrati":"Sign up","Prima volta? Registrati":"First time? Sign up","Sei già cliente? Accedi":"Already a client? Log in","Accedi":"Log in","Il barbiere approva il tuo account prima che tu possa prenotare.":"The barber approves your account before you can book.","Numero o password errati. Se è la prima volta, tocca \"Prima volta? Registrati\".":"Wrong number or password. If it is your first time, tap \"First time? Sign up\".","Questo numero è già registrato: tocca \"Sei già cliente? Accedi\" e usa la tua password.":"This number is already registered: tap \"Already a client? Log in\" and use your password.","Sovrapprezzo notturno":"Night surcharge","· incl. sovrapprezzo notturno":"· incl. night surcharge","sovrapprezzo notturno +":"night surcharge +","Notte":"Night","Per restare aperto dopo mezzanotte metti come chiusura l'ora del giorno dopo, ad esempio 01:00: gli orari della notte compaiono nel giorno in cui cadono.":"To stay open after midnight, set the closing time of the next day, for example 01:00: night times appear on the day they fall on.","Gli orari dopo mezzanotte (notte) chiudono questa giornata: sono i primi orari del giorno dopo.":"Times after midnight (night) close this day: they are the first times of the next day.","notte":"night"},"es":{"+ Aggiungi cliente":"+ Añadir cliente","+ Aggiungi premio":"+ Añadir premio","+ Aggiungi prodotto":"+ Añadir producto","+ Aggiungi servizio":"+ Añadir servicio","+ Nuovo appuntamento":"+ Nueva cita","+ trasferta":"+ desplazamiento","← Tutti i clienti":"← Todos los clientes","A domicilio":"A domicilio","Accetta":"Aceptar","Accetta comunque":"Aceptar igualmente","Account approvato.":"Cuenta aprobada.","Account eliminato.":"Cuenta eliminada.","Account in attesa":"Cuenta en espera","Account non ancora approvato":"Cuenta aún sin aprobar","Account rifiutato.":"Cuenta rechazada.","Aggiungi a Google Calendar":"Añadir a Google Calendar","Aggiungi a schermata Home":"Añadir a pantalla de inicio","Aggiungi alla schermata Home":"Añadir a pantalla de inicio","Aggiungi chiusura":"Añadir cierre","Aggiungi l'app al telefono":"Añade la app al teléfono","Aggiungi":"Añadir","Agenda":"Agenda","Ancora nessun cliente registrato.":"Aún no hay clientes registrados.","Cerca cliente per nome o telefono":"Buscar cliente por nombre o teléfono","Nessun cliente trovato.":"Ningún cliente encontrado.","Ancora nessun movimento.":"Aún no hay movimientos.","Ancora nessuna recensione.":"Aún no hay reseñas.","Ancora niente in questo periodo.":"Aún nada en este periodo.","Annulla appuntamento":"Cancelar cita","Annulla richiesta":"Cancelar solicitud","Annulla":"Cancelar","Annullare l'appuntamento?":"¿Cancelar la cita?","Annullata":"Cancelada","App già installata su questo telefono.":"App ya instalada en este teléfono.","Appuntamento annullato.":"Cita cancelada.","Appuntamento creato e confermato.":"Cita creada y confirmada.","Apertura":"Apertura","Apri il percorso in Maps ·":"Abrir la ruta en Maps ·","Apri in Maps":"Abrir en Maps","Apri questa pagina con":"Abre esta página con","Approva":"Aprobar","Area barbiere":"Área del barbero","Arrivano quando il cliente valuta un servizio completato.":"Llegan cuando un cliente valora un servicio completado.","Attiva le notifiche":"Activa las notificaciones","B incluso":"B incluido","Backup dati":"Copia de seguridad","Backup scaricato.":"Copia de seguridad descargada.","Blocca orari":"Bloquear horarios","Blocca tutta la giornata":"Bloquear todo el día","Cancella per sempre prenotazioni, punti e indirizzi. Potrai registrarti di nuovo da zero.":"Borra para siempre reservas, puntos y direcciones. Podrás registrarte de nuevo desde cero.","Cancella prenotazioni, punti e note. Il cliente potrà registrarsi di nuovo da zero.":"Borra reservas, puntos y notas. El cliente podrá registrarse de nuevo desde cero.","Caricamento…":"Cargando…","Chi lo inquadra o apre il link può registrarsi. Ogni nuovo account viene approvato dal barbiere.":"Quien lo escanee o abra el enlace puede registrarse. Cada cuenta nueva la aprueba el barbero.","Chiama":"Llamar","Chiusura":"Cierre","Città":"Ciudad","Cliente aggiornato.":"Cliente actualizado.","Cliente aggiunto.":"Cliente añadido.","Cliente eliminato.":"Cliente eliminado.","Clienti":"Clientes","Cliente":"Cliente","Cognome":"Apellido","Com'è andata?":"¿Qué tal fue?","Compila il campo \"":"Rellena el campo \"","Compila inizio e fine della seconda pausa, oppure lasciali vuoti.":"Rellena inicio y fin de la segunda pausa, o déjalos vacíos.","Compila inizio e fine pausa, oppure lasciali vuoti.":"Rellena inicio y fin de la pausa, o déjalos vacíos.","Completata":"Completada","Completate":"Completadas","Condividi il link":"Compartir el enlace","Condividi l'app":"Compartir la app","Condividi":"Compartir","Conferma spostamento":"Confirmar cambio","Confermata":"Confirmada","Confermate":"Confirmadas","Connessione assente. Controlla internet e riprova.":"Sin conexión. Revisa internet e inténtalo de nuevo.","Contano solo gli appuntamenti segnati come completati, trasferta inclusa.":"Solo cuentan las citas marcadas como completadas, desplazamiento incluido.","Continua":"Continuar","Controlla di nuovo":"Comprobar de nuevo","Controlla il campo \"":"Revisa el campo \"","Controlla il prezzo della":"Revisa el precio de la","Controlla lo sconto della":"Revisa el descuento de la","Copia il link:":"Copia el enlace:","Copia il link":"Copiar el enlace","Costo (B)":"Coste (B)","Crea appuntamento":"Crear cita","Da approvare (":"Por aprobar (","Da concordare":"A convenir","Da confermare (":"Por confirmar (","Da confermare":"Por confirmar","Da registrare":"Por registrar","Data e ora":"Fecha y hora","Data o ora non valide.":"Fecha u hora no válidas.","Data":"Fecha","Distanza da Focene":"Distancia desde Focene","Distanza in linea d'aria: circa":"Distancia en línea recta: aprox.","Domani ·":"Mañana ·","Dopo lo spostamento il barbiere dovrà confermare di nuovo.":"Tras el cambio el barbero tendrá que confirmar de nuevo.","Dove ti raggiungo":"Dónde te encuentro","Durata (minuti)":"Duración (minutos)","Durata totale:":"Duración total:","Elimina account":"Eliminar cuenta","Elimina dal registro":"Eliminar del registro","Elimina il mio account":"Eliminar mi cuenta","Elimina":"Eliminar","Eliminare per sempre il tuo account con prenotazioni e punti?":"¿Eliminar para siempre tu cuenta con reservas y puntos?","Eliminare questo appuntamento dal registro? Non si può annullare.":"¿Eliminar esta cita del registro? No se puede deshacer.","Eliminare? Le prenotazioni già fatte restano nello storico.":"¿Eliminar? Las reservas ya hechas quedan en el historial.","Eliminare":"¿Eliminar","Eliminato dal registro.":"Eliminado del registro.","Eliminazione non riuscita.":"No se pudo eliminar.","Entra":"Entrar","Esci":"Salir","Esiste già un cliente con questo numero.":"Ya existe un cliente con este número.","Fallo ogni tanto e conserva i file in un posto sicuro.":"Hazlo de vez en cuando y guarda los archivos en un lugar seguro.","Fidelity card":"Tarjeta de fidelidad","File scaricati.":"Archivos descargados.","Gestione":"Gestión","Giornata bloccata.":"Día bloqueado.","Giornata bloccata: il cliente non può prenotare.":"Día bloqueado: el cliente no puede reservar.","Giornata sbloccata.":"Día desbloqueado.","Giorni di chiusura":"Días de cierre","Giorni di lavoro":"Días de trabajo","Giorno":"Día","Gratis":"Gratis","Grazie per la recensione!":"¡Gracias por tu reseña!","Hai":"Tienes","I miei punti":"Mis puntos","I tuoi dati":"Tus datos","Il barbiere a casa tua":"El barbero en tu casa","Il barbiere deve approvare il tuo account prima che tu possa prenotare. Ti avviseremo appena è pronto.":"El barbero debe aprobar tu cuenta antes de que puedas reservar. Te avisaremos en cuanto esté lista.","Il barbiere riceverà una notifica con il motivo.":"El barbero recibirá una notificación con el motivo.","Il cliente vedrà i prezzi della linea scelta, senza sapere quale sia.":"El cliente verá los precios de la línea elegida, sin saber cuál es.","Il saldo punti non può diventare negativo.":"El saldo de puntos no puede ser negativo.","Imposta password":"Establecer contraseña","In attesa":"En espera","Incassi":"Ingresos","Indirizzo non indicato":"Dirección no indicada","Indirizzo":"Dirección","Inserisci il tuo cognome.":"Escribe tu apellido.","Inserisci il tuo nome.":"Escribe tu nombre.","Inserisci l'indirizzo.":"Escribe la dirección.","Inserisci un numero di telefono valido.":"Escribe un número de teléfono válido.","Installa app":"Instalar app","Installa l'app":"Instalar la app","Invia richiesta":"Enviar solicitud","L'apertura deve essere prima della chiusura.":"La apertura debe ser antes del cierre.","La Barberia ·":"La Barberia ·","La funzione \"push\" non risponde: controlla che esista con quel nome, che Verify JWT sia disattivato e guarda i Logs in Supabase.":"La función \"push\" no responde: comprueba que exista con ese nombre, que Verify JWT esté desactivado y mira los Logs en Supabase.","La password deve avere almeno 6 caratteri.":"La contraseña debe tener al menos 6 caracteres.","La pausa 1 deve stare dentro gli orari di lavoro.":"La pausa 1 debe estar dentro del horario de trabajo.","La pausa 2 deve stare dentro gli orari di lavoro.":"La pausa 2 debe estar dentro del horario de trabajo.","La tua valutazione:":"Tu valoración:","Lascia vuoto per \"da concordare\".":"Déjalo vacío para \"a convenir\".","Le due pause non possono sovrapporsi.":"Las dos pausas no pueden solaparse.","Le mie prenotazioni":"Mis reservas","Le notifiche sono bloccate. Abilitale dalle impostazioni del sito nel browser.":"Las notificaciones están bloqueadas. Actívalas en los ajustes del sitio en el navegador.","Linea amici stretti":"Línea amigos cercanos","Linea clienti":"Línea clientes","Linea cugini e familiari":"Línea primos y familiares","Linea prezzi · visibile solo a te":"Línea de precios · visible solo para ti","Linea turista":"Línea turista","linea amici stretti":"línea amigos cercanos","linea clienti":"línea clientes","linea cugini e familiari":"línea primos y familiares","linea turista":"línea turista","Linea":"Línea","Link copiato.":"Enlace copiado.","Link e QR code":"Enlace y código QR","Link troppo lungo per il QR.":"Enlace demasiado largo para el QR.","Manda il link o il QR a un amico: scaricando l'app riceve 100 punti.":"Manda el enlace o el QR a un amigo: al descargar la app recibe 100 puntos.","Mancano":"Faltan","Maps accetta al massimo 10 tappe: le ultime vanno aggiunte a mano.":"Maps acepta como máximo 10 paradas: las últimas hay que añadirlas a mano.","Mattina":"Mañana","Mese":"Mes","Migliori clienti ·":"Mejores clientes ·","Modifica cliente":"Editar cliente","Modifica nome e telefono":"Editar nombre y teléfono","Modifica non riuscita.":"No se pudo editar.","Modifica prenotazione":"Editar reserva","Modifica":"Editar","Motivazione":"Motivo","Motivo (facoltativo)":"Motivo (opcional)","Motivo (obbligatorio)":"Motivo (obligatorio)","Motivo":"Motivo","Movimenti":"Movimientos","Nessun appuntamento confermato in questo giorno.":"Ninguna cita confirmada este día.","Nessun appuntamento confermato.":"Ninguna cita confirmada.","Nessun appuntamento non completato.":"Ninguna cita sin completar.","Nessun dispositivo registrato: riattiva le notifiche.":"Ningún dispositivo registrado: vuelve a activar las notificaciones.","Nessun giorno di lavoro impostato.":"Ningún día de trabajo configurado.","Nessun orario in questo giorno.":"Ningún horario este día.","Nessun orario libero in questo giorno.":"Ningún horario libre este día.","Nessun premio disponibile.":"Ningún premio disponible.","Nessun premio":"Ningún premio","Nessun servizio completato.":"Ningún servicio completado.","Nessun servizio disponibile.":"Ningún servicio disponible.","Nessuna richiesta in attesa.":"Ninguna solicitud pendiente.","Nessuna richiesta rifiutata.":"Ninguna solicitud rechazada.","Nessuno (vale su qualsiasi prenotazione)":"Ninguno (vale en cualquier reserva)","Nome e cognome":"Nombre y apellidos","Nome":"Nombre","Non ancora approvato.":"Aún sin aprobar.","Non completata":"No completada","Non completate":"No completadas","Non hai ancora prenotazioni.":"Aún no tienes reservas.","Non mostrare più":"No mostrar más","Non riesco a leggere la posizione: scegli la distanza a mano.":"No puedo leer la ubicación: elige la distancia a mano.","Non venuti":"No presentados","non venuti":"no presentados","Non è stato possibile usare i punti:":"No se pudieron usar los puntos:","Note cliente":"Notas del cliente","Note private":"Notas privadas","Note salvate.":"Notas guardadas.","Note":"Notas","Notifica inviata.":"Notificación enviada.","Notifiche attivate.":"Notificaciones activadas.","Notifiche attive su questo dispositivo":"Notificaciones activas en este dispositivo","Notifiche attive. Ti avvisiamo quando il barbiere risponde e 30 minuti prima dell'appuntamento.":"Notificaciones activas. Te avisamos cuando el barbero responde y 30 minutos antes de la cita.","Notifiche non disponibili qui. Su iPhone aggiungi prima l'app alla schermata Home e aprila da lì.":"Notificaciones no disponibles aquí. En iPhone, primero añade la app a la pantalla de inicio y ábrela desde allí.","Notifiche":"Notificaciones","Numero di telefono":"Número de teléfono","Nuova password":"Nueva contraseña","Nuovo appuntamento":"Nueva cita","Nuovo cliente":"Nuevo cliente","Nuovo":"Nuevo","Oggi ·":"Hoy ·","Oggi":"Hoy","Ogni appuntamento riserva un'ora.":"Cada cita reserva una hora.","Operazione non riuscita.":"La operación no se pudo completar.","Orari salvati.":"Horarios guardados.","Orario a mano (facoltativo)":"Hora a mano (opcional)","Orario":"Hora","Ora":"Hora","Password cambiata. Comunicala al cliente.":"Contraseña cambiada. Díjasela al cliente.","Password errata per questo numero.":"Contraseña incorrecta para este número.","Password per":"Contraseña para","Password":"Contraseña","Pausa 1 alle":"Pausa 1 hasta","Pausa 1 dalle":"Pausa 1 desde","Pausa 2 alle":"Pausa 2 hasta","Pausa 2 dalle":"Pausa 2 desde","Per chiudere a mezzanotte metti 00:00 come chiusura. Gli orari di prenotazione sono ogni ora e saltano le pause. Lascia vuote le pause che non fai.":"Para cerrar a medianoche pon 00:00 como cierre. Los horarios de reserva son cada hora y saltan las pausas. Deja vacías las pausas que no hagas.","Per mandare l'app su WhatsApp o stampare il QR sul biglietto da visita.":"Para enviar la app por WhatsApp o imprimir el QR en la tarjeta de visita.","Per usare il premio scegli anche il servizio collegato.":"Para usar el premio elige también el servicio vinculado.","Permesso notifiche non concesso.":"Permiso de notificaciones no concedido.","Poi comunicala tu al cliente: potrà entrare con il suo numero e questa password.":"Luego díselo tú al cliente: podrá entrar con su número y esta contraseña.","Pomeriggio":"Tarde","Posizione non disponibile: scegli la distanza a mano.":"Ubicación no disponible: elige la distancia a mano.","Posizione trovata. Controlla via, civico e zona: puoi modificarli.":"Ubicación encontrada. Revisa calle, número y zona: puedes editarlos.","Posizione trovata. Scrivi via e civico a mano.":"Ubicación encontrada. Escribe calle y número a mano.","Premi fidelity":"Premios de fidelidad","Premio (B)":"Premio (B)","Premio con punti:":"Premio con puntos:","Premio riscattato! Mostralo al barbiere.":"¡Premio canjeado! Muéstraselo al barbero.","Premi":"Premios","Premio":"Premio","Prenota il tuo taglio":"Reserva tu corte","Prenota per questo cliente":"Reservar para este cliente","Prenota per":"Reservar para","Prenota":"Reservar","Prenotazione aggiornata.":"Reserva actualizada.","Prenotazioni":"Reservas","Prepara l'app in 1 minuto":"Prepara la app en 1 minuto","Preparo i file…":"Preparando los archivos…","Preparo il backup…":"Preparando la copia de seguridad…","Prezzo (B)":"Precio (B)","Prezzo linea clienti (B)":"Precio línea clientes (B)","Prezzo non valido.":"Precio no válido.","Prezzo":"Precio","Prima aggiungi l'app alla schermata Home, aprila da lì e poi attiva le notifiche.":"Primero añade la app a la pantalla de inicio, ábrela desde allí y luego activa las notificaciones.","Prima volta? Bastano numero e password: il tuo account si crea da solo e il barbiere lo approva.":"¿Primera vez? Bastan número y contraseña: tu cuenta se crea sola y el barbero la aprueba.","Prodotti in vendita · facoltativo":"Productos a la venta · opcional","Prodotti in vendita":"Productos a la venta","Prodotti più venduti ·":"Productos más vendidos ·","Prodotti":"Productos","Prodotto":"Producto","Profilo non trovato. Riprova tra un attimo.":"Perfil no encontrado. Inténtalo de nuevo en un momento.","Profilo":"Perfil","Prova non riuscita.":"La prueba falló.","Prova":"Probar","Punti fidelity":"Puntos de fidelidad","Punti necessari":"Puntos necesarios","Punti":"Puntos","Puoi prenotare al massimo":"Puedes reservar como máximo","Puoi riscattare un premio":"Puedes canjear un premio","QR scaricato.":"QR descargado.","Qualcosa non ha funzionato. Riprova.":"Algo no ha funcionado. Inténtalo de nuevo.","Quando il cliente aprirà l'app e inserirà questo numero con una password, ritroverà prenotazioni e punti.":"Cuando el cliente abra la app e introduzca este número con una contraseña, recuperará reservas y puntos.","Quanti punti":"Cuántos puntos","Quantità disponibile":"Cantidad disponible","Quell'orario è appena stato occupato. Scegline un altro.":"Esa hora acaba de ocuparse. Elige otra.","Questo orario è già occupato da un'altra prenotazione confermata.":"Esta hora ya está ocupada por otra reserva confirmada.","Recensioni · visibili solo a te":"Reseñas · visibles solo para ti","Registrati e ricevi subito il bonus benvenuto.":"Regístrate y recibe enseguida el bono de bienvenida.","Registrazione non riuscita. Riprova tra un attimo.":"No se pudo completar el registro. Inténtalo de nuevo en un momento.","Registrato":"Registrado","Reimposta password":"Restablecer contraseña","Richiesta inviata! Il barbiere la confermerà a breve.":"¡Solicitud enviada! El barbero la confirmará en breve.","Richieste":"Solicitudes","Rifiutare e cancellare questo account? Potrà registrarsi di nuovo.":"¿Rechazar y borrar esta cuenta? Podrá registrarse de nuevo.","Rifiutare la richiesta?":"¿Rechazar la solicitud?","Rifiuta":"Rechazar","Rifiutata":"Rechazada","Rifiutate":"Rechazadas","Rimetti tra le confermate":"Volver a confirmadas","Riscattare questo premio? I punti verranno scalati.":"¿Canjear este premio? Se descontarán los puntos.","Riscatta":"Canjear","Salva cliente":"Guardar cliente","Salva note":"Guardar notas","Salva orari":"Guardar horarios","Salva trasferta":"Guardar desplazamientos","Salva":"Guardar","Sblocca la giornata":"Desbloquear el día","Scarica backup completo (.json)":"Descargar copia completa (.json)","Scarica clienti, prenotazioni e punti (.csv)":"Descargar clientes, reservas y puntos (.csv)","Scarica il QR":"Descargar el QR","Scarica l'app La Barberia e ricevi 100 punti. Prenota il tuo taglio a domicilio:":"Descarga la app La Barberia y recibe 100 puntos. Reserva tu corte a domicilio:","Scarica l'app per ottenere 100 punti":"Descarga la app y consigue 100 puntos","Scegli almeno un servizio.":"Elige al menos un servicio.","Scegli data e ora.":"Elige fecha y hora.","Scegli giorno e orario.":"Elige día y hora.","Scegli la data.":"Elige la fecha.","Scegli la distanza da Focene.":"Elige la distancia desde Focene.","Scegli prima:":"Elige primero:","Scegli un cliente…":"Elige un cliente…","Scegli un cliente.":"Elige un cliente.","Sconto linea clienti (B)":"Descuento línea clientes (B)","Sconto":"Descuento","Scrivi il motivo dell'annullamento.":"Escribe el motivo de la cancelación.","Scrivi il nome del cliente.":"Escribe el nombre del cliente.","Scrivi quanti punti.":"Escribe cuántos puntos.","Se il cliente ha già un account, cambia anche il numero con cui entra: avvisalo tu del nuovo numero.":"Si el cliente ya tiene cuenta, cambia también el número con el que entra: avísale tú del nuevo número.","Se lo compili, vale al posto di giorno e orario scelti sopra.":"Si lo rellenas, vale en lugar del día y la hora elegidos arriba.","Se non sei sicuro scegli la fascia più vicina: il barbiere verifica insieme a te.":"Si no estás seguro elige el tramo más cercano: el barbero lo comprueba contigo.","Segnare come non completato (il cliente non è venuto)?":"¿Marcar como no completada (el cliente no vino)?","Sei sicuro? Non si può annullare.":"¿Seguro? No se puede deshacer.","Senza motivazione":"Sin motivo","Senza nome":"Sin nombre","Sera":"Noche","Servizi più venduti ·":"Servicios más vendidos ·","Servizi · puoi sceglierne più di uno":"Servicios · puedes elegir más de uno","Servizi":"Servicios","Servizio collegato":"Servicio vinculado","Servizio":"Servicio","Settimana":"Semana","Sono bloccate: abilitale dalle impostazioni del sito nel browser.":"Están bloqueadas: actívalas en los ajustes del sitio en el navegador.","Speso (B)":"Gastado (B)","Speso":"Gastado","Sposta appuntamento":"Mover cita","Sposta":"Mover","Spostamento inviato: il barbiere deve riconfermare.":"Cambio enviado: el barbero debe confirmar de nuevo.","Stato":"Estado","Storico punti":"Historial de puntos","Sì, annulla":"Sí, cancelar","Telefono":"Teléfono","Tocca da 1 a 5 stelle. Lo vede solo il barbiere.":"Toca de 1 a 5 estrellas. Solo lo ve el barbero.","Tocca i":"Toca los","Tocca un orario per bloccarlo (rosso): il cliente lo vede occupato. Tocca di nuovo per sbloccarlo. Gli orari barrati sono già prenotati o passati.":"Toca una hora para bloquearla (rojo): el cliente la ve ocupada. Toca de nuevo para desbloquearla. Las horas tachadas ya están reservadas o pasadas.","Togli":"Quitar","Totale":"Total","Trasferta (B) · vuoto = da concordare":"Desplazamiento (B) · vacío = a convenir","Trasferta (B)":"Desplazamiento (B)","Trasferta da Focene":"Desplazamiento desde Focene","Trasferta da concordare":"Desplazamiento a convenir","Trasferta gratuita":"Desplazamiento gratuito","Trasferta salvata.":"Desplazamientos guardados.","Trasferta":"Desplazamiento","Tutto pronto":"Todo listo","Ultime":"Últimas","Usa i tuoi punti · facoltativo":"Usa tus puntos · opcional","Usa la mia posizione":"Usar mi ubicación","Vai su Prenota per la prima.":"Ve a Reservar para hacer la primera.","Via e numero civico":"Calle y número","Visite":"Visitas","Zona pericolosa":"Zona de peligro","visite ·":"visitas ·","visite":"visitas","spesi":"gastados","min · riserva un'ora in agenda":"min · reserva una hora en la agenda","min ·":"min ·","· fino a":"· hasta","· premio −":"· premio −","premio −":"premio −","· richiede":"· requiere","· sconto":"· descuento","· tappa":"· parada","tappa":"parada","tappe":"paradas","da concordare":"a convenir","da confermare":"por confirmar","esaurito (il cliente non lo vede)":"agotado (el cliente no lo ve)","disponibili":"disponibles","giorni da oggi.":"días desde hoy.","giorni da oggi":"días desde hoy","il cliente":"el cliente","il servizio":"el servicio","questo cliente":"este cliente","punti al prossimo premio":"puntos para el próximo premio","punti. Il premio si può usare solo se scegli anche il servizio collegato. Se la prenotazione viene annullata o rifiutata, i punti tornano sul tuo conto.":"puntos. El premio solo se puede usar si eliges también el servicio vinculado. Si la reserva se cancela o se rechaza, los puntos vuelven a tu cuenta.","punti":"puntos","in alto a destra nel browser e scegli":"arriba a la derecha en el navegador y elige","tre puntini":"tres puntos","(il quadrato con la freccia verso l'alto), scorri e scegli":"(el cuadrado con la flecha hacia arriba), desplázate y elige",", poi":", luego","(oppure":"(o","). Poi apri La Barberia dall'icona.":").  Luego abre La Barberia desde su icono.",". Da quel momento apri La Barberia dall'icona.":". Desde ese momento abre La Barberia desde su icono.",". Tocca":". Toca","? Verranno cancellati prenotazioni, punti e note. Potrà ricreare un profilo da zero.":"? Se borrarán reservas, puntos y notas. Podrá crear un perfil nuevo desde cero.","Bonus benvenuto":"Bono de bienvenida","Punti restituiti (annullato)":"Puntos devueltos (cancelado)","Premio:":"Premio:","vuoto = come linea clienti":"vacío = como línea clientes","Linea clienti impostata.":"Línea clientes establecida.","impostata.":"establecida.","Lingua":"Idioma","Più":"Más","Meno":"Menos","Es. imprevisto di lavoro":"Ej. imprevisto de trabajo","Es. taglio e barba":"Ej. corte y barba","Es. 20":"Ej. 20","Ferie":"Vacaciones","Citofono, scala, piano":"Timbre, escalera, piso","Almeno 6 caratteri":"Al menos 6 caracteres","Calendario":"Calendario","Account":"Cuenta","recensioni":"reseñas","recensione":"reseña","volte":"veces","serv.":"serv.","Nome in inglese · vuoto = traduzione automatica":"Nombre en inglés · vacío = traducción automática","Nome in spagnolo · vuoto = traduzione automatica":"Nombre en español · vacío = traducción automática","Traduci i nomi di servizi e prodotti":"Traducir nombres de servicios y productos","Genera in automatico inglese e spagnolo per i nomi che non li hanno ancora. Puoi correggerli dentro ogni servizio o prodotto.":"Genera automáticamente inglés y español para los nombres que aún no los tienen. Puedes corregirlos dentro de cada servicio o producto.","Traduco i nomi…":"Traduciendo los nombres…","Nomi tradotti:":"Nombres traducidos:","Niente da tradurre.":"Nada que traducir.","Esegui prima lo script 10_traduzioni_nomi.sql su Supabase.":"Primero ejecuta el script 10_traduzioni_nomi.sql en Supabase.","Hotel o struttura (facoltativo)":"Hotel o alojamiento (opcional)","Camera (facoltativo)":"Habitación (opcional)","Istruzioni di accesso (facoltativo)":"Instrucciones de acceso (opcional)","Es. Hotel Mare":"Ej. Hotel Mare","Es. 214":"Ej. 214","Citofono, scala, piano, codice portone":"Timbre, escalera, piso, código del portal","Camera:":"Habitación:","Accesso:":"Acceso:","QR clienti":"QR clientes","QR turisti":"QR turistas","Per hotel e B&B: chi si registra con questo QR entra subito, senza aspettare la tua approvazione, e viene messo nella linea turista.":"Para hoteles y B&B: quien se registre con este QR entra al instante, sin esperar tu aprobación, y pasa a la línea turista.","Esegui prima lo script 11_lingua_turisti.sql su Supabase per attivare il QR turisti.":"Primero ejecuta el script 11_lingua_turisti.sql en Supabase para activar el QR turistas.","Lingua:":"Idioma:","Rigenera tutte le traduzioni":"Regenerar todas las traducciones","Rigenerare tutte le traduzioni? Quelle che hai scritto a mano verranno sostituite.":"¿Regenerar todas las traducciones? Las que escribiste a mano se sustituirán.","Genera in automatico inglese e spagnolo per i nomi che non li hanno ancora. In italiano i nomi restano sempre come li hai scritti tu. Puoi correggere le traduzioni dentro ogni servizio o prodotto.":"Genera automáticamente inglés y español para los nombres que aún no los tienen. En italiano los nombres quedan siempre como los escribiste tú. Puedes corregir las traducciones dentro de cada servicio o producto.","Promemoria taglio":"Recordatorio de corte","Ogni 5 giorni ti ricordiamo di prenotare il taglio, se non hai appuntamenti in arrivo.":"Cada 5 días te recordamos reservar tu corte, si no tienes citas próximas.","Attivo":"Activo","Disattivato":"Desactivado","Promemoria attivato.":"Recordatorio activado.","Promemoria disattivato.":"Recordatorio desactivado.","Invia promemoria taglio ora":"Enviar recordatorio de corte ahora","Promemoria inviato.":"Recordatorio enviado.","Il cliente non ha le notifiche attive.":"El cliente no tiene las notificaciones activadas.","Motivo dello spostamento (obbligatorio)":"Motivo del cambio (obligatorio)","Motivo dello spostamento (facoltativo)":"Motivo del cambio (opcional)","Dopo lo spostamento il barbiere dovrà confermare di nuovo e riceverà il motivo.":"Tras el cambio el barbero deberá confirmar de nuevo y recibirá el motivo.","Scrivi il motivo dello spostamento.":"Escribe el motivo del cambio.","Motivo annullamento":"Motivo de la cancelación","Motivo spostamento":"Motivo del cambio","Calcolo la distanza…":"Calculando la distancia…","Scrivi l'indirizzo o usa la tua posizione: la distanza da Focene si calcola da sola.":"Escribe la dirección o usa tu ubicación: la distancia desde Focene se calcula sola.","Distanza da Focene:":"Distancia desde Focene:","Non riesco a calcolare la distanza dall'indirizzo: la verifichiamo insieme.":"No puedo calcular la distancia desde la dirección: la comprobamos juntos.","La distanza da Focene si calcola da sola dall'indirizzo.":"La distancia desde Focene se calcula sola a partir de la dirección.","Non riesco a calcolare la distanza: controlla l'indirizzo.":"No puedo calcular la distancia: revisa la dirección.","La distanza si calcola da sola dall'indirizzo: puoi cambiarla a mano.":"La distancia se calcula sola a partir de la dirección: puedes cambiarla a mano.","Servizio a domicilio":"Servicio a domicilio","Calcola la distanza":"Calcular la distancia","Scrivi l'indirizzo o usa la tua posizione, poi calcola la distanza.":"Escribe la dirección o usa tu ubicación y luego calcula la distancia.","Distanza:":"Distancia:","Premi “Calcola la distanza” per vedere la trasferta.":"Pulsa “Calcular la distancia” para ver el desplazamiento.","Scrivi prima l'indirizzo o usa la tua posizione.":"Escribe primero la dirección o usa tu ubicación.","Distanza calcolata.":"Distancia calculada.","Non riesco a calcolarla dall'indirizzo: la verifichiamo insieme.":"No puedo calcularla desde la dirección: la comprobamos juntos.","Distanza su strada:":"Distancia por carretera:","Ricevuta":"Recibida","Ricorda l'appuntamento":"Recordar la cita","Credito usato":"Crédito usado","Credito restituito (annullato)":"Crédito devuelto (cancelada)","Usato per una prenotazione":"Usado para una reserva","Credito aggiunto.":"Crédito añadido.","Credito tolto.":"Crédito retirado.","Credito in B":"Crédito en B","Credito":"Crédito","Il tuo credito":"Tu crédito","Da pagare":"A pagar","Usa il tuo credito · facoltativo":"Usa tu crédito · opcional"," di credito. Scegli quanti B usare: il resto lo paghi come sempre. Se la prenotazione viene annullata o rifiutata, il credito torna sul tuo conto.":" de crédito. Elige cuántos B usar: el resto lo pagas como siempre. Si la reserva se cancela o se rechaza, el crédito vuelve a tu cuenta.","Quanti B vuoi usare":"Cuántos B quieres usar","Quanti B":"Cuántos B","Nessuno":"Ninguno","Usa il massimo":"Usar el máximo","Lo scegli quando prenoti: puoi usarlo tutto o in parte.":"Lo eliges al reservar: puedes usarlo todo o solo una parte.","Movimenti credito":"Movimientos de crédito","Storico credito":"Historial de crédito","Es. ha lasciato 10 B in anticipo":"Ej. dejó 10 B por adelantado","Es. 10":"Ej. 10","Scrivi quanti B.":"Escribe cuántos B.","Funzione crediti non ancora attiva: esegui il file SQL 17 in Supabase.":"Función de créditos aún no activa: ejecuta el archivo SQL 17 en Supabase.","Servizio a domicilio · scelto da te":"Servicio a domicilio · elegido por ti","Automatico":"Automático","Se ne scegli una, per questo cliente vale sempre quella e lui non deve calcolare la distanza. “Automatico” la calcola dal suo indirizzo.":"Si eliges una, siempre vale para este cliente y no tiene que calcular la distancia. «Automático» la calcula desde su dirección.","Servizio a domicilio impostato.":"Servicio a domicilio establecido.","Ora si calcola dall'indirizzo.":"Ahora se calcula desde la dirección.","Funzione non ancora attiva: esegui il file SQL 18 in Supabase.":"Función aún no activa: ejecuta el archivo SQL 18 en Supabase.","Incasso stimato del giorno":"Ingreso estimado del día","appuntamento confermato":"cita confirmada","appuntamenti confermati":"citas confirmadas","Sono in ritardo":"Voy con retraso","Avviso di ritardo inviato.":"Aviso de retraso enviado.","Galleria":"Galería","Tutti":"Todos","Tagli":"Cortes","La barberia":"La barbería","Il barbiere":"El barbero","Ancora nessuna foto.":"Aún no hay fotos.","Tocca per chiudere":"Toca para cerrar","La galleria non è disponibile al momento.":"La galería no está disponible por ahora.","Zona":"Zona","Registrati":"Registrarse","Prima volta? Registrati":"¿Primera vez? Regístrate","Sei già cliente? Accedi":"¿Ya eres cliente? Accede","Accedi":"Acceder","Il barbiere approva il tuo account prima che tu possa prenotare.":"El barbero aprueba tu cuenta antes de que puedas reservar.","Numero o password errati. Se è la prima volta, tocca \"Prima volta? Registrati\".":"Número o contraseña incorrectos. Si es tu primera vez, toca \"¿Primera vez? Regístrate\".","Questo numero è già registrato: tocca \"Sei già cliente? Accedi\" e usa la tua password.":"Este número ya está registrado: toca \"¿Ya eres cliente? Accede\" y usa tu contraseña.","Sovrapprezzo notturno":"Recargo nocturno","· incl. sovrapprezzo notturno":"· incl. recargo nocturno","sovrapprezzo notturno +":"recargo nocturno +","Notte":"Noche","Per restare aperto dopo mezzanotte metti come chiusura l'ora del giorno dopo, ad esempio 01:00: gli orari della notte compaiono nel giorno in cui cadono.":"Para seguir abierto después de medianoche, pon como cierre la hora del día siguiente, por ejemplo 01:00: las horas de la noche aparecen en el día en que caen.","Gli orari dopo mezzanotte (notte) chiudono questa giornata: sono i primi orari del giorno dopo.":"Las horas después de medianoche (noche) cierran este día: son las primeras horas del día siguiente.","notte":"noche"}};
let LANG = 'it';
try { const sv = localStorage.getItem('lb_lang'); if (sv === 'en' || sv === 'es') LANG = sv; } catch (e) { /* niente */ }
const LOCALES = { it: 'it-IT', en: 'en-GB', es: 'es-ES' };
const DOWS = { it: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] };
const MONTHSL = { it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] };
let DOW = DOWS[LANG], MONTHS = MONTHSL[LANG];
try { document.documentElement.lang = LANG; } catch (e) { /* niente */ }
const trCache = {};
function trBuild(lang) {
  const src = I18N[lang] || {};
  const map = {};
  Object.keys(src).forEach((k) => {
    map[k] = src[k];
    const c = k.charAt(0), l = c.toLowerCase();
    if (c !== l && c.toUpperCase() === c) { const k2 = l + k.slice(1); if (!(k2 in src) && !(k2 in map)) map[k2] = src[k].charAt(0).toLowerCase() + src[k].slice(1); }
  });
  const esc2 = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  const fix = (k) => esc2(k) + (/[\p{L}\p{N}]$/u.test(k) ? '(?![\\p{L}\\p{N}])' : '');
  const L = keys.filter((k) => /^[\p{L}\p{N}]/u.test(k)).map(fix), N = keys.filter((k) => !/^[\p{L}\p{N}]/u.test(k)).map(fix);
  let re = null;
  try { re = new RegExp('(^|[^\\p{L}\\p{N}])(' + (L.join('|') || '(?!)') + ')|()(' + (N.join('|') || '(?!)') + ')', 'gu'); } catch (e) { re = null; }
  return { map, re };
}
function tx(s) {
  if (LANG === 'it' || !s || typeof s !== 'string') return s;
  let t = trCache[LANG]; if (!t) t = trCache[LANG] = trBuild(LANG);
  if (!t.re) return s;
  t.re.lastIndex = 0;
  return s.replace(t.re, (m, p1, k1, p2, k2) => (k1 !== undefined ? p1 + t.map[k1] : t.map[k2]));
}
function translateDom(root) {
  if (LANG === 'it' || !root || typeof document === 'undefined' || !document.createTreeWalker) return;
  const w = document.createTreeWalker(root, 4);
  let n;
  while ((n = w.nextNode())) { const v = n.nodeValue; if (v && /\S/.test(v)) { const r = tx(v); if (r !== v) n.nodeValue = r; } }
  if (root.querySelectorAll) root.querySelectorAll('[placeholder],[aria-label],[title]').forEach((el) => {
    ['placeholder', 'aria-label', 'title'].forEach((a) => { const v = el.getAttribute(a); if (v) { const r = tx(v); if (r !== v) el.setAttribute(a, r); } });
  });
}
const ask = (m) => confirm(tx(m));
function applyNameTr() {
  try {
    const d = S.data || {};
    [d.services, d.products, d.rewards, d.zones].forEach((arr) => (arr || []).forEach((x) => {
      if (!x || !x.name) return;
      if (x.name_en) I18N.en[x.name] = x.name_en;
      if (x.name_es) I18N.es[x.name] = x.name_es;
    }));
    delete trCache.en; delete trCache.es;
  } catch (e) { /* niente */ }
}
async function autoTr(text, lang) {
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 7000);
    const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=Autodetect|' + lang, { signal: ctl.signal });
    clearTimeout(tm);
    const j = await r.json();
    const t = ((j.responseData || {}).translatedText || '').trim();
    if (!t || /MYMEMORY|INVALID|QUERY LENGTH|DISTINCT|PLEASE|WARNING/i.test(t)) return '';
    return t.charAt(0).toUpperCase() + t.slice(1);
  } catch (e) { return ''; }
}
const langPicker = () => `<div class="lang"><span class="lang-t">Lingua · Language · Idioma</span><div class="rq-tabs" style="flex-direction:row">${[['it', 'Italiano'], ['en', 'English'], ['es', 'Español']].map(([k, n]) => `<button class="${LANG === k ? 'on' : ''}" style="justify-content:center;padding:0 6px;font-size:13px" data-act="setLang" data-v="${k}">${n}</button>`).join('')}</div></div>`;
function applyLang(l) {
  if (!['it', 'en', 'es'].includes(l)) return;
  LANG = l; DOW = DOWS[l]; MONTHS = MONTHSL[l];
  try { localStorage.setItem('lb_lang', l); } catch (e) { /* niente */ }
  try { document.documentElement.lang = l; } catch (e) { /* niente */ }
}
// link del QR per turisti: ?t=codice (si ricorda il codice e la lingua predefinita diventa l'inglese)
try {
  const tc = new URLSearchParams(location.search).get('t');
  if (tc && /^[A-Za-z0-9]{6,32}$/.test(tc)) {
    localStorage.setItem('lb_tcode', tc);
    if (!localStorage.getItem('lb_lang')) { LANG = 'en'; DOW = DOWS.en; MONTHS = MONTHSL.en; }
  }
} catch (e) { /* niente */ }
/*I18N-END*/











































const pad = (n) => String(n).padStart(2, '0');

const rqStyle = document.createElement('style');
rqStyle.textContent = `
.rq-tabs{display:flex;flex-direction:column;gap:8px}
.rq-tabs button{width:100%;justify-content:space-between;height:48px;padding:0 10px 0 18px;border-radius:14px;border:2px solid #7A5810;background:linear-gradient(135deg,#8F6A12,#C9A24B 50%,#8F6A12);color:#1B1B1F;box-shadow:0 3px 0 #5a420c;font:800 14px Inter,sans-serif;display:flex;gap:8px;align-items:center;cursor:pointer}
.rq-tabs button.on{border-color:#FFF3BF;color:#1B1B1F;background:var(--goldgrad);background-size:220% 100%;animation:lbShine 4.5s linear infinite;box-shadow:0 0 22px rgba(255,200,90,.7),0 3px 0 #6a4a0c,inset 0 1px 0 rgba(255,255,255,.7)}
.rq-tabs i{font-style:normal;min-width:24px;height:24px;border-radius:12px;background:#1B1B1F;color:#FFE08A;font-size:12px;display:inline-flex;align-items:center;justify-content:center;padding:0 7px}
.rq-tabs button.on i{background:#1B1B1F;color:#FFE08A}
.rq-tabs i.n-or{background:#F28C1E;color:#2A1200;box-shadow:0 0 0 2px #FFF3BF}
.rq-tabs i.n-vi{background:#7B3FBF;color:#fff;box-shadow:0 0 0 2px #FFF3BF}
.rq-tabs i.n-gr{background:#1F9D4A;color:#fff;box-shadow:0 0 0 2px #FFF3BF}
.rq-tabs i.n-re{background:#D82B2B;color:#fff;box-shadow:0 0 0 2px #FFF3BF}
.rq-tabs i.n-bk{background:#000;color:#fff;box-shadow:0 0 0 2px #FFF3BF}
.rq-day{font:700 12px 'Cinzel Decorative',serif;letter-spacing:.2em;text-transform:uppercase;color:var(--mut);margin:20px 2px 10px;display:flex;align-items:center;gap:10px}
.rq-day{color:#FFD66B}.rq-day::before{content:'';width:8px;height:8px;background:#FFE08A;transform:rotate(45deg);box-shadow:0 0 8px #FFD66B}.rq-day::after{content:'';flex:1;height:2px;background:linear-gradient(90deg,#E3B945,transparent)}
.rq{background:var(--strips),var(--velvet);border:2px solid #C9A24B;border-left:8px solid #FFE08A;border-radius:16px;box-shadow:inset 0 0 0 2px #070708,0 10px 24px rgba(0,0,0,.55);padding-top:28px!important;padding-bottom:28px!important;padding:16px;margin-bottom:12px;display:flex;flex-direction:column;gap:14px}
.rq.st-confirmed{border-left-color:#4FD08A}
.rq.st-rejected,.rq.st-not_completed{border-left-color:#B8574F}
.rq.st-completed{border-left-color:var(--mut)}
.rq-top{display:flex;align-items:flex-start;gap:14px}
.rq-time{font:700 30px 'Playfair Display',serif;color:#FFE08A;line-height:1;text-shadow:0 0 12px rgba(255,200,90,.5)}
.rq-time small{font:500 13px Inter,sans-serif;color:var(--mut);margin-left:6px}
.rq-name{font-size:16px;font-weight:600;color:var(--text);margin-top:6px}
.rq-price{margin-left:auto;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.rq-sv{display:flex;flex-wrap:wrap;gap:6px}
.rq-sv span{font-size:12.5px;padding:5px 11px;border-radius:999px;background:rgba(227,185,69,.15);border:1.5px solid #B98A1E;color:#FFE08A}
.rq-info{display:flex;flex-direction:column;gap:7px;font-size:14px;color:var(--soft);line-height:1.4}
.rq-info div{display:flex;gap:9px;align-items:flex-start}
.rq-info svg{flex:0 0 auto;margin-top:2px;color:var(--mut)}
.rq-note{font-size:13px;color:#FFE08A;background:rgba(227,185,69,.1);border:1px solid rgba(227,185,69,.35);border-radius:12px;padding:10px 12px}
.rq-cn{font-size:13px;line-height:1.45;color:#E9D9C4;background:rgba(227,185,69,.10);border:1px solid rgba(227,185,69,.35);border-radius:12px;padding:10px 12px;white-space:pre-wrap}
.rq-cn b{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#D98E80;margin-bottom:4px}
.rq-links{display:flex;gap:8px}
.rq-links a{flex:1;text-align:center;height:42px;line-height:38px;border-radius:12px;border:2px solid #7A5810;color:#1B1B1F;text-decoration:none;font-size:14px;font-weight:800;background:var(--goldgrad);background-size:220% 100%;animation:lbShine 4.5s linear infinite;box-shadow:0 0 14px rgba(255,200,90,.4),0 3px 0 #6a4a0c,inset 0 1px 0 rgba(255,255,255,.6)}
.rq-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rq-actions .btn{width:100%}
.rq-actions .wide{grid-column:1/-1}
`;
document.head.appendChild(rqStyle);
const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const fmtWhen = (iso) => { const d = new Date(iso); return `${DOW[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} · ${hhmm(d)}`; };
const fmtShort = (iso) => { const d = new Date(iso); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; };
const q = async (p) => { const { data, error } = await p; if (error) throw error; return data; };
// ---------- QR CODE (byte mode, correzione errori M, versioni 1-10) ----------
const QR_EC = [null, [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0], [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44]];
const QR_ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const QR_EXP = new Array(512), QR_LOG = new Array(256);
(() => { let x = 1; for (let i = 0; i < 255; i++) { QR_EXP[i] = x; QR_LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255]; })();
const qrMul = (a, b) => (a && b ? QR_EXP[QR_LOG[a] + QR_LOG[b]] : 0);
function qrRs(data, n) {
  let g = [1];
  for (let i = 0; i < n; i++) { const ng = new Array(g.length + 1).fill(0); g.forEach((c, j) => { ng[j] ^= c; ng[j + 1] ^= qrMul(c, QR_EXP[i]); }); g = ng; }
  const r = new Array(n).fill(0);
  data.forEach((d) => { const f = d ^ r[0]; r.shift(); r.push(0); if (f) for (let j = 0; j < n; j++) r[j] ^= qrMul(g[j + 1], f); });
  return r;
}
function qrMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(text));
  let ver = 0;
  for (let v = 1; v <= 10; v++) { const e = QR_EC[v]; const cap = e[1] * e[2] + e[3] * e[4]; if (bytes.length + 2 + (v > 9 ? 1 : 0) <= cap) { ver = v; break; } }
  if (!ver) throw new Error('Link troppo lungo per il QR.');
  const [ecn, b1, d1, b2, d2] = QR_EC[ver];
  const total = b1 * d1 + b2 * d2;
  const bits = [];
  const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  put(4, 4); put(bytes.length, ver > 9 ? 16 : 8); bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, total * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let p = 0; cw.length < total; p++) cw.push(p % 2 ? 0x11 : 0xec);
  const blocks = []; let pos = 0;
  for (let i = 0; i < b1 + b2; i++) { const len = i < b1 ? d1 : d2; const d = cw.slice(pos, pos + len); pos += len; blocks.push({ d, e: qrRs(d, ecn) }); }
  const out = [];
  for (let i = 0; i < Math.max(d1, d2); i++) blocks.forEach((b) => { if (i < b.d.length) out.push(b.d[i]); });
  for (let i = 0; i < ecn; i++) blocks.forEach((b) => out.push(b.e[i]));
  const n = ver * 4 + 17;
  const M = Array.from({ length: n }, () => new Array(n).fill(null));
  const fn = Array.from({ length: n }, () => new Array(n).fill(false));
  const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < n && c < n) { M[r][c] = v; fn[r][c] = true; } };
  const finder = (r0, c0) => { for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) { const on = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)); set(r0 + r, c0 + c, on); } };
  finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
  for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const al = QR_ALIGN[ver];
  al.forEach((r) => al.forEach((c) => {
    if ((r === 6 && c === 6) || (r === 6 && c === al[al.length - 1]) || (c === 6 && r === al[al.length - 1])) return;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
  }));
  set(n - 8, 8, true);
  for (let i = 0; i < 9; i++) { if (!fn[8][i]) set(8, i, false); if (!fn[i][8]) set(i, 8, false); }
  for (let i = 0; i < 8; i++) { if (!fn[8][n - 1 - i]) set(8, n - 1 - i, false); if (!fn[n - 1 - i][8]) set(n - 1 - i, 8, false); }
  if (ver >= 7) {
    let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const vi = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) { const v = ((vi >> i) & 1) === 1; const a = n - 11 + (i % 3), b = Math.floor(i / 3); set(b, a, v); set(a, b, v); }
  }
  const dbits = []; out.forEach((b) => put2(b)); function put2(b) { for (let i = 7; i >= 0; i--) dbits.push((b >> i) & 1); }
  const masks = [(r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0, (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0];
  const build = (mk) => {
    const G = M.map((row) => row.slice());
    let k = 0, up = true;
    for (let c = n - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (let i = 0; i < n; i++) {
        const r = up ? n - 1 - i : i;
        for (let j = 0; j < 2; j++) { const cc = c - j; if (!fn[r][cc]) { let v = k < dbits.length ? dbits[k] === 1 : false; k++; if (masks[mk](r, cc)) v = !v; G[r][cc] = v; } }
      }
      up = !up;
    }
    let f = (0 << 3) | mk; let rem = f; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    const fmt = ((f << 10) | rem) ^ 0x5412;
    const bit = (i) => ((fmt >> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) G[i][8] = bit(i);
    G[7][8] = bit(6); G[8][8] = bit(7); G[8][7] = bit(8);
    for (let i = 9; i < 15; i++) G[8][14 - i] = bit(i);
    for (let i = 0; i < 8; i++) G[8][n - 1 - i] = bit(i);
    for (let i = 8; i < 15; i++) G[n - 15 + i][8] = bit(i);
    G[n - 8][8] = true;
    return G;
  };
  const penalty = (G) => {
    let p = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n; i++) {
        let run = 1;
        for (let j = 1; j < n; j++) {
          const a = pass ? G[j][i] : G[i][j], b = pass ? G[j - 1][i] : G[i][j - 1];
          if (a === b) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
        }
      }
    }
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) if (G[r][c] === G[r][c + 1] && G[r][c] === G[r + 1][c] && G[r][c] === G[r + 1][c + 1]) p += 3;
    const pat = [true, false, true, true, true, false, true, false, false, false, false], rev = pat.slice().reverse();
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) for (let j = 0; j <= n - 11; j++) {
      let a = true, b = true;
      for (let k = 0; k < 11; k++) { const v = pass ? G[j + k][i] : G[i][j + k]; if (v !== pat[k]) a = false; if (v !== rev[k]) b = false; }
      if (a || b) p += 40;
    }
    let dark = 0; G.forEach((row) => row.forEach((v) => { if (v) dark++; }));
    p += Math.floor(Math.abs((dark * 100) / (n * n) - 50) / 5) * 10;
    return p;
  };
  let best = null, bp = Infinity;
  for (let mk = 0; mk < 8; mk++) { const G = build(mk); const p = penalty(G); if (p < bp) { bp = p; best = G; } }
  return best;
}
function qrSvg(text, px = 360) {
  const G = qrMatrix(text), n = G.length, q = 4;
  let d = ''; G.forEach((row, r) => row.forEach((v, c) => { if (v) d += `M${c + q} ${r + q}h1v1h-1z`; }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + q * 2} ${n + q * 2}" width="${px}" height="${px}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}


// ---------- GUIDA ALL'INSTALLAZIONE (clienti) ----------
const isStandalone = () => { try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; } catch (e) { return false; } };
const isIOS = () => { try { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); } catch (e) { return false; } };
const guideOff = () => { try { return localStorage.getItem('lb_guide_off') === '1'; } catch (e) { return false; } };
function installGuide(mode) {
  if (!S.profile || S.profile.role === 'barber') return '';
  const inst = isStandalone();
  const notif = pushOk() && Notification.permission === 'granted';
  if (mode === 'banner' && ((inst && notif) || guideOff())) return '';
  const ok = (t) => `<span class="pill ok">${t}</span>`;
  const step = (n, done, title, body) => `<div style="display:flex;gap:12px;align-items:flex-start"><span style="flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;${done ? 'background:var(--gold);color:#000' : 'border:1px solid var(--gold);color:var(--gold)'}">${done ? '✓' : n}</span><div class="col" style="gap:6px;flex:1"><b>${title}</b>${body}</div></div>`;
  let s1;
  if (inst) s1 = `<span class="hint">App già installata su questo telefono.</span>`;
  else if (S.installEv) s1 = `<button class="btn sm" data-act="installApp">Installa l'app</button>`;
  else if (isIOS()) s1 = `<span class="hint">Apri questa pagina con <b>Safari</b>. Tocca <b>Condividi</b> (il quadrato con la freccia verso l'alto), scorri e scegli <b>Aggiungi alla schermata Home</b>, poi <b>Aggiungi</b>. Da quel momento apri La Barberia dall'icona.</span>`;
  else s1 = `<span class="hint">Tocca i <b>tre puntini</b> in alto a destra nel browser e scegli <b>Installa app</b> (oppure <b>Aggiungi a schermata Home</b>). Poi apri La Barberia dall'icona.</span>`;
  let s2;
  if (notif) s2 = `<span class="hint">Notifiche attive. Ti avvisiamo quando il barbiere risponde e 30 minuti prima dell'appuntamento.</span>`;
  else if (pushOk() && Notification.permission === 'denied') s2 = `<span class="hint">Sono bloccate: abilitale dalle impostazioni del sito nel browser.</span>`;
  else if (pushOk() && (inst || !isIOS())) s2 = `<button class="btn sm" data-act="enablePush">Attiva le notifiche</button>`;
  else s2 = `<span class="hint">Prima aggiungi l'app alla schermata Home, aprila da lì e poi attiva le notifiche.</span>`;
  return `<div class="card hi"><div class="row"><span class="title">Prepara l'app in 1 minuto</span>${inst && notif ? ok('Tutto pronto') : ''}</div>
  ${step(1, inst, 'Aggiungi l\'app al telefono', s1)}
  ${step(2, notif, 'Attiva le notifiche', s2)}
  ${mode === 'banner' ? `<button class="btn ghost sm" data-act="dismissGuide">Non mostrare più</button>` : ''}</div>`;
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.installEv = e; try { if (S.session && S.profile) render(); } catch (err) { /* ignora */ } });
  window.addEventListener('appinstalled', () => { S.installEv = null; try { render(); } catch (err) { /* ignora */ } });
}

// ---------- RECENSIONI (solo stelle) ----------
const starsHtml = (n) => `<span style="color:var(--gold);letter-spacing:2px;white-space:nowrap">${'★'.repeat(n)}<span style="color:var(--line)">${'★'.repeat(5 - n)}</span></span>`;
const reviewOf = (id) => (S.data.reviews || []).find((r) => r.booking_id === id);
const loadReviews = () => sb.from('reviews').select('booking_id, client_id, stars, created_at').then((r) => (r.error ? [] : r.data || []));
function reviewBanner() {
  if (!S.profile || S.profile.role === 'barber') return '';
  const b = (S.data.bookings || []).filter((x) => x.status === 'completed' && !reviewOf(x.id) && Date.now() - new Date(x.starts_at).getTime() < 30 * 86400000)
    .sort((a, c) => c.starts_at.localeCompare(a.starts_at))[0];
  if (!b) return '';
  return `<div class="card hi"><div class="col"><span class="title">Com'è andata?</span><span class="mut" style="font-size:13px">${esc(svcNames(b))} · ${esc(fmtWhen(b.starts_at))}</span></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${[1, 2, 3, 4, 5].map((n) => `<button class="btn line" style="padding:12px 0;font-size:22px;color:#1B1B1F" data-act="rate" data-id="${esc(b.id)}" data-s="${n}" aria-label="${n} stelle">${n}★</button>`).join('')}</div>
  <p class="hint">Tocca da 1 a 5 stelle. Lo vede solo il barbiere.</p></div>`;
}
const appLink = () => location.origin + location.pathname.replace(/index\.html$/, '');
const shareLink = () => {
  const c = S.data && S.data.touristCode, isB = S.profile && S.profile.role === 'barber';
  return c && (isB ? S.modal && S.modal.t : true) ? appLink() + '?t=' + c : appLink();
};

const STATUS = { pending: 'In attesa', confirmed: 'Confermata', rejected: 'Rifiutata', cancelled: 'Annullata', completed: 'Completata', not_completed: 'Non completata' };
// stessa regola del database (norm_phone): niente simboli, niente prefisso 39 / 0039
function normPhone(tel) {
  let d = String(tel || '').replace(/\D/g, '');
  if (d.startsWith('0039')) d = d.slice(4);
  else if (d.length > 10 && d.startsWith('39')) d = d.slice(2);
  return d;
}
const prodList = (b) => (b.booking_products || []).map((x) => `${(x.products || {}).name || 'Prodotto'}${x.qty > 1 ? ' ×' + x.qty : ''}`);
const svcNames = (b) => ((b.booking_services || []).length ? b.booking_services.map((x) => x.name).join(' + ') : (b.services || {}).name || 'Servizio');
const toEmail = (tel) => `${normPhone(tel)}@${EMAIL_DOMAIN}`;

function errMsg(err) {
  const m = (err && err.message) || '';
  if (err && err.code === '23P01') return "Questo orario è già occupato da un'altra prenotazione confermata.";
  if (/saldo punti/i.test(m)) return 'Il saldo punti non può diventare negativo.';
  if (/failed to fetch|network/i.test(m)) return 'Connessione assente. Controlla internet e riprova.';
  return m || 'Qualcosa non ha funzionato. Riprova.';
}

let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = tx(msg);
  el.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = 'none'; }, 3500);
}

async function run(fn) {
  if (S.busy) return;
  S.busy = true;
  try { await fn(); } catch (err) { console.error(err); toast(errMsg(err)); } finally { S.busy = false; }
}

function render() {
  const y = window.scrollY;
  root.innerHTML = view();
  translateDom(root);
  window.scrollTo(0, y);
}

// ---------- ICONE E LOGO ----------
const ICON = {
  cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  list: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg>',
  star: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg>',
  img: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3L15 13l5 4.5"/></svg>',
  sliders: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>'
};

const logo = (size = 132) => `<svg viewBox="0 0 132 132" width="${size}" height="${size}" role="img" aria-label="Logo La Barberia"><defs>
<linearGradient id="lbx-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3BF"/><stop offset=".4" stop-color="#EBC454"/><stop offset=".7" stop-color="#B98A1E"/><stop offset="1" stop-color="#F5DA80"/></linearGradient>
<linearGradient id="lbx-gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3BF"/><stop offset=".5" stop-color="#E3B945"/><stop offset="1" stop-color="#9A7418"/></linearGradient>
<linearGradient id="lbx-tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C2C31"/><stop offset="1" stop-color="#050506"/></linearGradient>
<radialGradient id="lbx-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC95A" stop-opacity=".3"/><stop offset="1" stop-color="#FFC95A" stop-opacity="0"/></radialGradient>
<clipPath id="lbx-t"><rect width="132" height="132" rx="30"/></clipPath>
</defs><g clip-path="url(#lbx-t)"><rect width="132" height="132" fill="url(#lbx-tile)"/><ellipse cx="66" cy="66" rx="62" ry="58" fill="url(#lbx-glow)"/></g><rect x="2.5" y="2.5" width="127" height="127" rx="28" fill="none" stroke="url(#lbx-g)" stroke-width="2.4"/><path d="M44 12h44l32 32v44l-32 32H44L12 88V44z" transform="translate(18 18) scale(.78)" fill="none" stroke="url(#lbx-g)" stroke-width="3.6"/><g transform="translate(66 66) scale(.88) translate(-65 -62.5)"><clipPath id="lbx-p3"><rect x="36" y="34" width="20" height="56" rx="9"/></clipPath><rect x="36" y="34" width="20" height="56" rx="9" fill="#F4F1EA"/><g clip-path="url(#lbx-p3)"><path d="M30 36L62 20" stroke="#1F4FBF" stroke-width="7"/><path d="M30 52L62 36" stroke="#D9202F" stroke-width="7"/><path d="M30 68L62 52" stroke="#1F4FBF" stroke-width="7"/><path d="M30 84L62 68" stroke="#D9202F" stroke-width="7"/><path d="M30 100L62 84" stroke="#1F4FBF" stroke-width="7"/><path d="M30 116L62 100" stroke="#D9202F" stroke-width="7"/><path d="M30 132L62 116" stroke="#1F4FBF" stroke-width="7"/></g>
<rect x="36" y="34" width="20" height="56" rx="9" fill="none" stroke="url(#lbx-gv)" stroke-width="2.6"/><rect x="32" y="27" width="28" height="8" rx="4" fill="url(#lbx-gv)"/><rect x="32" y="89" width="46" height="9" rx="4.5" fill="url(#lbx-gv)"/>
<g fill="none" stroke="url(#lbx-gv)" stroke-width="7.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M72 38V90M72 38H85C93 38 96 44 96 49 96 55 92 62 85 62H72M72 62H87C95 62 98 68 98 75 98 83 93 90 85 90H72"/></g></g><path d="M106 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="url(#lbx-g)"/><path d="M22 104l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="url(#lbx-g)"/></svg>`;

const nav = (tabs) => `<nav class="nav">${tabs.map(([k, label, icon]) => `<button class="${S.tab === k ? 'on' : ''}" ${tabs.length > 4 ? 'style="font-size:7.5px;letter-spacing:.1px;padding-left:0;padding-right:0"' : ''} data-act="tab" data-tab="${k}">${ICON[icon]}${label}</button>`).join('')}</nav>`;
const val = (k) => esc(S.form[k] ?? '');
const field = (k, label, attrs = '') => `<div><label class="fl" for="f_${k}">${label}</label><input id="f_${k}" data-bind="${k}" value="${val(k)}" ${attrs}></div>`;

// ---------- DATI ----------
async function loadCatalog() {
  const [services, zones, workdays, daysoff, settings, products, rewards, blocked] = await Promise.all([
    q(sb.from('services').select('*').eq('active', true).order('sort_order').order('name')),
    q(sb.from('travel_zones').select('*').order('sort_order')),
    q(sb.from('working_days').select('*').order('weekday')),
    q(sb.from('days_off').select('*').order('day')),
    q(sb.from('business_settings').select('*').eq('id', 1).maybeSingle()),
    q(sb.from('products').select('*').eq('active', true).order('sort_order').order('name')),
    q(sb.from('rewards').select('*').eq('active', true).order('cost_points')),
    q(sb.from('blocked_slots').select('*').gte('day', isoDay(new Date())).order('day').order('start_time'))
  ]);
  Object.assign(S.data, { services, zones, workdays, daysoff, settings: settings || {}, products, rewards, blocked });
  applyNameTr();
}

const loadBusy = () => q(sb.rpc('busy_slots', { p_from: new Date().toISOString(), p_to: new Date(Date.now() + 25 * 864e5).toISOString() }));

async function loadClient() {
  const uid = S.session.user.id;
  const [bookings, pts, ledger, busy, prices, discs, products, reviews, credRow, credLedger] = await Promise.all([
    q(sb.from('bookings').select('*, services(name), booking_services(name), booking_products(qty, products(name)), addresses(street, city, notes, zone_id, lat, lng, distance_km)').eq('client_id', uid).order('created_at', { ascending: false })),
    q(sb.from('client_points').select('points').eq('client_id', uid).maybeSingle()),
    q(sb.from('loyalty_ledger').select('*').eq('client_id', uid).order('created_at', { ascending: false }).limit(30)),
    loadBusy(),
    sb.rpc('my_prices').then((r) => (r.error ? [] : r.data || [])),
    sb.rpc('my_discounts').then((r) => (r.error ? [] : r.data || [])),
    q(sb.from('products').select('*').eq('active', true).order('sort_order').order('name')),
    loadReviews(),
    sb.from('client_credit').select('credit_b').eq('client_id', uid).maybeSingle().then((r) => (r.error ? null : r.data)),
    sb.from('credit_ledger').select('*').eq('client_id', uid).order('created_at', { ascending: false }).limit(30).then((r) => (r.error ? [] : r.data || []))
  ]);
  const myDiscounts = {}; discs.forEach((d) => { myDiscounts[d.reward_id] = d.discount_b; });
  const myPrices = {}; prices.forEach((p) => { myPrices[p.service_id] = p.price_b; });
  Object.assign(S.data, { bookings, points: pts ? pts.points : 0, ledger, busy, myPrices, myDiscounts, products, reviews, credit: credRow ? credRow.credit_b || 0 : 0, creditLedger: credLedger });
  try { const mz = await sb.rpc('my_zone'); S.data.myZone = mz && !mz.error && mz.data ? mz.data : null; } catch (e) { S.data.myZone = null; }
  try { const nd = await sb.rpc('my_nudge'); S.data.nudgeOn = nd && !nd.error ? nd.data !== false : true; } catch (e) { S.data.nudgeOn = true; }
  try { const tr = await sb.rpc('tourist_share_code'); S.data.touristCode = tr && !tr.error && tr.data ? String(tr.data) : ''; } catch (e) { S.data.touristCode = ''; }
  if (!S.pushDone) { S.pushDone = true; ensurePush(); }
  prefillClient();
}

// ricorda nome, indirizzo e fascia dell'ultima prenotazione
function prefillClient() {
  const f = S.form;
  if (S.profile && f.first === undefined) {
    const parts = (S.profile.full_name || '').trim().split(/\s+/);
    f.first = parts.shift() || ''; f.last = parts.join(' ');
  }
  const last = (S.data.bookings || []).find((b) => b.addresses && b.addresses.street);
  if (last && !f.street) {
    const a = last.addresses;
    Object.assign(f, { street: a.street || '', city: a.city || '', ...parseNotes(a.notes), notes: '', zone: a.zone_id || f.zone || null, lat: a.lat ?? null, lng: a.lng ?? null, km: a.distance_km ?? null, geoKey: a.lat != null ? `${(a.street || '').trim().toLowerCase()}|${(a.city || '').trim().toLowerCase()}` : null });
  }
}

const loadTierDiscounts = () => sb.from('reward_discounts').select('*').then((r) => (r.error ? [] : r.data || []));
const loadTierPrices = () => sb.from('service_prices').select('*').then((r) => (r.error ? [] : r.data || []));

async function loadBarber() {
  const [bookings, clients, stats, points, busy, tierRows, tierPrices, tierDiscounts, reviews, credits] = await Promise.all([
    fetchAll(() => sb.from('bookings').select('*, profiles(full_name, phone), services(name), booking_services(name), booking_products(qty, products(name)), addresses(street, city, notes, lat, lng)').in('status', ['pending', 'confirmed', 'rejected', 'completed', 'not_completed', 'cancelled']).order('starts_at').order('id')),
    fetchAll(() => sb.from('profiles').select('*').eq('role', 'client').order('full_name').order('id')),
    fetchAll(() => sb.from('client_stats').select('*').order('client_id')),
    fetchAll(() => sb.from('client_points').select('*').order('client_id')),
    loadBusy(),
    fetchAll(() => sb.from('client_private').select('client_id, tier, notes, approved, zone_id').order('client_id')).catch(async () => (await fetchAll(() => sb.from('client_private').select('client_id, tier, notes').order('client_id'))).map((x) => ({ ...x, approved: true }))),
    loadTierPrices(),
    loadTierDiscounts(),
    loadReviews(),
    fetchAll(() => sb.from('client_credit').select('*').order('client_id')).catch(() => [])
  ]);
  const zoneOf = {};
  const tiers = {}; const cnotes = {}, approved = {};
  tierRows.forEach((r) => { tiers[r.client_id] = r.tier || 1; if (r.zone_id) zoneOf[r.client_id] = r.zone_id; approved[r.client_id] = !!r.approved; if (r.notes && r.notes.trim()) cnotes[r.client_id] = r.notes.trim(); });
  clients.forEach((c) => { if (c.registered !== false && !(c.id in approved)) approved[c.id] = false; });
  const sm = {}; stats.forEach((s) => { sm[s.client_id] = s; });
  const pm = {}; points.forEach((p) => { pm[p.client_id] = p.points; });
  const cm = {}; credits.forEach((x) => { cm[x.client_id] = x.credit_b; });
  Object.assign(S.data, { bookings, clients, stats: sm, pts: pm, cred: cm, zoneOf, busy, tiers, tierPrices, tierDiscounts, cnotes, approved, reviews });
  try { const tcr = await sb.from('app_codes').select('code').eq('kind', 'tourist').maybeSingle(); S.data.touristCode = (tcr && tcr.data && tcr.data.code) || ''; } catch (e) { S.data.touristCode = ''; }
  if (!S.pushDone) { S.pushDone = true; ensurePush(); }
}

async function loadProfile(id) {
  for (let i = 0; i < 4; i++) {
    const { data } = await sb.from('profiles').select('*').eq('id', id).maybeSingle();
    if (data) return data;
    await new Promise((r) => setTimeout(r, 600));
  }
  throw new Error('Profilo non trovato. Riprova tra un attimo.');
}

async function bootstrap() {
  const { data: { session } } = await sb.auth.getSession();
  S.session = session;
  if (!session) { S.profile = null; S.loading = false; render(); return; }
  S.profile = await loadProfile(session.user.id);
  try {
    const saved = localStorage.getItem('lb_lang'), pl = S.profile.lang;
    if (!saved && (pl === 'en' || pl === 'es')) applyLang(pl);
    else if ((pl || 'it') !== LANG) sb.rpc('set_my_lang', { p_lang: LANG }).then(() => {}, () => {});
  } catch (e) { /* niente */ }
  S.form = {};
  S.tab = S.profile.role === 'barber' ? 'req' : 'book';
  await loadCatalog();
  if (S.profile.role === 'barber') await loadBarber();
  else {
    S.approved = await sb.rpc('my_status').then((r) => (r.error ? true : r.data));
    if (S.approved === false) {
      let tc = null; try { tc = localStorage.getItem('lb_tcode'); } catch (e) { /* niente */ }
      if (tc) {
        await sb.rpc('claim_tourist', { p_code: tc }).then(() => {}, () => {});
        try { localStorage.removeItem('lb_tcode'); } catch (e) { /* niente */ }
        S.approved = await sb.rpc('my_status').then((r) => (r.error ? false : r.data));
      }
    }
    await loadClient();
  }
  S.loading = false;
  render();
}

// ---------- UTILITA' GIRO 1-3 ----------
const download = (name, text, mime = 'text/plain') => {
  const url = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
};
const csvCell = (v) => { const t = v == null ? '' : String(v); return /[;"\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
const toCsv = (rows) => '\ufeff' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n');

async function fetchAll(make) {
  let all = [], from = 0;
  for (;;) {
    const rows = await q(make().range(from, from + 999));
    all = all.concat(rows);
    if (rows.length < 1000) break;
    from += 1000;
  }
  return all;
}

const eur = (n) => `${n} B`; // testo semplice per i file
const dmy = (iso) => { const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };
const hmOf = (iso) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const noShows = (id) => (S.data.bookings || []).filter((b) => b.client_id === id && b.status === 'not_completed').length;

// ----- calendario del cliente -----
const icsEsc = (t) => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const icsDate = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const composeNotes = (f) => {
  const parts = [];
  if ((f.hotel || '').trim()) parts.push('Hotel: ' + f.hotel.trim());
  if ((f.room || '').trim()) parts.push('Camera: ' + f.room.trim());
  if ((f.access || '').trim()) parts.push('Accesso: ' + f.access.trim());
  return parts.length ? parts.join(' · ') : (f.notes || '').trim();
};
const parseNotes = (n) => {
  const o = { hotel: '', room: '', access: '' };
  String(n || '').split(' · ').forEach((p) => {
    const m = /^(Hotel|Camera|Accesso): (.*)$/.exec(p);
    if (m) o[{ Hotel: 'hotel', Camera: 'room', Accesso: 'access' }[m[1]]] = m[2]; else if (p.trim()) o.access = (o.access ? o.access + ' · ' : '') + p;
  });
  return o;
};
function bookingPlace(b) { const a = b.addresses || {}; return [a.street, a.city].filter(Boolean).join(', '); }
function icsFor(b) {
  const end = new Date(new Date(b.starts_at).getTime() + 3600000);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//La Barberia//IT', 'BEGIN:VEVENT', `UID:${b.id}@labarberia.app`, `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(b.starts_at)}`, `DTEND:${icsDate(end)}`, `SUMMARY:${icsEsc('La Barberia · ' + svcNames(b))}`, `LOCATION:${icsEsc(bookingPlace(b))}`,
    'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:Appuntamento La Barberia', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function gcalUrl(b) {
  const end = new Date(new Date(b.starts_at).getTime() + 3600000);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('La Barberia · ' + svcNames(b))}&dates=${icsDate(b.starts_at)}/${icsDate(end)}&location=${encodeURIComponent(bookingPlace(b))}`;
}


// ---------- NOTIFICHE ----------
const pushOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const b64ToU8 = (b64) => { const p = '='.repeat((4 - (b64.length % 4)) % 4); const r = atob((b64 + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map((c) => c.charCodeAt(0))); };

const withTimeout = (p, ms, msg) => new Promise((resolve, reject) => {
  const t = setTimeout(() => reject(new Error(msg)), ms);
  Promise.resolve(p).then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
});
const inAppBrowser = () => /FBAN|FBAV|Instagram|Line\/|MicroMessenger|TikTok|Snapchat|; wv\)/i.test(navigator.userAgent || '');

async function subscribePush() {
  const reg = await withTimeout(navigator.serviceWorker.ready, 8000, 'L\'app non è ancora pronta: chiudila, riaprila e riprova.');
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    try { sub = await withTimeout(reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(VAPID_PUBLIC) }), 15000, 'Il telefono non ha risposto. Riprova tra poco.'); }
    catch (e) {
      if (e && (e.name === 'AbortError' || e.name === 'NotAllowedError' || /push service|registration failed/i.test(e.message || ''))) throw new Error('Questo telefono o browser non permette le notifiche. Prova ad aprire l\'app da Chrome (Android) o da Safari dopo averla aggiunta alla Home (iPhone).');
      throw e;
    }
  }
  const j = sub.toJSON();
  await q(sb.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }));
}

// se il permesso c'è già, rinnova in silenzio l'iscrizione di questo dispositivo
function ensurePush() {
  if (pushOk() && Notification.permission === 'granted') subscribePush().catch((e) => console.warn('push', e));
}

function pushBanner() {
  if (!pushOk()) return `<div class="rq-note" style="color:var(--soft)">Notifiche non disponibili qui. Su iPhone aggiungi prima l'app alla schermata Home e aprila da lì.</div>`;
  const p = Notification.permission;
  if (p === 'denied') return `<div class="rq-note" style="color:var(--soft)">Le notifiche sono bloccate. Abilitale dalle impostazioni del sito nel browser.</div>`;
  if (p === 'granted') return `<div class="row" style="align-items:center"><span class="hint">Notifiche attive su questo dispositivo</span><button class="btn ghost sm" style="width:auto;padding:0 14px" data-act="testPush">Prova</button></div>`;
  return `<button class="btn line" data-act="enablePush">Attiva le notifiche</button>`;
}

// ---------- GIRO 1: AGENDA, INCASSI ----------
function agendaView() {
  const f = S.form;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
  if (!f.ag_day) f.ag_day = isoDay(days[0]);
  const all = S.data.bookings.filter((b) => isoDay(new Date(b.starts_at)) === f.ag_day).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const list = all.filter((b) => b.status === 'confirmed');
  const pend = all.filter((b) => b.status === 'pending');
  const stops = list.map((b) => { const a = b.addresses || {}; return a.lat != null ? `${a.lat},${a.lng}` : bookingPlace(b); }).filter(Boolean);
  const route = stops.length ? `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${encodeURIComponent(stops[stops.length - 1])}${stops.length > 1 ? '&waypoints=' + encodeURIComponent(stops.slice(0, -1).slice(0, 9).join('|')) : ''}` : '';
  const earnB = (arr) => arr.reduce((t, b) => t + (b.price_b || 0) + (b.travel_fee_b || 0), 0);
  const estimate = list.length || pend.length ? `<div class="card" style="padding:16px 18px"><div class="row" style="align-items:center"><span class="col"><span class="label" style="margin:0">Incasso stimato del giorno</span><span class="hint" style="margin:0">${list.length} ${list.length === 1 ? 'appuntamento confermato' : 'appuntamenti confermati'}${pend.length ? ` · +${B(earnB(pend))} se confermi i ${pend.length} da confermare` : ''}</span></span><span class="gold" style="font-size:26px;font-weight:700">${B(earnB(list))}</span></div></div>` : '';
  const card = (b, n) => { const a = b.addresses || {}, c = b.profiles || {}; const q2 = a.lat != null ? `${a.lat},${a.lng}` : bookingPlace(b);
    return `<div class="rq st-${b.status}"><div class="rq-top"><div><div class="rq-time">${hmOf(b.starts_at)}<small>${n ? '· tappa ' + n : 'da confermare'}</small></div><div class="rq-name">${esc(c.full_name || 'Cliente')}</div></div><div class="rq-price"><span class="gold" style="font-weight:600">${B(b.price_b)}</span></div></div>
    <div class="rq-sv">${svcNames(b).split(' + ').map((x) => `<span>${esc(x)}</span>`).join('')}${prodList(b).map((x) => `<span style="background:rgba(255,255,255,.05);border-color:var(--line);color:var(--soft)">+ ${esc(x)}</span>`).join('')}</div>
    <div class="rq-info"><div>${ICO_PIN}<span>${esc(bookingPlace(b) || 'Indirizzo non indicato')}${a.notes ? ' · ' + esc(a.notes) : ''}</span></div></div>
    ${(S.data.cnotes || {})[b.client_id] ? `<div class="rq-cn"><b>Note cliente</b>${esc(S.data.cnotes[b.client_id])}</div>` : ''}
    <div class="rq-links"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q2)}" target="_blank" rel="noopener">Maps</a>${c.phone ? `<a href="tel:${esc(c.phone)}">Chiama</a>` : ''}</div>
    ${b.status === 'confirmed' && new Date(b.starts_at) > new Date() ? `<button class="btn ghost sm wide" style="margin-top:10px" data-act="remindBooking" data-id="${esc(b.id)}">Ricorda l'appuntamento</button>` : ''}
    ${b.status === 'confirmed' && Date.now() < new Date(b.starts_at).getTime() + 3600000 && new Date(b.starts_at).getTime() - Date.now() < 864e5 ? `<div class="actions" style="margin-top:10px;align-items:center"><span class="hint" style="margin:0;flex:1">Sono in ritardo</span>${[10, 15, 30].map((m) => `<button class="btn ghost sm" data-act="lateBooking" data-id="${esc(b.id)}" data-m="${m}">${m} min</button>`).join('')}</div>` : ''}
    <div class="actions" style="margin-top:10px"><button class="btn ghost sm" data-act="editBooking" data-id="${esc(b.id)}">Sposta</button><button class="btn danger sm" data-act="setStatus" data-id="${esc(b.id)}" data-s="${b.status === 'pending' ? 'rejected' : 'cancelled'}">${b.status === 'pending' ? 'Rifiuta' : 'Annulla'}</button></div></div>`; };
  return `<div class="screen"><div><p class="eyebrow">Area barbiere</p><h2>Agenda</h2></div>
  <div class="chips">${days.map((d) => `<button class="chip ${f.ag_day === isoDay(d) ? 'on' : ''}" data-act="pick" data-k="ag_day" data-v="${isoDay(d)}"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('')}</div>
  ${estimate}
  ${route ? `<a class="btn" style="text-decoration:none;display:flex;align-items:center;justify-content:center" href="${route}" target="_blank" rel="noopener">Apri il percorso in Maps · ${stops.length} ${stops.length === 1 ? 'tappa' : 'tappe'}</a>${stops.length > 10 ? '<p class="hint">Maps accetta al massimo 10 tappe: le ultime vanno aggiunte a mano.</p>' : ''}` : ''}
  <section>${list.length ? list.map((b, i) => card(b, i + 1)).join('') : '<div class="empty">Nessun appuntamento confermato in questo giorno.</div>'}</section>
  ${pend.length ? `<section><h3 class="label">Da confermare (${pend.length})</h3>${pend.map((b) => card(b, 0)).join('')}</section>` : ''}</div>`;
}

function periodRange(p) {
  const a = new Date(); a.setHours(0, 0, 0, 0);
  if (p === 'week') a.setDate(a.getDate() - ((a.getDay() + 6) % 7));
  if (p === 'month') a.setDate(1);
  const b = new Date(a);
  if (p === 'day') b.setDate(b.getDate() + 1); else if (p === 'week') b.setDate(b.getDate() + 7); else b.setMonth(b.getMonth() + 1);
  return [a, b];
}

function statsFor(p) {
  const [a, b] = periodRange(p);
  const rows = (S.data.done || []).filter((x) => { const d = new Date(x.starts_at); return d >= a && d < b; });
  const earn = (x) => (x.price_b || 0) + (x.travel_fee_b || 0);
  const svc = {}, prod = {}, cli = {};
  rows.forEach((x) => {
    (x.booking_services || []).forEach((s) => { const e = svc[s.name] || (svc[s.name] = { n: 0, v: 0 }); e.n++; e.v += s.price_b || 0; });
    (x.booking_products || []).forEach((r) => { const nm = (r.products || {}).name || 'Prodotto'; const e = prod[nm] || (prod[nm] = { n: 0, v: 0 }); e.n += r.qty; e.v += r.qty * (r.unit_price_b || 0); });
    const nm = (x.profiles || {}).full_name || 'Cliente'; const k = x.client_id; const e = cli[k] || (cli[k] = { name: nm, n: 0, v: 0 }); e.n++; e.v += earn(x);
  });
  const top = (o) => Object.entries(o).map(([k, v]) => ({ name: k, ...v })).sort((x, y) => y.v - x.v || y.n - x.n).slice(0, 5);
  return { total: rows.reduce((t, x) => t + earn(x), 0), n: rows.length, svc: top(svc), prod: top(prod), cli: Object.values(cli).sort((x, y) => y.v - x.v).slice(0, 5) };
}

function reviewsSection() {
  const rv = S.data.reviews || [];
  if (!rv.length) return `<section><h3 class="label">Recensioni · visibili solo a te</h3><div class="empty">Ancora nessuna recensione.<br>Arrivano quando il cliente valuta un servizio completato.</div></section>`;
  const avg = rv.reduce((a, r) => a + r.stars, 0) / rv.length;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: rv.filter((r) => r.stars === n).length }));
  const last = rv.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 8);
  const nm = (id) => ((S.data.clients || []).find((c) => c.id === id) || {}).full_name || 'Cliente';
  return `<section><h3 class="label">Recensioni · visibili solo a te</h3>
  <div class="card"><div class="row"><div class="col"><span class="gold" style="font-size:34px;font-weight:700">${avg.toFixed(1).replace('.', ',')}</span><span class="mut" style="font-size:13px">${rv.length} ${rv.length === 1 ? 'recensione' : 'recensioni'}</span></div>${starsHtml(Math.round(avg))}</div>
  ${dist.map((d) => `<div style="display:flex;align-items:center;gap:10px;font-size:13px"><span style="width:26px;color:var(--soft)">${d.n} ★</span><div style="flex:1;height:8px;border-radius:4px;background:var(--bg);overflow:hidden"><div style="width:${(d.c / rv.length) * 100}%;height:100%;background:var(--gold)"></div></div><span style="width:22px;text-align:right;color:var(--soft)">${d.c}</span></div>`).join('')}</div>
  <h3 class="label" style="margin-top:14px">Ultime</h3>${last.map((r) => `<div class="opt" style="cursor:default"><span><b>${esc(nm(r.client_id))}</b><small>${esc(fmtWhen(r.created_at))}</small></span>${starsHtml(r.stars)}</div>`).join('')}</section>`;
}

function accountingView() {
  const f = S.form, rows = S.data.done || [];
  const earn = (x) => (x.price_b || 0) + (x.travel_fee_b || 0);
  const key = (iso) => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
  const by = {};
  rows.forEach((x) => { (by[key(x.starts_at)] || (by[key(x.starts_at)] = [])).push(x); });
  const nowKey = key(new Date().toISOString());
  if (!by[nowKey]) by[nowKey] = [];
  const keys = Object.keys(by).sort().reverse();
  const sel = by[f.acc_m] ? f.acc_m : nowKey;
  const label = (k) => { const [y, m] = k.split('-'); return `${MONTHS[Number(m) - 1]} ${y}`; };
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const mt = (k) => by[k].reduce((t, x) => t + earn(x), 0);
  const list = by[sel].slice().sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const svc = {}, prod = {};
  list.forEach((x) => {
    (x.booking_services || []).forEach((r) => { const e = svc[r.name] || (svc[r.name] = { n: 0, v: 0 }); e.n++; e.v += r.price_b || 0; });
    (x.booking_products || []).forEach((r) => { const nm = (r.products || {}).name || 'Prodotto'; const e = prod[nm] || (prod[nm] = { n: 0, v: 0 }); e.n += r.qty; e.v += r.qty * (r.unit_price_b || 0); });
  });
  const fees = list.reduce((t, x) => t + (x.travel_fee_b || 0), 0);
  const line = (n, e, unit) => `<div class="opt" style="cursor:default"><span><b>${esc(n)}</b><small>${e.n} ${e.n === 1 && unit === 'volte' ? 'volta' : e.n === 1 && unit === 'pezzi' ? 'pezzo' : unit}</small></span><span class="gold">${B(e.v)}</span></div>`;
  const sv = Object.entries(svc).sort((a, b) => b[1].v - a[1].v), pr = Object.entries(prod).sort((a, b) => b[1].v - a[1].v);
  const dayTxt = (iso) => { const d = new Date(iso); return `${DOW[d.getDay()]} ${d.getDate()} · ${hmOf(iso)}`; };
  return `<div class="screen"><div><p class="eyebrow">Area barbiere</p><h2>Contabilità</h2></div>
  <button class="btn ghost sm" data-act="accBack">← Incassi</button>
  <div class="chips">${keys.map((k) => `<button class="chip ${k === sel ? 'on' : ''}" data-act="pick" data-k="acc_m" data-v="${k}"><small>${k.split('-')[0]}</small><b style="font-size:13px">${cap(MONTHS[Number(k.split('-')[1]) - 1]).slice(0, 3)}</b></button>`).join('')}</div>
  <div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><span>${cap(label(sel))}</span><b>${B(mt(sel))}</b><span>${list.length} ${list.length === 1 ? 'appuntamento' : 'appuntamenti'}</span></div><div class="stat"><span>Trasferte incluse</span><b>${B(fees)}</b><span>nel totale</span></div></div>
  <p class="hint">Contano solo gli appuntamenti segnati come completati, trasferta inclusa.</p>
  <section><h3 class="label">Servizi · ${esc(label(sel))}</h3>${sv.length ? sv.map(([n, e]) => line(n, e, 'volte')).join('') : '<div class="empty">Ancora niente in questo periodo.</div>'}</section>
  ${pr.length ? `<section><h3 class="label">Prodotti · ${esc(label(sel))}</h3>${pr.map(([n, e]) => line(n, e, 'pezzi')).join('')}</section>` : ''}
  <section><h3 class="label">Appuntamenti · ${esc(label(sel))}</h3>${list.length ? list.map((x) => `<div class="opt" style="cursor:default"><span><b>${esc((x.profiles || {}).full_name || 'Cliente')}</b><small>${esc(dayTxt(x.starts_at))} · ${esc((x.booking_services || []).map((r) => r.name).join(' + ') || '—')}</small></span><span class="gold">${B(earn(x))}</span></div>`).join('') : '<div class="empty">Ancora niente in questo periodo.</div>'}</section>
  <section><h3 class="label">Storico mesi</h3>${keys.map((k) => `<button class="opt ${k === sel ? 'on' : ''}" data-act="pick" data-k="acc_m" data-v="${k}"><span><b>${esc(cap(label(k)))}</b><small>${by[k].length} ${by[k].length === 1 ? 'appuntamento' : 'appuntamenti'}</small></span><span class="gold">${B(mt(k))}</span></button>`).join('')}</section></div>`;
}

function statsView() {
  const f = S.form;
  if (f.acc_on) return accountingView();
  const per = f.st_p || 'month';
  if (!S.data.done) return `<div class="screen"><h2>Incassi</h2><div class="empty">Caricamento…</div></div>`;
  const t = { day: statsFor('day'), week: statsFor('week'), month: statsFor('month') };
  const names = { day: 'Oggi', week: 'Settimana', month: 'Mese' };
  const cur = t[per];
  const avgCli = (k) => (t[k].cli.length ? Math.round(t[k].total / t[k].cli.length) : 0);
  const list = (arr, unit) => arr.length ? arr.map((x, i) => `<div class="opt" style="cursor:default"><span><b>${i + 1}. ${esc(x.name)}</b><small>${x.n} ${unit}</small></span><span class="gold">${B(x.v)}</span></div>`).join('') : '<div class="empty">Ancora niente in questo periodo.</div>';
  return `<div class="screen"><div><p class="eyebrow">Area barbiere</p><h2>Incassi</h2></div>
  <div class="stats" style="gap:12px">${['day', 'week', 'month'].map((k) => `<button class="stat ${per === k ? 'on' : ''}" style="aspect-ratio:1/1;width:100%;min-width:0;justify-content:center;${per === k ? 'border-color:var(--gold);' : ''}" data-act="pick" data-k="st_p" data-v="${k}"><span>${names[k]}</span><b>${B(t[k].total)}</b><span>${t[k].n} serv.</span></button>`).join('')}<div class="stat" style="aspect-ratio:1/1;width:100%;min-width:0;justify-content:center"><span>Media cliente</span><b>${B(avgCli(per))}</b><span>${names[per].toLowerCase()} · ${cur.cli.length} ${cur.cli.length === 1 ? 'cliente' : 'clienti'}</span></div></div>
  <button class="btn line" data-act="accOpen">Contabilità · storico mesi</button>
  <p class="hint">Contano solo gli appuntamenti segnati come completati, trasferta inclusa.</p>
  <section><h3 class="label">Servizi più venduti · ${names[per].toLowerCase()}</h3>${list(cur.svc, 'volte')}</section>
  <section><h3 class="label">Prodotti più venduti · ${names[per].toLowerCase()}</h3>${list(cur.prod, 'pezzi')}</section>
  <section><h3 class="label">Migliori clienti · ${names[per].toLowerCase()}</h3>${list(cur.cli, 'visite')}</section>
  ${reviewsSection()}</div>`;
}

// ---------- GIRO 2: PROFILO E PRIVACY ----------
function profileView() {
  return `<div class="screen"><h2>Profilo</h2>
  <div class="card"><div class="col"><span class="title">${esc(S.profile.full_name || 'Cliente')}</span><span class="mut" style="font-size:14px">${esc(S.profile.phone || '')}</span></div></div>
  ${installGuide('full')}
  ${pushOk() && Notification.permission === 'granted' ? `<section><h3 class="label">Notifiche</h3>${pushBanner()}</section>` : ''}
  <section><h3 class="label">Promemoria taglio</h3><div class="row" style="align-items:center"><span class="hint" style="flex:1">Ogni 5 giorni ti ricordiamo di prenotare il taglio, se non hai appuntamenti in arrivo.</span><button class="btn ${S.data.nudgeOn === false ? 'ghost' : ''} sm" style="width:auto;padding:0 16px" data-act="toggleNudge">${S.data.nudgeOn === false ? 'Disattivato' : 'Attivo'}</button></div></section>
  <section>${langPicker()}</section>
  <section><h3 class="label">Condividi</h3><button class="btn line" data-act="openShare">Condividi l'app</button><p class="hint" style="margin-top:8px">Manda il link o il QR a un amico: scaricando l'app riceve 100 punti.</p></section>
  <section><h3 class="label">Account</h3><button class="btn ghost" data-act="logout">Esci</button>
  <button class="btn danger" style="margin-top:10px" data-act="deleteAccount">Elimina il mio account</button>
  <p class="hint" style="margin-top:8px">Cancella per sempre prenotazioni, punti e indirizzi. Potrai registrarti di nuovo da zero.</p></section></div>`;
}

function pendingView() {
  return `<div class="screen center"><div class="brandbox">${logo(110)}<h2 style="margin-top:12px">Account in attesa</h2></div>
  <div class="stack"><p class="hint" style="text-align:center;font-size:15px;color:var(--soft)">Il barbiere deve approvare il tuo account prima che tu possa prenotare. Ti avviseremo appena è pronto.</p>
  ${installGuide('full')}
  <button class="btn" data-act="checkApproval">Controlla di nuovo</button>
  <button class="btn ghost" data-act="logout">Esci</button></div></div>`;
}

// ---------- VISTE ----------
function view() {
  if (S.loading) return `<div class="screen center"><div class="brandbox">${logo(110)}<div class="spin"></div></div></div>`;
  if (!S.session || !S.profile) return loginView();
  const body = S.profile.role === 'barber' ? barberView() : clientView();
  return body + (S.modal ? modalView() : '');
}

function loginView() {
  return `<div class="screen center login">
  <div class="brandbox">${logo(92)}<h1 class="brand">LA BARBERIA</h1><p class="tag">Il barbiere a casa tua</p></div>
  <div class="stack">
    ${langPicker()}
    ${!S.form.login ? `<div class="two">${field('rfirst', 'Nome', 'autocomplete="given-name" placeholder="Nome"')}${field('rlast', 'Cognome', 'autocomplete="family-name" placeholder="Cognome"')}</div>` : ''}
    ${field('tel', 'Numero di telefono', 'type="tel" inputmode="tel" autocomplete="username" placeholder="+39 333 123 4567"')}
    ${field('pw', 'Password', `type="password" autocomplete="${S.form.login ? 'current-password' : 'new-password'}" placeholder="Almeno 6 caratteri"`)}
    <button class="btn" data-act="auth">${S.form.login ? 'Accedi' : 'Registrati'}</button>
    ${PROMO100}
    <button class="btn line sm" data-act="regMode">${S.form.login ? 'Prima volta? Registrati' : 'Sei già cliente? Accedi'}</button>
    ${!S.form.login ? '<p class="hint">Il barbiere approva il tuo account prima che tu possa prenotare.</p>' : ''}
  </div></div>`;
}

// ----- GALLERIA -----
const GAL_CATS = [['tagli', 'Tagli'], ['barberia', 'La barberia'], ['me', 'Il barbiere']];
const galUrl = (p) => `${SUPABASE_URL}/storage/v1/object/public/gallery/${encodeURIComponent(p)}`;
async function loadGallery() {
  try { S.data.gallery = await q(sb.from('gallery_items').select('*').order('created_at', { ascending: false })); S.data.galErr = false; }
  catch (e) { S.data.gallery = S.data.gallery || []; S.data.galErr = true; }
}
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 1280, k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('Foto non valida.'))), 'image/jpeg', 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Foto non valida.')); };
    img.src = url;
  });
}
function galleryView() {
  const f = S.form, isB = S.profile.role === 'barber';
  const all = S.data.gallery || [];
  const showChips = new Set(all.map((g) => g.category)).size >= 2;
  const cat = showChips ? f.gal_cat || 'all' : 'all';
  const items = all.filter((g) => cat === 'all' || g.category === cat);
  const zoom = f.gal_zoom && all.find((g) => g.id === f.gal_zoom);
  const catName = (k) => (GAL_CATS.find((c) => c[0] === k) || [])[1] || '';
  const one = items.length <= 6;
  const frame = (g) => `<div style="background:linear-gradient(135deg,#FFE08A,#C9A24B 45%,#8A6414);padding:4px;border-radius:14px"><div style="background:#0B0B0C;padding:7px;border-radius:10px"><img src="${esc(galUrl(g.image_path))}" alt="${esc(g.title || '')}" loading="lazy" data-act="galZoom" data-id="${esc(g.id)}" style="width:100%;aspect-ratio:${one ? '4/5' : '1'};object-fit:cover;border-radius:6px;display:block;background:#111;border:1px solid #6b5522"></div></div>`;
  const grid = items.length ? `<div style="display:grid;grid-template-columns:repeat(${one ? 1 : 2},minmax(0,1fr));gap:${one ? 18 : 12}px">${items.map((g) => isB ? `<div class="card" style="padding:8px 8px 20px;display:flex;flex-direction:column;gap:6px">${frame(g)}${g.title ? `<b style="font-weight:600;font-size:14px;padding:0 4px">${esc(g.title)}</b>` : ''}${g.description ? `<span class="hint" style="margin:0;padding:0 4px">${esc(g.description)}</span>` : ''}<div class="actions" style="margin-top:4px"><button class="btn ghost sm" data-act="galEdit" data-id="${esc(g.id)}">Modifica</button><button class="btn danger sm" data-act="galDel" data-id="${esc(g.id)}">Elimina</button></div></div>` : frame(g)).join('')}</div>` : `<div class="empty">Ancora nessuna foto.${isB ? '<br>Aggiungine una qui sopra.' : ''}</div>`;
  const form = isB ? `<section><h3 class="label">${f.g_id ? 'Modifica foto' : 'Aggiungi foto'}</h3><div class="stack">
    <div class="rq-tabs" style="flex-direction:row;flex-wrap:wrap">${GAL_CATS.map(([k, l]) => `<button class="${(f.g_cat || 'tagli') === k ? 'on' : ''}" style="justify-content:center;padding:6px 8px;font-size:13px;text-align:center;height:auto;min-height:44px;flex:1" data-act="pick" data-k="g_cat" data-v="${k}">${l}</button>`).join('')}</div>
    <label class="btn line" style="display:flex;align-items:center;justify-content:center;cursor:pointer">${S.galFile ? 'Cambia foto' : f.g_id ? 'Sostituisci foto' : 'Scegli foto'}<input type="file" accept="image/*" data-file="gal" style="display:none"></label>
    <p class="hint" style="margin:0">${S.galFile ? `Foto pronta (${Math.round(S.galFile.size / 1024)} KB).` : f.g_id ? 'Resta la foto attuale se non ne scegli un\'altra.' : 'Nessuna foto scelta.'}</p>
    ${field('g_title', 'Titolo', 'maxlength="60" placeholder="Es. Sfumatura alta"')}
    <div><label class="fl" for="f_g_desc">Breve descrizione</label><textarea id="f_g_desc" data-bind="g_desc" maxlength="300" style="height:90px;padding:14px" placeholder="Es. Tagli e barba a domicilio, con cura dei dettagli">${val('g_desc')}</textarea></div>
    <button class="btn" data-act="galSave">${f.g_id ? 'Salva modifiche' : 'Aggiungi alla galleria'}</button>${f.g_id ? '<button class="btn ghost" data-act="galCancel">Annulla modifica</button>' : ''}</div></section>` : '';
  const err = S.data.galErr ? `<p class="hint">${isB ? 'Galleria non ancora attiva: esegui il file SQL 20 in Supabase.' : 'La galleria non è disponibile al momento.'}</p>` : '';
  return `<div class="screen"><div><p class="eyebrow">${isB ? 'Area barbiere' : 'La Barberia'}</p><h2>Galleria</h2></div>
  ${form}
  ${showChips ? `<div class="chips">${[['all', 'Tutti'], ...GAL_CATS].map(([k, l]) => `<button class="chip ${cat === k ? 'on' : ''}" data-act="pick" data-k="gal_cat" data-v="${k}"><b style="font-size:13px">${l}</b></button>`).join('')}</div>` : ''}
  ${err}${grid}</div>${zoom ? `<div data-act="galClose" style="position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px"><img src="${esc(galUrl(zoom.image_path))}" alt="${esc(zoom.title || '')}" style="max-width:100%;max-height:70vh;border-radius:12px;border:2px solid #C9A24B">${isB ? `<div style="text-align:center;max-width:420px"><span class="gold" style="font-weight:600;font-size:17px">${esc(zoom.title || '')}</span><br><span class="hint">${esc(zoom.description || catName(zoom.category))}</span></div>` : ''}<span class="hint">Tocca per chiudere</span></div>` : ''}`;
}

// ----- CLIENTE -----
function clientView() {
  if (S.approved === false) return pendingView();
  const tabs = [['book', 'Prenota', 'cal'], ['gal', 'Galleria', 'img'], ['mine', 'Prenotazioni', 'list'], ['pts', 'Punti', 'star'], ['prof', 'Profilo', 'user']];
  const body = S.tab === 'gal' ? galleryView() : S.tab === 'mine' ? mineView() : S.tab === 'pts' ? pointsView() : S.tab === 'prof' ? profileView() : bookView();
  return body + nav(tabs);
}

// prezzo di un servizio per la linea del cliente (la linea resta nascosta al cliente)
function svcPrice(x) {
  if (S.profile && S.profile.role === 'barber') {
    const tier = S.bookFor ? ((S.data.tiers || {})[S.bookFor] || 1) : 1;
    const t = tier > 1 ? (S.data.tierPrices || []).find((p) => p.service_id === x.id && p.tier === tier) : null;
    return t ? t.price_b : x.price_b;
  }
  const m = S.data.myPrices;
  return m && m[x.id] != null ? m[x.id] : x.price_b;
}
// sconto del premio per la linea del cliente (la linea resta nascosta)
function rewardDiscount(r) {
  const m = S.data.myDiscounts;
  return m && m[r.id] != null ? m[r.id] : (r.discount_b || 0);
}
const TIER_NAMES = { 1: 'Linea clienti', 2: 'Linea amici stretti', 3: 'Linea cugini e familiari', 4: 'Linea turista' };
const TIER_SHORT = { 2: 'amici', 3: 'cugini', 4: 'turista' };
const PROMO100 = '<div class="card hi promo"><b class="gold">Scarica l\'app per ottenere 100 punti</b><div class="hint">Registrati e ricevi subito il bonus benvenuto.</div></div>';

const MAX_DAYS_AHEAD = 3; // il cliente prenota al massimo 3 giorni dopo oggi

function dayOptions(o = {}) {
  const out = [];
  const horizon = o.ahead != null ? o.ahead + 1 : 21;
  for (let i = 0; i < horizon && out.length < 14; i++) {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i);
    const wd = d.getDay() || 7;
    const row = S.data.workdays.find((w) => w.weekday === wd);
    const off = S.data.daysoff.some((x) => x.day === isoDay(d));
    if (row && row.is_open && (!off || o.includeOff)) out.push(d);
  }
  return out;
}

const atTime = (iso, time) => { const [hh, mm] = time.split(':').map(Number); const d = new Date(`${iso}T00:00:00`); d.setHours(hh, mm, 0, 0); return d; };
const timeLabel = (time) => { const [hh, mm] = time.split(':'); return `${pad(Number(hh) % 24)}:${mm}`; };
const nextIsoOf = (iso) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + 1); return isoDay(d); };
const partOf = (m) => { const hr = Math.floor((m % 1440) / 60); return hr < 8 ? 'n' : hr < 13 ? 'm' : hr < 19 ? 'p' : 's'; };

function dayMins(iso) {
  const toMin = (x) => { const [hh, mm] = x.split(':'); return +hh * 60 + +mm; };
  const d = new Date(iso + 'T12:00:00');
  const row = (S.data.workdays || []).find((w) => w.weekday === (d.getDay() || 7));
  const main = [], late = [];
  if (row && row.is_open && !(S.data.daysoff || []).some((x) => x.day === iso)) {
    const open = toMin(row.open_time), close = toMin(row.close_time), over = close < open;
    const breaks = [[row.break_start, row.break_end], [row.break2_start, row.break2_end]]
      .filter(([x, y]) => x && y && toMin(y) > toMin(x)).map(([x, y]) => [toMin(x), toMin(y)]);
    for (let m = open; m + 60 <= (over ? 1440 : close); m += 60) if (!breaks.some(([x, y]) => m < y && m + 60 > x)) main.push(m);
    if (over) for (let m = open % 60; m + 60 <= close; m += 60) late.push(1440 + m);
  }
  return { main, late };
}

function slotList(iso, svc) {
  if (!iso) return [];
  const toMin = (x) => { const [hh, mm] = x.split(':'); return +hh * 60 + +mm; };
  const DUR = 60; // ogni prenotazione occupa sempre un'ora
  const { main, late } = dayMins(iso);
  const nextIso = nextIsoOf(iso);
  const blockedAt = (day, mm) => (S.data.blocked || []).some((x) => x.day === day && mm < toMin(x.end_time) && mm + DUR > toMin(x.start_time));
  const now = Date.now() + 30 * 60000;
  const out = [];
  for (const m of [...main, ...late]) {
    const day = m >= 1440 ? nextIso : iso, mm = m % 1440;
    if (blockedAt(day, mm)) continue;
    const time = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
    const start = atTime(iso, time);
    const end = new Date(start.getTime() + DUR * 60000);
    const taken = start.getTime() < now || (S.data.busy || []).some((b) => start < new Date(b.ends_at) && end > new Date(b.starts_at));
    out.push({ time, taken, part: partOf(m) });
  }
  return out;
}

const feeTxt = (z) => (z.needs_quote || z.fee_b == null ? 'Da concordare' : z.fee_b === 0 ? 'Gratis' : B(z.fee_b));

function slotGroup(title, list, f) {
  if (!list.length) return '';
  return `${title ? `<p class="hint" style="margin:12px 0 8px">${title}</p>` : ''}<div class="grid3">${list.map((s) => `<button class="slot ${f.time === s.time ? 'on' : ''}" data-act="pick" data-k="time" data-v="${s.time}">${timeLabel(s.time)}</button>`).join('')}</div>`;
}

function productSection(f) {
  const prods = (S.data.products || []).filter((p) => (p.stock || 0) > 0);
  if (!prods.length) return '';
  f.prods = f.prods || {};
  prods.forEach((p) => { if ((f.prods[p.id] || 0) > p.stock) f.prods[p.id] = p.stock; });
  return `<section><h3 class="label">Prodotti in vendita · facoltativo</h3>
  ${prods.map((p) => { const n = f.prods[p.id] || 0; return `<div class="opt ${n ? 'on' : ''}" style="cursor:default"><span><b>${esc(p.name)}</b><small>${B(p.price_b)}</small></span><span style="display:flex;align-items:center;gap:10px"><button class="btn ghost sm" style="width:40px;padding:0" data-act="prodQty" data-id="${esc(p.id)}" data-d="-1" aria-label="Meno">−</button><b style="min-width:16px;text-align:center">${n}</b><button class="btn ghost sm" style="width:40px;padding:0" data-act="prodQty" data-id="${esc(p.id)}" data-d="1" aria-label="Più">+</button></span></div>`; }).join('')}
  </section>`;
}

function rewardSection(f) {
  const pts = S.data.points || 0;
  const avail = (S.data.rewards || []).filter((r) => r.cost_points <= pts);
  if (!avail.length) return '';
  if (f.reward && !avail.some((r) => r.id === f.reward)) f.reward = '';
  const svcName = (id) => (S.data.services.find((x) => x.id === id) || {}).name || 'il servizio';
  const locked = (r) => r.service_id && !(f.svcs || []).includes(r.service_id);
  return `<section><h3 class="label">Usa i tuoi punti · facoltativo</h3>
    <p class="hint" style="margin:-4px 0 10px">Hai ${pts} punti. Il premio si può usare solo se scegli anche il servizio collegato. Se la prenotazione viene annullata o rifiutata, i punti tornano sul tuo conto.</p>
    <button class="opt ${!f.reward ? 'on' : ''}" data-act="pick" data-k="reward" data-v=""><span><b>Nessun premio</b></span></button>
    ${avail.map((r) => `<button class="opt ${f.reward === r.id ? 'on' : ''}" ${locked(r) ? 'disabled style="opacity:.5"' : ''} data-act="pick" data-k="reward" data-v="${esc(r.id)}"><span><b>${esc(r.name)}</b>${locked(r) ? `<small>Scegli prima: ${esc(svcName(r.service_id))}</small>` : ''}</span><span class="gold" style="text-align:right">${r.cost_points} pt${rewardDiscount(r) ? `<br><small>−${rewardDiscount(r)} B</small>` : ''}</span></button>`).join('')}</section>`;
}

const nightFee = (d) => {
  if (!d || Number.isNaN(d.getTime())) return 0;
  const hr = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' }).format(d));
  return hr === 23 ? 5 : hr < 8 ? 10 : 0;
};
const bookStart = (f) => { const dt = S.bookFor && f.manual_dt ? new Date(f.manual_dt) : f.day && f.time ? atTime(f.day, f.time) : null; return dt && !Number.isNaN(dt.getTime()) ? dt : null; };

function bookTotals(f, chosen, zone) {
  const base = chosen.reduce((a, x) => a + svcPrice(x), 0);
  const rwSel = !S.bookFor && f.reward ? (S.data.rewards || []).find((r) => r.id === f.reward) : null;
  const disc = rwSel ? Math.min(rewardDiscount(rwSel), base) : 0;
  const prodTotal = (S.data.products || []).filter((p) => (p.stock || 0) > 0).reduce((a, p) => a + Math.min((f.prods || {})[p.id] || 0, p.stock) * p.price_b, 0);
  const fee = zone && !zone.needs_quote && zone.fee_b != null ? zone.fee_b : 0;
  const night = nightFee(bookStart(f));
  const gross = base - disc + prodTotal + fee + night;
  const avail = S.bookFor ? 0 : Math.max(0, S.data.credit || 0);
  const cap = Math.max(0, Math.min(avail, gross));
  const want = Math.max(0, parseInt(f.cred_use, 10) || 0);
  const use = Math.min(want, cap);
  return { base, rwSel, disc, prodTotal, night, fee, gross, avail, cap, use, total: gross - use };
}

function totalsBox(t, zone) {
  return `${t.night ? `<div class="total" style="padding-bottom:0"><span class="mut">Sovrapprezzo notturno</span><span class="v">+${B(t.night)}</span></div>` : ''}${t.prodTotal ? `<div class="total" style="padding-bottom:0"><span class="mut">Prodotti</span><span class="v">${B(t.prodTotal)}</span></div>` : ''}
  ${t.disc ? `<div class="total" style="padding-bottom:0"><span class="mut">Premio: ${esc(t.rwSel.name)}</span><span class="v gold">−${B(t.disc)}</span></div>` : ''}
  ${t.use ? `<div class="total" style="padding-bottom:0"><span class="mut">Credito usato</span><span class="v gold">−${B(t.use)}</span></div>` : ''}
  <div class="total"><span class="mut">${t.use ? 'Da pagare' : 'Totale'}</span><span class="v">${B(t.total)}${zone && zone.needs_quote ? '<small class="mut" style="font-weight:400"> + trasferta</small>' : ''}</span></div>`;
}

function creditSection(f, t) {
  if (S.bookFor || t.avail <= 0) return '';
  return `<section><h3 class="label">Usa il tuo credito · facoltativo</h3>
    <p class="hint" style="margin:-4px 0 10px">Hai ${B(t.avail)} di credito. Scegli quanti B usare: il resto lo paghi come sempre. Se la prenotazione viene annullata o rifiutata, il credito torna sul tuo conto.</p>
    ${field('cred_use', 'Quanti B vuoi usare', 'type="number" inputmode="numeric" min="0" placeholder="0"')}
    <div class="actions" style="margin-top:10px"><button class="btn ghost sm" data-act="credNone">Nessuno</button><button class="btn line sm" data-act="credAll">Usa il massimo</button></div>
  </section>`;
}

function bookView() {
  const f = S.form;
  const svcs = S.data.services;
  f.svcs = (f.svcs || []).filter((id) => svcs.some((x) => x.id === id));
  const chosen = svcs.filter((x) => f.svcs.includes(x.id));
  if (f.reward) { const r0 = (S.data.rewards || []).find((r) => r.id === f.reward); if (!r0 || (r0.service_id && !f.svcs.includes(r0.service_id))) f.reward = ''; }
  const dur = chosen.reduce((a, x) => a + x.duration_min, 0);
  const svc = chosen.length ? { duration_min: dur } : null;
  const forClient = !S.bookFor;
  const days = forClient ? dayOptions({ ahead: MAX_DAYS_AHEAD }) : dayOptions();
  if ((!f.day || !days.some((d) => isoDay(d) === f.day)) && days[0]) f.day = isoDay(days[0]);
  const slots = slotList(f.day, svc).filter((x) => !x.taken);
  if (f.time && !slots.some((x) => x.time === f.time)) f.time = null;
  const zone = S.data.zones.find((z) => z.id === f.zone);
  const tot = bookTotals(f, chosen, zone);
  const forC = S.bookFor ? S.data.clients.find((c) => c.id === S.bookFor) : null;
  const saved = !forC && !f.editData && (f.first || '').trim() && (f.street || '').trim() && zone;
  return `<div class="screen">${reviewBanner()}${forC ? '' : installGuide('banner')}
  <div><p class="eyebrow">${forC ? 'Area barbiere' : 'A domicilio'}</p><h2>${forC ? 'Prenota per ' + esc(forC.full_name || 'il cliente') : 'Prenota il tuo taglio'}</h2></div>
  <section><h3 class="label">Giorno${forClient ? ' · fino a ' + MAX_DAYS_AHEAD + ' giorni da oggi' : ''}</h3>
    <div class="chips">${days.map((d) => `<button class="chip ${f.day === isoDay(d) ? 'on' : ''}" data-act="pick" data-k="day" data-v="${isoDay(d)}"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('')}</div>
  </section>
  <section><h3 class="label">Orario</h3>
    ${slots.length ? `${slotGroup('Mattina', slots.filter((x) => x.part === 'm'), f)}${slotGroup('Pomeriggio', slots.filter((x) => x.part === 'p'), f)}${slotGroup('Sera', slots.filter((x) => x.part === 's'), f)}${slotGroup('Notte', slots.filter((x) => x.part === 'n'), f)}<p class="hint" style="margin-top:10px">Ogni appuntamento riserva un'ora.</p>` : '<div class="empty">Nessun orario libero in questo giorno.</div>'}
  </section>
  <section><h3 class="label">Servizi · puoi sceglierne più di uno</h3>
    ${svcs.length ? svcs.map((x) => { const on = f.svcs.includes(x.id); return `<button class="opt ${on ? 'on' : ''}" data-act="toggleSvc" data-v="${esc(x.id)}" aria-pressed="${on}"><span style="flex-direction:row;align-items:center;gap:12px"><span style="width:22px;height:22px;flex-shrink:0;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;border:1.5px solid ${on ? '#C9A24B' : '#2A2A2E'};background:${on ? '#C9A24B' : 'transparent'}">${on ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E0E0F" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span><span style="display:flex;flex-direction:column;gap:3px"><b>${esc(x.name)}</b><small>${x.duration_min} min</small></span></span><span class="gold">${B(svcPrice(x))}</span></button>`; }).join('') : '<div class="empty">Nessun servizio disponibile.</div>'}
    ${chosen.length ? `<p class="hint">Durata totale: ${dur} min · riserva un'ora in agenda</p>` : '<p class="hint">Scegli almeno un servizio.</p>'}
  </section>
  ${forC && (S.data.cnotes || {})[forC.id] ? `<div class="rq-cn"><b>Note cliente</b>${esc(S.data.cnotes[forC.id])}</div>` : ''}
  ${productSection(f)}
  ${forC ? '' : rewardSection(f)}
  ${creditSection(f, tot)}
  ${saved ? `<section><h3 class="label">I tuoi dati</h3><div class="card"><div class="col"><span class="title">${esc((f.first || '') + ' ' + (f.last || ''))}</span><span style="color:var(--soft);font-size:14px">${esc([f.street, f.city].filter(Boolean).join(', '))}${f.notes ? ' · ' + esc(f.notes) : ''}</span>${zone ? `<span class="mut" style="font-size:13px">${esc(zone.name)}</span>` : ''}</div><button class="btn ghost sm" style="margin-top:10px" data-act="editData">Modifica</button></div></section>` : `<section><h3 class="label">Dove ti raggiungo</h3><div class="stack">
    ${forC ? '' : `<div class="two">${field('first', 'Nome', 'autocomplete="given-name" placeholder="Nome"')}${field('last', 'Cognome', 'autocomplete="family-name" placeholder="Cognome"')}</div>`}
    ${field('street', 'Via e numero civico', 'autocomplete="street-address" placeholder="Via e numero civico"')}
    ${field('city', 'Zona', 'placeholder="Zona"')}
    ${(forC ? ((S.data.tiers || {})[forC.id] === 4) : !!S.data.touristCode) ? `<div class="two">${field('hotel', 'Hotel o struttura (facoltativo)', 'placeholder="Es. Hotel Mare"')}${field('room', 'Camera (facoltativo)', 'placeholder="Es. 214"')}</div>
    ${field('access', 'Istruzioni di accesso (facoltativo)', 'placeholder="Citofono, scala, piano, codice portone"')}` : ''}
    <button class="btn line sm" data-act="geo">Usa la mia posizione</button>
  </div></section>
  <section><h3 class="label">Servizio a domicilio</h3>
    ${forC ? S.data.zones.map((z) => `<button class="opt ${f.zone === z.id ? 'on' : ''}" data-act="pick" data-k="zone" data-v="${esc(z.id)}"><span><b>${esc(z.name)}</b></span><span class="gold">${feeTxt(z)}</span></button>`).join('') : ''}
    ${fixedZone() ? `<div class="card" style="padding:16px 18px"><span style="font-size:15px;color:var(--soft);line-height:1.45">${esc((S.data.zones.find((z) => z.id === fixedZone()) || {}).name || '')} · Trasferta: ${feeTxt(S.data.zones.find((z) => z.id === fixedZone()) || {})}</span></div>` : `<button class="btn line" data-act="calcZone">Calcola la distanza</button>
    <div class="card" style="padding:16px 18px"><span id="zoneinfo" style="font-size:15px;color:var(--soft);line-height:1.45">${zoneInfoTxt()}</span></div>`}
    ${forC ? '<p class="hint">La distanza si calcola da sola dall\'indirizzo: puoi cambiarla a mano.</p>' : ''}
  </section>`}
  ${forC ? `<section><h3 class="label">Orario a mano (facoltativo)</h3>${field('manual_dt', 'Data e ora', 'type="datetime-local"')}<p class="hint" style="margin-top:8px">Se lo compili, vale al posto di giorno e orario scelti sopra.</p></section>` : ''}
  <div id="tot_box">${totalsBox(tot, zone)}</div>
  ${forC ? '<button class="btn" data-act="submitFor">Crea appuntamento</button><button class="btn ghost" data-act="cancelBookFor">Annulla</button>' : '<button class="btn" data-act="submit">Invia richiesta</button>'}
  </div>`;
}

function bookingCard(b, mine) {
  const a = b.addresses || {};
  const fee = b.travel_fee_b == null ? 'da concordare' : b.travel_fee_b === 0 ? 'gratis' : B(b.travel_fee_b);
  return `<div class="card">
  <div class="row"><div class="col"><span class="title">${esc(svcNames(b))}</span>${prodList(b).length ? `<span style="color:var(--soft);font-size:13px">+ ${esc(prodList(b).join(', '))}</span>` : ''}<span class="gold" style="font-weight:600">${B(b.price_b)}${b.night_fee_b ? `<small class="mut" style="font-size:12px;font-weight:400"> · incl. sovrapprezzo notturno ${B(b.night_fee_b)}</small>` : ''}${b.discount_b ? `<small class="mut" style="font-weight:400"> · premio −${b.discount_b} B</small>` : ''}</span></div>
  <span class="pill ${b.status === 'confirmed' ? 'ok' : ['rejected', 'cancelled', 'not_completed'].includes(b.status) ? 'bad' : ''}">${STATUS[b.status]}</span></div>
  <div class="info"><b>${esc(fmtWhen(b.starts_at))}</b><span>${esc([a.street, a.city].filter(Boolean).join(', '))}</span><span>Servizio a domicilio: ${fee}</span>${b.credit_b ? `<span>Credito usato: −${B(b.credit_b)} · Da pagare: ${B(dueB(b))}${b.travel_fee_b == null ? ' + trasferta' : ''}</span>` : ''}${mine && b.status === 'completed' && reviewOf(b.id) ? `<span>La tua valutazione: ${starsHtml(reviewOf(b.id).stars)}</span>` : ''}</div>
  ${mine && ['pending', 'confirmed'].includes(b.status) && new Date(b.starts_at).getTime() > Date.now() ? `<div class="rq-actions" style="margin-top:12px">
    <button class="btn ghost sm" data-act="openMove" data-id="${esc(b.id)}">Sposta</button>
    ${b.status === 'pending' ? `<button class="btn danger sm" data-act="cancel" data-id="${esc(b.id)}">Annulla richiesta</button>` : `<button class="btn ghost sm" data-act="addIcs" data-id="${esc(b.id)}">Calendario</button><button class="btn danger sm" data-act="cancel" data-id="${esc(b.id)}">Annulla appuntamento</button>`}
    ${b.status === 'confirmed' ? `<a class="btn ghost sm wide" style="text-decoration:none;display:flex;align-items:center;justify-content:center" href="${gcalUrl(b)}" target="_blank" rel="noopener">Aggiungi a Google Calendar</a>` : ''}</div>` : ''}
  </div>`;
}

function mineView() {
  const list = S.data.bookings;
  return `<div class="screen"><h2>Le mie prenotazioni</h2>${pushBanner()}${reviewBanner()}
  ${list.length ? list.map((b) => bookingCard(b, true)).join('') : '<div class="empty">Non hai ancora prenotazioni.<br>Vai su Prenota per la prima.</div>'}</div>`;
}

function pointsView() {
  const pts = S.data.points || 0;
  const rewards = S.data.rewards;
  const next = rewards.find((r) => r.cost_points > pts) || rewards[rewards.length - 1];
  const pct = next ? Math.min(100, Math.round((pts / next.cost_points) * 100)) : 100;
  return `<div class="screen"><h2>I miei punti</h2>
  <div class="pcard"><div class="top"><span>LA BARBERIA</span><span>Fidelity card</span></div>
  <div class="num">${pts}</div>
  <div class="col" style="gap:8px"><div class="bar"><i style="width:${pct}%"></i></div>
  <span style="font-size:12px;font-weight:500">${next && next.cost_points > pts ? `Mancano ${next.cost_points - pts} punti al prossimo premio` : 'Puoi riscattare un premio'}</span></div></div>
  <div class="card hi"><span class="label" style="margin:0;color:var(--gold)">Il tuo credito</span>
  <div class="gold" style="font-family:'Playfair Display',serif;font-size:44px;font-weight:600;text-align:center">${B(S.data.credit || 0)}</div>
  <p class="hint" style="text-align:center">Lo scegli quando prenoti: puoi usarlo tutto o in parte.</p></div>
  ${(S.data.creditLedger || []).length ? `<section><h3 class="label">Movimenti credito</h3>${S.data.creditLedger.map(creditRow).join('')}</section>` : ''}
  <section><h3 class="label">Premi</h3>${rewards.length ? rewards.map((r) => `<div class="opt" style="cursor:default"><span><b>${esc(r.name)}</b><small>${r.cost_points} punti</small></span>${pts >= r.cost_points ? `<button class="btn sm" style="width:auto;padding:0 16px" data-act="redeem" data-id="${esc(r.id)}">Riscatta</button>` : `<small>Mancano ${r.cost_points - pts}</small>`}</div>`).join('') : '<div class="empty">Nessun premio disponibile.</div>'}</section>
  <section><h3 class="label">Movimenti</h3>${S.data.ledger.length ? S.data.ledger.map(ledgerRow).join('') : '<div class="empty">Ancora nessun movimento.</div>'}</section>
  <button class="btn ghost" data-act="logout">Esci</button></div>`;
}

const creditRow = (l) => `<div class="opt" style="cursor:default"><span><b style="font-size:14px">${esc(l.reason)}</b><small>${esc(fmtShort(l.created_at))}</small></span><b class="${l.delta_b > 0 ? 'gold' : ''}" style="${l.delta_b < 0 ? 'color:var(--danger)' : ''}">${l.delta_b > 0 ? '+' : '−'}${Math.abs(l.delta_b)} B</b></div>`;
const dueB = (b) => Math.max(0, (b.price_b || 0) + (b.travel_fee_b || 0) - (b.credit_b || 0));
function visitsList(cid) {
  const now = Date.now();
  const past = (S.data.bookings || []).filter((b) => b.client_id === cid && (b.status === 'completed' || new Date(b.starts_at).getTime() < now)).sort((x, y) => new Date(y.starts_at) - new Date(x.starts_at));
  if (!past.length) return '<section><h3 class="label">Storico appuntamenti</h3><div class="empty">Ancora nessun appuntamento passato.</div></section>';
  const paid = past.filter((b) => b.status === 'completed');
  const tot = paid.reduce((a, b) => a + (b.price_b || 0) + (b.travel_fee_b || 0), 0);
  const row = (b) => `<div class="opt" style="cursor:default"><span><b style="font-size:14px">${dmy(b.starts_at)} · ${hmOf(b.starts_at)}</b><small>${esc(svcNames(b))}</small></span><span style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:4px">${b.status === 'completed' ? `<b class="gold">${B((b.price_b || 0) + (b.travel_fee_b || 0))}</b>` : ''}<span class="pill ${b.status === 'confirmed' ? 'ok' : ['rejected', 'cancelled', 'not_completed'].includes(b.status) ? 'bad' : ''}">${STATUS[b.status]}</span></span></div>`;
  return `<section><h3 class="label">Storico appuntamenti</h3>${past.map(row).join('')}<div class="opt" style="cursor:default"><span><b style="font-size:14px">Speso in ${paid.length} ${paid.length === 1 ? 'visita' : 'visite'}</b></span><b class="gold">${B(tot)}</b></div></section>`;
}
const ledgerRow = (l) => `<div class="opt" style="cursor:default"><span><b style="font-size:14px">${esc(l.reason)}</b><small>${esc(fmtShort(l.created_at))}</small></span><b class="${l.delta > 0 ? 'gold' : ''}" style="${l.delta < 0 ? 'color:var(--danger)' : ''}">${l.delta > 0 ? '+' : '−'}${Math.abs(l.delta)}</b></div>`;

// ----- BARBIERE -----
function barberView() {
  const tabs = [['req', 'Richieste', 'cal'], ['ag', 'Agenda', 'list'], ['cli', 'Clienti', 'user'], ['st', 'Incassi', 'star'], ['gal', 'Galleria', 'img'], ['man', 'Gestione', 'sliders']];
  const body = S.bookFor ? bookView() : S.tab === 'cli' ? (S.clientId ? clientCardView() : clientsView()) : S.tab === 'man' ? manageView() : S.tab === 'gal' ? galleryView() : S.tab === 'ag' ? agendaView() : S.tab === 'st' ? statsView() : requestsView();
  return body + nav(tabs);
}

const ICO_PIN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const ICO_CAR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 13l2-6h14l2 6M3 13v5h3v-2h12v2h3v-5M3 13h18"/></svg>';

function reqCard(b, withDay) {
  const c = b.profiles || {}, a = b.addresses || {};
  const st = new Date(b.starts_at), en = new Date(st.getTime() + b.duration_min * 60000);
  const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const names = (b.booking_services && b.booking_services.length ? b.booking_services.map((x) => x.name) : [b.services && b.services.name]).filter(Boolean);
  const fee = b.travel_fee_b == null ? 'Trasferta da concordare' : b.travel_fee_b === 0 ? 'Trasferta gratuita' : `Trasferta ${B(b.travel_fee_b)}`;
  const mapQ = a.lat != null ? `${a.lat},${a.lng}` : [a.street, a.city].filter(Boolean).join(', ');
  const pending = b.status === 'pending', rej = b.status === 'rejected', done = b.status === 'completed', nc = b.status === 'not_completed' || b.status === 'cancelled', closed = rej || done || nc;
  const btn = (cls, st2, label, wide) => `<button class="btn ${cls} sm ${wide ? 'wide' : ''}" data-act="setStatus" data-id="${esc(b.id)}" data-s="${st2}">${label}</button>`;
  let actions;
  if (pending) actions = `${btn('', 'confirmed', 'Accetta', true)}<button class="btn ghost sm" data-act="editBooking" data-id="${esc(b.id)}">Modifica</button>${btn('danger', 'rejected', 'Rifiuta')}`;
  else if (b.status === 'confirmed') actions = `${btn('', 'completed', 'Completata', true)}${btn('ghost', 'not_completed', 'Non completata')}<button class="btn ghost sm" data-act="editBooking" data-id="${esc(b.id)}">Modifica</button>${btn('danger', 'cancelled', 'Annulla appuntamento', true)}`;
  else if (rej) actions = btn('', 'confirmed', 'Accetta comunque', true);
  else actions = `${btn('ghost', 'confirmed', 'Rimetti tra le confermate', !nc)}${nc ? `<button class="btn danger sm" data-act="delBooking" data-id="${esc(b.id)}">Elimina dal registro</button>` : ''}`;
  return `<div class="rq st-${b.status}">
  <div class="rq-top">
    <div>${withDay ? `<div style="color:var(--gold);font-weight:600;font-size:15px;margin-bottom:2px">${esc(dayLabel(b.starts_at).replace(/^./, (x) => x.toUpperCase()))}</div>` : ''}<div class="rq-time">${hm(st)}<small>– ${hm(en)}</small></div><div class="rq-name">${esc(c.full_name || 'Cliente')}</div></div>
    <div class="rq-price"><span class="pill ${pending ? '' : rej || nc ? 'bad' : 'ok'}">${STATUS[b.status]}</span><span class="gold" style="font-weight:600">${B(b.price_b)}</span>${b.night_fee_b ? `<small class="mut" style="font-size:12px">sovrapprezzo notturno +${b.night_fee_b} B incluso</small>` : ''}${b.discount_b ? `<small class="mut" style="font-size:12px">premio −${b.discount_b} B incluso</small>` : ''}${b.credit_b ? `<small class="gold" style="font-size:12px">credito −${b.credit_b} B · da pagare ${dueB(b)} B${b.travel_fee_b == null ? ' + trasferta' : ''}</small>` : ''}${done && reviewOf(b.id) ? starsHtml(reviewOf(b.id).stars) : ''}</div>
  </div>
  <div class="rq-sv">${names.map((n) => `<span>${esc(n)}</span>`).join('')}${prodList(b).map((n) => `<span style="background:rgba(255,255,255,.05);border-color:var(--line);color:var(--soft)">+ ${esc(n)}</span>`).join('')}</div>
  <div class="rq-info">
    <div>${ICO_PIN}<span>${esc([a.street, a.city].filter(Boolean).join(', ') || 'Indirizzo non indicato')}${a.notes ? ' · ' + esc(a.notes) : ''}</span></div>
    <div>${ICO_CAR}<span>${fee}</span></div>
  </div>
  ${b.client_notes ? `<div class="rq-note">${esc(b.client_notes)}</div>` : ''}
  ${b.status === 'cancelled' && b.cancel_reason ? `<div class="rq-cn"><b>Motivo annullamento</b>${esc(b.cancel_reason)}</div>` : ''}${b.status === 'pending' && b.change_reason ? `<div class="rq-cn"><b>Motivo spostamento</b>${esc(b.change_reason)}</div>` : ''}
  ${(S.data.cnotes || {})[b.client_id] ? `<div class="rq-cn"><b>Note cliente</b>${esc(S.data.cnotes[b.client_id])}</div>` : ''}
  <div class="rq-links"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQ)}" target="_blank" rel="noopener">Apri in Maps</a>${c.phone ? `<a href="tel:${esc(c.phone)}">Chiama</a>` : ''}</div>
  <div class="rq-actions">${actions}</div></div>`;
}

async function removeClient(id) {
  const { data: { session } } = await sb.auth.getSession();
  const res = await fetch(`${SUPABASE_URL}/functions/v1/delete-client`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ client_id: id }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
  if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j.error || 'Eliminazione non riuscita.'); }
}

function dayLabel(iso) {
  const d = new Date(iso);
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  const d0 = new Date(d); d0.setHours(0, 0, 0, 0);
  const diff = Math.round((d0 - t0) / 864e5);
  const base = d.toLocaleDateString(LOCALES[LANG], { weekday: 'long', day: 'numeric', month: 'long' });
  return diff === 0 ? `Oggi · ${base}` : diff === 1 ? `Domani · ${base}` : base;
}

function requestsView() {
  const all = S.data.bookings;
  const t = S.reqTab || 'pending';
  const groups = [['pending', 'Da confermare'], ['confirmed', 'Confermate'], ['completed', 'Completate'], ['not_completed', 'Non completate'], ['rejected', 'Rifiutate']];
  const inGrp = (b, k) => (k === 'not_completed' ? b.status === 'not_completed' || b.status === 'cancelled' : b.status === k);
  const list = all.filter((b) => inGrp(b, t));
  if (t !== 'pending' && t !== 'confirmed') list.sort((a, b) => b.starts_at.localeCompare(a.starts_at));
  const empty = { pending: 'Nessuna richiesta in attesa.', confirmed: 'Nessun appuntamento confermato.', rejected: 'Nessuna richiesta rifiutata.', completed: 'Nessun servizio completato.', not_completed: 'Nessun appuntamento non completato.' }[t];
  let lastDay = '', body = '';
  for (const b of list) {
    const key = isoDay(new Date(b.starts_at));
    if (key !== lastDay) { body += `<div class="rq-day">${esc(dayLabel(b.starts_at))}</div>`; lastDay = key; }
    body += reqCard(b);
  }
  const SEEN_KEY = 'lb_seen_v1', NEWCLS = { confirmed: 'n-vi', completed: 'n-gr', not_completed: 'n-re', rejected: 'n-bk' };
  let seen = null; try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null'); } catch (e) { seen = null; }
  const idsOf = (k) => all.filter((b) => inGrp(b, k)).map((b) => b.id);
  if (!seen) { seen = {}; Object.keys(NEWCLS).forEach((k) => { seen[k] = idsOf(k); }); try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* niente */ } }
  if (NEWCLS[t]) { seen[t] = Array.from(new Set([...(seen[t] || []), ...idsOf(t)])); try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* niente */ } }
  const badgeCls = (k) => (k === 'pending' ? (idsOf('pending').length ? 'n-or' : '') : idsOf(k).some((id) => !(seen[k] || []).includes(id)) ? NEWCLS[k] : '');
  // in alto: solo le richieste da confermare, nell'ordine in cui sono arrivate (la prima arrivata per prima)
  const soon = all.filter((b) => b.status === 'pending').sort((a, b) => String(a.created_at || a.starts_at).localeCompare(String(b.created_at || b.starts_at)));
  let soonBody = '';
  soon.forEach((b, i) => {
    const r = new Date(b.created_at || b.starts_at);
    soonBody += `<div class="rq-day">${i + 1}. Ricevuta ${r.toLocaleDateString(LOCALES[LANG], { day: 'numeric', month: 'short' })}, ${hhmm(r)}</div>${reqCard(b, true)}`;
  });
  return `<div class="screen"><div><p class="eyebrow">Area barbiere</p><h2>Richieste</h2></div>
  ${soon.length ? `<section><h3 class="label" style="color:var(--gold)">Da confermare (${soon.length})</h3>${soonBody}</section>` : ''}
  <button class="btn line" data-act="newBooking">+ Nuovo appuntamento</button>
  ${pushBanner()}
  <div class="rq-tabs">${groups.map(([k, n]) => `<button class="${t === k ? 'on' : ''}" data-act="reqTab" data-v="${k}">${n}<i class="${badgeCls(k)}">${all.filter((b) => inGrp(b, k)).length}</i></button>`).join('')}</div>
  <section>${body || `<div class="empty">${empty}</div>`}</section></div>`;
}

function clientsView() {
  const cl = S.data.clients;
  const waiting = cl.filter((c) => c.registered !== false && (S.data.approved || {})[c.id] === false);
  return `<div class="screen"><div><h2>Clienti</h2><p class="hint" id="cl_count" style="margin:2px 0 0;text-align:center">${clientCountTxt()}</p></div><button class="btn line" data-act="newClient">+ Aggiungi cliente</button>
  ${waiting.length ? `<section><h3 class="label" style="color:var(--gold)">Da approvare (${waiting.length})</h3>${waiting.map((c) => `<div class="card hi"><div class="col"><span class="title">${esc(c.full_name || 'Nuovo cliente')}</span><span class="mut" style="font-size:14px">${esc(c.phone || '')}</span></div><div class="rq-actions" style="margin-top:12px"><button class="btn sm" data-act="approve" data-id="${esc(c.id)}">Approva</button><button class="btn danger sm" data-act="refuse" data-id="${esc(c.id)}">Rifiuta</button></div></div>`).join('')}</section>` : ''}
  ${cl.length ? `<input id="cl_q" type="search" placeholder="Cerca cliente per nome o telefono" autocomplete="off" value="${esc(S.clientQ || '')}" style="margin:6px 0 12px"><div id="cl_list">${clientRows()}</div>` : '<div class="empty">Ancora nessun cliente registrato.</div>'}</div>`;
}

const normQ = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function clientMatches() {
  const q = normQ(S.clientQ).trim(), qd = q.replace(/[^0-9]/g, '');
  const all = S.data.clients;
  return q ? all.filter((c) => normQ(c.full_name).includes(q) || (qd.length >= 2 && String(c.phone || '').replace(/[^0-9]/g, '').includes(qd))) : all;
}
function clientCountTxt() {
  const n = S.data.clients.length, m = clientMatches().length;
  return m !== n ? `${m} di ${n} clienti` : `${n} ${n === 1 ? 'cliente' : 'clienti'}`;
}
function clientRows() {
  const cl = clientMatches();
  if (!cl.length) return '<div class="empty">Nessun cliente trovato.</div>';
  const MAX = 100, shown = cl.slice(0, MAX);
  return shown.map((c) => { const st = S.data.stats[c.id] || {}; return `<button class="opt" data-act="openClient" data-id="${esc(c.id)}"><span><b>${esc(c.full_name || 'Senza nome')}</b><small>${esc(c.phone || '')}${c.registered === false ? ' · Da registrare' : ''}${c.lang === 'en' || c.lang === 'es' ? ' · ' + c.lang.toUpperCase() : ''}${(S.data.tiers || {})[c.id] > 1 ? ' · ' + TIER_NAMES[S.data.tiers[c.id]] : ''}${noShows(c.id) ? ' · ' + noShows(c.id) + ' non venuti' : ''}${(S.data.cred || {})[c.id] ? ' · credito ' + S.data.cred[c.id] + ' B' : ''} · ${st.visits || 0} visite · ${B(st.spent_b || 0)} spesi</small></span><span class="gold" style="font-weight:600">${S.data.pts[c.id] || 0} pt</span></button>`; }).join('') + (cl.length > MAX ? `<p class="hint">Mostro i primi ${MAX} di ${cl.length}: scrivi il nome per restringere la ricerca.</p>` : '');
}

function clientCardView() {
  const c = S.data.clients.find((x) => x.id === S.clientId);
  if (!c) return clientsView();
  const st = S.data.stats[c.id] || {};
  const cd = S.data.cd || { ledger: [] };
  return `<div class="screen"><button class="btn link" data-act="closeClient">← Tutti i clienti</button>
  <div class="col"><h2>${esc(c.full_name || 'Senza nome')}</h2><span class="mut" style="font-size:14px">${c.phone ? `<a style="color:var(--gold)" href="tel:${esc(c.phone)}">${esc(c.phone)}</a>` : ''}</span><span class="mut" style="font-size:14px">Lingua: ${({ it: 'Italiano', en: 'English', es: 'Español' })[c.lang || 'it'] || 'Italiano'}</span></div>
  <button class="btn line" data-act="bookFor" data-id="${esc(c.id)}">Prenota per questo cliente</button>
  <button class="btn ghost" data-act="openEditClient" data-id="${esc(c.id)}">Modifica nome e telefono</button>
  ${c.registered !== false ? `<button class="btn ghost" data-act="sendNudge" data-id="${esc(c.id)}">Invia promemoria taglio ora</button>` : ''}
  <section><h3 class="label">Servizio a domicilio · scelto da te</h3><div class="rq-tabs" style="flex-direction:row;flex-wrap:wrap"><button class="${(S.data.zoneOf || {})[c.id] ? '' : 'on'}" style="justify-content:center;padding:6px 8px;font-size:13px;text-align:center;height:auto;min-height:48px;width:calc(50% - 4px)" data-act="setClientZone" data-id="${esc(c.id)}" data-z="">Automatico</button>${(S.data.zones || []).map((z) => `<button class="${(S.data.zoneOf || {})[c.id] === z.id ? 'on' : ''}" style="justify-content:center;padding:6px 8px;font-size:13px;text-align:center;height:auto;min-height:48px;width:calc(50% - 4px)" data-act="setClientZone" data-id="${esc(c.id)}" data-z="${esc(z.id)}">${esc(z.name)}</button>`).join('')}</div><p class="hint" style="margin-top:8px">Se ne scegli una, per questo cliente vale sempre quella e lui non deve calcolare la distanza. “Automatico” la calcola dal suo indirizzo.</p></section>
  <section><h3 class="label">Linea prezzi · visibile solo a te</h3><div class="rq-tabs" style="flex-direction:row;flex-wrap:wrap">${[1, 2, 3, 4].map((t) => `<button class="${((S.data.tiers || {})[c.id] || 1) === t ? 'on' : ''}" style="justify-content:center;padding:6px 8px;font-size:13px;text-align:center;height:auto;min-height:48px;width:calc(50% - 4px)" data-act="setTier" data-id="${esc(c.id)}" data-t="${t}">${TIER_NAMES[t]}</button>`).join('')}</div><p class="hint" style="margin-top:8px">Il cliente vedrà i prezzi della linea scelta, senza sapere quale sia.</p></section>
  <div class="stats" style="grid-template-columns:repeat(3,1fr)"><button class="stat ${S.form.visitsOpen ? 'on' : ''}" style="cursor:pointer;border-color:var(--gold)" data-act="toggleVisits"><span>Visite ${S.form.visitsOpen ? '▴' : '▾'}</span><b>${st.visits || 0}</b></button><div class="stat"><span>Speso</span><b>${B(st.spent_b || 0)}</b></div><div class="stat"><span>Non venuti</span><b style="${noShows(c.id) ? 'color:#D98E80' : ''}">${noShows(c.id)}</b></div></div>
  ${S.form.visitsOpen ? visitsList(c.id) : ''}
  ${c.registered !== false && (S.data.approved || {})[c.id] === false ? `<div class="card hi"><b>Account non ancora approvato</b><button class="btn sm" style="margin-top:10px" data-act="approve" data-id="${esc(c.id)}">Approva</button></div>` : ''}
  <div class="card hi"><span class="label" style="margin:0;color:var(--gold)">Punti fidelity</span>
  <div class="gold" style="font-family:'Playfair Display',serif;font-size:52px;font-weight:600;text-align:center">${S.data.pts[c.id] || 0}</div>
  ${field('pt_amt', 'Quanti punti', 'type="number" inputmode="numeric" min="1" placeholder="Es. 20"')}
  ${field('pt_reason', 'Motivazione', 'placeholder="Es. taglio e barba"')}
  <div class="actions"><button class="btn ghost" data-act="ptSub">Togli</button><button class="btn" data-act="ptAdd">Aggiungi</button></div></div>
  <div class="card hi"><span class="label" style="margin:0;color:var(--gold)">Credito in B</span>
  <div class="gold" style="font-family:'Playfair Display',serif;font-size:52px;font-weight:600;text-align:center">${B((S.data.cred || {})[c.id] || 0)}</div>
  ${field('cr_amt', 'Quanti B', 'type="number" inputmode="numeric" min="1" placeholder="Es. 10"')}
  ${field('cr_reason', 'Motivazione', 'placeholder="Es. ha lasciato 10 B in anticipo"')}
  <div class="actions"><button class="btn ghost" data-act="credSub">Togli</button><button class="btn" data-act="credAdd">Aggiungi</button></div></div>
  ${(cd.credit || []).length ? `<section><h3 class="label">Storico credito</h3>${cd.credit.map(creditRow).join('')}</section>` : ''}
  <section><h3 class="label">Storico punti</h3>${cd.ledger.length ? cd.ledger.map(ledgerRow).join('') : '<div class="empty">Ancora nessun movimento.</div>'}</section>
  <section><h3 class="label">Note private</h3><div class="stack"><textarea data-bind="notes" style="height:110px;padding:14px" placeholder="Es. cane in casa, preferisce la sera">${esc(S.form.notes ?? '')}</textarea><button class="btn ghost sm" data-act="saveNotes">Salva note</button></div></section>
  <section><h3 class="label">Zona pericolosa</h3>${c.registered !== false ? `<button class="btn ghost" style="margin-bottom:10px" data-act="openReset" data-id="${esc(c.id)}">Reimposta password</button>` : ''}<button class="btn danger" data-act="deleteClient">Elimina account</button><p class="hint" style="margin-top:8px">Cancella prenotazioni, punti e note. Il cliente potrà registrarsi di nuovo da zero.</p></section></div>`;
}

function blockGrid() {
  const days = dayOptions({ includeOff: true });
  const f = S.form;
  if (!days.length) return '<div class="empty">Nessun giorno di lavoro impostato.</div>';
  if (!f.bl_day || !days.some((d) => isoDay(d) === f.bl_day)) f.bl_day = isoDay(days[0]);
  const iso = f.bl_day;
  const isOff = S.data.daysoff.some((x) => x.day === iso);
  const d = new Date(iso + 'T12:00:00');
  const toMin = (t) => { const [h, m] = t.split(':'); return +h * 60 + +m; };
  const nd = new Date(d); nd.setDate(nd.getDate() + 1);
  const nextIso = isoDay(nd);
  const now = Date.now();
  const cellFor = (day, m, late) => {
    const time = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
    const blk = (S.data.blocked || []).filter((x) => x.day === day).map((x) => [toMin(x.start_time), toMin(x.end_time)]);
    const start = new Date(`${day}T${time}:00`), end = new Date(start.getTime() + 3600000);
    const blocked = blk.some(([a, b]) => m < b && m + 60 > a);
    const booked = (S.data.busy || []).some((b) => start < new Date(b.ends_at) && end > new Date(b.starts_at));
    const past = start.getTime() < now;
    return `<button class="slot ${blocked ? 'on' : ''} ${booked || past ? 'taken' : ''}" ${booked || past ? 'disabled' : ''} data-act="toggleBlock" data-day="${day}" data-t="${time}" style="${blocked ? 'background:#7A2E2E;border-color:#B44;color:#fff' : ''}">${time}${late ? '<small style="display:block;font-size:10px;opacity:.7">notte</small>' : ''}</button>`;
  };
  const dmI = dayMins(iso);
  const cells = dmI.main.map((m) => cellFor(iso, m, false));
  const lateCells = dmI.late.map((m) => cellFor(nextIso, m - 1440, true));
  return `<div class="chips">${days.map((x) => `<button class="chip ${iso === isoDay(x) ? 'on' : ''}" style="${S.data.daysoff.some((o) => o.day === isoDay(x)) ? 'opacity:.55;text-decoration:line-through' : ''}" data-act="pick" data-k="bl_day" data-v="${isoDay(x)}"><small>${DOW[x.getDay()]}</small><b>${x.getDate()}</b></button>`).join('')}</div>
  ${isOff ? '<div class="empty" style="margin-top:12px">Giornata bloccata: il cliente non può prenotare.</div>' : `<div class="grid3" style="margin-top:12px">${cells.concat(lateCells).join('') || '<div class="empty">Nessun orario in questo giorno.</div>'}</div>${lateCells.length ? '<p class="hint" style="margin-top:8px">Gli orari dopo mezzanotte (notte) chiudono questa giornata: sono i primi orari del giorno dopo.</p>' : ''}`}
  <button class="btn ${isOff ? 'ghost' : 'danger'} sm" style="margin-top:12px" data-act="toggleDayOff" data-day="${iso}">${isOff ? 'Sblocca la giornata' : 'Blocca tutta la giornata'}</button>
  <p class="hint" style="margin-top:10px">Tocca un orario per bloccarlo (rosso): il cliente lo vede occupato. Tocca di nuovo per sbloccarlo. Gli orari barrati sono già prenotati o passati.</p>`;
}

function manageView() {
  const d = S.data;
  const hrs = d.workdays[0] || {};
  const f = S.form;
  if (f.h_open === undefined) f.h_open = (hrs.open_time || '09:00').slice(0, 5);
  if (f.h_close === undefined) f.h_close = (hrs.close_time || '19:00').slice(0, 5).replace('24:00', '00:00');
  if (f.h_bs === undefined) f.h_bs = (hrs.break_start || '').slice(0, 5);
  if (f.h_be === undefined) f.h_be = (hrs.break_end || '').slice(0, 5);
  if (f.h_bs2 === undefined) f.h_bs2 = (hrs.break2_start || '').slice(0, 5);
  if (f.h_be2 === undefined) f.h_be2 = (hrs.break2_end || '').slice(0, 5);
  const item = (kind, it, sub) => `<div class="opt" style="cursor:default"><span><b>${esc(it.name)}</b><small>${sub}</small></span><span class="actions"><button class="btn ghost sm" style="width:auto;padding:0 14px" data-act="editItem" data-kind="${kind}" data-id="${esc(it.id)}">Modifica</button><button class="btn danger sm" style="width:auto;padding:0 14px" data-act="delItem" data-kind="${kind}" data-id="${esc(it.id)}">Elimina</button></span></div>`;
  return `<div class="screen"><h2>Gestione</h2>
  <section><h3 class="label">Giorni di lavoro</h3><div class="days">${['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((n, i) => { const w = d.workdays.find((x) => x.weekday === i + 1); return `<button class="day ${w && w.is_open ? '' : 'off'}" data-act="toggleDay" data-wd="${i + 1}">${n}</button>`; }).join('')}</div>
  <div class="two" style="margin-top:14px">${field('h_open', 'Apertura', 'type="time"')}${field('h_close', 'Chiusura', 'type="time"')}</div>
  <div class="two" style="margin-top:10px">${field('h_bs', 'Pausa 1 dalle', 'type="time"')}${field('h_be', 'Pausa 1 alle', 'type="time"')}</div>
  <div class="two" style="margin-top:10px">${field('h_bs2', 'Pausa 2 dalle', 'type="time"')}${field('h_be2', 'Pausa 2 alle', 'type="time"')}</div>
  <p class="hint" style="margin-top:8px">Per chiudere a mezzanotte metti 00:00 come chiusura. Gli orari di prenotazione sono ogni ora e saltano le pause. Lascia vuote le pause che non fai.</p>
  <p class="hint" style="margin-top:8px">Per restare aperto dopo mezzanotte metti come chiusura l'ora del giorno dopo, ad esempio 01:00: gli orari della notte compaiono nel giorno in cui cadono.</p>
  <button class="btn ghost sm" style="margin-top:10px" data-act="saveHours">Salva orari</button></section>
  <section><h3 class="label">Blocca orari</h3>
  ${blockGrid()}</section>
  <section><h3 class="label">Giorni di chiusura</h3>
  ${d.daysoff.filter((x) => x.day >= isoDay(new Date())).map((x) => `<div class="opt" style="cursor:default"><span><b>${esc(x.day.split('-').reverse().join('/'))}</b><small>${esc(x.reason || '')}</small></span><button class="btn danger sm" style="width:auto;padding:0 14px" data-act="delOff" data-day="${esc(x.day)}">Togli</button></div>`).join('')}
  <div class="two">${field('off_day', 'Data', 'type="date"')}${field('off_reason', 'Motivo', 'placeholder="Ferie"')}</div>
  <button class="btn ghost sm" style="margin-top:10px" data-act="addOff">Aggiungi chiusura</button></section>
  <section><h3 class="label">Trasferta da Focene</h3>
  ${d.zones.map((z) => `<div class="two" style="align-items:end;margin-bottom:10px"><div class="col"><b style="font-weight:500">${esc(z.name)}</b></div><div><label class="fl" for="z_${esc(z.id)}">Costo (B)</label><input id="z_${esc(z.id)}" data-bind="z_${esc(z.id)}" type="number" inputmode="numeric" min="0" placeholder="Da concordare" value="${esc(f['z_' + z.id] ?? (z.needs_quote || z.fee_b == null ? '' : z.fee_b))}"></div></div>`).join('')}
  <p class="hint">Lascia vuoto per "da concordare".</p><button class="btn ghost sm" style="margin-top:10px" data-act="saveZones">Salva trasferta</button></section>
  <section><h3 class="label">Servizi</h3>${d.services.map((s) => item('svc', s, `${s.duration_min} min · ${B(s.price_b)}${[2, 3, 4].map((t) => { const p = (d.tierPrices || []).find((x) => x.service_id === s.id && x.tier === t); return p ? ` · ${TIER_SHORT[t]} ${B(p.price_b)}` : ''; }).join('')}`)).join('')}<button class="btn line sm" data-act="newItem" data-kind="svc">+ Aggiungi servizio</button></section>
  <section><h3 class="label">Prodotti in vendita</h3>${d.products.map((p) => item('prod', p, `${B(p.price_b)} · ${(p.stock ?? 0) > 0 ? p.stock + ' disponibili' : 'esaurito (il cliente non lo vede)'}`)).join('')}<button class="btn line sm" data-act="newItem" data-kind="prod">+ Aggiungi prodotto</button></section>
  <section>${langPicker()}<button class="btn line sm" style="margin-top:10px" data-act="translateAll">Traduci i nomi di servizi e prodotti</button><button class="btn ghost sm" style="margin-top:8px" data-act="translateAll" data-all="1">Rigenera tutte le traduzioni</button><p class="hint" style="margin-top:8px">Genera in automatico inglese e spagnolo per i nomi che non li hanno ancora. In italiano i nomi restano sempre come li hai scritti tu. Puoi correggere le traduzioni dentro ogni servizio o prodotto.</p></section>
  <section><h3 class="label">Condividi l'app</h3><button class="btn" data-act="openShare">Link e QR code</button><p class="hint" style="margin-top:8px">Per mandare l'app su WhatsApp o stampare il QR sul biglietto da visita.</p></section>
  <section><h3 class="label">Backup dati</h3><div class="stack"><button class="btn line" data-act="exportJson">Scarica backup completo (.json)</button><button class="btn line" data-act="exportCsv">Scarica clienti, prenotazioni e punti (.csv)</button></div><p class="hint" style="margin-top:8px">Fallo ogni tanto e conserva i file in un posto sicuro.</p></section>
  <section><h3 class="label">Premi fidelity</h3>${d.rewards.map((r) => item('rew', r, `${r.cost_points} punti${r.service_id ? ' · richiede ' + esc((d.services.find((x) => x.id === r.service_id) || {}).name || 'servizio') : ''} · sconto ${B(r.discount_b || 0)}${[2, 3, 4].map((t) => { const p = (d.tierDiscounts || []).find((x) => x.reward_id === r.id && x.tier === t); return p ? ` · ${TIER_SHORT[t]} ${B(p.discount_b)}` : ''; }).join('')}`)).join('')}<button class="btn line sm" data-act="newItem" data-kind="rew">+ Aggiungi premio</button></section>
  <button class="btn ghost" data-act="logout">Esci</button></div>`;
}

const KINDS = {
  svc: { table: 'services', title: 'Servizio', fields: [['name', 'Nome', 'text'], ['duration_min', 'Durata (minuti)', 'number'], ['price_b', 'Prezzo linea clienti (B)', 'number']] },
  prod: { table: 'products', title: 'Prodotto', fields: [['name', 'Nome', 'text'], ['price_b', 'Prezzo (B)', 'number'], ['stock', 'Quantità disponibile', 'number']] },
  rew: { table: 'rewards', title: 'Premio', fields: [['name', 'Nome', 'text'], ['cost_points', 'Punti necessari', 'number'], ['discount_b', 'Sconto linea clienti (B)', 'number']] }
};
const listOf = (kind) => ({ svc: S.data.services, prod: S.data.products, rew: S.data.rewards }[kind]);

function modalView() {
  const m = S.modal;
  let inner = '';
  if (m.type === 'newClient') {
    inner = `<h2 style="font-size:24px">Nuovo cliente</h2>
    ${field('nc_name', 'Nome e cognome', 'placeholder="Nome e cognome"')}
    ${field('nc_phone', 'Telefono', 'type="tel" inputmode="tel" placeholder="+39 333 123 4567"')}
    <p class="hint">Quando il cliente aprirà l'app e inserirà questo numero con una password, ritroverà prenotazioni e punti.</p>
    <button class="btn" data-act="saveClient">Salva cliente</button>`;
  } else if (m.type === 'cancelbk') {
    inner = `<h2 style="font-size:24px">Annullare l'appuntamento?</h2>
    ${field('cx_reason', m.needReason ? 'Motivo (obbligatorio)' : 'Motivo (facoltativo)', 'placeholder="Es. imprevisto di lavoro"')}
    <p class="hint">Il barbiere riceverà una notifica con il motivo.</p>
    <button class="btn danger" data-act="confirmCancel">Sì, annulla</button>`;
  } else if (m.type === 'editclient') {
    inner = `<h2 style="font-size:24px">Modifica cliente</h2>
    ${field('ec_name', 'Nome e cognome', 'placeholder="Nome e cognome"')}
    ${field('ec_phone', 'Telefono', 'type="tel" inputmode="tel" placeholder="+39 333 123 4567"')}
    <p class="hint">Se il cliente ha già un account, cambia anche il numero con cui entra: avvisalo tu del nuovo numero.</p>
    <button class="btn" data-act="saveEditClient">Salva</button>`;
  } else if (m.type === 'share') {
    const isB = S.profile && S.profile.role === 'barber';
    const link = shareLink();
    let svg = ''; try { svg = qrSvg(link, 260); } catch (e) { svg = '<p class="hint">Link troppo lungo per il QR.</p>'; }
    inner = `<h2 style="font-size:24px">Condividi l'app</h2>
    ${isB ? `<div class="rq-tabs" style="flex-direction:row"><button class="${m.t ? '' : 'on'}" style="justify-content:center;padding:0 6px;font-size:13px" data-act="shareTab" data-v="0">QR clienti</button><button class="${m.t ? 'on' : ''}" style="justify-content:center;padding:0 6px;font-size:13px" data-act="shareTab" data-v="1">QR turisti</button></div>` : ''}
    ${isB && m.t ? (S.data.touristCode ? '<p class="hint">Per hotel e B&B: chi si registra con questo QR entra subito, senza aspettare la tua approvazione, e viene messo nella linea turista.</p>' : '<p class="hint">Esegui prima lo script 11_lingua_turisti.sql su Supabase per attivare il QR turisti.</p>') : ''}
    ${PROMO100}
    <div style="display:flex;justify-content:center"><div style="background:#fff;padding:6px;border-radius:14px;line-height:0">${svg}</div></div>
    <div class="card" style="padding:12px;word-break:break-all;font-size:14px;color:var(--soft);text-align:center">${esc(link)}</div>
    <button class="btn" data-act="shareApp">Condividi il link</button>
    <button class="btn line" data-act="copyLink">Copia il link</button>
    <button class="btn line" data-act="downloadQr">Scarica il QR</button>
    <p class="hint">Chi lo inquadra o apre il link può registrarsi. Ogni nuovo account viene approvato dal barbiere.</p>`;
  } else if (m.type === 'resetpw') {
    inner = `<h2 style="font-size:24px">Nuova password</h2>
    ${field('rp_pw', 'Password per ' + esc((S.data.clients.find((c) => c.id === m.id) || {}).full_name || 'il cliente'), 'type="text" autocomplete="off" placeholder="Almeno 6 caratteri"')}
    <p class="hint">Poi comunicala tu al cliente: potrà entrare con il suo numero e questa password.</p>
    <button class="btn" data-act="doReset">Imposta password</button>`;
  } else if (m.type === 'move') {
    const f = S.form, days = dayOptions({ ahead: MAX_DAYS_AHEAD });
    if (!f.mv_day || !days.some((d) => isoDay(d) === f.mv_day)) f.mv_day = days[0] ? isoDay(days[0]) : '';
    const mvB = (S.data.bookings || []).find((x) => x.id === m.id), mvNeed = !!mvB && mvB.status === 'confirmed';
    const slots = slotList(f.mv_day, { duration_min: 60 }).filter((x) => !x.taken);
    if (f.mv_time && !slots.some((x) => x.time === f.mv_time)) f.mv_time = '';
    inner = `<h2 style="font-size:24px">Sposta appuntamento</h2>
    <div class="chips">${days.map((d) => `<button class="chip ${f.mv_day === isoDay(d) ? 'on' : ''}" data-act="pick" data-k="mv_day" data-v="${isoDay(d)}"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('')}</div>
    ${slots.length ? `<div class="grid3">${slots.map((x) => `<button class="slot ${f.mv_time === x.time ? 'on' : ''}" data-act="pick" data-k="mv_time" data-v="${x.time}">${timeLabel(x.time)}</button>`).join('')}</div>` : '<div class="empty">Nessun orario libero in questo giorno.</div>'}
    ${field('mv_reason', mvNeed ? 'Motivo dello spostamento (obbligatorio)' : 'Motivo dello spostamento (facoltativo)', 'placeholder="Es. imprevisto di lavoro"')}
    <p class="hint">Dopo lo spostamento il barbiere dovrà confermare di nuovo e riceverà il motivo.</p>
    <button class="btn" data-act="saveMove">Conferma spostamento</button>`;
  } else if (m.type === 'pickClient') {
    inner = `<h2 style="font-size:24px">Nuovo appuntamento</h2>
    <div><label class="fl" for="f_pick_client">Cliente</label><select id="f_pick_client" data-bind="pick_client"><option value="">Scegli un cliente…</option>${S.data.clients.map((c) => `<option value="${esc(c.id)}" ${S.form.pick_client === c.id ? 'selected' : ''}>${esc(c.full_name || 'Senza nome')}${c.phone ? ' · ' + esc(c.phone) : ''}</option>`).join('')}</select></div>
    <button class="btn" data-act="startBook">Continua</button>
    <button class="btn line" data-act="newClient">+ Nuovo cliente</button>`;
  } else if (m.type === 'edit') {
    inner = `<h2 style="font-size:24px">Modifica prenotazione</h2>
    ${field('e_dt', 'Data e ora', 'type="datetime-local"')}
    ${field('e_price', 'Prezzo (B)', 'type="number" inputmode="numeric" min="0"')}
    ${field('e_fee', 'Trasferta (B) · vuoto = da concordare', 'type="number" inputmode="numeric" min="0"')}
    <button class="btn" data-act="saveBooking">Salva</button>`;
  } else {
    const k = KINDS[m.kind];
    inner = `<h2 style="font-size:24px">${m.id ? 'Modifica' : 'Nuovo'} ${k.title.toLowerCase()}</h2>
    ${k.fields.map(([key, label, type]) => field('m_' + key, label, `type="${type}" ${type === 'number' ? 'inputmode="numeric" min="0"' : ''}`)).join('')}
    ${field('m_name_en', 'Nome in inglese · vuoto = traduzione automatica', 'type="text"')}${field('m_name_es', 'Nome in spagnolo · vuoto = traduzione automatica', 'type="text"')}
    ${m.kind === 'svc' ? `${[2, 3, 4].map((t) => field('m_p' + t, 'Prezzo ' + TIER_NAMES[t].toLowerCase() + ' (B) · vuoto = come linea clienti', 'type="number" inputmode="numeric" min="0"')).join('')}` : ''}
    ${m.kind === 'rew' ? `<div><label class="fl" for="f_m_service_id">Servizio collegato</label><select id="f_m_service_id" data-bind="m_service_id"><option value="">Nessuno (vale su qualsiasi prenotazione)</option>${S.data.services.map((x) => `<option value="${esc(x.id)}" ${S.form.m_service_id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>${[2, 3, 4].map((t) => field('m_d' + t, 'Sconto ' + TIER_NAMES[t].toLowerCase() + ' (B) · vuoto = come linea clienti', 'type="number" inputmode="numeric" min="0"')).join('')}` : ''}
    <button class="btn" data-act="saveItem">Salva</button>`;
  }
  return `<div class="modal"><div class="backdrop" data-act="closeModal"></div><div class="sheet">${inner}<button class="btn ghost" data-act="closeModal">Annulla</button></div></div>`;
}

// ---------- AZIONI ----------
const refresh = async () => { if (S.profile.role === 'barber') await loadBarber(); else await loadClient(); render(); };

const actions = {
  async auth() {
    const tel = (S.form.tel || '').trim(), pw = S.form.pw || '';
    if (tel.replace(/\D/g, '').length < 8) throw new Error('Inserisci un numero di telefono valido.');
    if (pw.length < 6) throw new Error('La password deve avere almeno 6 caratteri.');
    const email = toEmail(tel);
    const reg = !S.form.login;
    const fn = (S.form.rfirst || '').trim().replace(/\s+/g, ' '), ln = (S.form.rlast || '').trim().replace(/\s+/g, ' ');
    if (reg && !fn) throw new Error('Inserisci il tuo nome.');
    if (reg && !ln) throw new Error('Inserisci il tuo cognome.');
    if (!reg) {
      const { error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error && /invalid login credentials/i.test(error.message)) throw new Error('Numero o password errati. Se è la prima volta, tocca "Prima volta? Registrati".');
      if (error) throw error;
    } else {
      // registrazione: l'account lo crea una funzione sicura su Supabase, senza email
      const res = await fetch(`${SUPABASE_URL}/functions/v1/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY },
        body: JSON.stringify({ phone: tel, password: pw, full_name: `${fn} ${ln}` })
      }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
      const out = await res.json().catch(() => ({}));
      if (res.status === 409) {
        const had = await sb.auth.signInWithPassword({ email, password: pw });
        if (had.error) throw new Error('Questo numero è già registrato: tocca "Sei già cliente? Accedi" e usa la tua password.');
      } else if (!res.ok) throw new Error(out.error || 'Registrazione non riuscita. Riprova tra un attimo.');
      const again = await sb.auth.signInWithPassword({ email, password: pw });
      if (again.error) throw again.error;
    }
    S.loading = true; render();
    try {
      await bootstrap();
    } catch (err) {
      S.loading = false; S.profile = null;
      await sb.auth.signOut().catch(() => {});
      S.session = null;
      render();
      throw err;
    }
  },

  async enablePush() {
    if (inAppBrowser()) throw new Error('Da questo browser le notifiche non funzionano: apri il link con Chrome (Android) o Safari (iPhone).');
    const p = await withTimeout(Notification.requestPermission(), 30000, 'Non è comparsa la richiesta di permesso. Controlla le impostazioni notifiche del browser e riprova.');
    if (p !== 'granted') { render(); throw new Error('Permesso notifiche non concesso.'); }
    await subscribePush();
    render();
    toast('Notifiche attivate.');
  },

  async testPush() {
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/push`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ type: 'test' }) }).catch(() => { throw new Error('La funzione "push" non risponde: controlla che esista con quel nome, che Verify JWT sia disattivato e guarda i Logs in Supabase.'); });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || 'Prova non riuscita.');
    if (j.sent) toast('Notifica inviata.');
    else throw new Error(j.detail || 'Nessun dispositivo registrato: riattiva le notifiche.');
  },

  async openMove(ds) {
    S.data.busy = await loadBusy();
    S.form.mv_day = null; S.form.mv_time = ''; S.form.mv_reason = '';
    S.modal = { type: 'move', id: ds.id };
    render();
  },

  async saveMove() {
    const f = S.form;
    if (!f.mv_day || !f.mv_time) throw new Error('Scegli giorno e orario.');
    const mvB = (S.data.bookings || []).find((x) => x.id === S.modal.id), why = (f.mv_reason || '').trim();
    if (mvB && mvB.status === 'confirmed' && !why) throw new Error('Scrivi il motivo dello spostamento.');
    await q(sb.rpc('reschedule_booking', { p_booking: S.modal.id, p_starts: atTime(f.mv_day, f.mv_time).toISOString(), p_reason: why || null }));
    S.modal = null;
    await loadClient(); render();
    toast('Spostamento inviato: il barbiere deve riconfermare.');
  },

  addIcs(ds) {
    const b = S.data.bookings.find((x) => x.id === ds.id);
    if (b) download('appuntamento-la-barberia.ics', icsFor(b), 'text/calendar');
  },

  async checkApproval() {
    const ok = await sb.rpc('my_status').then((r) => (r.error ? true : r.data));
    if (ok) { S.loading = true; render(); await bootstrap(); } else toast('Non ancora approvato.');
  },

  async deleteAccount() {
    if (!ask('Eliminare per sempre il tuo account con prenotazioni e punti?')) return;
    if (!ask('Sei sicuro? Non si può annullare.')) return;
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/account`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ action: 'delete_self' }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
    if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j.error || 'Eliminazione non riuscita.'); }
    await sb.auth.signOut().catch(() => {});
    Object.assign(S, { session: null, profile: null, form: {}, data: {}, modal: null, clientId: null, loading: false, approved: null, pushDone: false });
    render();
    toast('Account eliminato.');
  },

  openEditClient(ds) {
    const c = S.data.clients.find((x) => x.id === ds.id);
    if (!c) return;
    S.form.ec_name = c.full_name || ''; S.form.ec_phone = c.phone || '';
    S.modal = { type: 'editclient', id: c.id };
    render();
  },

  async saveEditClient() {
    const name = (S.form.ec_name || '').trim(), phone = (S.form.ec_phone || '').trim();
    if (!name) throw new Error('Scrivi il nome del cliente.');
    if (normPhone(phone).length < 8) throw new Error('Inserisci un numero di telefono valido.');
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/account`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ action: 'edit_client', client_id: S.modal.id, full_name: name, phone }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
    if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j.error || 'Modifica non riuscita.'); }
    S.modal = null;
    await loadBarber(); render();
    toast('Cliente aggiornato.');
  },

  openReset(ds) { S.form.rp_pw = ''; S.modal = { type: 'resetpw', id: ds.id }; render(); },

  async doReset() {
    const pw = S.form.rp_pw || '';
    if (pw.length < 6) throw new Error('La password deve avere almeno 6 caratteri.');
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/account`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ action: 'reset', client_id: S.modal.id, password: pw }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
    if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j.error || 'Operazione non riuscita.'); }
    S.modal = null; S.form.rp_pw = '';
    render();
    toast('Password cambiata. Comunicala al cliente.');
  },

  async approve(ds) {
    await q(sb.from('client_private').upsert({ client_id: ds.id, approved: true }));
    S.data.approved = { ...(S.data.approved || {}), [ds.id]: true };
    render();
    toast('Account approvato.');
  },

  async refuse(ds) {
    if (!ask('Rifiutare e cancellare questo account? Potrà registrarsi di nuovo.')) return;
    try {
      const { data: { session } } = await sb.auth.getSession();
      await fetch(`${SUPABASE_URL}/functions/v1/push`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ type: 'refused', client_id: ds.id }) });
    } catch (e) { /* la notifica è facoltativa */ }
    await removeClient(ds.id);
    await loadBarber(); render();
    toast('Account rifiutato.');
  },

  exportJson: async function () {
    toast('Preparo il backup…');
    const [profiles, bookings, ledger, priv, services, products, rewards, creditLog] = await Promise.all([
      fetchAll(() => sb.from('profiles').select('*')),
      fetchAll(() => sb.from('bookings').select('*, booking_services(*), booking_products(*), addresses(*)')),
      fetchAll(() => sb.from('loyalty_ledger').select('*')),
      fetchAll(() => sb.from('client_private').select('*')),
      q(sb.from('services').select('*')), q(sb.from('products').select('*')), q(sb.from('rewards').select('*')),
      fetchAll(() => sb.from('credit_ledger').select('*')).catch(() => [])
    ]);
    download(`backup-labarberia-${isoDay(new Date())}.json`, JSON.stringify({ exported_at: new Date().toISOString(), profiles, client_private: priv, bookings, loyalty_ledger: ledger, credit_ledger: creditLog, services, products, rewards }, null, 1), 'application/json');
    toast('Backup scaricato.');
  },

  async exportCsv() {
    toast('Preparo i file…');
    const [profiles, bookings, ledger, priv] = await Promise.all([
      fetchAll(() => sb.from('profiles').select('*').eq('role', 'client')),
      fetchAll(() => sb.from('bookings').select('*, profiles(full_name, phone), booking_services(name), booking_products(qty, products(name)), addresses(street, city)').order('starts_at')),
      fetchAll(() => sb.from('loyalty_ledger').select('*, profiles(full_name)').order('created_at')),
      fetchAll(() => sb.from('client_private').select('*'))
    ]);
    const pv = {}; priv.forEach((r) => { pv[r.client_id] = r; });
    const pts = {}; ledger.forEach((r) => { pts[r.client_id] = (pts[r.client_id] || 0) + r.delta; });
    const clienti = [['Nome', 'Telefono', 'Registrato', 'Linea', 'Punti', 'Visite', 'Speso (B)', 'Non venuti', 'Note']].concat(profiles.map((c) => {
      const mine = bookings.filter((b) => b.client_id === c.id); const done = mine.filter((b) => b.status === 'completed');
      return [c.full_name, c.phone, c.registered === false ? 'no' : 'sì', (pv[c.id] || {}).tier || 1, pts[c.id] || 0, done.length, done.reduce((t, b) => t + (b.price_b || 0) + (b.travel_fee_b || 0), 0), mine.filter((b) => b.status === 'not_completed').length, (pv[c.id] || {}).notes || ''];
    }));
    const pren = [['Data', 'Ora', 'Cliente', 'Telefono', 'Stato', 'Servizi', 'Prodotti', 'Prezzo (B)', 'Trasferta (B)', 'Premio (B)', 'Indirizzo', 'Zona']].concat(bookings.map((b) => [dmy(b.starts_at), hmOf(b.starts_at), (b.profiles || {}).full_name, (b.profiles || {}).phone, STATUS[b.status] || b.status, svcNames(b), prodList(b).join(', '), b.price_b, b.travel_fee_b == null ? 'da concordare' : b.travel_fee_b, b.discount_b || 0, (b.addresses || {}).street, (b.addresses || {}).city]));
    const punti = [['Data', 'Cliente', 'Punti', 'Motivazione']].concat(ledger.map((r) => [dmy(r.created_at), (r.profiles || {}).full_name, r.delta, r.reason]));
    const day = isoDay(new Date());
    download(`clienti-${day}.csv`, toCsv(clienti), 'text/csv');
    await new Promise((r) => setTimeout(r, 600));
    download(`prenotazioni-${day}.csv`, toCsv(pren), 'text/csv');
    await new Promise((r) => setTimeout(r, 600));
    download(`punti-${day}.csv`, toCsv(punti), 'text/csv');
    toast('File scaricati.');
  },

  async logout() {
    await sb.auth.signOut();
    Object.assign(S, { session: null, profile: null, form: {}, data: {}, modal: null, clientId: null, loading: false });
    render();
  },

  async tab(ds) {
    S.form.acc_on = false;
    S.tab = ds.tab; S.clientId = null; S.modal = null; S.bookFor = null;
    window.scrollTo(0, 0);
    render();
    if (ds.tab === 'gal') { await loadGallery(); render(); }
    if (ds.tab === 'book' && S.profile.role !== 'barber') { S.data.busy = await loadBusy(); S.data.products = await q(sb.from('products').select('*').eq('active', true).order('sort_order').order('name')); render(); }
    if (S.profile.role === 'barber' && (ds.tab === 'man' || ds.tab === 'req' || ds.tab === 'ag' || ds.tab === 'cli')) { await loadCatalog(); await loadBarber(); render(); }
    if (S.profile.role === 'barber' && ds.tab === 'st') {
      S.data.done = await fetchAll(() => sb.from('bookings').select('starts_at, price_b, travel_fee_b, client_id, profiles(full_name), booking_services(name, price_b), booking_products(qty, unit_price_b, products(name))').eq('status', 'completed').order('starts_at'));
      S.data.reviews = await loadReviews();
      render();
    }
  },

  toggleSvc(ds) {
    const cur = S.form.svcs || [];
    S.form.svcs = cur.includes(ds.v) ? cur.filter((x) => x !== ds.v) : [...cur, ds.v];
    render(); // l'orario resta scelto; si deseleziona da solo solo se non basta più per la durata
  },

  pick(ds) {
    S.form[ds.k] = ds.v;
    if (ds.k === 'zone') S.form.zoneManual = true;
    if (ds.k === 'service' || ds.k === 'day') S.form.time = null;
    render();
  },

  async calcZone() {
    const f = S.form;
    if (!(f.street || '').trim()) throw new Error("Scrivi prima l'indirizzo o usa la tua posizione.");
    f.zoneManual = false;
    await ensureZone();
    render();
    toast(f.km != null ? 'Distanza calcolata.' : "Non riesco a calcolarla dall'indirizzo: la verifichiamo insieme.");
  },

  async geo() {
    if (!navigator.geolocation) throw new Error('Posizione non disponibile: scegli la distanza a mano.');
    const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { enableHighAccuracy: true, timeout: 12000 }))
      .catch(() => { throw new Error('Non riesco a leggere la posizione: scegli la distanza a mano.'); });
    const { latitude: la, longitude: lo } = pos.coords;
    S.form.zoneManual = false;
    await applyPoint({ lat: la, lng: lo });
    let found = false;
    try {
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=it&lat=${la}&lon=${lo}`, { signal: ctl.signal, headers: { Accept: 'application/json' } });
      clearTimeout(tm);
      const ad = (await r.json()).address || {};
      const road = ad.road || ad.pedestrian || ad.footway || ad.path || ad.residential || '';
      const city = ad.city || ad.town || ad.village || ad.municipality || ad.hamlet || '';
      if (road) { S.form.street = [road, ad.house_number].filter(Boolean).join(' '); found = true; }
      if (city) { S.form.city = city; found = true; }
    } catch (e) { /* senza rete o servizio non raggiungibile: restano i campi a mano */ }
    S.form.geoKey = addrKey(S.form);
    render();
    toast(found ? 'Posizione trovata. Controlla via, civico e zona: puoi modificarli.' : 'Posizione trovata. Scrivi via e civico a mano.');
  },

  async submit() { await createBooking(S.session.user.id, 'pending'); },
  async submitFor() { await createBooking(S.bookFor, 'confirmed'); },

  async bookFor(ds) {
    S.data.busy = await loadBusy();
    S.bookFor = ds.id;
    Object.assign(S.form, { svcs: [], day: null, time: null, zone: null, street: '', city: '', notes: '', hotel: '', room: '', access: '', manual_dt: '', lat: null, lng: null, km: null, geoKey: null, zoneManual: false });
    if ((S.data.zoneOf || {})[ds.id]) Object.assign(S.form, { zone: S.data.zoneOf[ds.id], zoneManual: true });
    window.scrollTo(0, 0);
    render();
  },

  newBooking() { S.form.pick_client = ''; S.modal = { type: 'pickClient' }; render(); },

  async startBook() {
    if (!S.form.pick_client) throw new Error('Scegli un cliente.');
    S.modal = null;
    await actions.bookFor({ id: S.form.pick_client });
  },

  cancelBookFor() { S.bookFor = null; window.scrollTo(0, 0); render(); },

  newClient() {
    S.form.nc_name = ''; S.form.nc_phone = '';
    S.modal = { type: 'newClient' };
    render();
  },

  async saveClient() {
    const name = (S.form.nc_name || '').trim(), phone = (S.form.nc_phone || '').trim();
    if (!name) throw new Error('Scrivi il nome del cliente.');
    if (normPhone(phone).length < 8) throw new Error('Inserisci un numero di telefono valido.');
    try {
      const row = await q(sb.from('profiles').insert({ role: 'client', full_name: name, phone, registered: false }).select('id').single());
      await sb.from('client_private').upsert({ client_id: row.id, approved: true });
    } catch (e) {
      if (e.code === '23505') throw new Error('Esiste già un cliente con questo numero.');
      throw e;
    }
    S.modal = null;
    await loadBarber(); render();
    toast('Cliente aggiunto.');
  },

  cancel(ds) {
    const b = (S.data.bookings || []).find((x) => x.id === ds.id);
    S.form.cx_reason = '';
    S.modal = { type: 'cancelbk', id: ds.id, needReason: !!b && b.status === 'confirmed' };
    render();
  },

  async confirmCancel() {
    const m = S.modal, reason = (S.form.cx_reason || '').trim();
    if (m.needReason && reason.length < 3) throw new Error("Scrivi il motivo dell'annullamento.");
    await q(sb.rpc('cancel_booking', { p_booking: m.id, p_reason: reason || null }));
    S.modal = null;
    await loadClient(); render();
    toast('Appuntamento annullato.');
  },

  async redeem(ds) {
    if (!ask('Riscattare questo premio? I punti verranno scalati.')) return;
    await q(sb.rpc('redeem_reward', { p_reward: ds.id }));
    await loadClient(); render();
    toast('Premio riscattato! Mostralo al barbiere.');
  },

  // barbiere
  async setStatus(ds) {
    const labels = { rejected: 'Rifiutare la richiesta?', cancelled: "Annullare l'appuntamento?", not_completed: 'Segnare come non completato (il cliente non è venuto)?' };
    if (labels[ds.s] && !ask(labels[ds.s])) return;
    await q(sb.from('bookings').update({ status: ds.s }).eq('id', ds.id));
    await loadBarber(); render();
  },

  editBooking(ds) {
    const b = S.data.bookings.find((x) => x.id === ds.id);
    const d = new Date(b.starts_at);
    Object.assign(S.form, { e_dt: `${isoDay(d)}T${hhmm(d)}`, e_price: b.price_b, e_fee: b.travel_fee_b ?? '' });
    S.modal = { type: 'edit', id: ds.id };
    render();
  },

  async saveBooking() {
    const f = S.form;
    if (!f.e_dt) throw new Error('Scegli data e ora.');
    const price = parseInt(f.e_price, 10);
    if (Number.isNaN(price) || price < 0) throw new Error('Prezzo non valido.');
    const fee = f.e_fee === '' || f.e_fee == null ? null : parseInt(f.e_fee, 10);
    const old = S.data.bookings.find((x) => x.id === S.modal.id) || {};
    const newStart = new Date(f.e_dt), newNight = nightFee(newStart);
    const moved = new Date(old.starts_at).getTime() !== newStart.getTime();
    const finalPrice = moved && price === old.price_b ? Math.max(0, price - (old.night_fee_b || 0) + newNight) : price;
    await q(sb.from('bookings').update({ starts_at: newStart.toISOString(), price_b: finalPrice, night_fee_b: moved ? newNight : (old.night_fee_b || 0), travel_fee_b: fee }).eq('id', S.modal.id));
    S.modal = null;
    await loadBarber(); render();
    toast('Prenotazione aggiornata.');
  },

  closeModal() { S.modal = null; render(); },

  async rate(ds) {
    const n = Number(ds.s);
    const { error } = await sb.rpc('submit_review', { p_booking: ds.id, p_stars: n });
    if (error) throw new Error(error.message);
    await loadClient(); render();
    toast('Grazie per la recensione!');
  },

  openShare() { S.modal = { type: 'share' }; render(); },
  async installApp() {
    const ev = S.installEv; if (!ev) return;
    ev.prompt();
    try { await ev.userChoice; } catch (e) { /* ignora */ }
    S.installEv = null; render();
  },
  dismissGuide() { try { localStorage.setItem('lb_guide_off', '1'); } catch (e) { /* ignora */ } render(); },
  async translateAll(ds) {
    const all = !!(ds && ds.all === '1');
    if (all && !ask('Rigenerare tutte le traduzioni? Quelle che hai scritto a mano verranno sostituite.')) return;
    toast('Traduco i nomi…');
    let n = 0;
    const jobs = [['services', S.data.services], ['products', S.data.products], ['rewards', S.data.rewards], ['travel_zones', S.data.zones]];
    for (const [table, arr] of jobs) {
      for (const x of arr || []) {
        if (!x.name || (!all && x.name_en && x.name_es)) continue;
        const en = (all ? '' : x.name_en) || await autoTr(x.name, 'en'), es = (all ? '' : x.name_es) || await autoTr(x.name, 'es');
        if (!en && !es) continue;
        const { error } = await sb.from(table).update({ name_en: en || null, name_es: es || null }).eq('id', x.id);
        if (error) throw new Error('Esegui prima lo script 10_traduzioni_nomi.sql su Supabase.');
        n++;
      }
    }
    await loadCatalog(); render();
    toast(n ? 'Nomi tradotti: ' + n : 'Niente da tradurre.');
  },

  regMode() { S.form.login = !S.form.login; render(); },

  setLang(ds) {
    if (!['it', 'en', 'es'].includes(ds.v)) return;
    applyLang(ds.v);
    if (S.session && S.profile) { S.profile.lang = ds.v; sb.rpc('set_my_lang', { p_lang: ds.v }).then(() => {}, () => {}); }
    render();
  },

  async remindBooking(ds) {
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/push`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ type: 'remind_booking', booking_id: ds.id }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || 'Operazione non riuscita.');
    toast(j.sent ? 'Promemoria inviato.' : 'Il cliente non ha le notifiche attive.');
  },

  accOpen() { S.form.acc_on = true; window.scrollTo(0, 0); render(); },
  accBack() { S.form.acc_on = false; window.scrollTo(0, 0); render(); },
  galZoom(ds) { S.form.gal_zoom = ds.id; render(); },
  galClose() { S.form.gal_zoom = null; render(); },
  galEdit(ds) {
    const g = (S.data.gallery || []).find((x) => x.id === ds.id); if (!g) return;
    Object.assign(S.form, { g_id: g.id, g_cat: g.category, g_title: g.title || '', g_desc: g.description || '' });
    S.galFile = null; render(); window.scrollTo(0, 0);
  },
  galCancel() { Object.assign(S.form, { g_id: null, g_title: '', g_desc: '' }); S.galFile = null; render(); },
  async galSave() {
    const f = S.form;
    if (!f.g_id && !S.galFile) throw new Error('Scegli prima una foto.');
    const row = { category: f.g_cat || 'tagli', title: (f.g_title || '').trim(), description: (f.g_desc || '').trim() };
    let path = null;
    if (S.galFile) {
      path = `${crypto.randomUUID()}.jpg`;
      const up = await sb.storage.from('gallery').upload(path, S.galFile, { contentType: 'image/jpeg', cacheControl: '31536000' });
      if (up.error) throw new Error(/bucket|not found/i.test(up.error.message || '') ? 'Galleria non ancora attiva: esegui il file SQL 20 in Supabase.' : up.error.message);
    }
    const old = f.g_id ? (S.data.gallery || []).find((x) => x.id === f.g_id) : null;
    try {
      if (f.g_id) await q(sb.from('gallery_items').update(path ? { ...row, image_path: path } : row).eq('id', f.g_id));
      else await q(sb.from('gallery_items').insert({ ...row, image_path: path }));
    } catch (e) {
      if (path) await sb.storage.from('gallery').remove([path]).catch(() => {});
      throw e;
    }
    if (path && old) await sb.storage.from('gallery').remove([old.image_path]).catch(() => {});
    Object.assign(f, { g_id: null, g_title: '', g_desc: '' }); S.galFile = null;
    await loadGallery(); render(); toast('Galleria aggiornata.');
  },
  async galDel(ds) {
    const g = (S.data.gallery || []).find((x) => x.id === ds.id); if (!g) return;
    if (!ask('Eliminare questa foto dalla galleria?')) return;
    await q(sb.from('gallery_items').delete().eq('id', ds.id));
    await sb.storage.from('gallery').remove([g.image_path]).catch(() => {});
    await loadGallery(); render(); toast('Foto eliminata.');
  },

  async lateBooking(ds) {
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/barber`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ type: 'late', booking_id: ds.id, minutes: Number(ds.m) || 15 }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || 'Operazione non riuscita.');
    toast(j.sent ? 'Avviso di ritardo inviato.' : 'Il cliente non ha le notifiche attive.');
  },

  async sendNudge(ds) {
    const { data: { session } } = await sb.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/push`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ type: 'nudge_now', client_id: ds.id }) }).catch(() => { throw new Error('Connessione assente. Controlla internet e riprova.'); });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || 'Operazione non riuscita.');
    toast(j.sent ? 'Promemoria inviato.' : 'Il cliente non ha le notifiche attive.');
  },

  async toggleNudge() {
    const on = S.data.nudgeOn === false;
    const { error } = await sb.rpc('set_my_nudge', { p_on: on });
    if (error) throw new Error('Operazione non riuscita.');
    S.data.nudgeOn = on; render();
    toast(on ? 'Promemoria attivato.' : 'Promemoria disattivato.');
  },

  shareTab(ds) { S.modal = { ...S.modal, t: ds.v === '1' }; render(); },

  async shareApp() {
    const link = shareLink();
    if (navigator.share) { try { await navigator.share({ title: 'La Barberia', text: tx('Scarica l\'app La Barberia e ricevi 100 punti. Prenota il tuo taglio a domicilio:'), url: link }); } catch (e) { /* annullato */ } return; }
    await actions.copyLink();
  },
  async copyLink() {
    const link = shareLink();
    try { await navigator.clipboard.writeText(link); toast('Link copiato.'); }
    catch (e) { window.prompt(tx('Copia il link:'), link); }
  },
  async downloadQr() {
    const svg = qrSvg(shareLink(), 1200);
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1200;
      const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1200, 1200); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, 0, 0, 1200, 1200);
      const png = await new Promise((res) => cv.toBlob(res, 'image/png'));
      if (!png) throw new Error('png');
      const u2 = URL.createObjectURL(png);
      const a = document.createElement('a'); a.href = u2; a.download = 'la-barberia-qr.png'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u2), 4000);
    } catch (e) { download('la-barberia-qr.svg', svg, 'image/svg+xml'); }
    finally { URL.revokeObjectURL(url); }
    toast('QR scaricato.');
  },

  async openClient(ds) {
    S.form.visitsOpen = false;
    S.clientId = ds.id;
    const [ledger, notes, credit] = await Promise.all([
      q(sb.from('loyalty_ledger').select('*').eq('client_id', ds.id).order('created_at', { ascending: false }).limit(50)),
      q(sb.from('client_private').select('notes').eq('client_id', ds.id).maybeSingle()),
      sb.from('credit_ledger').select('*').eq('client_id', ds.id).order('created_at', { ascending: false }).limit(50).then((r) => (r.error ? [] : r.data || []))
    ]);
    S.data.cd = { ledger, credit };
    Object.assign(S.form, { notes: notes ? notes.notes || '' : '', pt_amt: '', pt_reason: '', cr_amt: '', cr_reason: '' });
    window.scrollTo(0, 0);
    render();
  },

  toggleVisits() { S.form.visitsOpen = !S.form.visitsOpen; render(); },

  closeClient() { S.form.visitsOpen = false; S.clientId = null; window.scrollTo(0, 0); render(); },

  credNone() { S.form.cred_use = ''; render(); },
  credAll() {
    const f = S.form, chosen = S.data.services.filter((x) => (f.svcs || []).includes(x.id));
    f.cred_use = String(bookTotals({ ...f, cred_use: '999999' }, chosen, S.data.zones.find((z) => z.id === f.zone)).use);
    render();
  },
  async credAdd() { await adjustCredit(1); },
  async credSub() { await adjustCredit(-1); },
  async ptAdd() { await adjustPoints(1); },
  async ptSub() { await adjustPoints(-1); },

  async setClientZone(ds) {
    const z = ds.z || null;
    const { error } = await sb.rpc('set_client_zone', { p_client: ds.id, p_zone: z });
    if (error) {
      if (error.code === 'PGRST202' || /could not find the function/i.test(error.message || '')) throw new Error('Funzione non ancora attiva: esegui il file SQL 18 in Supabase.');
      throw error;
    }
    S.data.zoneOf = { ...(S.data.zoneOf || {}) };
    if (z) S.data.zoneOf[ds.id] = z; else delete S.data.zoneOf[ds.id];
    render();
    toast(z ? 'Servizio a domicilio impostato.' : 'Ora si calcola dall\'indirizzo.');
  },

  async setTier(ds) {
    await q(sb.from('client_private').upsert({ client_id: ds.id, tier: +ds.t }));
    S.data.tiers = { ...(S.data.tiers || {}), [ds.id]: +ds.t };
    render();
    toast(TIER_NAMES[ds.t] + ' impostata.');
  },

  async saveNotes() {
    await q(sb.from('client_private').upsert({ client_id: S.clientId, notes: S.form.notes || '' }));
    S.data.cnotes = { ...(S.data.cnotes || {}) };
    if ((S.form.notes || '').trim()) S.data.cnotes[S.clientId] = S.form.notes.trim(); else delete S.data.cnotes[S.clientId];
    toast('Note salvate.');
  },

  async toggleDay(ds) {
    const w = S.data.workdays.find((x) => x.weekday === Number(ds.wd));
    await q(sb.from('working_days').update({ is_open: !w.is_open }).eq('weekday', w.weekday));
    await loadCatalog(); render();
  },

  async delBooking(ds) {
    if (!ask('Eliminare questo appuntamento dal registro? Non si può annullare.')) return;
    await q(sb.from('bookings').delete().eq('id', ds.id));
    await loadBarber(); render();
    toast('Eliminato dal registro.');
  },

  async toggleDayOff(ds) {
    const off = S.data.daysoff.some((x) => x.day === ds.day);
    if (off) await q(sb.from('days_off').delete().eq('day', ds.day));
    else await q(sb.from('days_off').upsert({ day: ds.day, reason: null }));
    await loadCatalog(); render();
    toast(off ? 'Giornata sbloccata.' : 'Giornata bloccata.');
  },

  async toggleBlock(ds) {
    const day = ds.day, t = ds.t;
    const m = (x) => { const [h, mi] = x.split(':'); return +h * 60 + +mi; };
    const hit = (S.data.blocked || []).filter((x) => x.day === day && m(x.start_time) < m(t) + 60 && m(x.end_time) > m(t));
    if (hit.length) {
      for (const x of hit) await q(sb.from('blocked_slots').delete().eq('id', x.id));
    } else {
      const e = m(t) + 60;
      await q(sb.from('blocked_slots').insert({ day, start_time: t, end_time: e >= 1440 ? '24:00' : `${pad(Math.floor(e / 60))}:${pad(e % 60)}` }));
    }
    await loadCatalog(); render();
  },

  prodQty(ds) {
    const f = S.form; f.prods = f.prods || {};
    const pr = (S.data.products || []).find((x) => x.id === ds.id);
    f.prods[ds.id] = Math.max(0, Math.min(pr ? pr.stock || 0 : 0, (f.prods[ds.id] || 0) + +ds.d));
    render();
  },

  editData() { S.form.editData = true; render(); },

  async delBlock(ds) {
    await q(sb.from('blocked_slots').delete().eq('id', ds.id));
    await loadCatalog(); render();
  },

  reqTab(ds) { S.reqTab = ds.v; render(); },

  async deleteClient() {
    const c = S.data.clients.find((x) => x.id === S.clientId);
    if (!c) return;
    if (!ask(`Eliminare ${c.full_name || 'questo cliente'}? Verranno cancellati prenotazioni, punti e note. Potrà ricreare un profilo da zero.`)) return;
    await removeClient(c.id);
    S.clientId = null; S.data.cd = null;
    await loadBarber(); render();
    toast('Cliente eliminato.');
  },

  async saveHours() {
    const o = S.form.h_open, bs = S.form.h_bs || '', be = S.form.h_be || '', bs2 = S.form.h_bs2 || '', be2 = S.form.h_be2 || '';
    const c = S.form.h_close === '00:00' ? '24:00' : S.form.h_close;
    if (!o || !c || o === c) throw new Error("L'apertura deve essere prima della chiusura.");
    const over = c !== '24:00' && c < o;
    if ((bs && !be) || (!bs && be)) throw new Error('Compila inizio e fine pausa, oppure lasciali vuoti.');
    if ((bs2 && !be2) || (!bs2 && be2)) throw new Error('Compila inizio e fine della seconda pausa, oppure lasciali vuoti.');
    if (bs && (bs >= be || bs <= o || (!over && be >= c))) throw new Error('La pausa 1 deve stare dentro gli orari di lavoro.');
    if (bs2 && (bs2 >= be2 || bs2 <= o || (!over && be2 >= c))) throw new Error('La pausa 2 deve stare dentro gli orari di lavoro.');
    if (bs && bs2 && bs2 < be && be2 > bs) throw new Error('Le due pause non possono sovrapporsi.');
    await q(sb.from('working_days').update({ open_time: o, close_time: c, break_start: bs || null, break_end: be || null, break2_start: bs2 || null, break2_end: be2 || null }).gte('weekday', 1));
    await loadCatalog(); render();
    toast('Orari salvati.');
  },

  async addOff() {
    if (!S.form.off_day) throw new Error('Scegli la data.');
    await q(sb.from('days_off').upsert({ day: S.form.off_day, reason: (S.form.off_reason || '').trim() || null }));
    S.form.off_day = ''; S.form.off_reason = '';
    await loadCatalog(); render();
  },

  async delOff(ds) {
    await q(sb.from('days_off').delete().eq('day', ds.day));
    await loadCatalog(); render();
  },

  async saveZones() {
    for (const z of S.data.zones) {
      const v = S.form['z_' + z.id];
      if (v === undefined) continue;
      const blank = v === '' || v == null;
      await q(sb.from('travel_zones').update({ fee_b: blank ? null : parseInt(v, 10), needs_quote: blank }).eq('id', z.id));
    }
    await loadCatalog(); render();
    toast('Trasferta salvata.');
  },

  newItem(ds) {
    KINDS[ds.kind].fields.forEach(([k]) => { S.form['m_' + k] = ''; });
    S.form.m_name_en = ''; S.form.m_name_es = '';
    S.form.m_p2 = ''; S.form.m_p3 = ''; S.form.m_p4 = ''; S.form.m_d2 = ''; S.form.m_d3 = ''; S.form.m_d4 = ''; S.form.m_service_id = '';
    S.modal = { type: 'item', kind: ds.kind, id: null };
    render();
  },

  editItem(ds) {
    const it = listOf(ds.kind).find((x) => x.id === ds.id);
    KINDS[ds.kind].fields.forEach(([k]) => { S.form['m_' + k] = it[k]; });
    S.form.m_service_id = it.service_id || '';
    S.form.m_name_en = it.name_en || ''; S.form.m_name_es = it.name_es || '';
    for (const t of [2, 3, 4]) S.form['m_d' + t] = ((S.data.tierDiscounts || []).find((p) => p.reward_id === it.id && p.tier === t) || {}).discount_b ?? '';
    for (const t of [2, 3, 4]) S.form['m_p' + t] = ((S.data.tierPrices || []).find((p) => p.service_id === it.id && p.tier === t) || {}).price_b ?? '';
    S.modal = { type: 'item', kind: ds.kind, id: ds.id };
    render();
  },

  async saveItem() {
    const { kind, id } = S.modal, k = KINDS[kind], payload = {};
    for (const [key, label, type] of k.fields) {
      const v = S.form['m_' + key];
      if (type === 'number') {
        const n = parseInt(v, 10);
        if (Number.isNaN(n) || n < 0 || (key === 'duration_min' || key === 'cost_points') && n < 1) throw new Error(`Controlla il campo "${label}".`);
        payload[key] = n;
      } else {
        if (!String(v || '').trim()) throw new Error(`Compila il campo "${label}".`);
        payload[key] = String(v).trim();
      }
    }
    if (kind === 'rew') payload.service_id = S.form.m_service_id || null;
    const trF = { name_en: String(S.form.m_name_en || '').trim(), name_es: String(S.form.m_name_es || '').trim() };
    if (!trF.name_en) trF.name_en = await autoTr(payload.name, 'en');
    if (!trF.name_es) trF.name_es = await autoTr(payload.name, 'es');
    const withTr = { ...payload, name_en: trF.name_en || null, name_es: trF.name_es || null };
    let sid = id;
    const save = async (pl) => {
      if (id) await q(sb.from(k.table).update(pl).eq('id', id));
      else {
        const ins = { ...pl };
        if (kind !== 'rew') ins.sort_order = listOf(kind).length + 1;
        const row = await q(sb.from(k.table).insert(ins).select('id').single());
        sid = row.id;
      }
    };
    try { await save(withTr); } catch (err) { if (/name_en|name_es|column/i.test(String((err && err.message) || err))) await save(payload); else throw err; }
    if (kind === 'rew') {
      for (const t of [2, 3, 4]) {
        const raw = String(S.form['m_d' + t] ?? '').trim();
        if (raw === '') await q(sb.from('reward_discounts').delete().eq('reward_id', sid).eq('tier', t));
        else {
          const n = parseInt(raw, 10);
          if (Number.isNaN(n) || n < 0) throw new Error(`Controlla lo sconto della ${TIER_NAMES[t].toLowerCase()}.`);
          await q(sb.from('reward_discounts').upsert({ reward_id: sid, tier: t, discount_b: n }));
        }
      }
      S.data.tierDiscounts = await loadTierDiscounts();
    }
    if (kind === 'svc') {
      for (const t of [2, 3, 4]) {
        const raw = String(S.form['m_p' + t] ?? '').trim();
        if (raw === '') await q(sb.from('service_prices').delete().eq('service_id', sid).eq('tier', t));
        else {
          const n = parseInt(raw, 10);
          if (Number.isNaN(n) || n < 0) throw new Error(`Controlla il prezzo della ${TIER_NAMES[t].toLowerCase()}.`);
          await q(sb.from('service_prices').upsert({ service_id: sid, tier: t, price_b: n }));
        }
      }
      S.data.tierPrices = await loadTierPrices();
    }
    S.modal = null;
    await loadCatalog(); render();
  },

  async delItem(ds) {
    if (!ask('Eliminare? Le prenotazioni già fatte restano nello storico.')) return;
    await q(sb.from(KINDS[ds.kind].table).update({ active: false }).eq('id', ds.id));
    await loadCatalog(); render();
  }
};


// ---------- DISTANZA DA FOCENE: CALCOLO AUTOMATICO ----------
const zoneForKm = (km) => S.data.zones.find((x) => km >= Number(x.min_km) && (x.max_km == null || km < Number(x.max_km)));
const quoteZone = () => S.data.zones.find((x) => x.needs_quote) || S.data.zones[S.data.zones.length - 1];
const addrKey = (f) => `${(f.street || '').trim().toLowerCase()}|${(f.city || '').trim().toLowerCase()}`;
// chilometri effettivi su strada (servizio di percorsi OpenStreetMap/OSRM)
async function drivingKm(la, lo) {
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 9000);
    const o = FALLBACK_ORIGIN;
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${o.lng},${o.lat};${lo},${la}?overview=false&alternatives=false`, { signal: ctl.signal });
    clearTimeout(tm);
    const j = await r.json();
    const m = j && j.routes && j.routes[0] && j.routes[0].distance;
    if (isFinite(m) && m >= 0) return m / 1000;
  } catch (e) { /* senza rete o servizio non raggiungibile */ }
  return null;
}
// dato un punto, calcola km su strada e fascia (se il percorso non si calcola, resta "da concordare")
const fixedZone = () => (!S.bookFor && S.data.myZone && (S.data.zones || []).some((z) => z.id === S.data.myZone) ? S.data.myZone : null);
async function applyPoint(pt) {
  const f = S.form;
  const km = pt ? await drivingKm(pt.lat, pt.lng) : null;
  Object.assign(f, { lat: pt ? pt.lat : null, lng: pt ? pt.lng : null, km });
  f.zone = fixedZone() || ((km != null ? zoneForKm(km) : null) || quoteZone() || {}).id || null;
}
async function geocodeAddress(street, city) {
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 8000);
    const qs = encodeURIComponent([street, city].filter(Boolean).join(', '));
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=it&accept-language=it&q=${qs}`, { signal: ctl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(tm);
    const j = await r.json();
    if (j && j[0] && isFinite(+j[0].lat) && isFinite(+j[0].lon)) return { lat: +j[0].lat, lng: +j[0].lon };
  } catch (e) { /* senza rete: resta la verifica a mano */ }
  return null;
}
// calcola km e fascia dall'indirizzo scritto (se non li ha già dalla posizione)
async function ensureZone() {
  const f = S.form;
  const fz = fixedZone();
  if (fz) { f.zone = fz; return; }
  if (!(f.street || '').trim() || !S.data.zones || !S.data.zones.length) return;
  const key = addrKey(f);
  if (f.geoKey === key && f.zone) return;
  if (S.bookFor && f.zoneManual && f.zone) return; // il barbiere l'ha scelta lui
  f.zoneBusy = true; updateZoneInfo();
  const pt = f.lat != null && f.geoKey === key ? { lat: f.lat, lng: f.lng } : await geocodeAddress((f.street || '').trim(), (f.city || '').trim());
  if (key !== addrKey(f)) { f.zoneBusy = false; return; } // nel frattempo l'indirizzo è cambiato
  f.geoKey = key;
  f.zoneBusy = true; updateZoneInfo();
  await applyPoint(pt);
  f.zoneBusy = false;
  updateZoneInfo();
}
function zoneInfoTxt() {
  const f = S.form, zone = S.data.zones.find((z) => z.id === f.zone);
  if (f.zoneBusy) return 'Calcolo la distanza…';
  if (!(f.street || '').trim()) return "Scrivi l'indirizzo o usa la tua posizione, poi calcola la distanza.";
  if (zone && f.km != null) return `Distanza su strada: ${f.km.toFixed(1)} km · Trasferta: ${feeTxt(zone)}`;
  if (zone) return `Non riesco a calcolare la distanza dall'indirizzo: la verifichiamo insieme. Trasferta: ${feeTxt(zone)}`;
  return 'Premi “Calcola la distanza” per vedere la trasferta.';
}
function updateZoneInfo() {
  const el = document.getElementById('zoneinfo');
  if (el) { el.innerHTML = zoneInfoTxt(); translateDom(el.parentNode); }
}

async function createBooking(clientId, status) {
  const f = S.form, byBarber = status === 'confirmed';
  const chosen = S.data.services.filter((x) => (f.svcs || []).includes(x.id));
  const svc = chosen.length ? { duration_min: chosen.reduce((a, x) => a + x.duration_min, 0), price_b: chosen.reduce((a, x) => a + svcPrice(x), 0) } : null;
  await ensureZone();
  const zone = S.data.zones.find((z) => z.id === f.zone);
  const name = [(f.first || '').trim(), (f.last || '').trim()].filter(Boolean).join(' '), street = (f.street || '').trim();
  const manual = byBarber && f.manual_dt ? new Date(f.manual_dt) : null;
  if (!svc) throw new Error('Scegli almeno un servizio.');
  if (!manual && (!f.day || !f.time)) throw new Error('Scegli giorno e orario.');
  if (!byBarber && f.day > isoDay(new Date(Date.now() + MAX_DAYS_AHEAD * 864e5))) throw new Error(`Puoi prenotare al massimo ${MAX_DAYS_AHEAD} giorni da oggi.`);
  if (!street) throw new Error("Inserisci l'indirizzo.");
  if (!zone) throw new Error('Non riesco a calcolare la distanza: controlla l\'indirizzo.');
  if (!byBarber && !(f.first || '').trim()) throw new Error('Inserisci il tuo nome.');
  if (!byBarber && !(f.last || '').trim()) throw new Error('Inserisci il tuo cognome.');
  const rw = !byBarber && f.reward ? (S.data.rewards || []).find((r) => r.id === f.reward) : null;
  const creditUse = byBarber ? 0 : bookTotals(f, chosen, zone).use;
  if (rw && rw.service_id && !chosen.some((x) => x.id === rw.service_id)) throw new Error('Per usare il premio scegli anche il servizio collegato.');
  if (rw) svc.price_b = Math.max(0, svc.price_b - rewardDiscount(rw));
  const prodRows = (S.data.products || []).filter((p) => (p.stock || 0) > 0 && ((f.prods || {})[p.id] || 0) > 0).map((p) => ({ product_id: p.id, qty: f.prods[p.id], unit_price_b: p.price_b }));
  svc.price_b += prodRows.reduce((a, r) => a + r.qty * r.unit_price_b, 0);
  const start = manual || atTime(f.day, f.time);
  if (Number.isNaN(start.getTime())) throw new Error('Data o ora non valide.');
  const night = nightFee(start);
  svc.price_b += night;
  S.data.busy = await loadBusy();
  if (!manual && slotList(f.day, svc).find((x) => x.time === f.time)?.taken) { f.time = null; render(); throw new Error("Quell'orario è appena stato occupato. Scegline un altro."); }
  if (!byBarber && name !== S.profile.full_name) { await q(sb.from('profiles').update({ full_name: name }).eq('id', clientId)); S.profile.full_name = name; }
  if (!byBarber) {
    const params = { p_services: chosen.map((x) => x.id), p_products: prodRows.map((r) => ({ id: r.product_id, qty: r.qty })), p_starts: start.toISOString(), p_zone: zone.id, p_street: street, p_city: (f.city || '').trim() || null, p_notes: composeNotes(f) || null, p_lat: f.lat ?? null, p_lng: f.lng ?? null, p_km: f.km ?? null, p_reward: rw ? rw.id : null, ...(creditUse > 0 ? { p_credit: creditUse } : {}) };
    const { error } = await sb.rpc('create_booking', params);
    if (!error) {
      f.prods = {};
      Object.assign(f, { svcs: [], time: null, editData: false, reward: '', cred_use: '' });
      window.scrollTo(0, 0);
      S.tab = 'mine'; await loadClient(); render(); toast('Richiesta inviata! Il barbiere la confermerà a breve.');
      return;
    }
    if (creditUse > 0 || !(error.code === 'PGRST202' || /could not find the function/i.test(error.message || ''))) throw error;
  }
  const addr = await q(sb.from('addresses').insert({ client_id: clientId, street, city: (f.city || '').trim() || null, notes: composeNotes(f) || null, lat: f.lat ?? null, lng: f.lng ?? null, distance_km: f.km ?? null, zone_id: zone.id }).select().single());
  const bk = await q(sb.from('bookings').insert({ client_id: clientId, service_id: chosen[0].id, address_id: addr.id, starts_at: start.toISOString(), duration_min: 60, travel_min: 0, price_b: svc.price_b, night_fee_b: night, travel_fee_b: zone.needs_quote ? null : zone.fee_b, status, client_notes: !byBarber && rw ? `Premio con punti: ${rw.name}` : null }).select('id').single());
  await q(sb.from('booking_services').insert(chosen.map((x) => ({ booking_id: bk.id, service_id: x.id, name: x.name, duration_min: x.duration_min, price_b: svcPrice(x) }))));
  if (prodRows.length) await q(sb.from('booking_products').insert(prodRows.map((r) => ({ booking_id: bk.id, ...r }))));
  if (rw) {
    try { await q(sb.rpc('redeem_reward_for_booking', { p_reward: rw.id, p_booking: bk.id })); }
    catch (err) { await sb.from('bookings').update({ status: 'cancelled' }).eq('id', bk.id); await loadClient(); render(); throw new Error('Non è stato possibile usare i punti: ' + errMsg(err)); }
  }
  f.prods = {};
  if (byBarber) Object.assign(f, { svcs: [], time: null, street: '', city: '', notes: '', hotel: '', room: '', access: '', lat: null, lng: null, km: null, zone: null, manual_dt: '', geoKey: null, zoneManual: false });
  else Object.assign(f, { svcs: [], time: null, editData: false, reward: '', cred_use: '' });
  window.scrollTo(0, 0);
  if (byBarber) { S.bookFor = null; S.tab = 'req'; await loadBarber(); render(); toast('Appuntamento creato e confermato.'); }
  else { S.tab = 'mine'; await loadClient(); render(); toast('Richiesta inviata! Il barbiere la confermerà a breve.'); }
}

async function adjustCredit(sign) {
  const n = Math.abs(parseInt(S.form.cr_amt, 10) || 0);
  if (!n) throw new Error('Scrivi quanti B.');
  const id = S.clientId;
  const why = (S.form.cr_reason || '').trim();
  const { data, error } = await sb.rpc('adjust_credit', { p_client: id, p_delta: sign * n, p_reason: why || null });
  if (error) {
    if (error.code === 'PGRST202' || /could not find the function/i.test(error.message || '')) throw new Error('Funzione crediti non ancora attiva: esegui il file SQL 17 in Supabase.');
    throw error;
  }
  const credit = await sb.from('credit_ledger').select('*').eq('client_id', id).order('created_at', { ascending: false }).limit(50).then((r) => (r.error ? [] : r.data || []));
  S.data.cd = { ...(S.data.cd || {}), credit };
  S.data.cred = { ...(S.data.cred || {}), [id]: typeof data === 'number' ? data : ((S.data.cred || {})[id] || 0) + sign * n };
  Object.assign(S.form, { cr_amt: '', cr_reason: '' });
  render();
  toast(sign > 0 ? 'Credito aggiunto.' : 'Credito tolto.');
}

async function adjustPoints(sign) {
  const n = Math.abs(parseInt(S.form.pt_amt, 10) || 0);
  if (!n) throw new Error('Scrivi quanti punti.');
  const id = S.clientId;
  await q(sb.from('loyalty_ledger').insert({ client_id: id, delta: sign * n, reason: (S.form.pt_reason || '').trim() || 'Senza motivazione' }));
  const [ledger, pts] = await Promise.all([
    q(sb.from('loyalty_ledger').select('*').eq('client_id', id).order('created_at', { ascending: false }).limit(50)),
    q(sb.from('client_points').select('*').eq('client_id', id).maybeSingle())
  ]);
  S.data.cd = { ...(S.data.cd || {}), ledger };
  S.data.pts[id] = pts ? pts.points : 0;
  Object.assign(S.form, { pt_amt: '', pt_reason: '' });
  render();
}

// ---------- EVENTI ----------
root.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || !actions[el.dataset.act]) return;
  run(() => actions[el.dataset.act](el.dataset, el));
});

const bind = (e) => {
  const k = e.target.dataset && e.target.dataset.bind;
  if (k) S.form[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
};
root.addEventListener('input', bind);
root.addEventListener('input', (e) => {
  if (e.target && e.target.dataset && e.target.dataset.bind === 'cred_use') {
    const f = S.form, box = document.getElementById('tot_box');
    if (!box) return;
    const chosen = S.data.services.filter((x) => (f.svcs || []).includes(x.id));
    const zone = S.data.zones.find((z) => z.id === f.zone);
    box.innerHTML = totalsBox(bookTotals(f, chosen, zone), zone);
    translateDom(box);
  }
});
root.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'cl_q') {
    S.clientQ = e.target.value;
    const box = document.getElementById('cl_list');
    if (box) box.innerHTML = clientRows();
    const cnt = document.getElementById('cl_count');
    if (cnt) cnt.textContent = clientCountTxt();
  }
});
root.addEventListener('change', (e) => {
  if (e.target && e.target.dataset && e.target.dataset.file === 'gal') {
    const file = e.target.files && e.target.files[0];
    if (file) run(async () => { S.galFile = await resizePhoto(file); render(); });
    return;
  }
  bind(e);
  const k = e.target.dataset && e.target.dataset.bind;
  if (k === 'street' || k === 'city') {
    S.form.zoneManual = false;
    ensureZone().then(() => { const ae = document.activeElement; if (!ae || !/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) render(); }).catch(() => {});
  }
});

root.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'f_pw') run(() => actions.auth());
});

// ---------- AVVIO ----------
render();
bootstrap().catch((err) => {
  console.error(err);
  S.loading = false; S.session = null; S.profile = null;
  render();
  toast(errMsg(err));
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
