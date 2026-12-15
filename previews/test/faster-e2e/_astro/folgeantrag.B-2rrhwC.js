var e=`---
summary: "Die Prüfung eines Asylfolgeantrags nach § 71 AsylG, ob ein weiteres Asylverfahren durchzuführen ist, und die Folgen für eine bereits bestehende Abschiebungsandrohung."
nodes: {
  "A": {
    "details": "Der Ausländer stellt nach unanfechtbarem Abschluss des früheren Asylverfahrens erneut einen Antrag.",
    "refs": [{ "label": "§71 Abs. 1", "href": "{{ELI}}#art-z71_abs-z1" }]
  },
  "B": {
    "details": "Liegen die Voraussetzungen eines Folgeantrags nach Art. 3 Nr. 19 VO (EU) 2024/1348 vor?",
    "refs": [{ "label": "§71 Abs. 1", "href": "{{ELI}}#art-z71_abs-z1" }]
  },
  "C": {
    "details": "Neuer Erstantrag mit regulärem Verfahren."
  },
  "D": {
    "details": "Persönliche Einreichung bei der zuständigen Außenstelle des Bundesamtes.",
    "refs": [{ "label": "§71 Abs. 2", "href": "{{ELI}}#art-z71_abs-z2" }]
  },
  "E": {
    "details": "Ist nach Prüfung gemäß Art. 55, 56 VO (EU) 2024/1348 ein weiteres Asylverfahren durchzuführen?",
    "refs": [{ "label": "§71 Abs. 1", "href": "{{ELI}}#art-z71_abs-z1" }]
  },
  "F": {
    "details": "Anhörung und Entscheidung wie beim Erstantrag.",
    "refs": [{ "label": "§71 Abs. 6", "href": "{{ELI}}#art-z71_abs-z6" }]
  },
  "G": {
    "refs": [{ "label": "§29 Nr. 6", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "H": {
    "details": "Ist bereits eine frühere Abschiebungsandrohung oder -anordnung vollziehbar geworden?",
    "refs": [{ "label": "§71 Abs. 3", "href": "{{ELI}}#art-z71_abs-z3" }]
  },
  "I": {
    "details": "Liegt ein Fall des Art. 56 VO (EU) 2024/1348 vor, und hat das Bundesamt die Einhaltung des Refoulement-Verbots mitgeteilt?",
    "refs": [{ "label": "§71 Abs. 3 S. 2", "href": "{{ELI}}#art-z71_abs-z3" }]
  },
  "J": {
    "details": "Abschiebung ohne erneute Fristsetzung und Androhung zulässig.",
    "refs": [{ "label": "§71 Abs. 3 S. 1, 2", "href": "{{ELI}}#art-z71_abs-z3" }]
  },
  "K": {
    "details": "Abschiebung erst nach Ablauf der Klagefrist bzw. nach Zustellung eines ablehnenden Eilbeschlusses.",
    "refs": [{ "label": "§71 Abs. 3 S. 3", "href": "{{ELI}}#art-z71_abs-z3" }]
  },
  "L": {
    "details": "Eine neue Abschiebungsandrohung bzw. -anordnung ist erforderlich.",
    "refs": [
      { "label": "§34 Abs. 1", "href": "{{ELI}}#art-z34_abs-z1" },
      { "label": "§34a Abs. 1", "href": "{{ELI}}#art-z34a_abs-z1" }
    ]
  }
}
---
flowchart TD
    A(["Erneuter Antrag nach<br/>abgeschlossenem Verfahren"])
    B{"Folgeantrag?"}
    C(["Kein Folgeantrag"])
    D["Persönliche Einreichung"]
    E{"Weiteres<br/>Asylverfahren?"}
    F(["Weiteres Asylverfahren"])
    G["Ablehnung als unzulässig"]
    H{"Frühere Androhung<br/>vollziehbar?"}
    I{"Mitteilung zum<br/>Refoulement-Verbot?"}
    J(["Abschiebung ohne erneute<br/>Androhung zulässig"])
    K(["Abschiebung erst nach<br/>Klagefrist bzw. Eilbeschluss"])
    L(["Neue Abschiebungsandrohung<br/>erforderlich"])

    A --> B
    B -->|Nein| C
    B -->|Ja| D
    D --> E
    E -->|Ja| F
    E -->|Nein| G
    G --> H
    H -->|Ja| I
    I -->|Ja| J
    I -->|Nein| K
    H -->|Nein| L

    style F fill:#d4edda,stroke:#2d8a4a
    style J fill:#f8d7da,stroke:#c0392b
    style K fill:#fff3cd,stroke:#c9a227
    style L fill:#fff3cd,stroke:#c9a227
`;export{e as default};