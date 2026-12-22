export type TabId = 'panoramica' | 'programma' | 'zaino' | 'rifugio';

export type DayId = 'giorno1' | 'giorno2';

export interface KpiCardData {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: 'clock' | 'return' | 'trail' | 'mountain';
}

export interface ExternalLinkItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  kind: 'maps' | 'web';
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  emphasis?: 'highlight' | 'curfew' | 'default';
}

export interface ScheduleDay {
  id: DayId;
  shortLabel: string;
  dateLabel: string;
  fullTitle: string;
  summary: string;
  events: TimelineEvent[];
}

export interface ChecklistItem {
  id: string;
  categoryId: 'essenziali' | 'notte' | 'pasti' | 'abbigliamento';
  label: string;
  detail?: string;
  mandatory?: boolean;
}

export interface ChecklistCategory {
  id: 'essenziali' | 'notte' | 'pasti' | 'abbigliamento';
  title: string;
  subtitle: string;
}

export interface MealRow {
  moment: string;
  day1: {
    label: string;
    providedByRefuge: boolean;
  };
  day2: {
    label: string;
    providedByRefuge: boolean;
    none?: boolean;
  };
}

export interface RefugeRule {
  id: string;
  title: string;
  description: string;
  icon: 'droplets' | 'moon' | 'signal' | 'trash' | 'bed';
  strict?: boolean;
}

export interface StaffPerson {
  role: string;
  name: string;
}

export interface UsefulContact {
  id: string;
  label: string;
  sublabel: string;
  phoneDisplay: string;
  phoneHref: string;
  emergency?: boolean;
}

export interface StaffCheckItem {
  id: string;
  label: string;
  timing: string;
}

export const HERO_IMAGE_URL =
  'https://www.caivaldarnoinferiore.it/wp-content/uploads/2019/12/79093220_1491256211021744_7429168711879098368_n.jpg';

export const TRIP_INFO = {
  title: 'Into the Wild',
  subtitle: 'Gita in montagna · Classe B.Est III (IAL Toscana)',
  datesBadge: '25–26 Marzo 2027',
  costBadge: 'Rifugio e attività coperti da IAL Toscana',
  destination: 'Rifugio Del Freo — Foce di Mosceta, Alpi Apuane (1.180 m s.l.m.)',
  carpoolingNote:
    "Da Levigliani ci sposteremo in auto fino all'ingresso dell'Antro del Corchia / attacco del sentiero. È fondamentale accordarsi per muovere meno auto possibile (carpooling).",
};

export const OVERVIEW_KPIS: KpiCardData[] = [
  {
    id: 'ritrovo',
    label: 'Ritrovo',
    value: 'Gio 25 Mar · 09:00',
    detail: 'Levigliani (LU)',
    icon: 'clock',
  },
  {
    id: 'rientro',
    label: 'Rientro',
    value: 'Ven 26 Mar · 17:00',
    detail: 'Levigliani (LU)',
    icon: 'return',
  },
  {
    id: 'trekking',
    label: 'Trekking',
    value: 'Sentiero CAI 119',
    detail: 'Via Voltoline · ~1h 30m · Difficoltà medio-bassa (E)',
    icon: 'trail',
  },
  {
    id: 'quota',
    label: 'Quota & Rifugio',
    value: '1.180 m s.l.m.',
    detail: 'Rifugio Del Freo · Foce di Mosceta',
    icon: 'mountain',
  },
];

export const LOGISTICS_LINKS: ExternalLinkItem[] = [
  {
    id: 'maps-levigliani',
    label: 'Apri Levigliani su Google Maps',
    sublabel: 'Punto di ritrovo ore 09:00 e rientro ore 17:00',
    href: 'https://www.google.com/maps/search/?api=1&query=Levigliani+Stazzema+LU',
    kind: 'maps',
  },
  {
    id: 'site-corchia',
    label: 'Sito Antro del Corchia (Corchia Park)',
    sublabel: 'Info su grotte e Miniere di Argento Vivo (corchiapark.it)',
    href: 'https://www.corchiapark.it/',
    kind: 'web',
  },
  {
    id: 'site-rifugio',
    label: 'Info percorso sito Rifugio',
    sublabel: 'Indicazioni ufficiali su rifugiodelfreo.it',
    href: 'https://www.rifugiodelfreo.it/come%20arrivare.htm',
    kind: 'web',
  },
];

