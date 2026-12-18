var e=`---
summary: "Unter welchen Voraussetzungen ein Pfandleiher eine bewegliche Sache als Pfand annehmen darf, insbesondere hinsichtlich Vertretungsbefugnis des Überbringers, Haftungsbeschränkung auf das Pfand, Verfallvereinbarung und Mindestlaufzeit des Darlehens."
nodes: {
  "B": {
    "details": "Ist der Überbringer des Pfandes der Verpfänder selbst?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "C": {
    "details": "Liegt eine schriftliche Vollmacht des Verpfänders vor?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "D": {
    "details": "Ist vereinbart, dass sich der Pfandleiher wegen seiner Forderungen nur aus dem Pfand befriedigen darf?",
    "refs": [{ "label": "§5 I Nr.1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "E": {
    "details": "Ist vereinbart, dass der Pfandleiher berechtigt ist, 3 Jahre nach Ablauf des Verwertungsjahres den nicht ausgezahlten Erlösanteil abzuführen (Verfall)?",
    "refs": [{ "label": "§5 I Nr.2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "F": {
    "details": "Beträgt die vereinbarte Fälligkeitsfrist des Darlehens mindestens 3 Monate?",
    "refs": [{ "label": "§5 I S.2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "G": {
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  }
}
---
flowchart TD
    A(["Verpfänder bietet bewegliche<br/>Sache als Pfand an"])
    B{"Überbringer ist<br/>Verpfänder selbst?"}
    C{"Schriftliche Vollmacht?"}
    X(["Pfandannahme unzulässig"])
    D{"Befriedigung nur<br/>aus dem Pfand?"}
    E{"Verfall vereinbart?"}
    F{"Fälligkeitsfrist<br/>mind. 3 Monate?"}
    G(["Pfand darf angenommen werden"])

    A --> B
    B -->|Nein| C
    C -->|Nein| X
    C -->|Ja| D
    B -->|Ja| D
    D -->|Nein| X
    D -->|Ja| E
    E -->|Nein| X
    E -->|Ja| F
    F -->|Nein| X
    F -->|Ja| G

    style X fill:#f8d7da,stroke:#c0392b
    style G fill:#d4edda,stroke:#2d8a4a
`;export{e as default};