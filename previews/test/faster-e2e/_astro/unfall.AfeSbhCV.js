var e=`---
summary: "Die Verhaltenspflichten von Unfallbeteiligten nach § 34 StVO, vom unverzüglichen Halten und Sichern der Unfallstelle über die Hilfeleistung bis zur Ermöglichung der Feststellung von Person und Fahrzeug oder der nachträglichen Mitteilung."
nodes: {
  "A": {
    "details": "Verkehrsunfall, an dem man beteiligt ist: das eigene Verhalten kann zum Unfall beigetragen haben.",
    "refs": [{ "label": "§34 Abs. 2", "href": "{{ELI}}#art-z34_abs-z2" }]
  },
  "B": {
    "refs": [{ "label": "§34 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "C": {
    "details": "Den Verkehr sichern; bei geringfügigem Schaden unverzüglich beiseite fahren.",
    "refs": [{ "label": "§34 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "D": {
    "refs": [{ "label": "§34 Abs. 1 Nr. 3", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "F": {
    "details": "Verletzten helfen (§ 323c StGB).",
    "refs": [{ "label": "§34 Abs. 1 Nr. 4", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "G": {
    "details": "Die Beteiligung angeben und auf Verlangen Name, Anschrift, Führerschein, Fahrzeugschein und Haftpflichtversicherung nachweisen.",
    "refs": [{ "label": "§34 Abs. 1 Nr. 5", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "H": {
    "details": "Ist ein Berechtigter oder Geschädigter am Unfallort anwesend, dem die Feststellung ermöglicht werden kann?",
    "refs": [{ "label": "§34 Abs. 1 Nr. 6", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "Z1": {
    "details": "Am Unfallort bleiben, bis die Feststellung von Person, Fahrzeug und Art der Beteiligung ermöglicht wurde.",
    "refs": [{ "label": "§34 Abs. 1 Nr. 6 Buchst. a", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "I": {
    "details": "Eine angemessene Zeit warten und Name und Anschrift am Unfallort hinterlassen.",
    "refs": [{ "label": "§34 Abs. 1 Nr. 6 Buchst. b", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "J": {
    "details": "Entfernt man sich berechtigt, entschuldigt oder nach Ablauf der Wartefrist vom Unfallort?"
  },
  "K": {
    "details": "Die Feststellungen unverzüglich nachträglich ermöglichen: Mitteilung an den Berechtigten oder eine nahe Polizeidienststelle über Beteiligung, Anschrift, Aufenthalt, Kennzeichen und Standort.",
    "refs": [{ "label": "§34 Abs. 1 Nr. 7", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "L": {
    "details": "Unfallspuren nicht beseitigen, bevor die notwendigen Feststellungen getroffen wurden.",
    "refs": [{ "label": "§34 Abs. 3", "href": "{{ELI}}#art-z34_abs-z3" }]
  }
}
---
flowchart TD
    A(["Unfall mit eigener Beteiligung"])
    B["Unverzüglich halten"]
    C["Verkehr sichern"]
    D["Über Unfallfolgen vergewissern"]
    E{"Personen verletzt?"}
    F["Verletzten helfen"]
    G["Beteiligung angeben"]
    H{"Berechtigter anwesend?"}
    Z1["Am Unfallort bleiben"]
    I["Warten, Name und<br/>Anschrift hinterlassen"]
    J{"Unfallort verlassen?"}
    K["Feststellungen<br/>nachträglich ermöglichen"]
    Z2(["Mitwirkungspflichten erfüllt"])
    L["Unfallspuren nicht beseitigen"]

    A --> B
    B --> C
    C --> D
    D --> E
    E -->|Ja| F
    F --> G
    E -->|Nein| G
    G --> H
    H -->|Ja| Z1
    H -->|Nein| I
    I --> J
    J -->|Ja| K
    K --> Z2
    J -->|Nein| Z2
    Z1 --> L
    L --> Z2

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};