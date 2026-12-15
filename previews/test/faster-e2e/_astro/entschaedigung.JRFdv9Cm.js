var e=`---
summary: "Der Anspruch auf Entschädigung für Verdienstausfall nach §56 IfSG bei Tätigkeitsverbot oder Absonderung, einschließlich der Berechnung der Höhe, der Auszahlung durch Arbeitgeber oder Behörde und der Antragsfrist."
nodes: {
  "F1": {
    "details": "Beruht der Ausfall auf einem Tätigkeitsverbot nach § 31 oder einer Absonderung nach § 30, ggf. in Verbindung mit § 32?",
    "refs": [
      { "label": "§31", "href": "{{ELI}}#art-z31" },
      { "label": "§30", "href": "{{ELI}}#art-z30" },
      { "label": "§56 I S.1-2", "href": "{{ELI}}#art-z56_abs-z1" }
    ]
  },
  "KEIN": {
    "details": "Kein Anspruch nach § 56."
  },
  "VERMEID": {
    "details": "Hätte das Verbot oder die Absonderung durch eine gesetzlich vorgeschriebene oder öffentlich empfohlene Schutzimpfung oder durch Verzicht auf eine vermeidbare Reise in ein Risikogebiet vermieden werden können?",
    "refs": [{ "label": "§56 I S.4", "href": "{{ELI}}#art-z56_abs-z1" }]
  },
  "HOEHE": {
    "details": "Entschädigung in Höhe des Netto-Verdienstausfalls.",
    "refs": [
      { "label": "§56 II", "href": "{{ELI}}#art-z56_abs-z2" },
      { "label": "§56 III", "href": "{{ELI}}#art-z56_abs-z3" }
    ]
  },
  "DAUER": {
    "details": "Dauert die Maßnahme länger als 6 Wochen?",
    "refs": [{ "label": "§56 II S.2-3", "href": "{{ELI}}#art-z56_abs-z2" }]
  },
  "VOLL": {
    "details": "Für die ersten 6 Wochen in voller Höhe.",
    "refs": [{ "label": "§56 II S.2", "href": "{{ELI}}#art-z56_abs-z2" }]
  },
  "RED": {
    "details": "Ab der 7. Woche 67 % des Verdienstausfalls, höchstens 2.016 € pro Monat.",
    "refs": [{ "label": "§56 II S.3", "href": "{{ELI}}#art-z56_abs-z2" }]
  },
  "AUSZ": {
    "details": "Besteht ein fortlaufendes Arbeitsverhältnis?",
    "refs": [{ "label": "§56 V", "href": "{{ELI}}#art-z56_abs-z5" }]
  },
  "ARBGEB": {
    "details": "Der Arbeitgeber zahlt die Entschädigung aus (längstens für 6 Wochen) und erhält sie auf Antrag erstattet.",
    "refs": [{ "label": "§56 V S.1, S.3", "href": "{{ELI}}#art-z56_abs-z5" }]
  },
  "BEHOERDE": {
    "details": "Die zuständige Behörde gewährt die Entschädigung auf Antrag.",
    "refs": [{ "label": "§56 V S.4", "href": "{{ELI}}#art-z56_abs-z5" }]
  },
  "FRIST": {
    "details": "Wurde der Antrag innerhalb von 2 Jahren nach Ende der Maßnahme gestellt?",
    "refs": [{ "label": "§56 XI S.1", "href": "{{ELI}}#art-z56_abs-z11" }]
  }
}
---
flowchart TD
    START(["Verdienstausfall"])
    F1{"Tätigkeitsverbot oder<br/>Absonderung?"}
    KEIN(["Kein Anspruch"])
    VERMEID{"Vermeidbar gewesen?"}
    HOEHE["Entschädigung"]
    DAUER{"Länger als 6 Wochen?"}
    VOLL["Volle Höhe"]
    RED["Ab 7. Woche 67 %"]
    AUSZ{"Arbeitsverhältnis?"}
    ARBGEB["Auszahlung durch Arbeitgeber"]
    BEHOERDE["Gewährung durch Behörde"]
    FRIST{"Antrag binnen 2 Jahren?"}
    VERFRIST(["Anspruch verfristet"])
    GEWAEHRT(["Entschädigung gewährt"])

    START --> F1
    F1 -->|Nein| KEIN
    F1 -->|Ja| VERMEID
    VERMEID -->|Ja| KEIN
    VERMEID -->|Nein| HOEHE
    HOEHE --> DAUER
    DAUER -->|Nein| VOLL
    DAUER -->|Ja| RED
    VOLL --> AUSZ
    RED --> AUSZ
    AUSZ -->|Ja| ARBGEB
    AUSZ -->|Nein| BEHOERDE
    ARBGEB --> FRIST
    BEHOERDE --> FRIST
    FRIST -->|Nein| VERFRIST
    FRIST -->|Ja| GEWAEHRT

    style KEIN fill:#f8d7da,stroke:#c0392b
    style VERFRIST fill:#f8d7da,stroke:#c0392b
    style GEWAEHRT fill:#d4edda,stroke:#2d8a4a
`;export{e as default};