var e=`---
summary: "Die Behandlungskette einer zugelassenen Behandlungsanlage von der Schadstoffentfrachtung über die Entfernung von Teilen bis zur Freigabe zum Schreddern."
nodes: {
  "B": {
    "details": "Lagerung nach den Mindestanforderungen in Anhang VIII Teil A.",
    "refs": [{ "label": "Art. 26 Abs. 2 Buchst. a", "href": "{{ELI}}#026.002" }]
  },
  "C": {
    "details": "Schadstoffentfrachtung innerhalb von 30 Tagen nach Übergabe des Altfahrzeugs.",
    "refs": [{ "label": "Art. 28 Abs. 1", "href": "{{ELI}}#028.001" }]
  },
  "D": {
    "details": "Getrennte Sammlung von Fluiden, Altöl, Batterien und besorgniserregenden Stoffen.",
    "refs": [
      { "label": "Art. 28 Abs. 2", "href": "{{ELI}}#028.002" },
      { "label": "Art. 28 Abs. 3", "href": "{{ELI}}#028.003" },
      { "label": "Art. 28 Abs. 4", "href": "{{ELI}}#028.004" }
    ]
  },
  "E": {
    "details": "Ist die Entfernung der in Anhang VIII Teil C gelisteten Teile vor dem Schreddern zumutbar?",
    "refs": [{ "label": "Art. 29 Abs. 1", "href": "{{ELI}}#029.001" }]
  },
  "F": {
    "details": "Teile mit Wiederverwendungs-, Wiederaufarbeitungs- oder Überholungspotenzial werden zerstörungsfrei entfernt.",
    "refs": [{ "label": "Art. 29 Abs. 1", "href": "{{ELI}}#029.001" }]
  },
  "G": {
    "details": "Bei unverhältnismäßigen Kosten oder gleichwertiger Post-Schredder-Technologie entfällt die Entfernungspflicht; die Ausnahme wird gegenüber der Behörde dokumentiert.",
    "refs": [
      { "label": "Art. 29 Abs. 2", "href": "{{ELI}}#029.002" },
      { "label": "Art. 29 Abs. 3", "href": "{{ELI}}#029.003" }
    ]
  },
  "H": {
    "details": "Bewertung der entfernten Teile auf Eignung zur Wiederverwendung, Wiederaufarbeitung oder Überholung oder zum Recycling.",
    "refs": [{ "label": "Art. 30", "href": "{{ELI}}#art_30" }]
  },
  "J": {
    "details": "Das Fahrzeug ist innerhalb von 12 Monaten nach Übergabe vollständig behandelt.",
    "refs": [{ "label": "Art. 26 Abs. 2 Buchst. f", "href": "{{ELI}}#026.002" }]
  },
  "K": {
    "details": "Liegt der Verwertungsnachweis dem Altfahrzeug bei?",
    "refs": [{ "label": "Art. 27 Abs. 1 Buchst. b", "href": "{{ELI}}#027.001" }]
  },
  "L": {
    "refs": [{ "label": "Art. 27 Abs. 1", "href": "{{ELI}}#027.001" }]
  },
  "M": {
    "details": "Meldung an die zuständige Behörde; kein Schreddern, bis die Behandlung abgeschlossen ist.",
    "refs": [{ "label": "Art. 27 Abs. 2", "href": "{{ELI}}#027.002" }]
  }
}
---
flowchart TD
    A(["Altfahrzeug bei zugelassener<br/>Behandlungsanlage eingegangen"])
    B["Lagerung"]
    C["Schadstoffentfrachtung"]
    D["Getrennte Sammlung"]
    E{"Entfernung zumutbar?"}
    F["Zerstörungsfreie Entfernung"]
    G["Ausnahme dokumentieren"]
    H["Bewertung der Teile"]
    J["Vollständige Behandlung"]
    K{"Verwertungsnachweis<br/>liegt bei?"}
    L(["Schreddern zulässig"])
    M(["Meldung an Behörde,<br/>kein Schreddern"])

    A --> B
    B --> C
    C --> D
    D --> E
    E -->|Ja| F
    E -->|Nein| G
    F --> H
    H --> J
    G --> J
    J --> K
    K -->|Ja| L
    K -->|Nein| M

    style L fill:#d4edda,stroke:#2d8a4a
    style M fill:#f8d7da,stroke:#c0392b
`;export{e as default};