var e=`---
summary: "Die Fristen der Pfandverwertung: ab wann der Pfandleiher sich aus dem Pfand befriedigen darf und bis wann er es verwerten muss, einschließlich vereinbarter Frist, behördlicher Verlängerung, Hemmung und Bekanntmachungsfrist vor der Versteigerung."
nodes: {
  "A": {
    "details": "Die Fälligkeit des gesamten Darlehens ist eingetreten.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "B": {
    "details": "Stimmt der Verpfänder nach Fälligkeit einer früheren Verwertung zu?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "C2": {
    "details": "Verwertungsberechtigung frühestens 1 Monat nach Fälligkeit.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "D": {
    "details": "Ist auf Verlangen des Verpfänders eine andere Verwertungsfrist vereinbart?",
    "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "E1": {
    "details": "Die vereinbarte Frist gilt; §9 II S.1 findet keine Anwendung.",
    "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "E2": {
    "details": "Verwertung spätestens 6 Monate nach Eintritt der Verwertungsberechtigung.",
    "refs": [{ "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "F": {
    "details": "Verlängert die zuständige Behörde die Frist auf Antrag des Pfandleihers aus wichtigem Grund?",
    "refs": [{ "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "G1": {
    "refs": [{ "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "G2": {
    "refs": [{ "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "H": {
    "details": "Ist der Pfandleiher durch eine gerichtliche oder behördliche Maßnahme an der fristgerechten Verwertung verhindert?",
    "refs": [{ "label": "§9 II S.3", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "I": {
    "details": "Die Frist ist bis zur Aufhebung der Maßnahme gehemmt; der Hemmungszeitraum wird nicht eingerechnet.",
    "refs": [{ "label": "§9 II S.3", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "J": {
    "details": "Die Versteigerung ist mindestens 1 und höchstens 2 Wochen vorher bekanntmachen zu lassen.",
    "refs": [{ "label": "§9 IV S.1", "href": "{{ELI}}#art-z9_abs-z4" }]
  }
}
---
flowchart TD
    A(["Fälligkeit des Darlehens"])
    B{"Zustimmung zu<br/>früherer Verwertung?"}
    C1["Verwertungsberechtigung<br/>ab Zustimmung"]
    C2["Verwertungsberechtigung<br/>nach 1 Monat"]
    D{"Andere Frist vereinbart?"}
    E1["Vereinbarte Frist gilt"]
    E2["Verwertung binnen 6 Monaten"]
    F{"Frist verlängert?"}
    G1["Verlängerte Frist gilt"]
    G2["6-Monats-Frist gilt"]
    H{"Durch Maßnahme an<br/>Verwertung verhindert?"}
    I["Hemmung der Frist"]
    J["Bekanntmachung der<br/>Versteigerung"]
    K(["Verwertung innerhalb<br/>der maßgeblichen Frist"])

    A --> B
    B -->|Ja| C1
    B -->|Nein| C2
    C1 --> D
    C2 --> D
    D -->|Ja| E1
    D -->|Nein| E2
    E2 --> F
    F -->|Ja| G1
    F -->|Nein| G2
    G1 --> H
    G2 --> H
    H -->|Ja| I
    H -->|Nein| J
    I --> J
    E1 --> J
    J --> K

    style K fill:#d4edda,stroke:#2d8a4a
    style I fill:#fff3cd,stroke:#c9a227
`;export{e as default};