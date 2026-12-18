var e=`---
summary: "Der Aufbau des Risikomanagements eines Verpflichteten nach §§4-7 GwG, von der Benennung der Verantwortlichen über die Risikoanalyse und interne Sicherungsmaßnahmen bis zur laufenden Überwachung ihrer Wirksamkeit."
nodes: {
  "A": {
    "details": "Verpflichteter im Sinne des § 2 GwG."
  },
  "B": {
    "details": "Ein Mitglied der Leitungsebene für das Risikomanagement benennen und ihm die geldwäscherechtliche Verantwortung zuweisen.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "C": {
    "details": "Risiken der Geldwäsche und Terrorismusfinanzierung ermitteln und bewerten, unter Berücksichtigung der Anlagen 1 und 2 und der nationalen Risikoanalyse.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "D": {
    "details": "Befreit die Aufsichtsbehörde von der Dokumentationspflicht, weil die Risiken klar erkennbar sind und verstanden werden?",
    "refs": [{ "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" }]
  },
  "G": {
    "details": "Risikoanalyse dokumentieren, regelmäßig überprüfen und gegebenenfalls aktualisieren, der Aufsichtsbehörde auf Verlangen vorlegen.",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "H": {
    "details": "Angemessene interne Sicherungsmaßnahmen einrichten: Grundsätze, Verfahren und Kontrollen.",
    "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "I": {
    "details": "Geldwäschebeauftragten und Stellvertreter bestellen und der Aufsichtsbehörde anzeigen.",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§7 IV", "href": "{{ELI}}#art-z7_abs-z4" }
    ]
  },
  "J": {
    "details": "Zuverlässigkeit der Mitarbeiter prüfen, Schulungen durchführen, ein Hinweisgebersystem einrichten.",
    "refs": [
      { "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" },
      { "label": "§6 V", "href": "{{ELI}}#art-z6_abs-z5" }
    ]
  },
  "K": {
    "details": "Wird die Funktionsfähigkeit der Sicherungsmaßnahmen laufend überwacht und ist sie ausreichend?",
    "refs": [{ "label": "§6 I S.3", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "M": {
    "details": "Sicherungsmaßnahmen aktualisieren; die Aufsichtsbehörde kann Anordnungen zur Nachbesserung erteilen.",
    "refs": [{ "label": "§6 VIII", "href": "{{ELI}}#art-z6_abs-z8" }]
  }
}
---
flowchart TD
    A(["Verpflichteter"])
    B["Leitungsmitglied benennen"]
    C["Risikoanalyse"]
    D{"Befreiung von der<br/>Dokumentation?"}
    F["Keine Dokumentationspflicht"]
    G["Risikoanalyse dokumentieren"]
    H["Interne Sicherungsmaßnahmen"]
    I["Geldwäschebeauftragten<br/>bestellen"]
    J["Zuverlässigkeit, Schulungen,<br/>Hinweisgebersystem"]
    K{"Maßnahmen wirksam?"}
    L(["Risikomanagement etabliert"])
    M["Maßnahmen aktualisieren"]

    A --> B
    B --> C
    C --> D
    D -->|Ja| F
    D -->|Nein| G
    F --> H
    G --> H
    H --> I
    I --> J
    J --> K
    K -->|Ja| L
    K -->|Nein| M
    M --> H

    style L fill:#d4edda,stroke:#2d8a4a
    style F fill:#d4edda,stroke:#2d8a4a
    style M fill:#fff3cd,stroke:#c9a227
`;export{e as default};