export const SCHEDULE_DAYS: Record<DayId, ScheduleDay> = {
  giorno1: {
    id: 'giorno1',
    shortLabel: 'Giorno 1',
    dateLabel: 'Gio 25 Mar',
    fullTitle: 'Giovedì 25 Marzo 2027',
    summary: 'Salita al Rifugio Del Freo lungo il sentiero CAI 119, attività in quota e notte in rifugio.',
    events: [
      {
        id: 'g1-ritrovo',
        time: '09:00',
        title: 'Ritrovo a Levigliani',
        description:
          "Incontro del gruppo e organizzazione auto (meno vetture possibili) per raggiungere l'ingresso dell'Antro del Corchia.",
        emphasis: 'highlight',
      },
      {
        id: 'g1-trekking',
        time: 'Mattina',
        title: 'Trekking verso il Rifugio',
        description:
          'Salita lungo il Sentiero CAI 119 passando per Le Voltoline (~1 ora e 30 minuti, difficoltà tecnica medio-bassa, sentiero escursionistico).',
      },
      {
        id: 'g1-pranzo',
        time: 'Pranzo',
        title: 'Pranzo al sacco',
        description: 'Portato da casa.',
      },
      {
        id: 'g1-pomeriggio',
        time: 'Pomeriggio',
        title: 'Arrivo e sistemazione al Rifugio Del Freo',
        description:
          'Presa possesso camere, attività naturalistiche e giochi nel tempo libero (merende al sacco).',
      },
      {
        id: 'g1-cena',
        time: 'Sera',
        title: 'Cena in rifugio',
        description: 'Cena calda preparata dalla cucina del rifugio.',
      },
      {
        id: 'g1-luci',
        time: '22:00',
        title: 'Spegnimento luci e riposo',
        description: 'Alle 22:00 la luce elettrica si spegne e occorre essere tutti a letto.',
        emphasis: 'curfew',
      },
    ],
  },
  giorno2: {
    id: 'giorno2',
    shortLabel: 'Giorno 2',
    dateLabel: 'Ven 26 Mar',
    fullTitle: 'Venerdì 26 Marzo 2027',
    summary: 'Discesa a valle, visita guidata ad Antro del Corchia e Miniere di Argento Vivo, rientro.',
    events: [
      {
        id: 'g2-colazione',
        time: 'Mattina',
        title: 'Colazione in rifugio',
        description: 'Colazione in rifugio e ritiro dei panini per il pranzo preparati dal rifugio.',
      },
      {
        id: 'g2-partenza',
        time: '10:00',
        title: 'Partenza dal rifugio',
        description:
          "Si lascia la struttura e si riscende sullo stesso sentiero (CAI 119) verso l'Antro del Corchia (~1h 30m).",
        emphasis: 'highlight',
      },
      {
        id: 'g2-visite',
        time: 'Tarda mattinata / Pomeriggio',
        title: 'Visite guidate',
        description:
          "Visita all'Antro del Corchia e alle Miniere di Argento Vivo. Pranzo con i panini del rifugio (merende al sacco).",
      },
      {
        id: 'g2-levigliani',
        time: 'Pomeriggio',
        title: 'Rientro a Levigliani',
        description: 'Permanenza a Levigliani con il gruppo.',
      },
      {
        id: 'g2-fine',
        time: '17:00',
        title: 'Conclusione delle attività',
        description: 'Fine della gita a Levigliani e rientro a casa.',
        emphasis: 'highlight',
      },
    ],
  },
};

