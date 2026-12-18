var e=`---
summary: "Das Indizierungsverfahren der Prüfstelle für jugendgefährdende Medien nach §§21, 23 und 25 JuSchG mit antragstellender Stelle, zentraler Aufsichtsstelle der Länder und Betroffenen: vom Antrag über Anhörung und vereinfachtes Verfahren bis zur Zustellung und Klage."
nodes: {
  "antrag": {
    "details": "Antrag einer antragsberechtigten Stelle, oder Anregung einer anderen Behörde oder eines anerkannten Trägers der freien Jugendhilfe, wenn der Vorsitz das Verfahren im Interesse des Jugendschutzes für geboten hält.",
    "refs": [
      { "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" },
      { "label": "§21 IV", "href": "{{ELI}}#art-z21_abs-z4" }
    ]
  },
  "klageBehoerde": {
    "details": "Die antragstellende Behörde kann im Verwaltungsrechtsweg gegen die Nichtaufnahme klagen.",
    "refs": [{ "label": "§25 II", "href": "{{ELI}}#art-z25_abs-z2" }]
  },
  "stellungZAS": {
    "details": "Vor der Aufnahme eines digitalen Dienstes erhält die zentrale Aufsichtsstelle Gelegenheit zur unverzüglichen Stellungnahme. Die Prüfstelle berücksichtigt sie maßgeblich; liegt nach 5 Werktagen keine Stellungnahme vor, kann sie ohne sie entscheiden.",
    "refs": [{ "label": "§21 VI", "href": "{{ELI}}#art-z21_abs-z6" }]
  },
  "vonAmts": {
    "details": "Auf Veranlassung des Vorsitzes, z.B. wenn die Inhaltsgleichheit zweifelhaft ist oder die Voraussetzungen für die Aufnahme in die Liste entfallen sind.",
    "refs": [{ "label": "§21 V", "href": "{{ELI}}#art-z21_abs-z5" }]
  },
  "offensichtlich": {
    "details": "Kommt eine Aufnahme in die Liste oder eine Streichung offensichtlich nicht in Betracht?",
    "refs": [{ "label": "§21 III", "href": "{{ELI}}#art-z21_abs-z3" }]
  },
  "eingestellt": {
    "details": "Der Vorsitz kann das Verfahren einstellen. Klage der antragstellenden Behörde möglich.",
    "refs": [
      { "label": "§21 III", "href": "{{ELI}}#art-z21_abs-z3" },
      { "label": "§25 II", "href": "{{ELI}}#art-z25_abs-z2" }
    ]
  },
  "vereinfacht": {
    "details": "Ist das Medium offensichtlich jugendgefährdend (Nr. 1), oder geht es um einen digitalen Dienst und liegt ein Antrag oder eine Stellungnahme der zentralen Aufsichtsstelle vor (Nr. 2)? Nicht für die Aufnahme nach § 22.",
    "refs": [
      { "label": "§23 I S.1", "href": "{{ELI}}#art-z23_abs-z1" },
      { "label": "§23 II", "href": "{{ELI}}#art-z23_abs-z2" }
    ]
  },
  "einstimmig": {
    "details": "Entscheiden der Vorsitz und zwei weitere Mitglieder, von denen eines den Gruppen des § 19 II Nr. 1-4 angehört, einstimmig?",
    "refs": [{ "label": "§23 I S.2-3", "href": "{{ELI}}#art-z23_abs-z1" }]
  },
  "zustellung": {
    "details": "Zustellung an Urheber, Nutzungsrechtsinhaber bzw. Anbieter und antragstellende Behörde, mit den Verbreitungs- und Werbebeschränkungen. Die Begründung wird beigefügt oder binnen einer Woche nachgereicht; die Entscheidung wird u.a. der zentralen Aufsichtsstelle übermittelt.",
    "refs": [{ "label": "§21 VIII", "href": "{{ELI}}#art-z21_abs-z8" }]
  },
  "voll": {
    "details": "Die Prüfstelle entscheidet in voller Besetzung. Die Aufnahme in die Liste erfordert eine Mehrheit von zwei Dritteln.",
    "refs": [
      { "label": "§23 I S.4", "href": "{{ELI}}#art-z23_abs-z1" },
      { "label": "§19 V", "href": "{{ELI}}#art-z19_abs-z5" },
      { "label": "§19 VI", "href": "{{ELI}}#art-z19_abs-z6" }
    ]
  },
  "vollNachAntrag": {
    "refs": [{ "label": "§23 III", "href": "{{ELI}}#art-z23_abs-z3" }]
  },
  "anhoerung": {
    "details": "Soweit die Anschriften bekannt oder mit zumutbarem Aufwand ermittelbar sind.",
    "refs": [{ "label": "§21 VII", "href": "{{ELI}}#art-z21_abs-z7" }]
  },
  "antragVoll": {
    "details": "Beantragen die Betroffenen binnen eines Monats nach Zustellung eine Entscheidung in voller Besetzung?",
    "refs": [{ "label": "§23 III", "href": "{{ELI}}#art-z23_abs-z3" }]
  },
  "keineKlage": {
    "refs": [{ "label": "§25 IV S.2", "href": "{{ELI}}#art-z25_abs-z4" }]
  },
  "klage": {
    "details": "Klage im Verwaltungsrechtsweg gegen die Aufnahme oder die Ablehnung der Streichung, gegen den Bund, vertreten durch die Bundeszentrale. Die Klage hat keine aufschiebende Wirkung.",
    "refs": [
      { "label": "§25 I", "href": "{{ELI}}#art-z25_abs-z1" },
      { "label": "§25 III", "href": "{{ELI}}#art-z25_abs-z3" },
      { "label": "§25 IV", "href": "{{ELI}}#art-z25_abs-z4" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsberechtigte oder anregende Stelle"]
        antrag(["Antrag oder Anregung"])
        klageBehoerde(["Klage gegen Nichtaufnahme"])
    end

    subgraph ZAS["Zentrale Aufsichtsstelle der Länder für den Jugendmedienschutz"]
        stellungZAS["Stellungnahme"]
    end

    subgraph PS["Prüfstelle für jugendgefährdende Medien"]
        vonAmts(["Verfahren von Amts wegen"])
        offensichtlich{"Offensichtlich<br/>aussichtslos?"}
        eingestellt(["Einstellung möglich"])
        vereinfacht{"Vereinfachtes Verfahren?"}
        einstimmig{"Einstimmig?"}
        zustellung["Zustellung der Entscheidung"]
    end

    subgraph PV["Prüfstelle in voller Besetzung"]
        voll["Entscheidung in<br/>voller Besetzung"]
        vollNachAntrag["Entscheidung in<br/>voller Besetzung"]
    end

    subgraph BT["Urheber, Nutzungsrechtsinhaber, Anbieter (Betroffene)"]
        anhoerung["Gelegenheit zur<br/>Stellungnahme"]
        antragVoll{"Antrag auf volle<br/>Besetzung?"}
        keineKlage(["Klage erst nach Entscheidung<br/>in voller Besetzung"])
        klage(["Klage im<br/>Verwaltungsrechtsweg"])
    end

    antrag --> offensichtlich
    vonAmts --> offensichtlich
    offensichtlich -->|Ja| eingestellt
    offensichtlich -->|Nein| anhoerung
    offensichtlich -.->|"Nein: digitaler Dienst"| stellungZAS
    stellungZAS -.-> vereinfacht
    anhoerung --> vereinfacht
    vereinfacht -->|Ja| einstimmig
    vereinfacht -->|Nein| voll
    einstimmig -->|"Nein"| voll
    einstimmig -->|"Ja"| zustellung
    voll --> zustellung
    zustellung -->|"vereinfachtes Verfahren"| antragVoll
    zustellung -->|"nach voller Besetzung"| klage
    zustellung -.->|"Nichtaufnahme"| klageBehoerde
    antragVoll -->|Ja| vollNachAntrag
    antragVoll -->|Nein| keineKlage
    vollNachAntrag --> klage

    style eingestellt fill:#f8d7da,stroke:#c0392b
    style keineKlage fill:#fff3cd,stroke:#c9a227
    style klage fill:#fff3cd,stroke:#c9a227
    style klageBehoerde fill:#fff3cd,stroke:#c9a227
`;export{e as default};