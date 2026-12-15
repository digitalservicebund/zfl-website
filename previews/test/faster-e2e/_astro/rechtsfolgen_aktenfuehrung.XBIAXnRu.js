var e=`---
summary: "Wie lange die Akten je nach Ausgang des Anerkennungsverfahrens nach dem KDVG (Anerkennung, Ablehnung, Widerruf, Rücknahme oder Verzicht) aufbewahrt werden müssen und wann sie zu vernichten sind."
nodes: {
  "B": {
    "details": "Im Spannungs- oder Verteidigungsfall ist statt Wehrdienst Zivildienst außerhalb der Bundeswehr zu leisten.",
    "refs": [{ "label": "§1 Abs. 2", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "C": {
    "details": "Zivildienstpflichtig nach Art. 12a Abs. 2 GG?"
  },
  "D": {
    "details": "Der Anerkennungsbescheid wird aufbewahrt, solange dies zur Erfüllung der Wehrpflicht erforderlich ist.",
    "refs": [{ "label": "§12 Abs. 2 S. 1", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "E": {
    "details": "Die übrigen Akten werden spätestens 6 Monate nach Ableistung des Zivildienstes vernichtet, sonst nach Vollendung des 32. Lebensjahres.",
    "refs": [{ "label": "§12 Abs. 2 S. 2", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "F": {
    "details": "Die Akten außer dem Anerkennungsbescheid werden 1 Jahr nach Abschluss des Anerkennungsverfahrens vernichtet.",
    "refs": [{ "label": "§12 Abs. 2 S. 3", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "G": {
    "details": "Bei Ablehnung, Widerruf oder Rücknahme der Anerkennung sowie bei Rücknahme des Antrags oder Verzicht auf die Anerkennung: Übermittlung der Personalakte an die zuständige Personalführungsstelle bzw. das Bundesamt für das Personalmanagement der Bundeswehr, sobald die Entscheidung unanfechtbar geworden ist.",
    "refs": [{ "label": "§12 Abs. 3 S. 1", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "H": {
    "details": "Die Akten über das Anerkennungsverfahren werden so lange aufbewahrt, wie dies zur Erfüllung der Wehrpflicht erforderlich ist.",
    "refs": [{ "label": "§12 Abs. 4 S. 1", "href": "{{ELI}}#art-z12_abs-z4" }]
  },
  "I": {
    "details": "Nach Ablauf der Aufbewahrungsfrist werden die Akten unverzüglich vernichtet, auch gespeicherte personenbezogene Daten.",
    "refs": [{ "label": "§12 Abs. 4 S. 3-4", "href": "{{ELI}}#art-z12_abs-z4" }]
  }
}
---
flowchart TD
    S0(["Anerkennungsverfahren ist beendet"])
    A{"Wie endet das<br/>Anerkennungsverfahren?"}
    B["Zivildienst statt Wehrdienst"]
    C{"Zivildienstpflichtig?"}
    D["Aufbewahrung des<br/>Anerkennungsbescheids"]
    E(["Vernichtung der<br/>übrigen Akten"])
    F(["Vernichtung nach 1 Jahr"])
    G["Übermittlung der Personalakte"]
    H["Aufbewahrung der Akten"]
    I(["Unverzügliche Vernichtung"])

    S0 --> A
    A -->|Anerkennung| B
    B --> C
    C -->|Ja| D
    D --> E
    C -->|Nein| F
    A -->|"Ablehnung, Widerruf,<br/>Rücknahme"| G
    A -->|"Antragsrücknahme<br/>oder Verzicht"| G
    G --> H
    H --> I

    style E fill:#d4edda,stroke:#2d8a4a
    style F fill:#d4edda,stroke:#2d8a4a
    style I fill:#f8d7da,stroke:#c0392b
`;export{e as default};