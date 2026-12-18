var e=`---
summary: "Die Vorfahrtregeln an Kreuzungen und Einmündungen nach § 8 StVO, einschließlich Vorrang durch Verkehrszeichen, der Rechts-vor-links-Regel, Sonderregeln im Kreisverkehr und Wartepflichten an unübersichtlichen Stellen."
nodes: {
  "A": {
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8" }]
  },
  "B": {
    "details": "Ist die Vorfahrt durch Verkehrszeichen geregelt (Zeichen 205, 206, 301, 306)?",
    "refs": [{ "label": "§8 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z1": {
    "details": "Die Verkehrszeichen sind maßgeblich zu befolgen."
  },
  "C": {
    "details": "Kommt das eigene Fahrzeug aus einem Feld- oder Waldweg?",
    "refs": [{ "label": "§8 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z2": {
    "details": "Der andere Verkehr hat Vorrang."
  },
  "D": {
    "details": "Ist Zeichen 215 (Kreisverkehr) unter Zeichen 205 an der Einmündung angeordnet?",
    "refs": [{ "label": "§8 Abs. 1a", "href": "{{ELI}}#art-z8_abs-z1a" }]
  },
  "Z3": {
    "details": "Der Verkehr auf der Kreisfahrbahn hat Vorfahrt. Der Fahrtrichtungsanzeiger ist bei der Einfahrt unzulässig.",
    "refs": [{ "label": "§8 Abs. 1a", "href": "{{ELI}}#art-z8_abs-z1a" }]
  },
  "E": {
    "refs": [{ "label": "§8 Abs. 1 S. 1", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "F": {
    "details": "Wartepflicht: mäßige Geschwindigkeit; erkennen lassen, dass gewartet wird.",
    "refs": [{ "label": "§8 Abs. 2 S. 1", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "G": {
    "details": "Ist übersehbar, dass der Vorfahrtberechtigte weder gefährdet noch wesentlich behindert wird?",
    "refs": [{ "label": "§8 Abs. 2 S. 2", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "H": {
    "refs": [{ "label": "§8 Abs. 2 S. 3", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "I": {
    "details": "Vorsichtig in die Kreuzung oder Einmündung hineintasten, bis Übersicht gegeben ist.",
    "refs": [{ "label": "§8 Abs. 2 S. 3", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "Z6": {
    "details": "Warten, bis eine Gefährdung oder Behinderung ausgeschlossen ist."
  }
}
---
flowchart TD
    A(["Annäherung an Kreuzung<br/>oder Einmündung"])
    B{"Vorfahrt durch<br/>Verkehrszeichen geregelt?"}
    Z1(["Verkehrszeichen befolgen"])
    C{"Aus Feld- oder Waldweg?"}
    Z2(["Keine Vorfahrt"])
    D{"Kreisverkehr, Zeichen 215<br/>unter Zeichen 205?"}
    Z3(["Vorfahrt der Kreisfahrbahn"])
    E{"Anderes Fahrzeug<br/>von rechts?"}
    F["Wartepflicht"]
    Z4(["Eigene Vorfahrt, weiterfahren"])
    G{"Vorfahrtberechtigter weder<br/>gefährdet noch behindert?"}
    Z5(["Weiterfahren erlaubt"])
    H{"Unübersichtliche Stelle?"}
    I["Vorsichtig hineintasten"]
    Z6(["Warten"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|Ja| Z2
    C -->|Nein| D
    D -->|Ja| Z3
    D -->|Nein| E
    E -->|Ja| F
    E -->|Nein| Z4
    F --> G
    G -->|Ja| Z5
    G -->|Nein| H
    H -->|Ja| I
    I --> G
    H -->|Nein| Z6

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style Z6 fill:#f8d7da,stroke:#c0392b
`;export{e as default};