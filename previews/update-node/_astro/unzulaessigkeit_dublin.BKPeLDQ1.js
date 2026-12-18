var e=`---
summary: "Die Prüfung der Unzulässigkeitsgründe eines Asylantrags nach § 29 AsylG, etwa bei bereits gewährtem Schutz in einem anderen Staat oder Dublin-Fällen, sowie die daran anknüpfende Abschiebungsanordnung oder -androhung."
nodes: {
  "B": {
    "details": "Liegt ein Fall des Art. 38 Abs. 1 Buchst. d oder e VO (EU) 2024/1348 vor (Unzulässigkeit nach Unionsrecht)?",
    "refs": [{ "label": "§29 Nr. 1", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "C": {
    "details": "Hat ein anderer EU-Mitgliedstaat dem Ausländer bereits internationalen Schutz gewährt?",
    "refs": [{ "label": "§29 Nr. 2", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "D": {
    "details": "Ist ein zur Wiederaufnahme bereiter Nicht-EU-Staat als sicherer Drittstaat nach § 26a einzustufen?",
    "refs": [{ "label": "§29 Nr. 3", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "E": {
    "details": "Gilt ein Nicht-EU-Staat als sicherer Drittstaat nach Art. 59 VO (EU) 2024/1348 und ist die Übernahme gesichert?",
    "refs": [{ "label": "§29 Nr. 4", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "F": {
    "details": "Gilt ein Nicht-EU-Staat als erster Asylstaat nach Art. 58 VO (EU) 2024/1348 und ist die Übernahme gesichert?",
    "refs": [{ "label": "§29 Nr. 5", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "G": {
    "details": "Handelt es sich um einen Folgeantrag, für den kein weiteres Asylverfahren durchzuführen ist?",
    "refs": [
      { "label": "§29 Nr. 6", "href": "{{ELI}}#art-z29_abs-z" },
      { "label": "§71 Abs. 1", "href": "{{ELI}}#art-z71_abs-z1" }
    ]
  },
  "H": {
    "details": "Kein Unzulässigkeitsgrund: inhaltliche Prüfung des Asylantrags."
  },
  "Z": {
    "refs": [{ "label": "§29", "href": "{{ELI}}#art-z29_abs-z" }]
  },
  "I": {
    "details": "Soll die Überstellung in den zuständigen Staat auf Grund einer Überstellungsentscheidung erfolgen (Dublin-Fall)?",
    "refs": [{ "label": "§34a Abs. 1", "href": "{{ELI}}#art-z34a_abs-z1" }]
  },
  "J": {
    "details": "Abschiebungsanordnung ohne vorherige Androhung und Fristsetzung, sobald feststeht, dass sie durchgeführt werden kann.",
    "refs": [{ "label": "§34a Abs. 1", "href": "{{ELI}}#art-z34a_abs-z1" }]
  },
  "K": {
    "details": "Abschiebungsandrohung für den jeweiligen Staat.",
    "refs": [{ "label": "§34a Abs. 1 S. 3", "href": "{{ELI}}#art-z34a_abs-z1" }]
  },
  "L": {
    "details": "Eilantrag gegen die Abschiebungsanordnung binnen einer Woche nach Bekanntgabe; die Abschiebung ist vorher unzulässig.",
    "refs": [{ "label": "§34a Abs. 3", "href": "{{ELI}}#art-z34a_abs-z3" }]
  }
}
---
flowchart TD
    A(["Asylantrag liegt vor"])
    B{"Unzulässig nach<br/>Unionsrecht?"}
    C{"Schutz in anderem<br/>EU-Staat gewährt?"}
    D{"Wiederaufnahme durch<br/>sicheren Drittstaat?"}
    E{"Übernahme durch<br/>sicheren Drittstaat?"}
    F{"Übernahme durch<br/>ersten Asylstaat?"}
    G{"Folgeantrag ohne<br/>weiteres Verfahren?"}
    H(["Inhaltliche Prüfung"])
    Z["Ablehnung als unzulässig"]
    I{"Dublin-Fall?"}
    J["Abschiebungsanordnung"]
    K(["Abschiebungsandrohung"])
    L(["Eilantrag binnen<br/>einer Woche"])

    A --> B
    B -->|Ja| Z
    B -->|Nein| C
    C -->|Ja| Z
    C -->|Nein| D
    D -->|Ja| Z
    D -->|Nein| E
    E -->|Ja| Z
    E -->|Nein| F
    F -->|Ja| Z
    F -->|Nein| G
    G -->|Ja| Z
    G -->|Nein| H
    Z --> I
    I -->|Ja| J
    I -->|Nein| K
    J --> L

    style Z fill:#fff3cd,stroke:#c9a227
    style H fill:#d4edda,stroke:#2d8a4a
    style J fill:#f8d7da,stroke:#c0392b
    style K fill:#f8d7da,stroke:#c0392b
    style L fill:#fff3cd,stroke:#c9a227
`;export{e as default};