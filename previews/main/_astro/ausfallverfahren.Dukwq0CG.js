var e=`---
summary: "Das Ausfallverfahren für die Beförderung von Schaumwein unter Steueraussetzung mit Versender, Hauptzollamt, Beförderer und Empfänger, wenn das EDV-gestützte Beförderungs- und Kontrollsystem nicht verfügbar ist: Ausfalldokument, Annullierung, Nachholen des e-VD, Eingangsdokument und Ersatznachweis."
nodes: {
  "start": {
    "details": "Das EDV-System steht nicht zur Verfügung; befördert werden darf nur mit einem Ausfalldokument.",
    "refs": [{ "label": "§24 I", "href": "{{ELI}}#art-z24_abs-z1" }]
  },
  "veroeffentlicht": {
    "details": "Handelt es sich um einen vom ITZBund veröffentlichten Ausfall?",
    "refs": [{ "label": "§24 II S.2", "href": "{{ELI}}#art-z24_abs-z2" }]
  },
  "ausfalldok": {
    "details": "Der Versender fertigt vor Beginn der Beförderung ein Ausfalldokument in 3 Exemplaren: das 1. für die eigenen Aufzeichnungen, das 2. unverzüglich an das Hauptzollamt. Auf Verlangen ist die Beförderung vorab anzuzeigen bzw. das Dokument vorzulegen.",
    "refs": [
      { "label": "§24 III", "href": "{{ELI}}#art-z24_abs-z3" },
      { "label": "§24 IV", "href": "{{ELI}}#art-z24_abs-z4" }
    ]
  },
  "annullieren": {
    "details": "Annulliert der Versender, solange die Beförderung noch nicht begonnen hat?",
    "refs": [{ "label": "§25 I", "href": "{{ELI}}#art-z25_abs-z1" }]
  },
  "annulliert": {
    "details": "Annullierungsdokument in 2 Exemplaren: das 1. für die eigenen Aufzeichnungen, mit dem 2. wird das Hauptzollamt unverzüglich unterrichtet. Später wird elektronisch annulliert.",
    "refs": [
      { "label": "§25 II", "href": "{{ELI}}#art-z25_abs-z2" },
      { "label": "§25 III", "href": "{{ELI}}#art-z25_abs-z3" }
    ]
  },
  "wiederVorEnde": {
    "details": "Ist das EDV-System vor Beendigung der Beförderung wieder verfügbar?"
  },
  "entwurf": {
    "details": "Der Versender übermittelt unverzüglich für alle Ausfall-Beförderungen einen Entwurf des e-VD mit den Daten des Ausfalldokuments. Danach trägt er den Referenzcode unverzüglich auf der 1. Ausfertigung ein.",
    "refs": [
      { "label": "§24 V", "href": "{{ELI}}#art-z24_abs-z5" },
      { "label": "§24 VII S.1", "href": "{{ELI}}#art-z24_abs-z7" }
    ]
  },
  "unterrichtet": {
    "details": "Das Hauptzollamt wird vor der ersten Beförderung schriftlich über den Ausfall unterrichtet.",
    "refs": [{ "label": "§24 II S.1", "href": "{{ELI}}#art-z24_abs-z2" }]
  },
  "evd": {
    "details": "Das Hauptzollamt prüft den Entwurf und übermittelt das e-VD (§ 16 II, V entsprechend). Das e-VD tritt an die Stelle des Ausfalldokuments; der Referenzcode geht über den Versender an den Beförderer.",
    "refs": [
      { "label": "§24 V S.2", "href": "{{ELI}}#art-z24_abs-z5" },
      { "label": "§24 VI", "href": "{{ELI}}#art-z24_abs-z6" }
    ]
  },
  "bestaetigt": {
    "details": "Das Hauptzollamt bestätigt die 3 Exemplare und gibt die 1. Ausfertigung zurück. Ohne fristgerechte Eingangsmeldung geht die 2. Ausfertigung über das Hauptzollamt des Versenders an diesen. Ist das EDV-System wieder verfügbar (Entwurf des e-VD nach § 24 V) und liegt das e-VD vor, folgt die Eingangsmeldung; sonst der Ersatznachweis.",
    "refs": [{ "label": "§27 II", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "nachweis": {
    "details": "Die Eingangsmeldung gilt als Nachweis der Beendigung der Beförderung.",
    "refs": [{ "label": "§21 VI", "href": "{{ELI}}#art-z21_abs-z6" }]
  },
  "ersatz": {
    "details": "Liegt keine Eingangsmeldung nach § 27 vor, bestätigt das Hauptzollamt die Beendigung, wenn ein Ersatznachweis hinreichend belegt, dass der Bestimmungsort erreicht wurde, insbesondere ein vom Empfänger vorgelegtes Dokument mit den Angaben einer Eingangsmeldung.",
    "refs": [
      { "label": "§28 I Nr.1", "href": "{{ELI}}#art-z28_abs-z1" },
      { "label": "§28 II", "href": "{{ELI}}#art-z28_abs-z2" }
    ]
  },
  "mitfuehren": {
    "details": "Die Beförderung beginnt; der Beförderer führt die 3. Ausfertigung des Ausfalldokuments mit.",
    "refs": [{ "label": "§24 III S.4", "href": "{{ELI}}#art-z24_abs-z3" }]
  },
  "referenzBF": {
    "details": "Der Referenzcode wird dem Beförderer unverzüglich mitgeteilt; er trägt ihn auf der 3. Ausfertigung ein, wenn er keinen Ausdruck des e-VD hat. Das gilt als Nachweis nach § 16 III S.1.",
    "refs": [{ "label": "§24 VII S.2, 3", "href": "{{ELI}}#art-z24_abs-z7" }]
  },
  "eingangsmeldung": {
    "details": "Der Empfänger übermittelt die Eingangsmeldung nach § 21. Nach einem Eingangsdokument geschieht das unverzüglich und mit dessen Daten.",
    "refs": [
      { "label": "§24 VII S.4", "href": "{{ELI}}#art-z24_abs-z7" },
      { "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }
    ]
  },
  "eingangsdok": {
    "details": "Ist die Eingangsmeldung nicht fristgerecht möglich, fertigt der Empfänger unverzüglich ein Eingangsdokument in 3 Exemplaren und legt es dem Hauptzollamt vor (Frist wie § 21 I).",
    "refs": [
      { "label": "§27 I", "href": "{{ELI}}#art-z27_abs-z1" },
      { "label": "§27 II S.1", "href": "{{ELI}}#art-z27_abs-z2" }
    ]
  }
}
---
swimlane-beta TD
    subgraph VS["Versender"]
        start(["EDV-System nicht verfügbar"])
        veroeffentlicht{"Veröffentlichter Ausfall?"}
        ausfalldok["Ausfalldokument erstellen"]
        annullieren{"Annullierung vor Beginn?"}
        annulliert(["Annullierungsdokument"])
        wiederVorEnde{"System vor Ende<br/>wieder verfügbar?"}
        entwurf["Entwurf des e-VD<br/>nachreichen"]
    end

    subgraph HZA["Hauptzollamt"]
        unterrichtet["Unterrichtung über<br/>den Ausfall"]
        evd["Prüfung und e-VD"]
        bestaetigt["Bestätigung des<br/>Eingangsdokuments"]
        nachweis(["Nachweis der Beendigung"])
        ersatz(["Bestätigung per<br/>Ersatznachweis"])
    end

    subgraph BF["Beförderer"]
        mitfuehren["Beförderung mit<br/>Ausfalldokument"]
        referenzBF["Referenzcode eintragen"]
    end

    subgraph EM["Empfänger"]
        eingangsmeldung["Eingangsmeldung"]
        eingangsdok["Eingangsdokument"]
    end

    start --> veroeffentlicht
    veroeffentlicht -->|Nein| unterrichtet
    unterrichtet --> ausfalldok
    veroeffentlicht -->|Ja| ausfalldok
    ausfalldok --> annullieren
    annullieren -->|Ja| annulliert
    annullieren -->|Nein| mitfuehren
    mitfuehren --> wiederVorEnde
    wiederVorEnde -->|Ja| entwurf
    entwurf --> evd
    evd -->|Referenzcode| referenzBF
    referenzBF --> eingangsmeldung
    eingangsmeldung --> nachweis
    wiederVorEnde -->|Nein| eingangsdok
    eingangsdok --> bestaetigt
    bestaetigt -->|"e-VD liegt vor"| eingangsmeldung
    bestaetigt -->|"keine Eingangsmeldung"| ersatz

    annulliert ~~~ mitfuehren
    ersatz ~~~ entwurf

    style nachweis fill:#d4edda,stroke:#2d8a4a
    style ersatz fill:#fff3cd,stroke:#c9a227
    style annulliert fill:#f8d7da,stroke:#c0392b
`;export{e as default};