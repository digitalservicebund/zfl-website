var e=`---
summary: "Der Ablauf des Einbürgerungstests nach § 1 EinbTestV: Zusammenstellung des Fragebogens aus dem zugelassenen Fragenkatalog, die Durchführung unter Aufsicht und die Voraussetzungen für das Bestehen sowie die Ausstellung der Bescheinigung."
nodes: {
  "A": {
    "details": "Der Fragebogen wird aus den 100 zugelassenen Varianten des Fragenkatalogs (Anlage 1) erstellt.",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "B": {
    "details": "Der Fragebogen enthält 33 Fragen, davon 3 landesbezogene für das Bundesland, in dem der Teilnehmer seinen Wohnsitz hat.",
    "refs": [{ "label": "§1 II S.1", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "C": {
    "details": "Der Test wird unter Aufsicht durchgeführt; zu jeder Frage gibt es 4 Antwortmöglichkeiten, von denen eine richtig ist.",
    "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "D": {
    "details": "Wurden mindestens 17 von 33 Fragen innerhalb von 60 Minuten richtig beantwortet?",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "G": {
    "details": "Die Bescheinigung wird nach einheitlichem Vordruck ausgestellt.",
    "refs": [{ "label": "§1 IV S.1", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "H": {
    "details": "Bei einem Wohnsitzwechsel gilt die Bescheinigung auch gegenüber der neu zuständigen Behörde fort.",
    "refs": [{ "label": "§1 IV S.2", "href": "{{ELI}}#art-z1_abs-z4" }]
  }
}
---
flowchart TD
    A(["Fragebogen erstellt"])
    B["33 Fragen, davon<br/>3 landesbezogen"]
    C["Durchführung unter Aufsicht"]
    D{"Mindestens 17 richtig<br/>in 60 Minuten?"}
    E(["Einbürgerungstest<br/>nicht bestanden"])
    F["Einbürgerungstest bestanden"]
    G["Bescheinigung"]
    H(["Fortgeltung bei<br/>Wohnsitzwechsel"])

    A --> B
    B --> C
    C --> D
    D -->|Nein| E
    D -->|Ja| F
    F --> G
    G --> H

    style E fill:#f8d7da,stroke:#c0392b
    style F fill:#d4edda,stroke:#2d8a4a
    style H fill:#d4edda,stroke:#2d8a4a
`;export{e as default};