var e=`---
summary: "Die Voraussetzungen für ein zulässiges Überholen nach § 5 StVO, etwa fehlende Verkehrszeichen, klare Verkehrslage und ausreichende Sicht, sowie der Ablauf von Ankündigung, Seitenabstand und Wiedereinordnen."
nodes: {
  "A": {
    "refs": [{ "label": "§5", "href": "{{ELI}}#art-z5" }]
  },
  "B": {
    "details": "Ist das Überholen durch Verkehrszeichen (Zeichen 276, 277) untersagt?",
    "refs": [{ "label": "§5 Abs. 3 Nr. 2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "C": {
    "refs": [{ "label": "§5 Abs. 3 Nr. 1", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "D": {
    "details": "Kfz über 7,5 t und Sichtweite unter 50 m durch Nebel, Schneefall oder Regen?",
    "refs": [{ "label": "§5 Abs. 3a", "href": "{{ELI}}#art-z5_abs-z3a" }]
  },
  "E": {
    "details": "Kann während des ganzen Überholvorgangs jede Behinderung des Gegenverkehrs ausgeschlossen werden?",
    "refs": [{ "label": "§5 Abs. 2 S. 1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "F": {
    "details": "Fährt man mit wesentlich höherer Geschwindigkeit als der zu Überholende?",
    "refs": [{ "label": "§5 Abs. 2 S. 2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "G": {
    "details": "Das Ausscheren rechtzeitig und deutlich ankündigen, mit dem Fahrtrichtungsanzeiger.",
    "refs": [{ "label": "§5 Abs. 4a", "href": "{{ELI}}#art-z5_abs-z4a" }]
  },
  "H": {
    "details": "Wird ein Linksabbieger oder ein Schienenfahrzeug überholt?",
    "refs": [{ "label": "§5 Abs. 7", "href": "{{ELI}}#art-z5_abs-z7" }]
  },
  "I": {
    "refs": [{ "label": "§5 Abs. 7", "href": "{{ELI}}#art-z5_abs-z7" }]
  },
  "J": {
    "refs": [{ "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "K": {
    "details": "Ausreichenden Seitenabstand einhalten; beim Überholen von Rädern und Elektrokleinstfahrzeugen mindestens 1,5 m innerorts und 2 m außerorts.",
    "refs": [{ "label": "§5 Abs. 4 S. 2-3", "href": "{{ELI}}#art-z5_abs-z4" }]
  },
  "L": {
    "details": "So bald wie möglich wieder nach rechts einordnen, ohne den Überholten zu behindern.",
    "refs": [{ "label": "§5 Abs. 4 S. 5-6", "href": "{{ELI}}#art-z5_abs-z4" }]
  }
}
---
flowchart TD
    A(["Überholabsicht"])
    B{"Überholverbot durch<br/>Verkehrszeichen?"}
    Z1(["Überholen unzulässig"])
    C{"Unklare Verkehrslage?"}
    D{"Kfz über 7,5 t bei<br/>Sicht unter 50 m?"}
    E{"Gegenverkehr nicht<br/>behindert?"}
    F{"Wesentlich höhere<br/>Geschwindigkeit?"}
    G["Ausscheren ankündigen"]
    H{"Linksabbieger oder<br/>Schienenfahrzeug?"}
    I["Rechts überholen"]
    J["Links überholen"]
    K["Seitenabstand einhalten"]
    L["Wieder rechts einordnen"]
    Z2(["Überholen abgeschlossen"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|Ja| Z1
    C -->|Nein| D
    D -->|Ja| Z1
    D -->|Nein| E
    E -->|Nein| Z1
    E -->|Ja| F
    F -->|Nein| Z1
    F -->|Ja| G
    G --> H
    H -->|Ja| I
    H -->|Nein| J
    I --> K
    J --> K
    K --> L
    L --> Z2

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style G fill:#fff3cd,stroke:#c9a227
`;export{e as default};