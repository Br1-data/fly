// Story mode: the Accademia Aurora training course. Chapters of lessons (missions from the
// catalogue, by id) in teaching order, each with the instructor's words and the skills it
// adds. A lesson unlocks when every lesson before it is completed.
import { MISSIONS } from './missions.js';

export const INSTRUCTOR = 'Comandante Rinaldi';

export const CHAPTERS = [
  {
    id: 'colibri',
    title: 'Primo giorno sulla Aurora',
    intro: 'Ti do il benvenuto all’Accademia Aurora. Prima di pilotare una capsula, un lander o una nave per Marte devi imparare a muoverti dove non c’è né alto né basso, né attrito. Si comincia dal Colibrì, il veicolo più piccolo e indulgente della stazione.',
    lessons: [
      { id: 'basics-attitude', story: 'Ti ho parcheggiato a sessanta metri dalla stazione, con le spalle rivolte a lei. Primo compito: girati. Vedrai che nello spazio niente si ferma da solo.', learn: ['Beccheggio, imbardata e rollio', 'Il SAS ferma la rotazione e tiene l’assetto', 'Il SAS punta un bersaglio da solo'] },
      { id: 'basics-inertia', story: 'Ruotare non basta: per spostarti servono i propulsori RCS. Ricorda la prima legge di Newton, è l’unica cosa che ti salverà la vita quassù.', learn: ['Traslazione con gli RCS', 'L’inerzia: la velocità resta finché non la annulli', 'Annullare la velocità relativa (F)'] },
      { id: 'rcs-intro', story: 'Hai capito la teoria. Ora la precisione: tre anelli attorno alla porta di prua, e l’assistenza al volo che ti mostro per la prima volta.', learn: ['Manovre di precisione a piccoli impulsi', 'Assistenza al volo del Colibrì (Y)'] },
      { id: 'debris', story: 'Esame finale del Colibrì: il campo di detriti Kessler-7. Qui i frammenti non perdonano chi spinge troppo.', learn: ['Navigare tra ostacoli in movimento', 'Gestire velocità e propellente su lunghe distanze'] },
    ],
  },
  {
    id: 'rondine',
    title: 'Pilota della Rondine',
    intro: 'Il Colibrì è un giocattolo. La Rondine pesa dieci tonnellate, porta l’equipaggio e ha un motore vero. Le stesse regole, ma ogni errore costa di più.',
    lessons: [
      { id: 'stabilize', story: 'Guasto simulato: la capsula gira su tre assi. Succede, ed è il momento in cui si vede chi ha studiato.', learn: ['Fermare una rotazione su tre assi', 'Le modalità del SAS: prograde e bersaglio', 'Leggere la sfera di assetto'] },
      { id: 'dock-basic', story: 'L’attracco è il pane quotidiano di chi lavora in orbita. Lento è veloce: nessuno ti darà fretta.', learn: ['Allineamento alla porta di attracco', 'Leggere il riquadro di attracco', 'Contatto sotto 0,3 m/s'] },
      { id: 'dock-zenith', story: 'La porta di prua era facile, era davanti a te. Quella zenitale devi andartela a cercare girando attorno ai pannelli.', learn: ['Volo attorno a una struttura', 'La deriva dovuta alla dinamica orbitale', 'Cambiare porta di attracco'] },
    ],
  },
  {
    id: 'orbita',
    title: 'Meccanica orbitale',
    intro: 'Finora hai volato a pochi metri dalla stazione. Ora alziamo lo sguardo: un’orbita è una caduta che non finisce mai, e il motore serve a cambiare il modo in cui cadi.',
    lessons: [
      { id: 'basics-orbit', story: 'Una sola regola da ricordare: quello che fai da una parte dell’orbita lo vedi dall’altra. Prova e guarda la mappa.', learn: ['Prograde alza l’apoasse, retrograde lo abbassa', 'Apoasse e periasse sulla mappa orbitale', 'Accendere e spegnere il motore'] },
      { id: 'raise-orbit', story: 'Due accensioni ben piazzate valgono più di una lunga. Ti presento il computer di navigazione e il warp.', learn: ['Il trasferimento di Hohmann', 'Nodi di manovra e computer di navigazione', 'Il warp temporale'] },
      { id: 'rendezvous', story: 'Il paradosso dell’orbita: per raggiungere la stazione devi prima scendere. Mettilo insieme a tutto ciò che sai e aggancia Aurora partendo da lontano.', learn: ['Rendezvous orbitale', 'Frenare rispetto al bersaglio', 'Unire navigazione e attracco'] },
    ],
  },
  {
    id: 'terra',
    title: 'Andata e ritorno',
    intro: 'Un astronauta deve saper partire e saper tornare. Salirai su un razzo vero dall’equatore e scenderai attraverso il fuoco del rientro.',
    lessons: [
      { id: 'launch', story: 'Malindi, Kenya: la Terra ti regala 464 m/s se parti verso est. Il resto devi guadagnartelo con la virata gravitazionale.', learn: ['Lancio e virata gravitazionale', 'Separazione degli stadi', 'Autopilota di ascesa'] },
      { id: 'reentry', story: 'Tornare giù è più difficile che salire: l’aria a 7 km/s diventa plasma. Lo scudo deve stare davanti, sempre.', learn: ['Accensione di deorbita', 'Rientro con lo scudo termico', 'Paracadute e ammaraggio'] },
      { id: 'grottaglie', story: 'L’Albatro non ha motori per riprovare: è un aliante pesante undici tonnellate. Gestisci l’energia e porta il carrello sulla pista di Taranto-Grottaglie.', learn: ['Planata e gestione dell’energia', 'Allineamento alla pista', 'Carrello e freni'] },
    ],
  },
  {
    id: 'luna',
    title: 'La Luna',
    intro: 'Il programma lunare ti ha scelto. Prima l’addestramento sul Grillo, poi la missione vera: andata, discesa, risalita e ritorno a casa.',
    lessons: [
      { id: 'basics-hover', story: 'Sulla Luna non ci sono piste né paracadute: c’è solo il motore tra te e il suolo. Impara a stare fermo a mezz’aria.', learn: ['Volo stazionario', 'Controllo della velocità verticale (V)', 'Contatto morbido'] },
      { id: 'moon-landing', story: 'Ora con velocità orizzontale e una base da centrare. Come Armstrong, ma con un computer migliore.', learn: ['Frenata retrograde rispetto al suolo', 'Passaggio in verticale', 'Atterraggio di precisione'] },
      { id: 'tli', story: 'È il tuo turno: parcheggio a 300 km, Luna come bersaglio. Tre giorni di viaggio iniziano con una sola accensione.', learn: ['Iniezione translunare', 'Sfere d’influenza', 'Cattura in orbita lunare'] },
      { id: 'moon-pdi', story: 'Discesa motorizzata dall’orbita, con il margine di propellente reale. Quando la velocità scende sotto i 100 m/s, scegli il punto di contatto.', learn: ['Discesa motorizzata completa', 'Gestione del propellente', 'Scelta del punto di atterraggio'] },
      { id: 'moon-ascent', story: 'Il lavoro in superficie è finito. La base del Grillo farà da rampa: il resto sale.', learn: ['Decollo senza atmosfera', 'Inserimento in orbita lunare'] },
      { id: 'tei', story: 'Si torna a casa. Il corridoio di rientro è largo pochi chilometri e arriverai a 11 km/s.', learn: ['Iniezione trans-terrestre', 'Corridoio di rientro', 'Rientro a velocità lunare'] },
    ],
  },
  {
    id: 'marte',
    title: 'Verso Marte',
    intro: 'L’Accademia non ha più niente da insegnarti sulla Luna. L’Ulisse, la nave a propulsione nucleare, aspetta un pilota per la finestra di lancio del 2033. Abbiamo scelto te.',
    lessons: [
      { id: 'mars-transfer', story: 'Sette mesi di viaggio decisi in pochi minuti di accensione. Il problema di Lambert lo risolve il computer; la cattura, invece, è tua.', learn: ['Finestre di lancio interplanetarie', 'Correzioni di rotta', 'Cattura in orbita marziana'] },
      { id: 'phobos', story: 'Ultima prova: Phobos, la luna che sorge a ovest. Raggiungila e l’addestramento sarà finito.', learn: ['Allineamento del piano orbitale', 'Rendezvous con una luna'] },
    ],
  },
];

export const EPILOGUE = 'Hai completato l’addestramento dell’Accademia Aurora: dal primo impulso degli RCS fino all’orbita di Marte. Da oggi porti le ali di pilota spaziale. Il Sistema Solare è tuo: il volo libero ti aspetta.';

/** Every lesson in order, with its mission, chapter and position. */
export const LESSONS = CHAPTERS.flatMap((c, ci) => c.lessons.map((l) => ({ ...l, chapter: c, chapterIndex: ci, mission: MISSIONS.find((m) => m.id === l.id) })))
  .map((l, index) => ({ ...l, index }));

export const lessonOf = (missionId) => LESSONS.find((l) => l.id === missionId) || null;

/** Index of the first lesson not yet completed (LESSONS.length when the course is finished). */
export function frontier(results) {
  const i = LESSONS.findIndex((l) => !results[l.id]);
  return i < 0 ? LESSONS.length : i;
}

/** A lesson can be flown when it is completed or it is the next one in the course. */
export const isUnlocked = (lesson, results) => !!results[lesson.id] || lesson.index <= frontier(results);

export const nextLesson = (missionId) => LESSONS[(lessonOf(missionId)?.index ?? Infinity) + 1] || null;
