var e=`---
summary: "Die schrittweise Prüfung der Voraussetzungen des privaten Eigenanbaus von Cannabis nach dem KCanG, etwa Alter, Anbauort, Pflanzenanzahl, Herkunft des Vermehrungsmaterials, Kindersicherung und Weitergabeverbot."
nodes: {
  "Q1": {
    "details": "Hat die Person das 18. Lebensjahr vollendet?",
    "refs": [{ "label": "§9 Abs.1", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "Q2": {
    "details": "Erfolgt der Anbau am eigenen Wohnsitz oder gewöhnlichen Aufenthalt im Geltungsbereich?",
    "refs": [{ "label": "§9 Abs.1", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "VERBOT2": {
    "details": "Privater Eigenanbau ist an diesem Ort nicht erlaubt."
  },
  "Q3": {
    "details": "Gleichzeitig insgesamt nicht mehr als 3 Cannabispflanzen?",
    "refs": [{ "label": "§9 Abs.1", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "STRAF": {
    "details": "Freiheitsstrafe bis 3 Jahre oder Geldstrafe.",
    "refs": [{ "label": "§34 Abs.1 Nr.2a", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "Q4": {
    "details": "Woher stammen Samen oder Stecklinge für den Anbau: erlaubter Umgang nach § 4 Abs. 1 bzw. Einfuhr aus der EU, oder Einfuhr aus einem Nicht-EU-Staat?",
    "refs": [{ "label": "§4 Abs.1", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "OWI": {
    "details": "Ordnungswidrigkeit wegen Einfuhr entgegen § 4 Abs. 2.",
    "refs": [
      { "label": "§36 Abs.1 Nr.3", "href": "{{ELI}}#art-z36_abs-z1" },
      { "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" },
      { "label": "§4 Abs.2", "href": "{{ELI}}#art-z4_abs-z2" }
    ]
  },
  "Q5": {
    "details": "Sind Cannabis und Vermehrungsmaterial vor dem Zugriff Dritter, insbesondere von Kindern und Jugendlichen, geschützt?",
    "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10_abs-z" }]
  },
  "OWI2": {
    "refs": [
      { "label": "§36 Abs.1 Nr.6", "href": "{{ELI}}#art-z36_abs-z1" },
      { "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" }
    ]
  },
  "Q6": {
    "details": "Ist die Weitergabe des angebauten Cannabis an Dritte geplant?",
    "refs": [{ "label": "§9 Abs.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "VERBOT3": {
    "details": "Die Weitergabe aus privatem Eigenanbau ist untersagt.",
    "refs": [{ "label": "§9 Abs.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  }
}
---
flowchart TD
    Start(["Person möchte Cannabis<br/>privat anbauen"])
    Q1{"Volljährig?"}
    VERBOT(["Eigenanbau nicht erlaubt"])
    Q2{"Anbau am Wohnsitz?"}
    VERBOT2(["Nicht an diesem Ort erlaubt"])
    Q3{"Höchstens 3 Pflanzen?"}
    STRAF(["Straftat"])
    Q4{"Herkunft von Samen<br/>oder Stecklingen?"}
    OWI(["Ordnungswidrigkeit"])
    Q5{"Schutz vor Zugriff Dritter?"}
    OWI2(["Ordnungswidrigkeit"])
    Q6{"Weitergabe geplant?"}
    VERBOT3(["Weitergabe untersagt"])
    LEGAL(["Eigenanbau zulässig"])

    Start --> Q1
    Q1 -->|Nein| VERBOT
    Q1 -->|Ja| Q2
    Q2 -->|Nein| VERBOT2
    Q2 -->|Ja| Q3
    Q3 -->|Nein| STRAF
    Q3 -->|Ja| Q4
    Q4 -->|"Einfuhr aus Nicht-EU-Staat"| OWI
    Q4 -->|"Erlaubt oder aus der EU"| Q5
    Q5 -->|Nein| OWI2
    Q5 -->|Ja| Q6
    Q6 -->|Ja| VERBOT3
    Q6 -->|Nein| LEGAL

    style LEGAL fill:#d4edda,stroke:#2d8a4a
    style VERBOT fill:#f8d7da,stroke:#c0392b
    style VERBOT2 fill:#f8d7da,stroke:#c0392b
    style VERBOT3 fill:#f8d7da,stroke:#c0392b
    style STRAF fill:#f8d7da,stroke:#c0392b
    style OWI fill:#fff3cd,stroke:#c9a227
    style OWI2 fill:#fff3cd,stroke:#c9a227
`;export{e as default};