export const MANDATORY_REQUIREMENTS = [
  {
    id: 'req-scarpe',
    title: 'Scarpe da trekking / con suola scolpita',
    rule: 'Chi si presenta con scarpe lisce NON potrà partecipare alle attività.',
  },
  {
    id: 'req-acqua',
    title: "Almeno 1 Litro d'acqua nello zaino",
    rule: "Chi non porta l'acqua NON potrà partecipare alle attività.",
  },
];

export const BACKPACK_CATEGORIES: ChecklistCategory[] = [
  {
    id: 'essenziali',
    title: 'Essenziali & Obbligatori',
    subtitle: 'Verificati prima di imboccare il sentiero CAI 119',
  },
  {
    id: 'notte',
    title: 'Notte & Igiene in Rifugio',
    subtitle: 'Per il pernottamento a Foce di Mosceta',
  },
  {
    id: 'pasti',
    title: 'Pasti & Merende',
    subtitle: 'Cibo da casa per il primo giorno e gli spuntini',
  },
  {
    id: 'abbigliamento',
    title: 'Abbigliamento',
    subtitle: 'Clima di fine marzo a 1.180 metri',
  },
];

export const BACKPACK_ITEMS: ChecklistItem[] = [
  {
    id: 'scarpe-trekking',
    categoryId: 'essenziali',
    label: 'Scarpe da trekking con suola scolpita',
    detail: 'No scarpe lisce — requisito obbligatorio per partecipare',
    mandatory: true,
  },
  {
    id: 'acqua-1l',
    categoryId: 'essenziali',
    label: "Borraccia / bottiglia con almeno 1 Litro d'acqua",
    detail: 'Requisito obbligatorio prima della partenza',
    mandatory: true,
  },
  {
    id: 'sacchetto-rifiuti',
    categoryId: 'essenziali',
    label: 'Sacchetto per i propri rifiuti',
    detail: 'E porta-mozziconi / posacenere portatile per chi fuma',
  },
  {
    id: 'sacco-a-pelo',
    categoryId: 'notte',
    label: 'Sacco a pelo',
    detail: 'Oppure, se non lo hai, almeno lenzuolo e federa per il cuscino',
  },
  {
    id: 'asciugamano',
    categoryId: 'notte',
    label: 'Asciugamano personale',
    detail: 'Non ci sono docce, ma ci si lava comodamente a lavabo/bidet',
  },
  {
    id: 'necessaire',
    categoryId: 'notte',
    label: 'Necessaire essenziale per lavarsi',
    detail: 'Spazzolino, dentifricio, fazzoletti (il sapone è disponibile in rifugio)',
  },
  {
    id: 'ciabatte',
    categoryId: 'notte',
    label: 'Ciabatte per il rifugio',
    detail: 'Dentro il rifugio si usano solo ciabatte, non scarpe',
  },
  {
    id: 'pasti-giorno1',
    categoryId: 'pasti',
    label: 'Pranzo al sacco Giorno 1 e merende per entrambi i giorni',
    detail: 'Includi anche la colazione del Giorno 1 se non fatta a casa',
  },
  {
    id: 'abbigliamento-strati',
    categoryId: 'abbigliamento',
    label: 'Abbigliamento comodo a strati e ricambio essenziale',
    detail: 'Adatto alla montagna di fine marzo a 1.180 m di quota',
  },
];

export const BACKPACK_GOLDEN_RULE = {
  title: "Regola d'Oro dello Zaino",
  primary:
    'Non portare cose superflue: nello zaino occupano tanto spazio e pesano durante la salita di 1h 30m!',
  secondary: 'Nessuna attrezzatura tecnica specifica richiesta.',
};

