var e=`---
summary: "Welche vorsätzlichen oder fahrlässigen Verstöße eines Pfandleihers gegen Aufzeichnungs-, Annahme-, Pfandschein-, Versicherungs-, Verwertungs- oder Überschussabführungspflichten eine Ordnungswidrigkeit nach §12a PfandlV begründen."
nodes: {
  "A": {
    "details": "Handelt der Pfandleiher vorsätzlich oder fahrlässig?",
    "refs": [{ "label": "§12a", "href": "{{ELI}}#art-z12a" }]
  },
  "B": {
    "details": "Verstoß gegen Aufzeichnungs-, Unterlagen- oder Belegpflichten nach §3 I, II oder III?",
    "refs": [
      { "label": "§3 I, II oder III", "href": "{{ELI}}#art-z3" },
      { "label": "§12a Nr.1", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "C": {
    "details": "Verstoß gegen die Vorschriften über die Annahme des Pfandes und die Fälligkeit (§5), den Pfandschein (§6) oder die Numerierung und Aufbewahrung (§7)?",
    "refs": [
      { "label": "§5", "href": "{{ELI}}#art-z5" },
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§7", "href": "{{ELI}}#art-z7" },
      { "label": "§12a Nr.2", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "D": {
    "details": "Ist das Pfand entgegen §8 nicht vorschriftsmäßig versichert?",
    "refs": [
      { "label": "§8", "href": "{{ELI}}#art-z8" },
      { "label": "§12a Nr.3", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "E": {
    "details": "Verstoß gegen die Verwertungsvorschriften (Befriedigung, Verwertungsfrist, Bekanntmachung)?",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" },
      { "label": "§12a Nr.4", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "F": {
    "details": "Verstoß gegen die Vorschriften über Zinsen, Kosten oder Vergütungen?",
    "refs": [
      { "label": "§10", "href": "{{ELI}}#art-z10" },
      { "label": "§12a Nr.5", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "G": {
    "details": "Überschüsse nicht oder nicht rechtzeitig abgeführt?",
    "refs": [
      { "label": "§11 S.1", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§12a Nr.6", "href": "{{ELI}}#art-z12a" }
    ]
  },
  "X": {
    "details": "Ordnungswidrigkeit nach §12a in Verbindung mit §144 II Nr.1b GewO.",
    "refs": [{ "label": "§12a", "href": "{{ELI}}#art-z12a" }]
  }
}
---
flowchart TD
    S(["Verhalten des Pfandleihers"])
    A{"Vorsatz oder<br/>Fahrlässigkeit?"}
    Z0(["Keine Ordnungswidrigkeit"])
    B{"Aufzeichnungs- oder<br/>Belegpflicht verletzt?"}
    C{"Vorschriften zu Annahme,<br/>Pfandschein, Aufbewahrung<br/>verletzt?"}
    D{"Pfand nicht<br/>vorschriftsmäßig<br/>versichert?"}
    E{"Verwertungsvorschrift<br/>verletzt?"}
    F{"Vorschrift über Zinsen,<br/>Kosten oder Vergütungen<br/>verletzt?"}
    G{"Überschuss nicht<br/>rechtzeitig abgeführt?"}
    X(["Ordnungswidrigkeit"])
    Y(["Kein Tatbestand erfüllt"])

    S --> A
    A -->|Nein| Z0
    A -->|Ja| B
    A -->|Ja| C
    A -->|Ja| D
    A -->|Ja| E
    A -->|Ja| F
    A -->|Ja| G
    B -->|Ja| X
    C -->|Ja| X
    D -->|Ja| X
    E -->|Ja| X
    F -->|Ja| X
    G -->|Ja| X
    B -->|Nein| Y
    C -->|Nein| Y
    D -->|Nein| Y
    E -->|Nein| Y
    F -->|Nein| Y
    G -->|Nein| Y

    style Z0 fill:#d4edda,stroke:#2d8a4a
    style Y fill:#d4edda,stroke:#2d8a4a
    style X fill:#f8d7da,stroke:#c0392b
`;export{e as default};