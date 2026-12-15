var e=`---
summary: "Der gesetzlich festgelegte Preispfad für Emissionszertifikate nach §10 BEHG: von den Festpreisen der Einführungsphase 2021 bis 2025 über den Preiskorridor 2026 bis zur marktbasierten Preisbildung durch Versteigerung ab 2027."
nodes: {
  "A": {
    "details": "Die zuständige Behörde veräußert die nach § 4 festgelegte Zertifikatsmenge zuzüglich des Zusatzbedarfs der Einführungsphase.",
    "refs": [{ "label": "§10 Abs. 1 S. 1", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "B": {
    "details": "In welchem Kalenderjahr erfolgt der Verkauf?",
    "refs": [{ "label": "§10 Abs. 2", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "C1": {
    "refs": [{ "label": "§10 Abs. 2 S. 2 Nr. 1", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "C2": {
    "refs": [{ "label": "§10 Abs. 2 S. 2 Nr. 2", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "C3": {
    "refs": [{ "label": "§10 Abs. 2 S. 2 Nr. 3", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "C4": {
    "refs": [{ "label": "§10 Abs. 2 S. 2 Nr. 4", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "C5": {
    "refs": [{ "label": "§10 Abs. 2 S. 2 Nr. 5", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "D": {
    "details": "Werden bis zu 10 % der im Vorjahr erworbenen Zertifikate im Folgejahr zum Vorjahrespreis nacherworben?",
    "refs": [{ "label": "§10 Abs. 2 S. 3", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "E": {
    "details": "Nacherwerb bis zum 30. September des Folgejahres zur Erfüllung der Abgabepflicht nach § 8 für das Vorjahr möglich.",
    "refs": [{ "label": "§10 Abs. 2 S. 3", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "F": {
    "details": "Regulärer Erwerb zum Festpreis des laufenden Jahres."
  },
  "G": {
    "details": "Preiskorridor mit einem Mindestpreis von 55 Euro und einem Höchstpreis von 65 Euro je Emissionszertifikat.",
    "refs": [{ "label": "§10 Abs. 2 S. 4", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "H": {
    "details": "Versteigerung auf einer nationalen Versteigerungsplattform in gleichen Teilmengen; die Termine werden mindestens 2 Monate im Voraus bekannt gemacht.",
    "refs": [{ "label": "§10 Abs. 1 S. 2-4", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "I": {
    "details": "Ab 2027, sofern nach der Rechtsverordnung zu § 24 Abs. 2 Nr. 2 eine jährliche Emissionsmenge verbleibt: Fortführung des Verkaufs zu marktbasiertem Preis nach Maßgabe der Rechtsverordnung.",
    "refs": [{ "label": "§10 Abs. 3 Nr. 4", "href": "{{ELI}}#art-z10_abs-z3" }]
  },
  "Z1": {
    "details": "Der Preis bildet sich im Versteigerungsverfahren."
  }
}
---
flowchart TD
    A(["Veräußerung der<br/>Zertifikatsmenge"])
    B{"Jahr des Verkaufs?"}
    C1["Festpreis 25 Euro"]
    C2["Festpreis 30 Euro"]
    C3["Festpreis 30 Euro"]
    C4["Festpreis 45 Euro"]
    C5["Festpreis 55 Euro"]
    D{"Nacherwerb von<br/>bis zu 10 %?"}
    E(["Nacherwerb für<br/>das Vorjahr"])
    F(["Regulärer Erwerb<br/>zum Festpreis"])
    G["Preiskorridor<br/>55 bis 65 Euro"]
    H["Versteigerung"]
    I["Verkauf zu<br/>marktbasiertem Preis"]
    Z1(["Preisbildung durch<br/>Versteigerung"])

    A --> B
    B -->|2021| C1
    B -->|2022| C2
    B -->|2023| C3
    B -->|2024| C4
    B -->|2025| C5
    C1 --> D
    C2 --> D
    C3 --> D
    C4 --> D
    C5 --> D
    D -->|"Ja, bis 30. September"| E
    D -->|Nein| F
    B -->|2026| G
    G --> H
    B -->|"ab 2027"| I
    H --> Z1
    I --> Z1

    style E fill:#fff3cd,stroke:#c9a227
    style F fill:#fff3cd,stroke:#c9a227
    style Z1 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};