var e=`---
summary: "Wie lang die gesetzlich vorgeschriebene Ruhepause je nach Dauer der ununterbrochenen Arbeitszeit nach dem ArbZG ausfällt und wie diese aufgeteilt werden darf."
nodes: {
  "Q1": {
    "details": "Beträgt die Arbeitszeit insgesamt bis zu sechs Stunden?"
  },
  "Q2": {
    "details": "Beträgt die Arbeitszeit mehr als sechs bis zu neun Stunden?",
    "refs": [{ "label": "§4 S.1", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "P30": {
    "details": "Ruhepause von mindestens 30 Minuten erforderlich.",
    "refs": [{ "label": "§4 S.1", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "P45": {
    "details": "Bei mehr als neun Stunden ist eine Ruhepause von mindestens 45 Minuten erforderlich.",
    "refs": [{ "label": "§4 S.1", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "SPLIT": {
    "details": "Die Ruhepause kann in Zeitabschnitte von jeweils mindestens 15 Minuten aufgeteilt werden.",
    "refs": [{ "label": "§4 S.2", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "MAX6": {
    "details": "Wird der Arbeitnehmer länger als sechs Stunden hintereinander ohne Ruhepause beschäftigt?",
    "refs": [{ "label": "§4 S.3", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "VERBOTEN": {
    "details": "Unzulässig: Beschäftigung ohne rechtzeitige Ruhepause."
  }
}
---
flowchart TD
    START(["Ununterbrochene Arbeitszeit"])
    Q1{"Bis zu 6 Stunden?"}
    OK(["Keine Ruhepausenpflicht"])
    Q2{"Mehr als 6 bis 9 Stunden?"}
    P30["Mindestens 30 Minuten Pause"]
    P45["Mindestens 45 Minuten Pause"]
    SPLIT["Aufteilung möglich"]
    MAX6{"Über 6 Stunden<br/>ohne Pause?"}
    VERBOTEN(["Unzulässig"])
    ZULAESSIG(["Ruhepausenregelung eingehalten"])

    START --> Q1
    Q1 -->|Ja| OK
    Q1 -->|Nein| Q2
    Q2 -->|Ja| P30
    Q2 -->|"Nein, mehr als<br/>9 Stunden"| P45
    P30 --> SPLIT
    P45 --> SPLIT
    SPLIT --> MAX6
    MAX6 -->|Ja| VERBOTEN
    MAX6 -->|Nein| ZULAESSIG

    style OK fill:#d4edda,stroke:#2d8a4a
    style ZULAESSIG fill:#d4edda,stroke:#2d8a4a
    style VERBOTEN fill:#f8d7da,stroke:#c0392b
`;export{e as default};