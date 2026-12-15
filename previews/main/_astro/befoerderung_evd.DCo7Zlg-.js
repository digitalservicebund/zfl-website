var e=`---
summary: "Der reguläre Ablauf der Beförderung von Schaumwein unter Steueraussetzung mittels elektronischem Verwaltungsdokument (e-VD) und die Aufgaben von Versender, Hauptzollamt, Beförderer und Empfänger, von der Übermittlung des Entwurfs bis zur Eingangsmeldung."
nodes: {
  "entwurf": {
    "details": "Der Versender übermittelt vor Beginn der Beförderung einen Entwurf des e-VD über das EDV-System.",
    "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "evdErhalten": {
    "details": "Das e-VD mit eindeutigem Referenzcode liegt vor.",
    "refs": [{ "label": "§16 II S.3", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "begonnen": {
    "details": "Hat die Beförderung bereits begonnen? Falls nicht, kann der Versender annullieren."
  },
  "annullierung": {
    "details": "Der Versender übermittelt den Entwurf einer elektronischen Annullierungsmeldung.",
    "refs": [{ "label": "§19 II", "href": "{{ELI}}#art-z19_abs-z2" }]
  },
  "annulliert": {
    "details": "Das e-VD ist annulliert; die Beförderung entfällt.",
    "refs": [{ "label": "§19 I", "href": "{{ELI}}#art-z19_abs-z1" }]
  },
  "eingangVS": {
    "refs": [{ "label": "§21 II S.4", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "pruefungEntwurf": {
    "details": "Das Hauptzollamt prüft die Angaben automatisiert, bei Einfuhr zusätzlich durch Abgleich mit der Zollanmeldung.",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "beanstandungVS": {
    "refs": [{ "label": "§16 II S.4", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "beanstandungAnn": {
    "refs": [{ "label": "§19 III S.3", "href": "{{ELI}}#art-z19_abs-z3" }]
  },
  "pruefungAnnullierung": {
    "refs": [{ "label": "§19 III", "href": "{{ELI}}#art-z19_abs-z3" }]
  },
  "pruefungEingang": {
    "details": "Das Hauptzollamt prüft die Eingangsmeldung automatisiert.",
    "refs": [{ "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "beanstandungEM": {
    "refs": [{ "label": "§21 II S.3", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "nachweis": {
    "details": "Die Eingangsmeldung gilt als Nachweis der Beendigung der Beförderung.",
    "refs": [{ "label": "§21 VI", "href": "{{ELI}}#art-z21_abs-z6" }]
  },
  "referenzcode": {
    "details": "Der Beförderer führt den eindeutigen Referenzcode mit und teilt ihn auf Verlangen mit.",
    "refs": [{ "label": "§16 III", "href": "{{ELI}}#art-z16_abs-z3" }]
  },
  "evdEM": {
    "details": "Der Empfänger erhält das e-VD, wenn er Steuerlagerinhaber ist.",
    "refs": [{ "label": "§16 V", "href": "{{ELI}}#art-z16_abs-z5" }]
  },
  "eingangsmeldung": {
    "details": "Der Empfänger übermittelt nach Aufnahme der Waren die Eingangsmeldung: unverzüglich, spätestens 5 Werktage nach Beendigung der Beförderung.",
    "refs": [{ "label": "§21 I", "href": "{{ELI}}#art-z21_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph VS["Versender"]
        start(["Beförderung unter<br/>Steueraussetzung geplant"])
        entwurf["Entwurf des e-VD"]
        evdErhalten["e-VD liegt vor"]
        begonnen{"Beförderung begonnen?"}
        annullierung["Annullierungsmeldung"]
        annulliert(["e-VD annulliert"])
        eingangVS(["Erhält Eingangsmeldung"])
    end

    subgraph HZA["Hauptzollamt"]
        pruefungEntwurf{"Prüfung des Entwurfs"}
        beanstandungVS(["Beanstandung an Versender"])
        beanstandungAnn(["Beanstandung an Versender"])
        pruefungAnnullierung{"Prüfung der Annullierung"}
        pruefungEingang{"Prüfung der Eingangsmeldung"}
        beanstandungEM(["Beanstandung an Empfänger"])
        nachweis(["Nachweis der Beendigung"])
    end

    subgraph BF["Beförderer"]
        referenzcode["Referenzcode mitführen"]
    end

    subgraph EM["Empfänger"]
        evdEM(["Erhält e-VD"])
        eingangsmeldung["Eingangsmeldung"]
    end

    start --> entwurf
    entwurf --> pruefungEntwurf
    pruefungEntwurf -->|Beanstandung| beanstandungVS
    pruefungEntwurf -->|Keine Beanstandung| evdErhalten
    pruefungEntwurf -.->|Keine Beanstandung| evdEM
    evdErhalten --> begonnen
    begonnen -->|"Nein: Annullierung"| annullierung
    annullierung --> pruefungAnnullierung
    pruefungAnnullierung -->|Beanstandung| beanstandungAnn
    pruefungAnnullierung -->|Keine Beanstandung| annulliert
    begonnen -->|Ja| referenzcode
    referenzcode --> eingangsmeldung
    eingangsmeldung --> pruefungEingang
    pruefungEingang -->|Beanstandung| beanstandungEM
    pruefungEingang -->|Keine Beanstandung| nachweis
    nachweis -.-> eingangVS
    annulliert ~~~ referenzcode
    beanstandungEM ~~~ nachweis

    style nachweis fill:#d4edda,stroke:#2d8a4a
    style annulliert fill:#f8d7da,stroke:#c0392b
    style beanstandungVS fill:#fff3cd,stroke:#c9a227
    style beanstandungEM fill:#fff3cd,stroke:#c9a227
    style beanstandungAnn fill:#fff3cd,stroke:#c9a227
`;export{e as default};