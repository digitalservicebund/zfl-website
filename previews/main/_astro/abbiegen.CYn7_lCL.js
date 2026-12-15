var e=`---
summary: "Die Pflichten beim Abbiegen nach § 9 StVO: rechtzeitiges Ankündigen mit Fahrtrichtungsanzeiger, richtiges Einordnen je nach Rechts- oder Linksabbiegen sowie die Rücksichtnahme auf entgegenkommenden und nachfolgenden Verkehr, Radfahrende und zu Fuß Gehende."
nodes: {
  "A": {
    "details": "Abbiegeabsicht an einer Kreuzung oder Einmündung.",
    "refs": [{ "label": "§9", "href": "{{ELI}}#art-z9" }]
  },
  "B": {
    "details": "Rechtzeitig und deutlich ankündigen, mit dem Fahrtrichtungsanzeiger.",
    "refs": [{ "label": "§9 Abs. 1 S. 1", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "D": {
    "details": "Das Fahrzeug möglichst weit rechts einordnen.",
    "refs": [{ "label": "§9 Abs. 1 S. 2", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "E": {
    "details": "Handelt es sich um ein Fahrrad, das die Fahrbahn erst hinter der Kreuzung vom rechten Fahrbahnrand aus überqueren will?",
    "refs": [{ "label": "§9 Abs. 2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "F": {
    "details": "Kein Einordnen nötig; der Fahrzeugverkehr aus beiden Richtungen ist zu beachten.",
    "refs": [{ "label": "§9 Abs. 2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "G": {
    "details": "Bis zur Fahrbahnmitte einordnen, in Einbahnstraßen möglichst weit links.",
    "refs": [{ "label": "§9 Abs. 1 S. 2", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "H": {
    "details": "Vor dem Einordnen und nochmals vor dem Abbiegen auf den nachfolgenden Verkehr achten.",
    "refs": [{ "label": "§9 Abs. 1 S. 4", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "I": {
    "details": "Kommt ein Fahrzeug, Schienenfahrzeug, Rad oder Elektrokleinstfahrzeug entgegen bzw. in gleicher Richtung?",
    "refs": [{ "label": "§9 Abs. 3", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "J": {
    "refs": [{ "label": "§9 Abs. 3", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "K": {
    "details": "Wird nach links abgebogen und kommt ein Fahrzeug entgegen, das ebenfalls abbiegen will?",
    "refs": [{ "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "L": {
    "details": "Biegt der Entgegenkommende rechts ab, ist das entgegenkommende Fahrzeug durchfahren zu lassen.",
    "refs": [{ "label": "§9 Abs. 4 S. 1", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "M": {
    "details": "Biegen beide links ab, wird voreinander abgebogen, außer die Kreuzungslage erfordert, zuerst aneinander vorbeizufahren.",
    "refs": [{ "label": "§9 Abs. 4 S. 2", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "N": {
    "details": "Auf zu Fuß Gehende besondere Rücksicht nehmen; nötigenfalls warten.",
    "refs": [{ "label": "§9 Abs. 3 S. 3", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "O": {
    "details": "Ist bei einem Kfz über 3,5 t innerorts beim Rechtsabbiegen mit Radverkehr oder einer Fußgängerquerung zu rechnen?",
    "refs": [{ "label": "§9 Abs. 6", "href": "{{ELI}}#art-z9_abs-z6" }]
  },
  "P": {
    "refs": [{ "label": "§9 Abs. 6", "href": "{{ELI}}#art-z9_abs-z6" }]
  }
}
---
flowchart TD
    A(["Abbiegeabsicht"])
    B["Abbiegen ankündigen"]
    C{"Rechts oder links abbiegen?"}
    D["Rechts einordnen"]
    E{"Fahrrad, Querung hinter<br/>der Kreuzung?"}
    F["Kein Einordnen nötig"]
    G["Zur Fahrbahnmitte einordnen"]
    H["Auf nachfolgenden<br/>Verkehr achten"]
    I{"Gegenverkehr oder Verkehr<br/>in gleicher Richtung?"}
    J["Durchfahren lassen"]
    K{"Entgegenkommender<br/>Abbieger?"}
    L["Entgegenkommenden<br/>durchfahren lassen"]
    M["Voreinander abbiegen"]
    N["Rücksicht auf<br/>zu Fuß Gehende"]
    O{"Kfz über 3,5 t, Rad- oder<br/>Fußverkehr zu erwarten?"}
    P["Schrittgeschwindigkeit"]
    Z(["Abbiegen abgeschlossen"])

    A --> B
    B --> C
    C -->|Rechts| D
    C -->|Links| E
    E -->|Ja| F
    E -->|Nein| G
    D --> H
    G --> H
    F --> H
    H --> I
    I -->|Ja| J
    J --> K
    I -->|Nein| K
    K -->|"Entgegenkommer<br/>biegt rechts ab"| L
    K -->|"Beide biegen links ab"| M
    K -->|Nein| N
    L --> N
    M --> N
    N --> O
    O -->|Ja| P
    P --> Z
    O -->|Nein| Z

    style Z fill:#d4edda,stroke:#2d8a4a
`;export{e as default};