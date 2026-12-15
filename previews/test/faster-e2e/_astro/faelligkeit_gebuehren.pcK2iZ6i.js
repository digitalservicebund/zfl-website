var e=`---
summary: "Wann Gerichtsgebühren je nach Verfahrensart nach §§ 6 und 9 GKG fällig werden, etwa mit Einreichung der Klageschrift, mit einer gerichtlichen Entscheidung oder bei Beendigung, Ruhen bzw. Aussetzung des Verfahrens vor den Arbeitsgerichten."
nodes: {
  "START": {
    "details": "In welcher Verfahrensart ist die Gebühr entstanden: bürgerliche Rechtsstreitigkeit, Insolvenz- oder Verteilungsverfahren, Rechtsmittel des gewerblichen Rechtsschutzes, Verwaltungs-, Finanz- oder Sozialgerichtsbarkeit; Verfahren vor den Gerichten für Arbeitssachen; oder setzt die Gebühr eine gerichtliche Entscheidung oder Handlung voraus?"
  },
  "ALLGEMEIN": {
    "details": "Die Verfahrensgebühr wird mit Einreichung der Klage-, Antrags-, Einspruchs- oder Rechtsmittelschrift oder mit der Erklärung zu Protokoll fällig.",
    "refs": [{ "label": "§6 I S.1", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "ARBG": {
    "details": "In Verfahren vor den Gerichten für Arbeitssachen richtet sich die Fälligkeit nach § 9.",
    "refs": [{ "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "ENTSCHEIDUNG": {
    "details": "Setzt die Gebühr eine gerichtliche Entscheidung oder Handlung voraus, wird sie mit dieser Entscheidung oder Handlung fällig.",
    "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "ZUGELASSEN": {
    "details": "Wurde das Rechtsmittel erst durch das Rechtsmittelgericht zugelassen?"
  },
  "ZULASSUNG": {
    "details": "Die Verfahrensgebühr wird abweichend erst mit der Zulassung fällig.",
    "refs": [{ "label": "§6 I S.2", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "SONSTIGE": {
    "details": "Liegt einer der Beendigungs- oder Ruhetatbestände des §9 III vor?",
    "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "FAELLIG1": {
    "details": "Eine unbedingte Kostenentscheidung ist ergangen.",
    "refs": [{ "label": "§9 III Nr.1", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "FAELLIG2": {
    "details": "Das Verfahren oder der Rechtszug ist durch Vergleich oder Rücknahme beendet.",
    "refs": [{ "label": "§9 III Nr.2", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "FAELLIG3": {
    "details": "Das Verfahren ruht oder wird 6 Monate nicht betrieben.",
    "refs": [{ "label": "§9 III Nr.3", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "FAELLIG4": {
    "details": "Das Verfahren ist 6 Monate unterbrochen oder ausgesetzt.",
    "refs": [{ "label": "§9 III Nr.4", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "FAELLIG5": {
    "details": "Das Verfahren ist durch anderweitige Erledigung beendet.",
    "refs": [{ "label": "§9 III Nr.5", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "DOKPAUSCHALE": {
    "details": "Dokumentenpauschale und Versendungsauslagen werden stets sofort mit ihrer Entstehung fällig.",
    "refs": [{ "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" }]
  }
}
---
flowchart TD
    S0(["Gerichtsgebühr ist entstanden"])
    START{"Verfahrensart?"}
    ALLGEMEIN["Fällig mit Einreichung"]
    ARBG["Sonderregel für<br/>Arbeitssachen"]
    ENTSCHEIDUNG(["Fällig mit Entscheidung<br/>oder Handlung"])
    ZUGELASSEN{"Rechtsmittel erst vom<br/>Rechtsmittelgericht<br/>zugelassen?"}
    ZULASSUNG(["Fällig mit Zulassung"])
    ENDE_ALLGEMEIN(["Fälligkeit wie oben"])
    SONSTIGE{"Beendigungs- oder<br/>Ruhetatbestand?"}
    FAELLIG1["Gebühren und Auslagen fällig"]
    FAELLIG2["Gebühren und Auslagen fällig"]
    FAELLIG3["Gebühren und Auslagen fällig"]
    FAELLIG4["Gebühren und Auslagen fällig"]
    FAELLIG5["Gebühren und Auslagen fällig"]
    NOCH_NICHT(["Gebühr noch nicht fällig"])
    DOKPAUSCHALE(["Dokumentenpauschale und<br/>Versendungsauslagen<br/>sofort fällig"])

    S0 --> START
    START -->|"Allgemeine Verfahren"| ALLGEMEIN
    START -->|"Arbeitssachen"| ARBG
    START -->|"Entscheidungsgebühr"| ENTSCHEIDUNG
    ALLGEMEIN --> ZUGELASSEN
    ZUGELASSEN -->|Ja| ZULASSUNG
    ZUGELASSEN -->|Nein| ENDE_ALLGEMEIN
    ARBG --> SONSTIGE
    SONSTIGE -->|"Kostenentscheidung"| FAELLIG1
    SONSTIGE -->|"Vergleich, Rücknahme"| FAELLIG2
    SONSTIGE -->|"Ruhen, Nichtbetreiben"| FAELLIG3
    SONSTIGE -->|"Unterbrechung, Aussetzung"| FAELLIG4
    SONSTIGE -->|"Anderweitige Erledigung"| FAELLIG5
    SONSTIGE -->|"Keiner erfüllt"| NOCH_NICHT
    FAELLIG1 --> DOKPAUSCHALE
    FAELLIG2 --> DOKPAUSCHALE
    FAELLIG3 --> DOKPAUSCHALE
    FAELLIG4 --> DOKPAUSCHALE
    FAELLIG5 --> DOKPAUSCHALE

    style ZULASSUNG fill:#fff3cd,stroke:#c9a227
    style FAELLIG1 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG2 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG3 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG4 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG5 fill:#d4edda,stroke:#2d8a4a
    style NOCH_NICHT fill:#f8d7da,stroke:#c0392b
    style DOKPAUSCHALE fill:#fff3cd,stroke:#c9a227
`;export{e as default};