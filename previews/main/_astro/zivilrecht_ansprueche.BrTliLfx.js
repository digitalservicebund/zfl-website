var e=`---
summary: "Ob der zivilrechtliche Benachteiligungsschutz des AGG auf ein Schuldverhältnis anwendbar ist und welche Ansprüche auf Beseitigung, Unterlassung, Schadensersatz oder Entschädigung sich daraus samt Geltendmachungsfrist ergeben."
nodes: {
  "B": {
    "details": "Handelt es sich um ein Massengeschäft, um ein Geschäft, bei dem das Ansehen der Person nachrangige Bedeutung hat, oder um eine privatrechtliche Versicherung?",
    "refs": [{ "label": "§19 I", "href": "{{ELI}}#art-z19_abs-z1" }]
  },
  "C": {
    "details": "Erfolgt die Benachteiligung wegen der Rasse oder ethnischen Herkunft und betrifft sie Bildung, Sozialschutz, soziale Vergünstigungen oder den Zugang zu Gütern und Dienstleistungen?",
    "refs": [{ "label": "§19 II", "href": "{{ELI}}#art-z19_abs-z2" }]
  },
  "D": {
    "details": "Handelt es sich um ein familien- oder erbrechtliches Schuldverhältnis?",
    "refs": [{ "label": "§19 IV", "href": "{{ELI}}#art-z19_abs-z4" }]
  },
  "E": {
    "details": "Besteht ein besonderes Nähe- oder Vertrauensverhältnis der Parteien oder ihrer Angehörigen?",
    "refs": [{ "label": "§19 V", "href": "{{ELI}}#art-z19_abs-z5" }]
  },
  "F": {
    "details": "Geht es um die Vermietung von Wohnraum zum nicht nur vorübergehenden Gebrauch durch einen Vermieter, der insgesamt nicht mehr als 50 Wohnungen vermietet?",
    "refs": [{ "label": "§19 V S.3", "href": "{{ELI}}#art-z19_abs-z5" }]
  },
  "G": {
    "details": "Dient die unterschiedliche Behandlung bei der Vermietung von Wohnraum der Schaffung und Erhaltung sozial stabiler Bewohnerstrukturen?",
    "refs": [{ "label": "§19 III", "href": "{{ELI}}#art-z19_abs-z3" }]
  },
  "H": {
    "details": "Das zivilrechtliche Benachteiligungsverbot ist anwendbar.",
    "refs": [{ "label": "§19", "href": "{{ELI}}#art-z19" }]
  },
  "I": {
    "details": "Anspruch auf Beseitigung der Beeinträchtigung; sind weitere Beeinträchtigungen zu besorgen, auch auf Unterlassung.",
    "refs": [{ "label": "§21 I", "href": "{{ELI}}#art-z21_abs-z1" }]
  },
  "J": {
    "details": "Hat der Benachteiligende die Pflichtverletzung zu vertreten?",
    "refs": [{ "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "Z2": {
    "refs": [{ "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "K": {
    "details": "Ersatz des entstandenen Schadens und gegebenenfalls eine angemessene Entschädigung in Geld für den Schaden, der nicht Vermögensschaden ist.",
    "refs": [{ "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "L": {
    "details": "Wurde der Anspruch innerhalb einer Frist von zwei Monaten geltend gemacht?",
    "refs": [{ "label": "§21 V", "href": "{{ELI}}#art-z21_abs-z5" }]
  },
  "M": {
    "details": "War die oder der Benachteiligte ohne Verschulden an der Einhaltung der Frist verhindert? Dann kann der Anspruch nach Fristablauf noch geltend gemacht werden.",
    "refs": [{ "label": "§21 V S.2", "href": "{{ELI}}#art-z21_abs-z5" }]
  },
  "Z4": {
    "refs": [{ "label": "§21 V", "href": "{{ELI}}#art-z21_abs-z5" }]
  }
}
---
flowchart TD
    A(["Zivilrechtliches Schuldverhältnis"])
    B{"Massengeschäft oder<br/>Versicherung?"}
    C{"Rasse/ethnische Herkunft<br/>in geschütztem Bereich?"}
    Z0(["AGG-Zivilrechtsschutz<br/>nicht anwendbar"])
    D{"Familien- oder<br/>Erbrecht?"}
    E{"Nähe- oder<br/>Vertrauensverhältnis?"}
    F{"Vermieter mit höchstens<br/>50 Wohnungen?"}
    G{"Sozial stabile<br/>Bewohnerstrukturen?"}
    Z1(["Unterschiedliche<br/>Behandlung zulässig"])
    H["Benachteiligungsverbot gilt"]
    I["Beseitigung und<br/>Unterlassung"]
    J{"Pflichtverletzung<br/>zu vertreten?"}
    Z2(["Kein Schadensersatz"])
    K["Schadensersatz und<br/>Entschädigung"]
    L{"Binnen 2 Monaten<br/>geltend gemacht?"}
    Z3(["Anspruch durchsetzbar"])
    M{"Ohne Verschulden<br/>verhindert?"}
    Z4(["Anspruch ausgeschlossen"])

    A --> B
    B -->|Nein| C
    C -->|Nein| Z0
    C -->|Ja| D
    B -->|Ja| D
    D -->|Ja| Z0
    D -->|Nein| E
    E -->|Ja| Z0
    E -->|Nein| F
    F -->|Ja| Z0
    F -->|Nein| G
    G -->|Ja| Z1
    G -->|Nein| H
    H --> I
    H --> J
    J -->|Nein| Z2
    J -->|Ja| K
    I --> L
    K --> L
    L -->|Ja| Z3
    L -->|Nein| M
    M -->|Ja| Z3
    M -->|Nein| Z4

    style Z0 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f8d7da,stroke:#c0392b
    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};