var e=`---
summary: "Welche Kosten je nach Art der Heizungs- und Warmwasserversorgung (zentrale Anlage, Fernwärme, Einzelöfen oder verbundene Anlage) nach §2 Nr. 4-6 BetrKV auf den Mieter umlagefähig sind."
nodes: {
  "A": {
    "details": "Welche Art der Heizungs- oder Warmwasserversorgung liegt vor?",
    "refs": [{ "label": "§2 Nr.4-6", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "B": {
    "details": "Zentrale Heizungsanlage im Gebäude.",
    "refs": [{ "label": "§2 Nr.4 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "C": {
    "refs": [{ "label": "§2 Nr.4 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "D": {
    "details": "Fernwärme oder gewerbliche Wärmelieferung durch Dritte (Contracting).",
    "refs": [{ "label": "§2 Nr.4 Buchst. c", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "E": {
    "details": "Einzelöfen, Gasöfen oder Etagenheizung.",
    "refs": [{ "label": "§2 Nr.4 Buchst. d", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "F": {
    "refs": [{ "label": "§2 Nr.5 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "G": {
    "details": "Fernwärme oder gewerbliche Warmwasserlieferung.",
    "refs": [{ "label": "§2 Nr.5 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "H": {
    "refs": [{ "label": "§2 Nr.5 Buchst. c", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "I": {
    "refs": [{ "label": "§2 Nr.6", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z1": {
    "details": "Umlagefähig sind Brennstoffkosten, Betriebsstrom, Bedienung, Überwachung und Pflege, Reinigung, Emissionsmessung und Wartung.",
    "refs": [{ "label": "§2 Nr.4 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z2": {
    "details": "Umlagefähig sind Betriebsstrom sowie Überwachung und Reinigung der Brennstoffversorgungsanlage.",
    "refs": [{ "label": "§2 Nr.4 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z3": {
    "details": "Umlagefähig sind das Entgelt für die Wärmelieferung und die Kosten des Betriebs der hauseigenen Verteilanlage.",
    "refs": [{ "label": "§2 Nr.4 Buchst. c", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z4": {
    "details": "Umlagefähig sind die Kosten für Wartung, Reinigung und Emissionsmessung je Einzelanlage.",
    "refs": [{ "label": "§2 Nr.4 Buchst. d", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z5": {
    "details": "Umlagefähig sind die Wasser- und Energiekosten der zentralen Warmwassererzeugung.",
    "refs": [{ "label": "§2 Nr.5 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z6": {
    "details": "Umlagefähig sind das Entgelt für die Warmwasserlieferung und die Kosten des Betriebs der Verteilanlage.",
    "refs": [{ "label": "§2 Nr.5 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z7": {
    "details": "Umlagefähig sind Wartung und Entkalkung der Einzelgeräte durch eine Fachkraft.",
    "refs": [{ "label": "§2 Nr.5 Buchst. c", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z8": {
    "details": "Umlagefähig sind die entsprechenden Kosten je nach Betriebsform (zentral, gewerblich oder Einzelgerät), anteilig nach dem Verbrauchsanteil für Heizung und Warmwasser.",
    "refs": [{ "label": "§2 Nr.6", "href": "{{ELI}}#art-z2_abs-z" }]
  }
}
---
flowchart TD
    S0(["Kosten für Heizung oder<br/>Warmwasser umlegen"])
    A{"Art der Versorgung?"}
    B["Zentrale Heizungsanlage"]
    C["Eigene zentrale<br/>Brennstoffversorgung"]
    D["Wärmelieferung durch Dritte"]
    E["Einzelöfen oder<br/>Etagenheizung"]
    F["Zentrale Warmwasseranlage"]
    G["Warmwasserlieferung"]
    H["Warmwasser-Einzelgeräte"]
    I["Verbundene Heizungs- und<br/>Warmwasseranlage"]
    Z1(["Brennstoff, Betriebsstrom,<br/>Wartung u.a."])
    Z2(["Betriebsstrom, Überwachung,<br/>Reinigung"])
    Z3(["Lieferentgelt und<br/>Verteilanlage"])
    Z4(["Wartung, Reinigung,<br/>Emissionsmessung"])
    Z5(["Wasser- und Energiekosten"])
    Z6(["Lieferentgelt und<br/>Verteilanlage"])
    Z7(["Wartung und Entkalkung"])
    Z8(["Kosten je nach<br/>Betriebsform, anteilig"])

    S0 --> A
    A -->|"Zentralheizung"| B
    A -->|"Eigene Brennstoffversorgung"| C
    A -->|"Wärmelieferung"| D
    A -->|"Einzelöfen/Etagenheizung"| E
    A -->|"Zentrale Warmwasseranlage"| F
    A -->|"Warmwasserlieferung"| G
    A -->|"Warmwasser-Einzelgeräte"| H
    A -->|"Verbundene Anlage"| I
    B --> Z1
    C --> Z2
    D --> Z3
    E --> Z4
    F --> Z5
    G --> Z6
    H --> Z7
    I --> Z8

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style Z6 fill:#d4edda,stroke:#2d8a4a
    style Z7 fill:#d4edda,stroke:#2d8a4a
    style Z8 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};