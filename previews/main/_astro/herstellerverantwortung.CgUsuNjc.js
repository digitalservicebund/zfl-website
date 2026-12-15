var e=`---
summary: "Der Weg von der Wahl zwischen individueller und kollektiver Herstellerverantwortung über die Zulassung bis zur Registrierung des Herstellers oder der Organisation für Herstellerverantwortung."
nodes: {
  "B": {
    "details": "Erfüllt der Hersteller die erweiterte Herstellerverantwortung individuell oder kollektiv?",
    "refs": [{ "label": "Art. 17 Abs. 1", "href": "{{ELI}}#017.001" }]
  },
  "C": {
    "details": "Der Hersteller beantragt die Zulassung bei der zuständigen Behörde.",
    "refs": [{ "label": "Art. 18 Abs. 1", "href": "{{ELI}}#018.001" }]
  },
  "D": {
    "details": "Die benannte Organisation für Herstellerverantwortung beantragt die Zulassung.",
    "refs": [{ "label": "Art. 18 Abs. 1", "href": "{{ELI}}#018.001" }]
  },
  "E": {
    "details": "Sind die Anforderungen nach Art. 8a Abs. 3 Buchst. a–d RL 2008/98/EG erfüllt und die Maßnahmen ausreichend?",
    "refs": [{ "label": "Art. 18 Abs. 2", "href": "{{ELI}}#018.002" }]
  },
  "G": {
    "refs": [{ "label": "Art. 18 Abs. 2", "href": "{{ELI}}#018.002" }]
  },
  "H": {
    "details": "Antrag auf Registrierung im nationalen Herstellerregister mit den Angaben nach Anhang IX.",
    "refs": [
      { "label": "Art. 19 Abs. 2", "href": "{{ELI}}#019.002" },
      { "label": "Art. 19 Abs. 3", "href": "{{ELI}}#019.003" }
    ]
  },
  "I": {
    "details": "Die zuständige Behörde prüft den Antrag binnen 12 Wochen: Ist er vollständig und sind die Anforderungen erfüllt?",
    "refs": [{ "label": "Art. 19 Abs. 8 Buchst. b", "href": "{{ELI}}#019.008" }]
  },
  "J": {
    "refs": [{ "label": "Art. 19 Abs. 8 Buchst. b", "href": "{{ELI}}#019.008" }]
  },
  "K": {
    "details": "Ist der Antrag unvollständig oder sind die Anforderungen nicht erfüllt, wird die Registrierung verweigert oder zurückgezogen.",
    "refs": [{ "label": "Art. 19 Abs. 10", "href": "{{ELI}}#019.010" }]
  },
  "L": {
    "details": "Das Inverkehrbringen im Mitgliedstaat ist zulässig.",
    "refs": [{ "label": "Art. 19 Abs. 2", "href": "{{ELI}}#019.002" }]
  },
  "N": {
    "details": "Eigenkontrolle mindestens alle 3 Jahre: Sind die Zulassungsvoraussetzungen weiterhin erfüllt?",
    "refs": [{ "label": "Art. 18 Abs. 5", "href": "{{ELI}}#018.005" }]
  },
  "O": {
    "details": "Die zuständige Behörde kann die Zulassung widerrufen.",
    "refs": [{ "label": "Art. 18 Abs. 6", "href": "{{ELI}}#018.006" }]
  }
}
---
flowchart TD
    A(["Hersteller stellt erstmals Fahrzeuge<br/>in einem Mitgliedstaat bereit"])
    B{"Individuell oder kollektiv?"}
    C["Zulassungsantrag des Herstellers"]
    D["Zulassungsantrag der<br/>Organisation"]
    E{"Anforderungen erfüllt?"}
    F(["Zulassung wird nicht erteilt"])
    G["Zulassung erteilt"]
    H["Registrierungsantrag"]
    I{"Antrag vollständig und<br/>Anforderungen erfüllt?"}
    J["Registrierungsnummer erteilt"]
    K["Registrierung verweigert<br/>oder zurückgezogen"]
    L(["Inverkehrbringen zulässig"])
    M(["Kein Inverkehrbringen zulässig"])
    N{"Voraussetzungen<br/>weiterhin erfüllt?"}
    O(["Widerruf der Zulassung möglich"])

    A --> B
    B -->|Individuell| C
    B -->|Kollektiv| D
    C --> E
    D --> E
    E -->|Nein| F
    E -->|Ja| G
    G --> H
    H --> I
    I -->|Ja| J
    I -->|Nein| K
    J --> L
    K --> M
    G --> N
    N -->|Nein| O

    style L fill:#d4edda,stroke:#2d8a4a
    style F fill:#f8d7da,stroke:#c0392b
    style M fill:#f8d7da,stroke:#c0392b
    style O fill:#f8d7da,stroke:#c0392b
`;export{e as default};