var e=`---
summary: "Das Verfahren der Bundeszentrale zur Durchsetzung von Vorsorgemaßnahmen gegen jugendgefährdende Inhalte nach §24b JuSchG, von der Einschätzung durch jugendschutz.net über Beratung und Fristsetzung bis zur behördlichen Anordnung."
nodes: {
  "A": {
    "details": "jugendschutz.net erstellt eine erste Einschätzung der Vorsorgemaßnahmen eines Anbieters und unterrichtet die Bundeszentrale.",
    "refs": [{ "label": "§24b II", "href": "{{ELI}}#art-z24b_abs-z2" }]
  },
  "Q1": {
    "details": "Stellt die Bundeszentrale fest, dass der Anbieter keine oder nur unzureichende Vorsorgemaßnahmen nach Art. 28 I DSA getroffen hat?",
    "refs": [{ "label": "§24b III S.1", "href": "{{ELI}}#art-z24b_abs-z3" }]
  },
  "B": {
    "details": "Die Bundeszentrale gibt dem Anbieter Gelegenheit zur Stellungnahme und berät ihn über die erforderlichen Vorsorgemaßnahmen, z.B. Melde- und Abhilfeverfahren, Alterseinstufung oder Altersverifikation.",
    "refs": [
      { "label": "§24b III S.1", "href": "{{ELI}}#art-z24b_abs-z3" },
      { "label": "§24a II", "href": "{{ELI}}#art-z24a_abs-z2" }
    ]
  },
  "Q2": {
    "details": "Trifft der Anbieter nach Abschluss der Beratung die erforderlichen Maßnahmen?",
    "refs": [{ "label": "§24b III S.2", "href": "{{ELI}}#art-z24b_abs-z3" }]
  },
  "F": {
    "details": "Die Bundeszentrale fordert den Anbieter unter angemessener Fristsetzung zur Umsetzung auf.",
    "refs": [{ "label": "§24b III S.2", "href": "{{ELI}}#art-z24b_abs-z3" }]
  },
  "Q3": {
    "details": "Kommt der Anbieter der Aufforderung innerhalb der Frist ausreichend nach?",
    "refs": [{ "label": "§24b IV", "href": "{{ELI}}#art-z24b_abs-z4" }]
  },
  "S": {
    "details": "Die zentrale Aufsichtsstelle der Länder für den Jugendmedienschutz erhält Gelegenheit zur Stellungnahme.",
    "refs": [{ "label": "§24b IV S.2", "href": "{{ELI}}#art-z24b_abs-z4" }]
  },
  "Z3": {
    "details": "Die Bundeszentrale ordnet die Vorsorgemaßnahmen unter erneuter angemessener Fristsetzung selbst an.",
    "refs": [{ "label": "§24b IV S.1", "href": "{{ELI}}#art-z24b_abs-z4" }]
  }
}
---
flowchart TD
    A(["Erste Einschätzung durch<br/>jugendschutz.net"])
    Q1{"Vorsorge unzureichend?"}
    Z1(["Keine weiteren Maßnahmen<br/>erforderlich"])
    B["Stellungnahme und Beratung"]
    Q2{"Maßnahmen getroffen?"}
    Z2(["Vorsorgemaßnahmen umgesetzt"])
    F["Aufforderung mit Fristsetzung"]
    Q3{"Fristgerecht umgesetzt?"}
    S["Stellungnahme der<br/>zentralen Aufsichtsstelle"]
    Z3(["Anordnung der<br/>Vorsorgemaßnahmen"])

    A --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| B
    B --> Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| F
    F --> Q3
    Q3 -->|Ja| Z2
    Q3 -->|Nein| S
    S --> Z3

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#fff3cd,stroke:#c9a227
`;export{e as default};