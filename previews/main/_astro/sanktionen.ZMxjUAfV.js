var e=`---
summary: "Die Sanktionsfolgen bei Verstößen gegen Berichts- und Abgabepflichten im Brennstoffemissionshandel, von der Kontosperrung bei fehlendem Emissionsbericht über die Zahlungspflicht bei fehlenden Zertifikaten bis zu möglichen Bußgeldern wegen Ordnungswidrigkeiten."
nodes: {
  "A": {
    "details": "Die Einführungsphase mit Festpreisverkauf nach § 10 Abs. 2 S. 1, 2 ist beendet.",
    "refs": [{ "label": "§10 Abs. 2", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "B": {
    "details": "Ist der Verantwortliche seiner Berichtspflicht nach § 7 Abs. 1 nachgekommen?",
    "refs": [{ "label": "§20 S. 1", "href": "{{ELI}}#art-z20" }]
  },
  "C": {
    "details": "Die zuständige Behörde sperrt das Konto des Verantwortlichen im nationalen Emissionshandelsregister.",
    "refs": [{ "label": "§20 S. 1", "href": "{{ELI}}#art-z20" }]
  },
  "D": {
    "details": "Wurde der Emissionsbericht nachgereicht und als ausreichend anerkannt, oder ist eine Schätzung nach § 21 Abs. 2 erfolgt?",
    "refs": [{ "label": "§20 S. 2", "href": "{{ELI}}#art-z20" }]
  },
  "E": {
    "details": "Die Kontosperrung wird aufgehoben.",
    "refs": [{ "label": "§20 S. 2", "href": "{{ELI}}#art-z20" }]
  },
  "F": {
    "details": "Wurden ausreichend Emissionszertifikate nach § 8 abgegeben?",
    "refs": [{ "label": "§21 Abs. 1 S. 1", "href": "{{ELI}}#art-z21_abs-z1" }]
  },
  "Z1": {
    "details": "Keine Sanktion nach § 21."
  },
  "G": {
    "details": "Konnte der Verantwortliche wegen höherer Gewalt nicht abgeben?",
    "refs": [{ "label": "§21 Abs. 1 S. 3", "href": "{{ELI}}#art-z21_abs-z1" }]
  },
  "H": {
    "details": "Von einem Leistungsbescheid kann abgesehen werden.",
    "refs": [{ "label": "§21 Abs. 1 S. 3", "href": "{{ELI}}#art-z21_abs-z1" }]
  },
  "I": {
    "details": "Zahlungspflicht je fehlender Tonne CO2: der doppelte Festpreis (Einführungsphase) bzw. die Zahlungspflicht nach § 46 Abs. 1 TEHG.",
    "refs": [{ "label": "§21 Abs. 1 S. 1, 2", "href": "{{ELI}}#art-z21_abs-z1" }]
  },
  "J": {
    "details": "Die fehlenden Zertifikate sind zusätzlich bis zum 30. September des Folgejahres abzugeben.",
    "refs": [{ "label": "§21 Abs. 3", "href": "{{ELI}}#art-z21_abs-z3" }]
  },
  "K": {
    "details": "Liegt zugleich ein vorsätzlicher oder fahrlässiger Verstoß gegen Berichts-, Überwachungsplan-, Auskunfts- oder Anzeigepflichten vor?",
    "refs": [{ "label": "§22 Abs. 1, 3", "href": "{{ELI}}#art-z22" }]
  },
  "L": {
    "details": "Bei einem Verstoß gegen die Berichtspflicht nach § 7 Abs. 1: Ordnungswidrigkeit mit Bußgeld bis 500.000 Euro.",
    "refs": [
      { "label": "§22 Abs. 1", "href": "{{ELI}}#art-z22_abs-z1" },
      { "label": "§22 Abs. 4 S. 1", "href": "{{ELI}}#art-z22_abs-z4" }
    ]
  },
  "M": {
    "details": "Bei einem Verstoß gegen § 6 Abs. 1 oder 4, § 14 Abs. 2 oder § 18 Abs. 1: Ordnungswidrigkeit mit Bußgeld bis 50.000 Euro.",
    "refs": [
      { "label": "§22 Abs. 3", "href": "{{ELI}}#art-z22_abs-z3" },
      { "label": "§22 Abs. 4 S. 1", "href": "{{ELI}}#art-z22_abs-z4" }
    ]
  },
  "Z2": {
    "details": "Keine Ordnungswidrigkeit."
  }
}
---
flowchart TD
    A(["Einführungsphase<br/>beendet"])
    B{"Bericht abgegeben?"}
    C["Kontosperrung"]
    D{"Bericht nachgereicht<br/>oder Schätzung?"}
    E["Aufhebung der Sperrung"]
    F{"Genug Zertifikate<br/>abgegeben?"}
    Z1(["Keine Sanktion"])
    G{"Höhere Gewalt?"}
    H(["Absehen vom<br/>Leistungsbescheid möglich"])
    I["Zahlungspflicht je<br/>fehlender Tonne CO2"]
    J["Zertifikate nachträglich<br/>abgeben"]
    K{"Schuldhafter<br/>Pflichtverstoß?"}
    L(["Bußgeld bis<br/>500.000 Euro"])
    M(["Bußgeld bis<br/>50.000 Euro"])
    Z2(["Keine Ordnungswidrigkeit"])

    A --> B
    B -->|Nein| C
    C --> D
    D -->|Nein| C
    D -->|Ja| E
    B -->|Ja| F
    E --> F
    F -->|Ja| Z1
    F -->|Nein| G
    G -->|Ja| H
    G -->|Nein| I
    I --> J
    J --> K
    K -->|Berichtspflicht| L
    K -->|"andere Pflichten"| M
    K -->|Nein| Z2

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
    style C fill:#f8d7da,stroke:#c0392b
    style I fill:#f8d7da,stroke:#c0392b
    style L fill:#f8d7da,stroke:#c0392b
    style M fill:#f8d7da,stroke:#c0392b
`;export{e as default};