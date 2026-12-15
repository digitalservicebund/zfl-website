var e=`---
summary: "Der Meldeweg bei Vorfällen nach §18 KRITIS-Dachgesetz: Erstmeldung des Betreibers binnen 24 Stunden an die gemeinsame Meldestelle von BSI und BBK, Aktualisierung und Abschlussbericht, Rückmeldung des BBK sowie Weitergabe an zuständige Behörden, Länder und EU-Ebene."
nodes: {
  "start": {
    "details": "Ereignis, das die kritische Dienstleistung erheblich beeinträchtigt oder beeinträchtigen könnte, z. B. Ausfall der Versorgung in einem Krankenhaus; reine IT-Sicherheitsvorfälle sind nicht erfasst.",
    "refs": [{ "label": "§2 Nr. 9", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "erstmeldung": {
    "details": "Erstmeldung an das BBK über die gemeinsame Meldestelle von BSI und BBK: unverzüglich, spätestens 24 Stunden nach Kenntnis, mit Zahl der Betroffenen, Dauer und Gebiet. Andere Meldepflichten bleiben bestehen.",
    "refs": [
      { "label": "§18 I S.1", "href": "{{ELI}}#art-z18_abs-z1" },
      { "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" },
      { "label": "§18 I S.4", "href": "{{ELI}}#art-z18_abs-z1" }
    ]
  },
  "update": {
    "details": "Bei andauerndem Vorfall.",
    "refs": [{ "label": "§18 I S.2", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "bericht": {
    "details": "Spätestens 1 Monat nach Kenntnis.",
    "refs": [{ "label": "§18 I S.3", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "eingang": {
    "details": "Eingangsbestätigung und sachdienliche Folgeinformationen (z. B. Leitlinien zur Reaktion), unverzüglich.",
    "refs": [{ "label": "§18 VI", "href": "{{ELI}}#art-z18_abs-z6" }]
  },
  "auswertung": {
    "details": "Bei öffentlichem Interesse gegebenenfalls Information der Öffentlichkeit.",
    "refs": [{ "label": "§18 IX", "href": "{{ELI}}#art-z18_abs-z9" }]
  },
  "zb": {
    "details": "Zuständige Behörden, zentrale Ansprechpartner der Länder und Ministerien nach § 11 I erhalten Auswertungen und Lagebilder.",
    "refs": [
      { "label": "§18 VII", "href": "{{ELI}}#art-z18_abs-z7" },
      { "label": "§18 VIII", "href": "{{ELI}}#art-z18_abs-z8" }
    ]
  },
  "anlauf": {
    "details": "Bei (möglichen) erheblichen Auswirkungen in mindestens einem anderen Mitgliedstaat unterrichtet das BBK die zentralen Anlaufstellen der betroffenen Mitgliedstaaten. Bei Auswirkungen in mindestens 6 Mitgliedstaaten zusätzlich Meldung an die Europäische Kommission.",
    "refs": [
      { "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" },
      { "label": "§18 V", "href": "{{ELI}}#art-z18_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph BT["Betreiber kritischer Anlagen"]
        start(["Vorfall tritt ein"])
        erstmeldung["Erstmeldung binnen<br/>24 Stunden"]
        update["Erstmeldung aktualisieren"]
        bericht(["Ausführlicher Bericht"])
    end

    subgraph BBK["BBK"]
        eingang["Eingangsbestätigung"]
        auswertung["Auswertungen und Lagebilder"]
    end

    subgraph ZB["Zuständige Behörden und Länder"]
        zb(["Erhalten Auswertungen<br/>und Lagebilder"])
    end

    subgraph EU["EU-Ebene"]
        anlauf(["Unterrichtung der<br/>Mitgliedstaaten"])
    end

    start --> erstmeldung
    erstmeldung --> eingang
    erstmeldung --> update
    update --> bericht
    eingang --> auswertung
    eingang -->|"Auswirkung im EU-Ausland"| anlauf
    auswertung --> zb

    style bericht fill:#d4edda,stroke:#2d8a4a
    style zb fill:#d4edda,stroke:#2d8a4a
    style anlauf fill:#d4edda,stroke:#2d8a4a
`;export{e as default};