var e=`---
summary: "Welche verkürzten Fristen und Sonderregeln im Anerkennungsverfahren nach dem KDVG gelten, wenn ein Spannungs- oder Verteidigungsfall nach dem Grundgesetz vorliegt oder eine Wehrübung angeordnet wurde."
nodes: {
  "A": {
    "details": "Liegt ein Spannungsfall (Art. 80a GG) oder ein Verteidigungsfall (Art. 115a GG) vor?",
    "refs": [{ "label": "§11 Abs. 1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Z0": {
    "details": "Es gilt das reguläre Antrags- und Widerspruchsverfahren (§§ 2 bis 10)."
  },
  "B": {
    "details": "Die Einberufungssperre bis zur unanfechtbaren Entscheidung wird nicht angewendet (§ 11 Abs. 1 Nr. 1 in Verbindung mit § 3 Abs. 2 S. 1).",
    "refs": [
      { "label": "§11 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§3 Abs. 2 S. 1", "href": "{{ELI}}#art-z3_abs-z2" }
    ]
  },
  "C": {
    "details": "Die Frist zur schriftlichen Anhörung kann auf 2 Wochen verkürzt werden, statt 1 Monat (§ 11 Abs. 1 Nr. 2 in Verbindung mit § 6 Abs. 1 S. 1).",
    "refs": [
      { "label": "§11 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§6 Abs. 1 S. 1", "href": "{{ELI}}#art-z6_abs-z1" }
    ]
  },
  "D": {
    "details": "Widerspruch gegen eine Entscheidung des Bundesamtes ist innerhalb einer Woche nach Bekanntgabe zu erheben.",
    "refs": [{ "label": "§11 Abs. 1 Nr. 3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "E": {
    "details": "Handelt es sich um eine von der Bundesregierung angeordnete Wehrübung oder Übung als Bereitschaftsdienst?",
    "refs": [{ "label": "§11 Abs. 2", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "F": {
    "details": "Absatz 1 mit den verkürzten Fristen gilt entsprechend.",
    "refs": [{ "label": "§11 Abs. 2", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "Z2": {
    "details": "Das verkürzte Verfahren nach § 11 Abs. 1 ist anwendbar.",
    "refs": [{ "label": "§11 Abs. 1", "href": "{{ELI}}#art-z11_abs-z1" }]
  }
}
---
flowchart TD
    S0(["Antrag auf Anerkennung als<br/>Kriegsdienstverweigerer"])
    A{"Spannungs- oder<br/>Verteidigungsfall?"}
    Z0(["Reguläres Verfahren"])
    B["Keine Einberufungssperre"]
    C["Anhörungsfrist verkürzbar"]
    D["Widerspruch binnen 1 Woche"]
    E{"Angeordnete Wehrübung?"}
    F["Verkürzte Fristen<br/>gelten entsprechend"]
    Z1(["Reguläre Fristen maßgeblich"])
    Z2(["Verkürztes Verfahren"])

    S0 --> A
    A -->|Nein| Z0
    A -->|Ja| B
    B --> C
    C --> D
    D --> E
    E -->|Ja| F
    E -->|Nein| Z1
    F --> Z2

    style Z0 fill:#fff3cd,stroke:#c9a227
    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};