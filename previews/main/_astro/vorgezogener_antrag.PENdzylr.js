var e=`---
summary: "Unter welchen zeitlichen Voraussetzungen und mit welchen Nachweisen ein ungedienter Wehrpflichtiger nach dem KDVG einen vorgezogenen Antrag auf Anerkennung als Kriegsdienstverweigerer vor Vollendung des 18. Lebensjahres stellen kann."
nodes: {
  "A": {
    "details": "Wie viele Monate vor Vollendung des 18. Lebensjahres wird der Antrag gestellt?"
  },
  "B": {
    "details": "Ein regulärer Antrag ist möglich; die Zustimmung der gesetzlichen Vertretung ist nicht erforderlich.",
    "refs": [{ "label": "§2 Abs. 4", "href": "{{ELI}}#art-z2_abs-z4" }]
  },
  "C": {
    "details": "Mehr als 6 Monate, aber ab 6 Monaten vor Vollendung des 17. Lebensjahres: Ist ein Antrag auf vorgezogene Ableistung des Zivildienstes mit Zustimmung der gesetzlichen Vertretung beigefügt?",
    "refs": [{ "label": "§2 Abs. 5 S. 1 Nr. 1", "href": "{{ELI}}#art-z2_abs-z5" }]
  },
  "D": {
    "refs": [{ "label": "§2 Abs. 5 S. 1 Nr. 1", "href": "{{ELI}}#art-z2_abs-z5" }]
  },
  "E": {
    "details": "Sind alternativ beigefügt: Entwurf einer Verpflichtung nach § 14c Abs. 1 ZDG, Zustimmungserklärung der gesetzlichen Vertretung sowie Erklärung nach § 14c Abs. 3 ZDG?",
    "refs": [{ "label": "§2 Abs. 5 S. 1 Nr. 2", "href": "{{ELI}}#art-z2_abs-z5" }]
  },
  "Z1": {
    "details": "Der vorgezogene Antrag ist unzulässig; maßgeblich ist der reguläre Zeitpunkt, 6 Monate vor Vollendung des 18. Lebensjahres.",
    "refs": [{ "label": "§2 Abs. 4", "href": "{{ELI}}#art-z2_abs-z4" }]
  },
  "F": {
    "details": "Die Musterung ist frühestens 6 Monate vor Vollendung des 17. Lebensjahres möglich.",
    "refs": [{ "label": "§2 Abs. 5 S. 2", "href": "{{ELI}}#art-z2_abs-z5" }]
  },
  "Z2": {
    "details": "Das Anerkennungsverfahren läuft vorgezogen weiter."
  }
}
---
flowchart TD
    S0(["Ungedienter Wehrpflichtiger<br/>möchte Antrag stellen"])
    A{"Wie lange vor dem<br/>18. Lebensjahr?"}
    B["Regulärer Antrag möglich"]
    C{"Antrag auf vorgezogenen<br/>Zivildienst beigefügt?"}
    D["Vorgezogener Antrag zulässig"]
    E{"Alternative Unterlagen<br/>beigefügt?"}
    Z1(["Vorgezogener Antrag<br/>unzulässig"])
    F["Vorgezogene Musterung"]
    Z2(["Vorgezogenes Verfahren"])
    Z3(["Reguläres Anerkennungsverfahren"])

    S0 --> A
    A -->|"6 Monate oder weniger"| B
    A -->|"Mehr als 6 Monate"| C
    C -->|Ja| D
    C -->|Nein| E
    E -->|Ja| D
    E -->|Nein| Z1
    D --> F
    F --> Z2
    B --> Z3

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};