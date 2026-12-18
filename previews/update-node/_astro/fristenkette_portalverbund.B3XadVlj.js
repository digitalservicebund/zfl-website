var e=`---
summary: "Die gestaffelten Fristen für Portalverbund, Nutzeranspruch und verpflichtendes elektronisches Angebot nach der OZG-Novelle vom 19.7.2024."
nodes: {
  "B": {
    "details": "Bis zum 31.12.2027 werden die Verwaltungsportale von Bund und Ländern zu einem gemeinsamen Verwaltungsportal verknüpft.",
    "refs": [{ "label": "§1a V", "href": "{{ELI}}#art-z1a_abs-z5" }]
  },
  "C": {
    "details": "Mit Ablauf des vierten Kalenderjahres nach der Verkündung haben Nutzer Anspruch auf elektronischen Zugang zu Verwaltungsleistungen des Bundes.",
    "refs": [{ "label": "§1a II", "href": "{{ELI}}#art-z1a_abs-z2" }]
  },
  "D": {
    "details": "Dient die Verwaltungsleistung der Ausführung von Bundesgesetzen und betrifft sie ausschließlich Nutzer nach § 2 Absatz 4 Nummer 2 (Unternehmen)?",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  },
  "E": {
    "details": "Das elektronische Angebot besteht verpflichtend zusätzlich zu anderen Zugangswegen.",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  },
  "F": {
    "details": "Mit Ablauf des fünften Kalenderjahres nach der Verkündung ist ein ausschließlich elektronisches Angebot verpflichtend.",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  },
  "G": {
    "details": "Besteht ein berechtigtes Interesse des Nutzers an einem nicht-elektronischen Zugang?",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  },
  "H": {
    "details": "Eine Abweichung vom ausschließlich elektronischen Angebot ist zulässig.",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  },
  "I": {
    "details": "Die Verwaltungsleistung wird ausschließlich elektronisch angeboten.",
    "refs": [{ "label": "§1a I", "href": "{{ELI}}#art-z1a_abs-z1" }]
  }
}
---
flowchart TD
    A(["Verkündung des Änderungsgesetzes<br/>vom 19.7.2024"])
    B["Portalverknüpfung<br/>bis 31.12.2027"]
    C["Anspruch auf<br/>elektronischen Zugang"]
    D{"Bundesgesetz, nur<br/>für Unternehmen?"}
    E(["Elektronisches Angebot<br/>zusätzlich"])
    F["Ausschließlich elektronisches<br/>Angebot verpflichtend"]
    G{"Berechtigtes Interesse an<br/>nicht-elektronischem Zugang?"}
    H(["Abweichung zulässig"])
    I(["Nur elektronisches Angebot"])

    A --> B
    B --> C
    C --> D
    D -->|Nein| E
    D -->|Ja| F
    F --> G
    G -->|Ja| H
    G -->|Nein| I

    style E fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
    style I fill:#d4edda,stroke:#2d8a4a
`;export{e as default};