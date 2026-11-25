// Story mode: the Accademia Aurora training course. Chapters of lessons (missions from the
// catalogue, by id) in teaching order, each with the instructor's words, the theory behind
// it ([term, explanation]), one step-by-step instruction per mission objective and the
// skills it adds. A lesson unlocks when every lesson before it is completed.
import { MISSIONS } from './missions.js';

export const INSTRUCTOR = 'Comandante Rinaldi';

export const CHAPTERS = [
  {
    id: 'colibri',
    title: 'Primo giorno sulla Aurora',
    intro: 'Ti do il benvenuto all’Accademia Aurora. Prima di pilotare una capsula, un lander o una nave per Marte devi imparare a muoverti dove non c’è né alto né basso, né attrito. Si comincia dal Colibrì, il veicolo più piccolo e indulgente della stazione.',
    lessons: [
      {
        id: 'basics-attitude',
        story: 'Ti ho parcheggiato a sessanta metri dalla stazione, con le spalle rivolte a lei. Primo compito: girati. Vedrai che nello spazio niente si ferma da solo.',
        theory: [
          ['I tre assi di rotazione', 'Il beccheggio alza e abbassa il muso (tasti W e S), l’imbardata lo sposta a sinistra e a destra (A e D), il rollio fa girare il veicolo attorno al muso, come una vite (Q ed E). Ruotare cambia solo dove guardi, non dove vai.'],
          ['Niente attrito', 'Sulla Terra l’aria e il terreno fermano ogni movimento. Nello spazio no: una rotazione iniziata continua per sempre, alla stessa velocità, finché un impulso opposto non la annulla.'],
          ['Il SAS', 'Il sistema di stabilizzazione usa giroscopi e propulsori per fermare le rotazioni e tenere fermo l’assetto. Con i tasti da 1 a 0 sceglie anche una direzione da puntare da solo: il tasto 8 punta il bersaglio, cioè la stazione.'],
          ['La sfera di assetto', 'Lo strumento rotondo al centro degli strumenti. Il centro della sfera è la direzione del muso; i simboli colorati sono le direzioni importanti. Quello magenta è il bersaglio.'],
        ],
        steps: [
          'La stazione è alle tue spalle. Tieni premuto A oppure D per un istante: il muso inizia a girare e continua anche quando lasci il tasto. Quando la stazione entra nella vista, frena con un colpo del tasto opposto. Puoi aiutarti con W e S per alzare o abbassare il muso.',
          'Premi T per accendere il SAS: frena da solo ogni rotazione rimasta e poi tiene il muso immobile. Aspetta che la rotazione, scritta sotto gli obiettivi, scenda quasi a zero.',
          'Tieni premuto Q oppure E: il Colibrì gira attorno al proprio muso. La stazione resta davanti, ma il panorama ruota. Basta un quarto di giro, 90°; quando lasci il tasto il SAS ferma il rollio.',
          'Premi 8: il SAS passa al modo bersaglio e gira il veicolo verso la stazione al posto tuo. Non toccare niente per 5 secondi e guarda il simbolo magenta del bersaglio restare al centro della sfera di assetto.',
        ],
        learn: ['Beccheggio, imbardata e rollio', 'Il SAS ferma la rotazione e tiene l’assetto', 'Il SAS punta un bersaglio da solo'],
      },
      {
        id: 'basics-inertia',
        story: 'Ruotare non basta: per spostarti servono i propulsori RCS. Ricorda la prima legge di Newton, è l’unica cosa che ti salverà la vita quassù.',
        theory: [
          ['La prima legge di Newton', 'Un corpo in movimento continua a muoversi in linea retta alla stessa velocità finché una forza non lo cambia. Nello spazio non c’è niente che ti freni: se spingi per un secondo, ti muovi per sempre.'],
          ['Traslazione con gli RCS', 'Gli RCS sono piccoli propulsori sparsi sullo scafo. Oltre a ruotare il veicolo possono spostarlo senza cambiarne l’assetto: H in avanti, N indietro, J e L a sinistra e a destra, I e K su e giù.'],
          ['Velocità relativa', 'Vicino alla stazione conta la velocità rispetto a lei, non rispetto alla Terra. Tu e la stazione girate attorno alla Terra a 7,7 km/s, ma tra voi due la differenza è di pochi centimetri al secondo.'],
          ['Annullare la velocità', 'Tenendo premuto F il computer accende gli RCS nella direzione giusta per portare a zero la velocità relativa al bersaglio. È comodo, ma consuma propellente come se lo facessi tu.'],
        ],
        steps: [
          'Dai qualche colpo breve di H: ogni pressione aggiunge un po’ di velocità verso la porta. Sotto gli obiettivi leggi la velocità di avvicinamento: smetti quando arriva a circa 1 m/s. Se esageri, un colpo di N toglie velocità.',
          'Ora lascia tutti i comandi e osserva: la distanza cala e la velocità resta la stessa, anche con i propulsori spenti. È l’inerzia. Aspetta così fino a 60 metri dalla porta.',
          'Premi N a colpi brevi: i propulsori spingono all’indietro e la velocità di avvicinamento scende. Portala sotto 0,05 m/s prima dei 20 metri. Se esageri e inizi ad allontanarti, un colpo di H rimedia.',
          'Premi J oppure L per scivolare di lato rispetto alla porta. Quando lo scostamento supera 5 metri, tieni premuto F: il computer dà da solo gli impulsi opposti e ti ferma.',
        ],
        learn: ['Traslazione con gli RCS', 'L’inerzia: la velocità resta finché non la annulli', 'Annullare la velocità relativa (F)'],
      },
      {
        id: 'rcs-intro',
        story: 'Hai capito la teoria. Ora la precisione: tre anelli attorno alla porta di prua, e l’assistenza al volo che ti mostro per la prima volta.',
        theory: [
          ['Piccoli impulsi', 'Con gli RCS si pilota a colpi brevi: un impulso, poi si osserva dove porta. Un colpo lungo dà troppa velocità, e ne serve uno altrettanto lungo per annullarla.'],
          ['Ruotare per vedere', 'Puoi ruotare il veicolo senza cambiare traiettoria: prima guarda l’anello, poi spostati. Le traslazioni sono sempre relative al muso: H porta verso dove guardi.'],
          ['Assistenza al volo', 'Sul Colibrì il tasto Y inserisce un autopilota di velocità: gli RCS annullano da soli le derive e il veicolo mantiene la velocità che hai scelto. A manetta zero resta immobile rispetto al bersaglio.'],
        ],
        steps: [
          'Il primo anello è segnato sulla visuale. Ruota con W/S e A/D finché lo vedi davanti, poi avvicinati con brevi colpi di H e centralo con I/K e J/L. Restare sotto 0,5 m/s rende tutto più facile.',
          'Prima di cercare il secondo anello tieni premuto F per fermarti. Poi giralo davanti a te e di nuovo piccoli colpi verso il centro.',
          'Ultimo anello, con lo stesso metodo: fermati con F, punta, avvicinati piano. Se arrivi storto non insistere: fermati e riparti.',
          'Tieni premuto F finché la velocità relativa, sotto gli obiettivi, scende sotto 0,05 m/s. In alternativa premi Y: l’assistenza al volo ti tiene fermo.',
        ],
        learn: ['Manovre di precisione a piccoli impulsi', 'Assistenza al volo del Colibrì (Y)'],
      },
      {
        id: 'debris',
        story: 'Esame finale del Colibrì: il campo di detriti Kessler-7. Qui i frammenti non perdonano chi spinge troppo.',
        theory: [
          ['Detriti orbitali', 'Un satellite che esplode si sparpaglia in migliaia di frammenti sulla stessa orbita. Rispetto alla Terra viaggiano a 7,5 km/s, ma rispetto a te si muovono piano: è la velocità relativa a decidere se un urto è innocuo o fatale.'],
          ['La sindrome di Kessler', 'Ogni collisione crea altri frammenti, che causano altre collisioni. L’effetto a catena può rendere inutilizzabile un’intera fascia di orbite: per questo i detriti si tengono d’occhio uno per uno.'],
          ['Manetta e assistenza al volo', 'Con l’assistenza al volo attiva la manetta non accende un motore: sceglie la velocità in avanti, fino a 8 m/s. Il tasto = la aumenta, il tasto - la riduce, X la riporta a zero; gli RCS fanno il resto.'],
          ['Gestire il propellente', 'Ogni frenata costa quanto l’accelerazione che annulla. Sulle lunghe distanze conviene una velocità moderata e costante, invece di accelerare e frenare di continuo.'],
        ],
        steps: [
          'L’assistenza al volo è già attiva. Ruota con W/S e A/D per mettere il primo anello davanti al muso, poi alza la manetta con = fino a 3 o 4 m/s. Correggi la mira con J/L e I/K: gli RCS mantengono la velocità scelta.',
          'Passato il primo anello, punta il secondo. Se un frammento si avvicina troppo riduci la manetta con - e aggiralo spostandoti di lato.',
          'Terzo anello: guarda dove si trova prima di accelerare. Puntare con calma costa meno propellente che correggere in corsa.',
          'Quarto e ultimo anello, a meno di 100 metri dal relitto. Comincia già a rallentare con il tasto -: subito dopo dovrai fermarti.',
          'Il relitto al centro è il bersaglio. Avvicinati piano ed entro 30 metri porta la manetta a zero con X, oppure tieni premuto F, finché la velocità relativa scende sotto 0,2 m/s.',
        ],
        learn: ['Navigare tra ostacoli in movimento', 'Gestire velocità e propellente su lunghe distanze'],
      },
    ],
  },
  {
    id: 'rondine',
    title: 'Pilota della Rondine',
    intro: 'Il Colibrì è un giocattolo. La Rondine pesa dieci tonnellate, porta l’equipaggio e ha un motore vero. Le stesse regole, ma ogni errore costa di più.',
    lessons: [
      {
        id: 'stabilize',
        story: 'Guasto simulato: la capsula gira su tre assi. Succede, ed è il momento in cui si vede chi ha studiato.',
        theory: [
          ['Giroscopi di reazione', 'Ruote pesanti che girano dentro la capsula: accelerandole o frenandole il veicolo ruota nel verso opposto, senza consumare propellente. Il SAS le usa insieme agli RCS.'],
          ['I modi del SAS', 'STAB (tasto 1) ferma la rotazione e tiene l’assetto. PRO (2) punta nella direzione del moto, RETRO (3) contro il moto, TGT (8) verso il bersaglio. Il SAS deve essere acceso con T.'],
          ['Prograde', 'La direzione in cui ti stai muovendo. Sulla sfera di assetto è il simbolo giallo: un cerchio con tre trattini. Il retrograde, opposto, è il cerchio giallo con la croce.'],
          ['Leggere la sfera di assetto', 'La metà blu è il cielo, la metà marrone il suolo; la linea che le separa è l’orizzonte locale. Quando un simbolo è al centro della sfera, il muso punta esattamente lì.'],
        ],
        steps: [
          'Premi T per accendere il SAS: parte in modo STAB e frena la rotazione su tutti e tre gli assi. Ci vuole qualche secondo, non toccare altro. Sotto gli obiettivi la rotazione deve scendere sotto 0,5 gradi al secondo.',
          'Premi 2: il SAS gira la capsula verso il prograde, il simbolo giallo con tre trattini. Aspetta che arrivi al centro della sfera e resti lì per 5 secondi.',
          'Premi 8: ora il SAS punta la stazione, il simbolo magenta. Anche qui attendi 5 secondi, con il simbolo al centro.',
        ],
        learn: ['Fermare una rotazione su tre assi', 'Le modalità del SAS: prograde e bersaglio', 'Leggere la sfera di assetto'],
      },
      {
        id: 'dock-basic',
        story: 'L’attracco è il pane quotidiano di chi lavora in orbita. Lento è veloce: nessuno ti darà fretta.',
        theory: [
          ['Lento è veloce', 'Un attracco riuscito al primo tentativo a 0,1 m/s è più rapido di tre tentativi falliti a 1 m/s. A dieci tonnellate, anche mezzo metro al secondo è un urto serio.'],
          ['Il riquadro di attracco', 'A destra dello schermo: la croce indica di quanto sei fuori dall’asse della porta, il triangolo l’errore di assetto. Se entrambi sono al centro, sei allineato.'],
          ['Allineamento alla porta', 'Con Maiusc più 8 il SAS orienta la capsula parallela all’asse della porta: a te resta solo da traslare con gli RCS, senza ruotare.'],
          ['Condizioni di aggancio', 'I ganci si chiudono da soli se tocchi sotto 0,5 m/s, entro 25 cm dall’asse e con meno di 7° di errore angolare.'],
        ],
        steps: [
          'Premi Maiusc più 8 per allinearti alla porta. Poi dai brevi colpi di H fino a 0,2 o 0,3 m/s di avvicinamento e lascia andare per inerzia. Nel riquadro di attracco porta la croce al centro con I/K e J/L, a piccoli colpi. Sotto i 10 metri frena con N fino a circa 0,1 m/s: il contatto aggancia da solo.',
        ],
        learn: ['Allineamento alla porta di attracco', 'Leggere il riquadro di attracco', 'Contatto sotto 0,3 m/s'],
      },
      {
        id: 'dock-zenith',
        story: 'La porta di prua era facile, era davanti a te. Quella zenitale devi andartela a cercare girando attorno ai pannelli.',
        theory: [
          ['Zenit e nadir', 'Lo zenit è la direzione opposta alla Terra, il nadir quella verso la Terra. La porta zenitale guarda lo spazio, sul lato superiore della stazione.'],
          ['La deriva orbitale', 'Anche a pochi metri la gravità non è uguale per te e per la stazione. Se sei più in basso vai un po’ più veloce e scivoli in avanti; se sei più in alto resti indietro. Per questo una posizione non resta mai ferma da sola.'],
          ['Correggere spesso', 'Meglio tanti piccoli impulsi frequenti che una grande correzione tardiva: la deriva cresce con il tempo.'],
        ],
        steps: [
          'Premi 8 per tenere la stazione davanti a te. Avvicinati con H fino a circa 100 metri, poi fermati con F. Ora sali sopra la stazione con I, girando largo attorno ai pannelli solari: la vista esterna, tasto C, aiuta a giudicare le distanze. Sotto gli obiettivi leggi la distanza dalla porta zenitale e lo scostamento dal suo asse: portati a meno di 40 metri, con meno di 6 metri di scostamento.',
          'Ora è come l’attracco di prova: Maiusc più 8 per allinearti alla porta zenitale, H a 0,2 m/s, croce al centro con I/K e J/L, e sotto i 10 metri rallenta a 0,1 m/s.',
        ],
        learn: ['Volo attorno a una struttura', 'La deriva dovuta alla dinamica orbitale', 'Cambiare porta di attracco'],
      },
    ],
  },
  {
    id: 'orbita',
    title: 'Meccanica orbitale',
    intro: 'Finora hai volato a pochi metri dalla stazione. Ora alziamo lo sguardo: un’orbita è una caduta che non finisce mai, e il motore serve a cambiare il modo in cui cadi.',
    lessons: [
      {
        id: 'basics-orbit',
        story: 'Una sola regola da ricordare: quello che fai da una parte dell’orbita lo vedi dall’altra. Prova e guarda la mappa.',
        theory: [
          ['Che cos’è un’orbita', 'Immagina di lanciare un sasso orizzontalmente, sempre più forte: cade sempre più lontano. A 7,7 km/s cade così lontano che la Terra, curvandosi, gli sfugge sotto. Il veicolo cade di continuo, ma non tocca mai terra.'],
          ['Apoasse e periasse', 'Un’orbita è di solito un’ellisse, un cerchio allungato. Il punto più alto si chiama apoasse, il più basso periasse. In un’orbita circolare sono alla stessa quota. Il riquadro dell’orbita mostra entrambi e quanto manca per arrivarci.'],
          ['L’accensione cambia il lato opposto', 'Accendere il motore non cambia la quota dove sei, ma quella del punto opposto dell’orbita, mezzo giro dopo. Accelerare in avanti, prograde, alza il lato opposto; frenare, retrograde, lo abbassa.'],
          ['Prograde e retrograde', 'Prograde è la direzione del moto: il simbolo giallo con tre trattini, tasto 2. Retrograde è l’opposto: il cerchio giallo con la croce, tasto 3.'],
        ],
        steps: [
          'Premi 2: il SAS gira la capsula verso il prograde, il simbolo giallo con tre trattini sulla sfera di assetto. Aspetta che resti al centro per 3 secondi.',
          'Premi Z: il motore va al massimo. Guarda l’apoasse salire, nel riquadro dell’orbita o sotto gli obiettivi; con M apri la mappa e vedi l’orbita allungarsi dal lato opposto. Quando l’apoasse supera 350 km premi X per spegnere.',
          'Premi 3: il SAS gira la capsula contro il moto, verso il simbolo del retrograde. Aspetta 3 secondi con il simbolo al centro.',
          'Accendi di nuovo con Z, ma con attenzione: l’apoasse scende rapidamente. Spegni con X appena va sotto 310 km. Se freni troppo a lungo abbassi anche il periasse, e sotto 200 km la prova fallisce.',
        ],
        learn: ['Prograde alza l’apoasse, retrograde lo abbassa', 'Apoasse e periasse sulla mappa orbitale', 'Accendere e spegnere il motore'],
      },
      {
        id: 'raise-orbit',
        story: 'Due accensioni ben piazzate valgono più di una lunga. Ti presento il computer di navigazione e il warp.',
        theory: [
          ['Apoasse e periasse', 'L’apoasse è il punto più alto dell’orbita, il periasse il più basso. Ora sei in un’orbita circolare a 300 km: apoasse e periasse sono entrambi a 300 km. L’obiettivo è un’orbita circolare a 500 km, con tutti e due a 500.'],
          ['Come si alza un punto dell’orbita', 'Un’accensione prograde alza il punto opposto, mezzo giro dopo. Quindi: per alzare l’apoasse accendi al periasse; per alzare il periasse accendi all’apoasse, cioè quando sei nel punto più alto.'],
          ['Il trasferimento di Hohmann', 'Il modo più economico per salire da un’orbita circolare a un’altra. Prima accensione: l’orbita si allunga in un’ellisse che arriva fino a 500 km. Mezzo giro dopo, arrivato in cima, seconda accensione: il periasse sale anche lui a 500 km e l’orbita torna un cerchio.'],
          ['Il nodo di manovra', 'Un’accensione pianificata in un punto preciso dell’orbita. Il computer di navigazione (tasto O) calcola quanto accendere, il Δv in metri al secondo, e per quanto tempo. L’autopilota esegue metà dell’accensione prima del nodo e metà dopo.'],
          ['Il warp', 'Il tasto punto accelera il tempo, la virgola lo rallenta, la barra torna al tempo reale. Il warp si ferma da solo prima di ogni manovra. Mezza orbita a questa quota dura circa 46 minuti.'],
        ],
        steps: [
          'Premi O: si apre il computer di navigazione. Scegli «Alza l’apoasse»: compare un nodo, e la riga «Nuova orbita» mostra apoasse e periasse dopo l’accensione, circa 620 per 300 km. È troppo: abbassa il valore Prograde con i pulsanti negativi, −10 e −1, finché la nuova orbita indica circa 500 km di apoasse. Poi premi «Esegui (autopilota)» e «Warp al nodo»: il veicolo si gira prograde da solo e accende al momento giusto.',
          'Ora l’orbita è un’ellisse: il periasse è ancora a 300 km, l’apoasse a 500, dall’altra parte della Terra. Per alzare il periasse bisogna accelerare quando sei lassù, all’apoasse. Nel computer di navigazione scegli «Circolarizza all’apoasse», poi «Esegui (autopilota)» e «Warp al nodo». Quando il periasse supera 480 km l’orbita è di nuovo un cerchio.',
        ],
        learn: ['Il trasferimento di Hohmann', 'Nodi di manovra e computer di navigazione', 'Il warp temporale'],
      },
      {
        id: 'rendezvous',
        story: 'Il paradosso dell’orbita: per raggiungere la stazione devi prima scendere. Mettilo insieme a tutto ciò che sai e aggancia Aurora partendo da lontano.',
        theory: [
          ['Più in basso è più veloce', 'Un’orbita più bassa è più corta e si percorre più velocemente: a 300 km un giro dura 90 minuti, a 410 km quasi 93. Da sotto, la stazione si raggiunge da sola; per prenderla bisogna salire al momento giusto.'],
          ['Il rendezvous', 'Arrivare nello stesso punto della stazione, nello stesso momento e alla stessa velocità. Il computer di navigazione cerca quando partire e quanto accendere perché le due orbite si incontrino.'],
          ['Frenare rispetto al bersaglio', 'Entro 50 km la sfera di assetto mostra la velocità relativa alla stazione. In quella modalità il retrograde, tasto 3, punta contro la velocità relativa: accendendo lì la annulli.'],
          ['La regola del centesimo', 'Avvicinandoti tieni la velocità relativa, in metri al secondo, sotto un centesimo della distanza in metri: sotto 10 m/s a 1 km, sotto 1 m/s a 100 metri.'],
        ],
        steps: [
          'Premi O e scegli «Rendezvous col bersaglio»: il calcolo trova il momento e il Δv del trasferimento, e la riga «Minima distanza dal bersaglio» dice quanto passerai vicino. Premi «Esegui (autopilota)» e «Warp al nodo». Dopo l’accensione usa il warp, tasto punto, verso l’incontro: torna al tempo reale con la barra quando la distanza scende sotto qualche decina di chilometri.',
          'Premi 3: il SAS punta contro la velocità relativa. Accendi a colpi brevi con Z e spegni con X, controllando sotto gli obiettivi distanza e velocità: sotto 10 m/s a un chilometro, sotto 1 m/s a 200 metri. Tra un’accensione e l’altra premi 8 per controllare che la stazione sia davanti.',
          'Ora è l’attracco che conosci: Maiusc più 8 per allinearti alla porta di prua, H per avvicinarti a 0,2 m/s, croce al centro con I/K e J/L, e sotto i 10 metri rallenta a 0,1 m/s.',
        ],
        learn: ['Rendezvous orbitale', 'Frenare rispetto al bersaglio', 'Unire navigazione e attracco'],
      },
    ],
  },
  {
    id: 'terra',
    title: 'Andata e ritorno',
    intro: 'Un astronauta deve saper partire e saper tornare. Salirai su un razzo vero dall’equatore e scenderai attraverso il fuoco del rientro.',
    lessons: [
      {
        id: 'launch',
        story: 'Malindi, Kenya: la Terra ti regala 464 m/s se parti verso est. Il resto devi guadagnartelo con la virata gravitazionale.',
        theory: [
          ['Andare in orbita è andare veloci', 'Salire a 200 km è la parte facile. Il difficile è andare di lato: per restare in orbita servono circa 7,8 km/s orizzontali. Un razzo sale in verticale solo per uscire dall’aria densa, poi si piega e accelera verso l’orizzonte.'],
          ['Il regalo della rotazione', 'La Terra gira verso est: all’equatore la superficie si muove a 464 m/s. Partendo verso est quella velocità è già tua. Per questo le basi di lancio stanno vicino all’equatore.'],
          ['La virata gravitazionale', 'Dopo il decollo il razzo si inclina appena verso est, poi lascia che la gravità pieghi a poco a poco la traiettoria. Il muso segue sempre la direzione del moto, così l’aria non lo spinge di traverso.'],
          ['Gli stadi', 'Un serbatoio vuoto è solo peso. Quando il primo stadio finisce il propellente si sgancia, con il tasto Spazio, e il secondo continua più leggero.'],
        ],
        steps: [
          'Premi Z per dare tutta manetta: il razzo si stacca dalla rampa e sale in verticale. Il modo più semplice per questa prima volta: premi Maiusc più A e l’autopilota di ascesa esegue per te virata, separazione e circolarizzazione. Guardalo lavorare.',
          'Se voli a mano: sopra i 60 m/s inclina dolcemente il muso verso est e poi segui il prograde, tasto 2, piegandoti sempre di più. Quando il primo stadio si spegne premi Spazio per separarlo. La linea di Kármán, a 100 km, è il confine convenzionale dello spazio.',
          'Oltre i 100 km spingi quasi in orizzontale: l’apoasse sale, poi sale anche il periasse. Spegni con X quando il periasse supera 150 km. Se l’apoasse è già alto ma il periasse no, puoi spegnere e usare «Circolarizza all’apoasse» nel computer di navigazione.',
        ],
        learn: ['Lancio e virata gravitazionale', 'Separazione degli stadi', 'Autopilota di ascesa'],
      },
      {
        id: 'reentry',
        story: 'Tornare giù è più difficile che salire: l’aria a 7 km/s diventa plasma. Lo scudo deve stare davanti, sempre.',
        theory: [
          ['L’accensione di deorbita', 'Per tornare non serve puntare verso la Terra: basta frenare. Un’accensione retrograde abbassa il periasse dentro l’atmosfera, e da lì l’aria fa il resto.'],
          ['Frenata aerodinamica', 'A 7 km/s l’aria davanti alla capsula non fa in tempo a spostarsi: si comprime e si scalda oltre 1.500 K. È questo attrito che toglie la velocità orbitale, senza spendere propellente.'],
          ['Lo scudo termico', 'Sta sul fondo della capsula e si consuma lentamente portando via il calore. Funziona solo se è rivolto in avanti, cioè con la capsula orientata retrograde. Il modulo di servizio va sganciato prima, perché lo coprirebbe.'],
          ['Il paracadute', 'Si apre sotto i 7 km di quota e sotto i 250 m/s: prima la pressione dell’aria lo strapperebbe. Porta la capsula a circa 9 m/s, abbastanza per ammarare.'],
        ],
        steps: [
          'Premi O e scegli «Rientro / deorbita»: il computer crea un nodo retrograde che abbassa il periasse a circa 50 km. Premi «Esegui (autopilota)» e «Warp al nodo». A mano funziona così: SAS retrograde con il tasto 3, Z per accendere, e X quando il periasse scende sotto 70 km.',
          'Il modulo di servizio, con il motore, non ti serve più e coprirebbe lo scudo termico: premi Spazio per sganciarlo. Fallo solo dopo l’accensione, perché senza motore non puoi più correggere.',
          'Premi 3: la capsula si gira retrograde e lo scudo termico guarda avanti. Usa il warp, tasto punto, fino all’atmosfera. La temperatura sale oltre 1.500 K: è normale, finché sotto gli obiettivi leggi «scudo avanti».',
          'Sotto i 7 km di quota e i 250 m/s premi Spazio per aprire il paracadute. Se lo apri troppo presto si strappa.',
          'Ora non devi fare niente: la capsula scende appesa al paracadute fino all’oceano. Ammaraggio sotto i 12 m/s.',
        ],
        learn: ['Accensione di deorbita', 'Rientro con lo scudo termico', 'Paracadute e ammaraggio'],
      },
      {
        id: 'grottaglie',
        story: 'L’Albatro non ha motori per riprovare: è un aliante pesante undici tonnellate. Gestisci l’energia e porta il carrello sulla pista di Taranto-Grottaglie.',
        theory: [
          ['L’energia è il tuo carburante', 'Senza motore hai solo quota e velocità. Puoi scambiare l’una con l’altra, scendendo per accelerare o cabrando per rallentare, ma ogni manovra ne consuma un po’. Arrivare troppo alti o troppo lenti è un errore che non si ripara.'],
          ['I comandi di un aereo', 'Sull’Albatro i tasti sono quelli di un aereo: W abbassa il muso e S lo alza, A e D inclinano le ali per virare, Q ed E sono il timone. Per girare si inclinano le ali, non si usa il timone.'],
          ['La richiamata', 'Negli ultimi metri prima del contatto si alza dolcemente il muso: la discesa rallenta e le ruote toccano piano, sotto i 3 m/s di velocità verticale.'],
        ],
        steps: [
          'La pista 17 è davanti a te, verso sud: rotta 172°. Tieni il muso leggermente basso per non perdere velocità e correggi la direzione inclinando le ali con A e D. Quando scendi sotto i 1.000 metri premi G per estrarre il carrello.',
          'Allinea il muso al centro della pista con piccole correzioni e mantieni una discesa costante. Negli ultimi 20 metri tira indietro dolcemente con S per la richiamata: tocca a meno di 3 m/s di discesa.',
          'Sulle ruote tieni premuto B per frenare, correggendo con piccoli colpi di timone, Q ed E, per restare sulla pista fino a fermarti.',
        ],
        learn: ['Planata e gestione dell’energia', 'Allineamento alla pista', 'Carrello e freni'],
      },
    ],
  },
  {
    id: 'luna',
    title: 'La Luna',
    intro: 'Il programma lunare ti ha scelto. Prima l’addestramento sul Grillo, poi la missione vera: andata, discesa, risalita e ritorno a casa.',
    lessons: [
      {
        id: 'basics-hover',
        story: 'Sulla Luna non ci sono piste né paracadute: c’è solo il motore tra te e il suolo. Impara a stare fermo a mezz’aria.',
        theory: [
          ['La gravità lunare', 'Sulla Luna pesi un sesto che sulla Terra. Non c’è aria: niente ali, niente paracadute. L’unico modo di scendere piano è spingere verso il basso con il motore.'],
          ['Il volo stazionario', 'Quando la spinta del motore è uguale al peso, il modulo resta fermo in quota. Un po’ di più e sale, un po’ di meno e scende. Mentre consumi propellente diventi più leggero, e la spinta giusta cambia.'],
          ['Il controllo della velocità verticale', 'Con il tasto V la manetta non comanda più la spinta ma la velocità di salita: a metà corsa il modulo resta fermo, tutta manetta sale a 12 m/s, manetta a zero scende a 12 m/s. Il computer regola il motore per te.'],
          ['Il contatto morbido', 'Le gambe del Grillo assorbono un contatto lento, ma più piano tocchi, meglio è. Si scende veloci finché si è alti e si rallenta negli ultimi metri.'],
        ],
        steps: [
          'Il controllo della velocità verticale è già attivo. Premi qualche volta il tasto =: la manetta passa oltre metà e il Grillo sale. Sotto gli obiettivi leggi la quota: superati i 200 metri, vai al passo successivo.',
          'Riporta la manetta a metà con il tasto -: la velocità verticale torna a zero e il modulo si ferma in quota. Tienilo tra 180 e 230 metri, con la velocità verticale quasi a zero, per 8 secondi.',
          'Abbassa la manetta un poco sotto metà con il tasto -: il Grillo scende a 2 o 3 m/s. Negli ultimi 30 metri riavvicina la manetta a metà con = e tocca sotto 1,5 m/s.',
        ],
        learn: ['Volo stazionario', 'Controllo della velocità verticale (V)', 'Contatto morbido'],
      },
      {
        id: 'moon-landing',
        story: 'Ora con velocità orizzontale e una base da centrare. Come Armstrong, ma con un computer migliore.',
        theory: [
          ['Frenare con il motore', 'Per togliere velocità orizzontale bisogna spingere contro il moto: il motore deve puntare in avanti, nella direzione in cui vai. Il SAS retrograde, tasto 3, orienta il Grillo proprio così.'],
          ['Velocità rispetto al suolo', 'Vicino alla superficie la sfera di assetto mostra la velocità rispetto al suolo. In quella modalità il retrograde punta esattamente contro il tuo movimento sopra il terreno.'],
          ['Il passaggio in verticale', 'Quando la velocità orizzontale è quasi zero il modulo va rimesso dritto, con Maiusc più 6: da lì in poi il motore serve solo a reggere il peso e a scendere piano.'],
          ['Spostarsi in volo stazionario', 'Inclinando appena il modulo, parte della spinta va di lato e il Grillo scivola in quella direzione. Per fermarsi ci si inclina dalla parte opposta.'],
        ],
        steps: [
          'Premi 3: il SAS gira il motore contro il moto. Premi Z per frenare a tutta spinta e guarda la velocità scendere. Sotto i 20 m/s riduci con il tasto -, poi premi Maiusc più 6 per tornare dritto e V per il controllo della velocità verticale.',
          'Con la manetta a metà resti sospeso. Sotto gli obiettivi leggi la distanza dalla base, che è a est, nella direzione in cui volavi. Se sei corto inclinati appena in quella direzione con W/S e A/D per scivolarle sopra, poi raddrizzati; se la distanza cresce, inclinati dalla parte opposta. Scendi a 2 o 3 m/s e rallenta negli ultimi metri: tocca entro 300 metri dalla base, a meno di 2 m/s.',
        ],
        learn: ['Frenata retrograde rispetto al suolo', 'Passaggio in verticale', 'Atterraggio di precisione'],
      },
      {
        id: 'tli',
        story: 'È il tuo turno: parcheggio a 300 km, Luna come bersaglio. Tre giorni di viaggio iniziano con una sola accensione.',
        theory: [
          ['L’iniezione translunare', 'La Luna è a 384.000 km. Per arrivarci non si punta verso di lei: si accelera prograde di circa 3,1 km/s, e l’orbita diventa un’ellisse lunghissima il cui apoasse arriva fin lassù. Si parte quando la Luna sarà in quel punto all’arrivo.'],
          ['La sfera d’influenza', 'Attorno alla Luna c’è una zona di circa 66.000 km in cui la sua gravità conta più di quella terrestre. Entrandoci, la traiettoria si calcola rispetto alla Luna: sulla mappa la vedi cambiare forma.'],
          ['L’iperbole e la cattura', 'Arrivi nella sfera della Luna troppo veloce per restarci: la tua traiettoria è un’iperbole, che ti riporterebbe fuori. Per farti catturare devi frenare, retrograde, al periasse, il punto più vicino alla Luna.'],
          ['Correzioni di rotta', 'Un piccolo errore alla partenza diventa grande dopo tre giorni. A metà strada una correzione di pochi metri al secondo sistema il periasse all’arrivo.'],
        ],
        steps: [
          'La Luna è già il bersaglio. Premi O e scegli «Trasferimento verso il bersaglio»: il computer calcola un’accensione di circa 3,1 km/s, e la riga «Luna: periasse» mostra a che quota passerai. Premi «Esegui (autopilota)» e «Warp al nodo».',
          'Ora il viaggio dura circa tre giorni: nel computer di navigazione premi «Warp all’incontro». Se il periasse lunare previsto è troppo basso, sotto 50 km, o troppo alto, scegli prima «Correzione di rotta» ed «Esegui».',
          'Sei nella sfera della Luna, su un’iperbole. Scegli «Circolarizza al periasse», poi «Esegui (autopilota)» e «Warp al nodo»: la frenata nel punto più basso ti cattura in orbita lunare.',
        ],
        learn: ['Iniezione translunare', 'Sfere d’influenza', 'Cattura in orbita lunare'],
      },
      {
        id: 'moon-pdi',
        story: 'Discesa motorizzata dall’orbita, con il margine di propellente reale. Quando la velocità scende sotto i 100 m/s, scegli il punto di contatto.',
        theory: [
          ['La discesa motorizzata', 'Dall’orbita a 15 km vai a 1,68 km/s in orizzontale. La discesa è una lunga frenata di circa dieci minuti: il motore punta in avanti e toglie velocità mentre la gravità ti porta giù.'],
          ['Quota contro velocità', 'Mentre freni, la Luna ti attira verso il basso. Se la quota scende troppo in fretta, bisogna inclinare il motore un po’ verso il suolo per sostenerti; se resti alto, lo si inclina di più in avanti.'],
          ['Il propellente', 'Il Grillo ha il propellente dell’Apollo: abbastanza per la frenata e poche decine di secondi di volo stazionario. Ogni secondo sospeso a cercare il punto giusto costa.'],
        ],
        steps: [
          'Premi 3 per orientare il motore contro il moto e Z per accendere a tutta spinta. Sotto gli obiettivi leggi velocità orizzontale e quota. Se la quota scende sotto i 3 km con ancora oltre 400 m/s, passa a STAB con il tasto 1 e alza leggermente il motore verso il suolo con W o S, poi torna a 3. La velocità orizzontale deve scendere sotto 100 m/s prima dei 300 metri di quota.',
          'Sotto i 100 m/s premi Maiusc più 6 per tornare dritto e V per il controllo della velocità verticale: ora è come le lezioni di volo stazionario. Scegli un punto piatto, scendi a 2 o 3 m/s e tocca entro 3 km dalla base. Non restare sospeso a lungo: il propellente è contato.',
        ],
        learn: ['Discesa motorizzata completa', 'Gestione del propellente', 'Scelta del punto di atterraggio'],
      },
      {
        id: 'moon-ascent',
        story: 'Il lavoro in superficie è finito. La base del Grillo farà da rampa: il resto sale.',
        theory: [
          ['Due stadi', 'Il Grillo è fatto di due parti: lo stadio di discesa, con le gambe e il motore grande, e lo stadio di salita, leggero, con la cabina. Per ripartire si lascia la base sul suolo.'],
          ['Decollo senza atmosfera', 'Sulla Luna non c’è aria che freni: dopo pochi secondi di salita verticale ci si può inclinare molto e accelerare quasi in orizzontale, appena sopra le montagne.'],
          ['La velocità orbitale lunare', 'Sulla Luna bastano circa 1,6 km/s per restare in orbita, contro i 7,8 della Terra. Un’orbita è stabile quando il periasse è sopra il suolo e le montagne: qui almeno 15 km.'],
        ],
        steps: [
          'Premi Spazio: lo stadio di salita si separa dallo stadio di discesa, che resta sul suolo e fa da rampa.',
          'Premi Z per tutta manetta. Il modo semplice: premi Maiusc più A e l’autopilota di ascesa ti porta in orbita. A mano: sali dritto per 10 o 15 secondi, poi inclina il muso verso est fino a 45°, e sopra il chilometro di quota segui il prograde, tasto 2. Spegni con X quando il periasse supera 15 km.',
        ],
        learn: ['Decollo senza atmosfera', 'Inserimento in orbita lunare'],
      },
      {
        id: 'tei',
        story: 'Si torna a casa. Il corridoio di rientro è largo pochi chilometri e arriverai a 11 km/s.',
        theory: [
          ['L’iniezione trans-terrestre', 'Per lasciare la Luna si accelera prograde nel momento giusto: la capsula esce dalla sfera d’influenza lunare e ricade verso la Terra in circa tre giorni.'],
          ['Il corridoio di rientro', 'Il periasse all’arrivo deve cadere tra 40 e 80 km di quota. Troppo alto e la capsula rimbalza sull’atmosfera e torna nello spazio; troppo basso e la frenata supera quello che l’equipaggio può sopportare.'],
          ['Rientro a velocità lunare', 'Dalla Luna si arriva a 11 km/s, molto più veloci che dall’orbita bassa. Il calore è molto più intenso: lo scudo deve restare davanti dall’inizio alla fine.'],
        ],
        steps: [
          'Premi O e scegli «Ritorno al pianeta madre»: il computer calcola l’accensione che riporta la capsula verso la Terra. Controlla la riga «Terra: periasse»: deve essere tra 40 e 80 km. Poi «Esegui (autopilota)» e «Warp al nodo».',
          'Dopo l’accensione premi «Warp all’incontro» per uscire dalla sfera lunare, poi continua con il warp, tasto punto. Se il periasse terrestre esce dal corridoio, «Correzione di rotta» ed «Esegui». Prima dei 100 km di quota torna al tempo reale.',
          'Come nel rientro dall’orbita: Spazio per sganciare il modulo di servizio, tasto 3 per tenere lo scudo avanti, e sotto i 7 km e i 250 m/s Spazio per il paracadute.',
        ],
        learn: ['Iniezione trans-terrestre', 'Corridoio di rientro', 'Rientro a velocità lunare'],
      },
    ],
  },
  {
    id: 'marte',
    title: 'Verso Marte',
    intro: 'L’Accademia non ha più niente da insegnarti sulla Luna. L’Ulisse, la nave a propulsione nucleare, aspetta un pilota per la finestra di lancio del 2033. Abbiamo scelto te.',
    lessons: [
      {
        id: 'mars-transfer',
        story: 'Sette mesi di viaggio decisi in pochi minuti di accensione. Il problema di Lambert lo risolve il computer; la cattura, invece, è tua.',
        theory: [
          ['La finestra di lancio', 'Terra e Marte girano attorno al Sole a velocità diverse. Solo ogni 26 mesi circa sono nella posizione giusta perché un trasferimento costi poco: si parte quando Marte sarà al punto d’arrivo dopo sette mesi.'],
          ['In orbita attorno al Sole', 'Uscita dalla sfera d’influenza della Terra, l’Ulisse non orbita più attorno a lei ma attorno al Sole, su un’ellisse che tocca l’orbita della Terra alla partenza e quella di Marte all’arrivo.'],
          ['Il problema di Lambert', 'Trovare l’orbita che collega due punti in un tempo dato: qui, la Terra oggi e Marte fra sette mesi. Il computer lo risolve per te e trasforma il risultato in un’accensione.'],
          ['L’effetto Oberth', 'Un’accensione rende di più quando si va veloci. Per questo si parte dall’orbita bassa, vicino alla Terra, e ci si frena al periasse, vicino a Marte.'],
        ],
        steps: [
          'Marte è già il bersaglio. Premi O e scegli «Trasferimento verso il bersaglio»: il calcolo richiede qualche secondo, poi crea un’accensione di circa 3,5 km/s. Premi «Esegui (autopilota)» e «Warp al nodo».',
          'Dopo l’accensione sei su un’iperbole di fuga: usa il warp, tasto punto più volte, finché esci dalla sfera d’influenza della Terra ed entri in orbita attorno al Sole.',
          'Il viaggio dura circa sette mesi: alza il warp fino a un milione di volte. A metà strada apri il computer di navigazione, scegli «Correzione di rotta» ed «Esegui»: punta a un periasse marziano di circa 300 km. Rallenta il warp con la virgola quando Marte si avvicina.',
          'Sei entrato nella sfera di Marte, su un’iperbole. Scegli «Circolarizza al periasse», poi «Esegui (autopilota)» e «Warp al nodo»: la frenata al periasse cattura l’Ulisse in orbita.',
        ],
        learn: ['Finestre di lancio interplanetarie', 'Correzioni di rotta', 'Cattura in orbita marziana'],
      },
      {
        id: 'phobos',
        story: 'Ultima prova: Phobos, la luna che sorge a ovest. Raggiungila e l’addestramento sarà finito.',
        theory: [
          ['Il piano orbitale', 'Ogni orbita giace su un piano. Se il tuo è inclinato rispetto a quello di Phobos, le due orbite si incrociano solo in due punti, detti nodi. Per incontrarsi bisogna prima mettersi sullo stesso piano, accendendo in direzione normale proprio in uno dei nodi.'],
          ['Phobos', 'Un sasso di 27 km che orbita a 6.000 km da Marte in 7 ore e 39 minuti: gira più veloce di quanto ruoti il pianeta, e per questo, visto da Marte, sorge a ovest.'],
          ['Avvicinarsi a una luna', 'Phobos ha una gravità minima: l’avvicinamento finale è come quello alla stazione. Retrograde rispetto al bersaglio, e frenate brevi man mano che la distanza cala.'],
        ],
        steps: [
          'Prima il piano: premi O e scegli «Allinea il piano al bersaglio», poi «Esegui (autopilota)» e «Warp al nodo». Dopo, scegli «Rendezvous col bersaglio», «Esegui» e «Warp al nodo», e continua con il warp fino all’incontro.',
          'Vicino a Phobos premi 3: il SAS punta contro la velocità relativa. Frena a brevi accensioni con Z e X, come nell’appuntamento con Aurora: entro 3 km devi andare a meno di 5 m/s.',
        ],
        learn: ['Allineamento del piano orbitale', 'Rendezvous con una luna'],
      },
    ],
  },
];

