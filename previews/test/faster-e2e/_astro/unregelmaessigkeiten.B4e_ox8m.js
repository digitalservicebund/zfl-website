var e=`---
summary: "Die steuerliche Behandlung verschiedener Unregelmäßigkeiten bei einer Beförderung von Schaumwein unter Steueraussetzung, etwa Fehlmengen, fehlender Rückschein oder Zerstörung, und die jeweiligen Anzeige- und Nachweispflichten."
nodes: {
  "B": {
    "details": "Fehlmenge beim Empfänger festgestellt, Rückschein nicht eingegangen, Zerstörung oder Verlust während der Beförderung oder sonstige Unregelmäßigkeit?"
  },
  "C": {
    "details": "Beträgt die Fehlmenge bis zu 0,5 % und handelt es sich nicht um Schaumwein in Fertigpackungen?",
    "refs": [{ "label": "§29 I", "href": "{{ELI}}#art-z29_abs-z1" }]
  },
  "D": {
    "details": "Das Hauptzollamt kann die Fehlmenge als auf Grund ihrer Beschaffenheit unwiederbringlich verloren ansehen.",
    "refs": [{ "label": "§29 I", "href": "{{ELI}}#art-z29_abs-z1" }]
  },
  "E": {
    "details": "Das Hauptzollamt entscheidet im Einzelfall über die steuerliche Behandlung.",
    "refs": [{ "label": "§29 I", "href": "{{ELI}}#art-z29_abs-z1" }]
  },
  "F": {
    "details": "Ist der Rückschein binnen 2 Monaten beim Versender eingegangen?",
    "refs": [{ "label": "§29 II", "href": "{{ELI}}#art-z29_abs-z2" }]
  },
  "H": {
    "details": "Der Versender zeigt dies unverzüglich dem Hauptzollamt an.",
    "refs": [{ "label": "§29 II", "href": "{{ELI}}#art-z29_abs-z2" }]
  },
  "I": {
    "details": "Ist der Schaumwein durch ein unvorhersehbares Ereignis oder höhere Gewalt vollständig zerstört oder unwiederbringlich verloren gegangen?",
    "refs": [{ "label": "§29 III", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "J": {
    "details": "Der Beförderer zeigt dies unverzüglich dem Hauptzollamt an und weist es durch Unterlagen nach.",
    "refs": [{ "label": "§29 III", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "L": {
    "details": "Kein Verlust im Sinn einer Unregelmäßigkeit; es entsteht keine Steuer."
  },
  "M": {
    "details": "Die Feststellung der Unregelmäßigkeit wird dem Steuerschuldner schriftlich bekanntgegeben.",
    "refs": [{ "label": "§29 IV", "href": "{{ELI}}#art-z29_abs-z4" }]
  },
  "N": {
    "details": "Der Nachweis wird entsprechend § 21 und § 28 geführt; die Frist beginnt mit der Bekanntgabe.",
    "refs": [
      { "label": "§21", "href": "{{ELI}}#art-z21" },
      { "label": "§28", "href": "{{ELI}}#art-z28" },
      { "label": "§29 IV", "href": "{{ELI}}#art-z29_abs-z4" }
    ]
  },
  "O": {
    "details": "Die Unregelmäßigkeit wird steuerlich nach § 14 Abs. 4 des Gesetzes behandelt."
  }
}
---
flowchart TD
    A(["Unregelmäßigkeit bei<br/>einer Beförderung"])
    B{"Art der Unregelmäßigkeit?"}
    C{"Geringe Fehlmenge?"}
    D(["Fehlmenge kann als<br/>verloren gelten"])
    E(["Entscheidung im Einzelfall"])
    F{"Rückschein binnen<br/>2 Monaten?"}
    G(["Kein Handlungsbedarf"])
    H(["Anzeige an Hauptzollamt"])
    I{"Unvorhersehbares Ereignis<br/>oder höhere Gewalt?"}
    J["Anzeige und Nachweis"]
    K{"Nachweis anerkannt?"}
    L(["Keine Steuerentstehung"])
    M["Bekanntgabe der Feststellung"]
    N["Nachweisführung"]
    O(["Steuerliche Behandlung"])

    A --> B
    B -->|Fehlmenge| C
    C -->|Ja| D
    C -->|Nein| E
    B -->|"Rückschein fehlt"| F
    F -->|Ja| G
    F -->|Nein| H
    B -->|"Zerstörung, Verlust"| I
    I -->|Ja| J
    J --> K
    K -->|Ja| L
    K -->|Nein| M
    B -->|Sonstige| M
    M --> N
    N --> O

    style L fill:#d4edda,stroke:#2d8a4a
    style G fill:#d4edda,stroke:#2d8a4a
    style D fill:#fff3cd,stroke:#c9a227
    style E fill:#fff3cd,stroke:#c9a227
    style O fill:#f8d7da,stroke:#c0392b
`;export{e as default};