export const MEAL_PLAN: MealRow[] = [
  {
    moment: 'Colazione',
    day1: { label: 'Al sacco / da casa', providedByRefuge: false },
    day2: { label: 'In rifugio', providedByRefuge: true },
  },
  {
    moment: 'Pranzo',
    day1: { label: 'Al sacco (da casa)', providedByRefuge: false },
    day2: { label: 'Panini preparati dal rifugio', providedByRefuge: true },
  },
  {
    moment: 'Merende',
    day1: { label: 'Al sacco (da casa)', providedByRefuge: false },
    day2: { label: 'Al sacco (da casa)', providedByRefuge: false },
  },
  {
    moment: 'Cena',
    day1: { label: 'In rifugio', providedByRefuge: true },
    day2: { label: '—', providedByRefuge: false, none: true },
  },
];

export const REFUGE_RULES: RefugeRule[] = [
  {
    id: 'docce',
    title: 'Niente Docce',
    description:
      "L'acqua in quota è limitata, le docce non sono disponibili. Ci si può lavare tranquillamente a lavabo e bidet (portare l'asciugamano).",
    icon: 'droplets',
  },
  {
    id: 'luce',
    title: 'Luce fino alle 22:00',
    description:
      "L'elettricità è attiva dal buio fino alle 22:00. Alle 22:00 le luci si spengono e occorre essere tutti a letto.",
    icon: 'moon',
  },
  {
    id: 'prese',
    title: 'Prese & Telefoni',
    description:
      'Ci sono prese elettriche per ricaricare i cellulari. La rete telefonica è presente solo in alcuni punti specifici; per il resto prende male.',
    icon: 'signal',
  },
  {
    id: 'rifiuti',
    title: 'Rifiuti & Mozziconi (Tolleranza Zero)',
    description:
      'Ognuno riporta a valle i propri rifiuti nel proprio sacchetto. Non saranno tollerati mozziconi di sigaretta buttati per terra (usare sacchetto/posacenere portatile).',
    icon: 'trash',
    strict: true,
  },
  {
    id: 'sacco',
    title: 'Sacco a pelo / Lenzuola',
    description:
      'Obbligatorio portare il sacco a pelo oppure lenzuolo + federa per il cuscino.',
    icon: 'bed',
  },
];

export const STAFF_MEMBERS: StaffPerson[] = [
  { role: 'Docente', name: 'Diego Palazzi' },
  { role: 'Tutor didattico', name: 'Matteo Palazzi' },
];

export const USEFUL_CONTACTS: UsefulContact[] = [
  {
    id: 'rifugio-fisso',
    label: 'Rifugio Del Freo',
    sublabel: 'Telefono fisso',
    phoneDisplay: '+39 0584 778007',
    phoneHref: 'tel:+390584778007',
  },
  {
    id: 'rifugio-cellulare',
    label: 'Rifugio Del Freo',
    sublabel: 'Cellulare gestore',
    phoneDisplay: '+39 333 7343419',
    phoneHref: 'tel:+393337343419',
  },
  {
    id: 'antro-corchia',
    label: 'Antro del Corchia',
    sublabel: 'Info / Biglietteria',
    phoneDisplay: '+39 0584 778405',
    phoneHref: 'tel:+390584778405',
  },
  {
    id: 'emergenze',
    label: 'Emergenze / Soccorso Alpino',
    sublabel: 'Numero unico di emergenza',
    phoneDisplay: '112',
    phoneHref: 'tel:112',
    emergency: true,
  },
];

export const STAFF_CHECKLIST_ITEMS: StaffCheckItem[] = [
  {
    id: 'staff-carpooling',
    label: 'Verifica carpooling a Levigliani',
    timing: 'Giorno 1 · ore 09:00',
  },
  {
    id: 'staff-requisiti',
    label: "Controllo scarpe idonee e 1L d'acqua prima della partenza sul sentiero 119",
    timing: 'Giorno 1 · prima del trekking',
  },
  {
    id: 'staff-panini',
    label: 'Verifica consegna panini dal rifugio prima delle 10:00',
    timing: 'Giorno 2 · entro le 10:00',
  },
  {
    id: 'staff-appello',
    label: 'Appello finale e conclusione attività a Levigliani',
    timing: 'Giorno 2 · ore 17:00',
  },
];