export const EPILOGUE = 'Hai completato l’addestramento dell’Accademia Aurora: dal primo impulso degli RCS fino all’orbita di Marte. Da oggi porti le ali di pilota spaziale. Il Sistema Solare è tuo: il volo libero ti aspetta.';

/** Every lesson in order, with its mission, chapter and position. */
export const LESSONS = CHAPTERS.flatMap((c, ci) => c.lessons.map((l) => ({ ...l, chapter: c, chapterIndex: ci, mission: MISSIONS.find((m) => m.id === l.id) })))
  .map((l, index) => ({ ...l, index }));

export const lessonOf = (missionId) => LESSONS.find((l) => l.id === missionId) || null;

/** The theory of a lesson as one text for the instructor's voice. */
export const theoryText = (l) => l.theory.map(([term, text]) => `${term}. ${text}`).join(' ');

/** Index of the first lesson not yet completed (LESSONS.length when the course is finished). */
export function frontier(results) {
  const i = LESSONS.findIndex((l) => !results[l.id]);
  return i < 0 ? LESSONS.length : i;
}

/** A lesson can be flown when it is completed or it is the next one in the course. */
export const isUnlocked = (lesson, results) => !!results[lesson.id] || lesson.index <= frontier(results);

export const nextLesson = (missionId) => LESSONS[(lessonOf(missionId)?.index ?? Infinity) + 1] || null;
