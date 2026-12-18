var e=`---
summary: "Wie sich nach §3 Nr. 3 BEHG bestimmt, wer beim Inverkehrbringen eines Brennstoffs als Verantwortlicher gilt und damit die Grundpflichten aus Überwachungsplan, Emissionsbericht und Zertifikatsabgabe trägt."
nodes: {
  "A": {
    "details": "Ein Brennstoff nach Anlage 1 wird in Verkehr gebracht.",
    "refs": [{ "label": "§2 Abs. 1", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "B": {
    "details": "Entsteht die Energiesteuer nach § 8 Abs. 1, § 9 Abs. 1 u.a. des EnergieStG (Regelfall)?",
    "refs": [{ "label": "§2 Abs. 2 S. 1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "C": {
    "details": "Verantwortlicher ist der Steuerschuldner.",
    "refs": [{ "label": "§3 Nr. 3 Buchst. a", "href": "{{ELI}}#art-z3" }]
  },
  "D": {
    "details": "Bei steuerfreier Verwendung nach § 37 Abs. 2 Nr. 3 oder 4 EnergieStG ist Verantwortlicher der Erlaubnisinhaber nach § 37 Abs. 1 EnergieStG.",
    "refs": [
      { "label": "§2 Abs. 2 S. 2", "href": "{{ELI}}#art-z2_abs-z2" },
      { "label": "§3 Nr. 3 Buchst. b", "href": "{{ELI}}#art-z3" }
    ]
  },
  "E": {
    "details": "Liegt kein Inverkehrbringen nach Abs. 2 vor: Wird Altöl als Hauptbrennstoff in einer genehmigungsbedürftigen Abfallanlage verwendet?",
    "refs": [{ "label": "§2 Abs. 2a S. 1", "href": "{{ELI}}#art-z2_abs-z2a" }]
  },
  "F": {
    "details": "Verantwortlicher ist der Betreiber der Anlage, sofern er nicht bereits nach § 7 Abs. 1 TEHG abgabepflichtig ist.",
    "refs": [{ "label": "§3 Nr. 3 Buchst. c", "href": "{{ELI}}#art-z3" }]
  },
  "Z1": {
    "details": "Kein Inverkehrbringen nach diesem Gesetz; es bestehen keine Pflichten nach dem BEHG."
  },
  "G": {
    "details": "Tritt ein Dritter als Einlagerer nach § 7 Abs. 4 EnergieStG an die Stelle des Steuerlagerinhabers?"
  },
  "H": {
    "details": "Verantwortlicher ist der Einlagerer.",
    "refs": [{ "label": "§3 Nr. 3 Buchst. d", "href": "{{ELI}}#art-z3" }]
  },
  "I": {
    "details": "Verantwortlicher bleibt der festgestellte Steuerschuldner."
  },
  "J": {
    "details": "Der Verantwortliche trägt die Grundpflichten: Überwachungsplan, Emissionsbericht und Zertifikatsabgabe.",
    "refs": [
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§8", "href": "{{ELI}}#art-z8" }
    ]
  }
}
---
flowchart TD
    A(["Brennstoff wird in<br/>Verkehr gebracht"])
    B{"Energiesteuer entsteht?"}
    C["Steuerschuldner"]
    D["Erlaubnisinhaber"]
    E{"Altöl in<br/>Abfallanlage?"}
    F["Anlagenbetreiber"]
    Z1(["Keine BEHG-Pflichten"])
    G{"Einlagerer tritt an<br/>die Stelle?"}
    H["Einlagerer"]
    I["Steuerschuldner bleibt<br/>verantwortlich"]
    J(["Grundpflichten des<br/>Verantwortlichen"])

    A --> B
    B -->|Ja| C
    B -->|"steuerfreie Verwendung"| D
    B -->|Nein| E
    E -->|Ja| F
    E -->|Nein| Z1
    C --> G
    G -->|Ja| H
    G -->|Nein| I
    D --> J
    F --> J
    H --> J
    I --> J

    style Z1 fill:#f8d7da,stroke:#c0392b
    style J fill:#d4edda,stroke:#2d8a4a
`;export{e as default};