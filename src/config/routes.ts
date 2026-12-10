// ⚠️ This file is auto-generated — do not edit manually. ⚠️

export type Route = {
  readonly key: string;
  readonly path: string;
  readonly title: string;
  readonly parent: Route | null;
  readonly sitemap: boolean;
  readonly isStagingOnly: boolean;
  readonly navOrder?: number;
  readonly navLabel?: string;
  readonly navEyebrow?: string;
};

export const barrierefreiheit = {
  key: "barrierefreiheit",
  path: "/barrierefreiheit",
  title: "Barrierefreiheit",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const begleitungen = {
  key: "begleitungen",
  path: "/begleitungen",
  title: "Regelungsbegleitung",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const bessereRechtsetzung = {
  key: "bessereRechtsetzung",
  path: "/bessere-rechtsetzung",
  title: "Wie gelingt eine praxistaugliche und bürgerfreundliche Gesetzgebung?",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const datenschutz = {
  key: "datenschutz",
  path: "/datenschutz",
  title: "Datenschutzerklärung",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const dev = {
  key: "dev",
  path: "/dev",
  title: "Dev Seiten",
  parent: null,
  sitemap: false,
  isStagingOnly: true,
} as const;

export const dev_astroKomponenten = {
  key: "dev_astroKomponenten",
  path: "/dev/astro-komponenten",
  title: "Astro Komponenten",
  parent: dev,
  sitemap: false,
  isStagingOnly: true,
} as const;

export const dev_kernKomponenten = {
  key: "dev_kernKomponenten",
  path: "/dev/kern-komponenten",
  title: "KERN Komponenten",
  parent: dev,
  sitemap: false,
  isStagingOnly: true,
} as const;

export const home = {
  key: "home",
  path: "/",
  title: "Zentrum für Legistik",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const impressum = {
  key: "impressum",
  path: "/impressum",
  title: "Impressum",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const kontakt = {
  key: "kontakt",
  path: "/kontakt",
  title: "Kontakt",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const qualitaetskriterien = {
  key: "qualitaetskriterien",
  path: "/qualitaetskriterien",
  title: "Qualitätskriterien zur Aufnahme externer Inhalte",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const schulungen = {
  key: "schulungen",
  path: "/schulungen",
  title: "Schulungen",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const sitemap = {
  key: "sitemap",
  path: "/sitemap",
  title: "Sitemap",
  parent: null,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const staging = {
  key: "staging",
  path: "/staging",
  title: "Staging-Umgebung",
  parent: null,
  sitemap: false,
  isStagingOnly: true,
} as const;

export const ueber = {
  key: "ueber",
  path: "/ueber",
  title: "Über uns",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const ueber_aktuelleMeldungen = {
  key: "ueber_aktuelleMeldungen",
  path: "/ueber/aktuelle-meldungen",
  title: "Aktuelle Meldungen",
  parent: ueber,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 3,
} as const;

export const ueber_daranArbeitenWir = {
  key: "ueber_daranArbeitenWir",
  path: "/ueber/daran-arbeiten-wir",
  title: "Daran arbeiten wir",
  parent: ueber,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 1,
} as const;

export const ueber_fruehphase = {
  key: "ueber_fruehphase",
  path: "/ueber/fruehphase",
  title: "Bessere Rechtsetzung beginnt in der frühen Phase",
  parent: ueber,
  sitemap: true,
  isStagingOnly: true,
  navLabel: "Die neue Frühphase 2.0",
} as const;

export const ueber_neueFruehphase = {
  key: "ueber_neueFruehphase",
  path: "/ueber/neue-fruehphase",
  title: "Die neue Frühphase",
  parent: ueber,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 4,
} as const;

export const ueber_zahlenUndFakten = {
  key: "ueber_zahlenUndFakten",
  path: "/ueber/zahlen-und-fakten",
  title: "Zahlen und Fakten",
  parent: ueber,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const werkzeuge = {
  key: "werkzeuge",
  path: "/werkzeuge",
  title: "Werkzeuge",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const werkzeuge_buergerzentriertheit = {
  key: "werkzeuge_buergerzentriertheit",
  path: "/werkzeuge/buergerzentriertheit",
  title: "Bürgerzentriertheit",
  parent: werkzeuge,
  sitemap: true,
  isStagingOnly: true,
  navOrder: 5,
  navLabel: "Bürgerzentriertheit",
} as const;

export const werkzeuge_digitaltauglichkeit = {
  key: "werkzeuge_digitaltauglichkeit",
  path: "/werkzeuge/digitaltauglichkeit",
  title: "Ihr Weg zur Digitaltauglichkeit",
  parent: werkzeuge,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 4,
  navLabel: "Digitaltauglichkeit",
} as const;

export const werkzeuge_digitaltauglichkeit_beispiele = {
  key: "werkzeuge_digitaltauglichkeit_beispiele",
  path: "/werkzeuge/digitaltauglichkeit/beispiele",
  title: "Beispiele für Digitaltauglichkeit im Regelungstext",
  parent: werkzeuge_digitaltauglichkeit,
  sitemap: true,
  isStagingOnly: false,
  navLabel: "Beispiele am Gesetzestext",
} as const;

export const werkzeuge_kiInDerRechtsetzung = {
  key: "werkzeuge_kiInDerRechtsetzung",
  path: "/werkzeuge/ki-in-der-rechtsetzung",
  title: "KI in der Rechtsetzung",
  parent: werkzeuge,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 6,
  navLabel: "KI in der Rechtsetzung",
} as const;

export const werkzeuge_kiPrototypen = {
  key: "werkzeuge_kiPrototypen",
  path: "/werkzeuge/ki-prototypen",
  title: "KI-Prototypen",
  parent: werkzeuge,
  sitemap: false,
  isStagingOnly: true,
} as const;

export const werkzeuge_kiPrototypen_pflichten = {
  key: "werkzeuge_kiPrototypen_pflichten",
  path: "/werkzeuge/ki-prototypen/pflichten",
  title: "Prototyp: Pflichten im Bestandsrecht analysieren",
  parent: werkzeuge_kiPrototypen,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const werkzeuge_kiPrototypen_potenziale = {
  key: "werkzeuge_kiPrototypen_potenziale",
  path: "/werkzeuge/ki-prototypen/potenziale",
  title: "Prototyp: Potenziale aufdecken",
  parent: werkzeuge_kiPrototypen,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const werkzeuge_kiPrototypen_rechtErkunden = {
  key: "werkzeuge_kiPrototypen_rechtErkunden",
  path: "/werkzeuge/ki-prototypen/recht-erkunden",
  title: "Prototyp: Angrenzendes Recht sichtbar machen",
  parent: werkzeuge_kiPrototypen,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const werkzeuge_kiPrototypen_visualisieren = {
  key: "werkzeuge_kiPrototypen_visualisieren",
  path: "/werkzeuge/ki-prototypen/visualisieren",
  title: "Prototyp: Gesetze visualisieren",
  parent: werkzeuge_kiPrototypen,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const werkzeuge_kiPrototypen_visualisieren_erstellen = {
  key: "werkzeuge_kiPrototypen_visualisieren_erstellen",
  path: "/werkzeuge/ki-prototypen/visualisieren/erstellen",
  title: "Visualisierung erstellen",
  parent: werkzeuge_kiPrototypen_visualisieren,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const werkzeuge_praxistauglichkeit = {
  key: "werkzeuge_praxistauglichkeit",
  path: "/werkzeuge/praxistauglichkeit",
  title: "Praxistauglichkeit",
  parent: werkzeuge,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 3,
  navLabel: "Praxistauglichkeit",
} as const;

export const werkzeuge_ressourcen = {
  key: "werkzeuge_ressourcen",
  path: "/werkzeuge/ressourcen",
  title: "Ressourcen",
  parent: werkzeuge,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const werkzeuge_ressourcen_flussdiagramme = {
  key: "werkzeuge_ressourcen_flussdiagramme",
  path: "/werkzeuge/ressourcen/flussdiagramme",
  title: "Flussdiagramm erstellen",
  parent: werkzeuge_ressourcen,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 2,
  navLabel: "Flussdiagramm",
} as const;

export const werkzeuge_ressourcen_interviewleitfaden = {
  key: "werkzeuge_ressourcen_interviewleitfaden",
  path: "/werkzeuge/ressourcen/interviewleitfaden",
  title: "Akteurinnen und Akteure identifizieren und Interviews vorbereiten",
  parent: werkzeuge_ressourcen,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 3,
  navLabel: "Interviewleitfaden",
} as const;

export const werkzeuge_ressourcen_itSysteme = {
  key: "werkzeuge_ressourcen_itSysteme",
  path: "/werkzeuge/ressourcen/it-systeme",
  title: "IT-Systeme gemeinsam erfassen",
  parent: werkzeuge_ressourcen,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 4,
  navLabel: "IT-Systeme erfassen",
} as const;

export const werkzeuge_ressourcen_technischeUmsetzbarkeit = {
  key: "werkzeuge_ressourcen_technischeUmsetzbarkeit",
  path: "/werkzeuge/ressourcen/technische-umsetzbarkeit",
  title: "Technische Umsetzbarkeit sicherstellen",
  parent: werkzeuge_ressourcen,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 5,
  navLabel: "Technische Umsetzbarkeit",
} as const;

export const werkzeuge_ressourcen_visualisierungen = {
  key: "werkzeuge_ressourcen_visualisierungen",
  path: "/werkzeuge/ressourcen/visualisierungen",
  title: "Beispiele für Visualisierungen",
  parent: werkzeuge_ressourcen,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 1,
  navLabel: "Visualisierungen",
} as const;

export const allRoutes = [
  barrierefreiheit,
  begleitungen,
  bessereRechtsetzung,
  datenschutz,
  dev,
  dev_astroKomponenten,
  dev_kernKomponenten,
  home,
  impressum,
  kontakt,
  qualitaetskriterien,
  schulungen,
  sitemap,
  staging,
  ueber,
  ueber_aktuelleMeldungen,
  ueber_daranArbeitenWir,
  ueber_fruehphase,
  ueber_neueFruehphase,
  ueber_zahlenUndFakten,
  werkzeuge,
  werkzeuge_buergerzentriertheit,
  werkzeuge_digitaltauglichkeit,
  werkzeuge_digitaltauglichkeit_beispiele,
  werkzeuge_kiInDerRechtsetzung,
  werkzeuge_kiPrototypen,
  werkzeuge_kiPrototypen_pflichten,
  werkzeuge_kiPrototypen_potenziale,
  werkzeuge_kiPrototypen_rechtErkunden,
  werkzeuge_kiPrototypen_visualisieren,
  werkzeuge_kiPrototypen_visualisieren_erstellen,
  werkzeuge_praxistauglichkeit,
  werkzeuge_ressourcen,
  werkzeuge_ressourcen_flussdiagramme,
  werkzeuge_ressourcen_interviewleitfaden,
  werkzeuge_ressourcen_itSysteme,
  werkzeuge_ressourcen_technischeUmsetzbarkeit,
  werkzeuge_ressourcen_visualisierungen,
] as const;
