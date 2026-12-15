var e=`---
summary: "Wie anhand der Kriterien in Anhang I geprüft wird, ob ein Fahrzeug ein Altfahrzeug ist, und wie ein Fahrzeugeigner mit Reparaturwillen trotz erfüllter Kriterien eine Frist oder nachträgliche Ausnahme erwirken kann."
nodes: {
  "START": {
    "details": "Der Fahrzeugstatus ist bei der Bewertung eines Unfallschadens oder bei Zweifeln beim Verkauf eines Gebrauchtfahrzeugs zu klären.",
    "refs": [
      { "label": "Art. 37 Abs. 1", "href": "{{ELI}}#037.001" },
      { "label": "Art. 37 Abs. 2", "href": "{{ELI}}#037.002" }
    ]
  },
  "TEILA": {
    "details": "Erfüllt das Fahrzeug ein Kriterium aus Anhang I Teil A, z. B. ausgebrannt, unter Wasser, irreparable Sicherheitsbauteile oder technischer Totalschaden?",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "ALTFAHRZEUG": {
    "details": "Das Fahrzeug gilt nach Anhang I Teil A als Altfahrzeug.",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "TEILB": {
    "details": "Erfüllt das Fahrzeug ein indikatives Kriterium aus Anhang I Teil B, z. B. Reparaturkosten übersteigen den Marktwert nach Reparatur?",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "BEWERTUNG": {
    "details": "Ein unabhängiger Kfz-Sachverständiger bewertet technisch, welche Reparaturen für eine Prüfbescheinigung nötig sind.",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "ENTSCHEIDUNG": {
    "details": "Der Fahrzeugeigner entscheidet auf Grundlage der Bewertung, ob er das Fahrzeug entsorgen oder reparieren will.",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "FRIST": {
    "details": "Hat der Eigner die Prüfbescheinigung innerhalb von 5 Jahren nach der Bewertung erhalten?",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  },
  "KEINALT2": {
    "details": "Kein Altfahrzeug; die Bewertung gilt für die 5 Jahre als Beleg."
  },
  "AUSNAHME": {
    "details": "Beantragt der Eigner bei der zuständigen Behörde oder Genehmigungsstelle eine Ausnahme, weil das Fahrzeug repariert wird, und wird sie gewährt?",
    "refs": [{ "label": "Anhang I", "href": "{{ELI}}#anx_I" }]
  }
}
---
flowchart TD
    START(["Fahrzeugstatus zu klären"])
    TEILA{"Kriterium aus Teil A?"}
    ALTFAHRZEUG(["Fahrzeug gilt als Altfahrzeug"])
    TEILB{"Kriterium aus Teil B?"}
    KEINALT(["Kein Altfahrzeug"])
    BEWERTUNG["Technische Bewertung"]
    ENTSCHEIDUNG{"Entscheidung des Eigners"}
    FRIST{"Prüfbescheinigung<br/>binnen 5 Jahren?"}
    KEINALT2(["Kein Altfahrzeug"])
    ALTFAHRZEUG2["Fahrzeug gilt als Altfahrzeug"]
    AUSNAHME{"Ausnahme gewährt?"}
    KEINALT3(["Fahrzeug gilt nicht<br/>als Altfahrzeug"])
    ENDALT(["Fahrzeug bleibt Altfahrzeug"])

    START --> TEILA
    TEILA -->|Ja| ALTFAHRZEUG
    TEILA -->|Nein| TEILB
    TEILB -->|Nein| KEINALT
    TEILB -->|Ja| BEWERTUNG
    BEWERTUNG --> ENTSCHEIDUNG
    ENTSCHEIDUNG -->|"Entsorgung"| ALTFAHRZEUG
    ENTSCHEIDUNG -->|"Reparaturwille"| FRIST
    FRIST -->|Ja| KEINALT2
    FRIST -->|"Nein, Frist verstrichen"| ALTFAHRZEUG2
    ALTFAHRZEUG2 --> AUSNAHME
    AUSNAHME -->|Ja| KEINALT3
    AUSNAHME -->|"Nein / kein Antrag"| ENDALT

    style KEINALT fill:#d4edda,stroke:#2d8a4a
    style KEINALT2 fill:#d4edda,stroke:#2d8a4a
    style KEINALT3 fill:#d4edda,stroke:#2d8a4a
    style ALTFAHRZEUG fill:#f8d7da,stroke:#c0392b
    style ALTFAHRZEUG2 fill:#f8d7da,stroke:#c0392b
    style ENDALT fill:#f8d7da,stroke:#c0392b
    style BEWERTUNG fill:#fff3cd,stroke:#c9a227
`;export{e as default};