var e=`---
summary: "Wie die Kommission eine gesundheitliche Notlage auf Unionsebene feststellt und wieder aufhebt: Beratung durch den Beratenden Ausschuss, Information der WHO, Durchführungsrechtsakt im Prüf- oder Dringlichkeitsverfahren und die Maßnahmen, die die Feststellung ermöglicht."
nodes: {
  "beratung": {
    "details": "Stellungnahme zur Feststellung auf Ersuchen der Kommission oder des Gesundheitssicherheitsausschusses. Der Ausschuss tritt auch auf Ersuchen eines Mitgliedstaats zusammen.",
    "refs": [
      { "label": "Art. 24 Abs. 1 Buchst. a", "href": "{{ELI}}#024.001" },
      { "label": "Art. 24 Abs. 5", "href": "{{ELI}}#024.005" }
    ]
  },
  "start": {
    "refs": [{ "label": "Art. 2 Abs. 1", "href": "{{ELI}}#002.001" }]
  },
  "entscheidung": {
    "details": "Beabsichtigt die Kommission nach ihrem Ermessen, eine gesundheitliche Notlage auf Unionsebene festzustellen, nach Berücksichtigung etwaiger Gutachten von ECDC, Agenturen oder Beratendem Ausschuss?",
    "refs": [{ "label": "Art. 23 Abs. 1", "href": "{{ELI}}#023.001" }]
  },
  "keine": {
    "details": "Die Reaktion wird nach Art. 21 koordiniert.",
    "refs": [{ "label": "Art. 21", "href": "{{ELI}}#art_21" }]
  },
  "dringlich": {
    "details": "Liegt wegen der Schwere oder der Ausbreitungsgeschwindigkeit ein Fall äußerster Dringlichkeit vor?",
    "refs": [{ "label": "Art. 23 Abs. 4", "href": "{{ELI}}#023.004" }]
  },
  "sofort": {
    "details": "Durchführungsrechtsakt mit sofortiger Wirkung im Dringlichkeitsverfahren.",
    "refs": [
      { "label": "Art. 23 Abs. 4", "href": "{{ELI}}#023.004" },
      { "label": "Art. 29 Abs. 3", "href": "{{ELI}}#029.003" }
    ]
  },
  "festgestellt": {
    "details": "Die Feststellung ermöglicht u.a. Maßnahmen zu Arzneimitteln und Medizinprodukten, Mechanismen für medizinische Gegenmaßnahmen, den Einsatz der EU-Gesundheits-Taskforce über das ECDC und die Aktivierung der IPCR.",
    "refs": [{ "label": "Art. 25", "href": "{{ELI}}#art_25" }]
  },
  "aufhebung": {
    "details": "Aufhebung, sobald die Bedingung nach Abs. 1 nicht mehr erfüllt ist, ebenfalls per Durchführungsrechtsakt. Eine Stellungnahme des Beratenden Ausschusses ist möglich.",
    "refs": [
      { "label": "Art. 23 Abs. 2", "href": "{{ELI}}#023.002" },
      { "label": "Art. 23 Abs. 4", "href": "{{ELI}}#023.004" },
      { "label": "Art. 24 Abs. 1 Buchst. b", "href": "{{ELI}}#024.001" }
    ]
  },
  "who": {
    "details": "Die WHO erhält vor der Feststellung die Lageanalyse der Kommission und die Information über ihre Absicht.",
    "refs": [{ "label": "Art. 23 Abs. 3", "href": "{{ELI}}#023.003" }]
  },
  "pruef": {
    "details": "Ohne Stellungnahme des Ausschusses wird der Durchführungsrechtsakt nicht erlassen.",
    "refs": [
      { "label": "Art. 23 Abs. 4", "href": "{{ELI}}#023.004" },
      { "label": "Art. 29 Abs. 2", "href": "{{ELI}}#029.002" }
    ]
  }
}
---
swimlane-beta TD
    subgraph BA["Beratender Ausschuss"]
        beratung["Stellungnahme zur<br/>Feststellung"]
    end

    subgraph KOM["Kommission"]
        start(["Schwerwiegende grenzüberschreitende<br/>Gesundheitsgefahr"])
        entscheidung{"Feststellung<br/>beabsichtigt?"}
        keine(["Keine Feststellung"])
        dringlich{"Äußerste Dringlichkeit?"}
        sofort["Dringlichkeitsverfahren"]
        festgestellt["Notlage festgestellt"]
        aufhebung(["Aufhebung der Feststellung"])
    end

    subgraph WHO["WHO"]
        who["Erhält Lageanalyse"]
    end

    subgraph AUS["Ausschuss nach Art. 29"]
        pruef["Prüfverfahren"]
    end

    start -.->|"Ersuchen"| beratung
    beratung --> entscheidung
    entscheidung -->|Nein| keine
    entscheidung -->|Ja| who
    who --> dringlich
    dringlich -->|Ja| sofort
    dringlich -->|Nein| pruef
    sofort --> festgestellt
    pruef -->|"Stellungnahme"| festgestellt
    festgestellt --> aufhebung

    style keine fill:#fff3cd,stroke:#c9a227
    style festgestellt fill:#d4edda,stroke:#2d8a4a
    style aufhebung fill:#fff3cd,stroke:#c9a227
`;export{e as default};