var e=`---
summary: "Wann eine Entgeltbescheinigung nach § 108 Abs. 3 GewO ausgestellt werden muss, wann die Pflicht mangels inhaltlicher Änderungen entfällt und welche Pflichtangaben sowie Schwärzungsmöglichkeiten die Bescheinigung nach §§ 1 und 2 EBV enthalten muss."
nodes: {
  "B": {
    "details": "Ergeben sich gegenüber der letzten Bescheinigung inhaltliche Änderungen, abgesehen vom Abrechnungszeitraum selbst?",
    "refs": [{ "label": "§2 Abs. 1 S. 2", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "C": {
    "details": "Die Verpflichtung zur Ausstellung entfällt für diesen Zeitraum.",
    "refs": [{ "label": "§2 Abs. 1 S. 2", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "D": {
    "details": "Wurde für vorangegangene Zeiträume mangels Änderungen keine Bescheinigung ausgestellt?"
  },
  "E": {
    "details": "Die Bescheinigung wird in Textform erstellt, mit dem Hinweis, für welche Zeiträume keine Bescheinigung vorliegt, sodass ein durchgehender Nachweis möglich ist.",
    "refs": [{ "label": "§2 Abs. 1 S. 3", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "F": {
    "details": "Die Bescheinigung wird in Textform mit den Pflichtangaben nach §1 erstellt.",
    "refs": [
      { "label": "§1", "href": "{{ELI}}#art-z1" },
      { "label": "§2 Abs. 1 S. 1", "href": "{{ELI}}#art-z2_abs-z1" }
    ]
  },
  "G": {
    "details": "Angaben zu Pauschalsteuerbrutto und zu Korrekturen des Gesamtbruttoentgelts können als Anlage beigefügt werden.",
    "refs": [{ "label": "§2 Abs. 1a", "href": "{{ELI}}#art-z2_abs-z1a" }]
  },
  "H": {
    "details": "Die Arbeitnehmerin oder der Arbeitnehmer kann das Kirchensteuermerkmal schwärzen.",
    "refs": [{ "label": "§2 Abs. 2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "I": {
    "details": "Die Entgeltbescheinigung wird ausgehändigt und ist als Bescheinigung nach §108 Abs. 3 S. 1 GewO gekennzeichnet.",
    "refs": [{ "label": "§1 Abs. 4", "href": "{{ELI}}#art-z1_abs-z4" }]
  }
}
---
flowchart TD
    A(["Abrechnungszeitraum endet,<br/>Entgelt wird abgerechnet"])
    B{"Inhaltliche Änderungen?"}
    C(["Keine Ausstellungspflicht"])
    D{"Zeiträume ohne<br/>Bescheinigung?"}
    E["Bescheinigung mit Hinweis<br/>auf Lücken"]
    F["Bescheinigung mit<br/>Pflichtangaben"]
    G["Anlage möglich"]
    H["Schwärzung des<br/>Kirchensteuermerkmals"]
    I(["Entgeltbescheinigung<br/>ausgehändigt"])

    A --> B
    B -->|Nein| C
    B -->|Ja| D
    D -->|Ja| E
    D -->|Nein| F
    E --> G
    F --> G
    G --> H
    H --> I

    style C fill:#fff3cd,stroke:#c9a227
    style I fill:#d4edda,stroke:#2d8a4a
`;export{e as default};