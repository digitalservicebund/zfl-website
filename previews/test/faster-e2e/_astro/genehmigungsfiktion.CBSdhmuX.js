var e=`---
summary: "Die Entscheidungsfristen der Krankenkasse für einen Leistungsantrag nach §13 Abs. 3a SGB V und was passiert, wenn sie nicht eingehalten werden: Genehmigungsfiktion und Erstattung selbst beschaffter Leistungen."
nodes: {
  "start": {
    "details": "Leistungsberechtigte stellen bei der Krankenkasse einen Antrag auf Leistungen.",
    "refs": [{ "label": "§13 IIIa S.1", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "reha": {
    "details": "Handelt es sich um eine Leistung zur medizinischen Rehabilitation?",
    "refs": [{ "label": "§13 IIIa S.9", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "rehaEnde": {
    "details": "Für Leistungen zur medizinischen Rehabilitation gelten für Koordinierung und Erstattung selbst beschaffter Leistungen die §§ 14 bis 24 SGB IX.",
    "refs": [{ "label": "§13 IIIa S.9", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "gutachten": {
    "details": "Hält die Krankenkasse eine gutachtliche Stellungnahme für erforderlich?",
    "refs": [{ "label": "§13 IIIa S.2", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "frist3": {
    "details": "Die Krankenkasse entscheidet zügig, spätestens bis zum Ablauf von 3 Wochen nach Antragseingang.",
    "refs": [{ "label": "§13 IIIa S.1", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "einholen": {
    "details": "Die Krankenkasse holt die gutachtliche Stellungnahme unverzüglich ein und unterrichtet die Leistungsberechtigten hierüber.",
    "refs": [{ "label": "§13 IIIa S.2", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "zahn": {
    "details": "Wird ein im Bundesmantelvertrag für Zahnärzte vorgesehenes Gutachterverfahren (§ 87 Abs. 1c) durchgeführt?",
    "refs": [{ "label": "§13 IIIa S.4", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "frist5": {
    "details": "Die Krankenkasse entscheidet binnen 5 Wochen nach Antragseingang. Der Medizinische Dienst nimmt binnen 3 Wochen Stellung.",
    "refs": [
      { "label": "§13 IIIa S.1", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" },
      { "label": "§13 IIIa S.3", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }
    ]
  },
  "frist6": {
    "details": "Die Krankenkasse entscheidet binnen 6 Wochen ab Antragseingang. Der Gutachter nimmt binnen 4 Wochen Stellung.",
    "refs": [{ "label": "§13 IIIa S.4", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "entschieden": {
    "details": "Entscheidet die Krankenkasse innerhalb der jeweils maßgeblichen Frist?"
  },
  "fristgerecht": {
    "details": "Die Krankenkasse entscheidet fristgerecht über den Antrag.",
    "refs": [{ "label": "§13 IIIa S.1", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "mitteilung": {
    "details": "Hat die Krankenkasse den Leistungsberechtigten rechtzeitig schriftlich oder elektronisch einen hinreichenden Grund für die Fristüberschreitung mitgeteilt? Über Fristüberschreitungen und Kostenerstattungen berichtet die Krankenkasse dem GKV-Spitzenverband jährlich.",
    "refs": [
      { "label": "§13 IIIa S.5, S.6", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" },
      { "label": "§13 IIIa S.8", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }
    ]
  },
  "keineFiktion": {
    "refs": [{ "label": "§13 IIIa S.6", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "fiktion": {
    "details": "Nach Ablauf der Frist gilt die Leistung als genehmigt.",
    "refs": [{ "label": "§13 IIIa S.6", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  },
  "erstattung": {
    "details": "Beschaffen sich die Leistungsberechtigten nach Ablauf der Frist eine erforderliche Leistung selbst, erstattet die Krankenkasse die Kosten.",
    "refs": [{ "label": "§13 IIIa S.7", "href": "https://www.gesetze-im-internet.de/sgb_5/__13.html" }]
  }
}
---
flowchart TD
    start(["Antrag auf Leistungen"])
    reha{"Medizinische<br/>Rehabilitation?"}
    rehaEnde(["Verfahren nach SGB IX"])
    gutachten{"Gutachten erforderlich?"}
    frist3["Frist: 3 Wochen"]
    einholen["Stellungnahme einholen"]
    zahn{"Zahnärztliches<br/>Gutachterverfahren?"}
    frist5["Frist: 5 Wochen"]
    frist6["Frist: 6 Wochen"]
    entschieden{"Entscheidung<br/>innerhalb der Frist?"}
    fristgerecht(["Fristgerechte Entscheidung"])
    mitteilung{"Hinreichender Grund<br/>mitgeteilt?"}
    keineFiktion(["Keine Genehmigungsfiktion"])
    fiktion["Leistung gilt als genehmigt"]
    erstattung(["Kostenerstattung"])

    start --> reha
    reha -->|Ja| rehaEnde
    reha -->|Nein| gutachten
    gutachten -->|Nein| frist3
    gutachten -->|Ja| einholen
    einholen --> zahn
    zahn -->|Nein| frist5
    zahn -->|Ja| frist6
    frist3 --> entschieden
    frist5 --> entschieden
    frist6 --> entschieden
    entschieden -->|Ja| fristgerecht
    entschieden -->|Nein| mitteilung
    mitteilung -->|Ja| keineFiktion
    mitteilung -->|Nein| fiktion
    fiktion -->|Selbstbeschaffung| erstattung

    style rehaEnde fill:#fff3cd,stroke:#c9a227
    style fristgerecht fill:#d4edda,stroke:#2d8a4a
    style keineFiktion fill:#fff3cd,stroke:#c9a227
    style fiktion fill:#d4edda,stroke:#2d8a4a
    style erstattung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};