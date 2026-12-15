var e=`---
summary: "Die Voraussetzungen und Zuständigkeit der außergerichtlichen Streitbeilegung durch private oder – subsidiär – behördliche Schlichtungsstellen nach vorherigem internen Beschwerdeverfahren."
nodes: {
  "A": {
    "details": "Rechtsinhaber oder Nutzer wollen einen Streit über Blockierung, öffentliche Wiedergabe oder Auskunftsrechte außergerichtlich beilegen.",
    "refs": [{ "label": "§19", "href": "{{ELI}}#art-z19" }]
  },
  "B": {
    "details": "Wurde zuvor das interne Beschwerdeverfahren durchgeführt oder ist eine Überprüfung durch eine externe Beschwerdestelle erfolgt?",
    "refs": [
      { "label": "§14", "href": "{{ELI}}#art-z14" },
      { "label": "§15", "href": "{{ELI}}#art-z15" },
      { "label": "§16 III Nr.1", "href": "{{ELI}}#art-z16_abs-z3" }
    ]
  },
  "Z1": {
    "details": "Die Schlichtungsstelle darf noch nicht angerufen werden."
  },
  "C": {
    "details": "Steht eine anerkannte privatrechtlich organisierte Schlichtungsstelle zur Verfügung?",
    "refs": [
      { "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" },
      { "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }
    ]
  },
  "D": {
    "details": "Die private Schlichtungsstelle ist zuständig.",
    "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "E": {
    "details": "Die behördliche Schlichtungsstelle beim Bundesamt für Justiz ist zuständig.",
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "F": {
    "details": "Nimmt der Diensteanbieter an der Schlichtung teil?",
    "refs": [{ "label": "§16 III Nr.2", "href": "{{ELI}}#art-z16_abs-z3" }]
  },
  "Z2": {
    "details": "Das Schlichtungsverfahren findet nicht statt; der ordentliche Rechtsweg bleibt offen."
  },
  "Z3": {
    "details": "Das Schlichtungsverfahren wird durchgeführt; die Parteien können eine Einigung erzielen."
  }
}
---
flowchart TD
    A(["Außergerichtliche<br/>Streitbeilegung gewünscht"])
    B{"Beschwerdeverfahren<br/>durchlaufen?"}
    Z1(["Schlichtung noch<br/>nicht möglich"])
    C{"Private Schlichtungsstelle<br/>verfügbar?"}
    D["Private Schlichtungsstelle"]
    E["Behördliche<br/>Schlichtungsstelle"]
    F{"Diensteanbieter<br/>nimmt teil?"}
    Z2(["Keine Schlichtung"])
    Z3(["Schlichtungsverfahren"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C -->|Ja| D
    C -->|Nein| E
    D --> F
    E --> F
    F -->|Nein| Z2
    F -->|Ja| Z3

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};