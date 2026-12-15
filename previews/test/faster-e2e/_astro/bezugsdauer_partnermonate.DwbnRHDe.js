var e=`---
summary: "Die Ermittlung der gemeinsamen Bezugsdauer des Basiselterngeldes nach dem BEEG bei Frühgeburten sowie die Voraussetzungen für einen gleichzeitigen oder zeitlich versetzten Bezug durch beide Elternteile."
nodes: {
  "A": {
    "details": "Ermittlung der gemeinsamen Bezugsdauer für ein Kind.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "B": {
    "details": "Wurde das Kind mindestens 6 Wochen vor dem voraussichtlichen Entbindungstermin geboren?",
    "refs": [{ "label": "§4 V Nr. 1", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "D": {
    "details": "12 Monatsbeträge Basiselterngeld gemeinsam, zuzüglich 2 Partnermonate bei Einkommensminderung eines Elternteils in 2 Lebensmonaten.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "E": {
    "details": "Wurde das Kind mindestens 8 Wochen vor dem Entbindungstermin geboren?",
    "refs": [{ "label": "§4 V Nr. 2", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "F": {
    "details": "13 Monatsbeträge Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 V Nr. 1", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "G": {
    "details": "Wurde das Kind mindestens 12 Wochen vor dem Entbindungstermin geboren?",
    "refs": [{ "label": "§4 V Nr. 3", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "H": {
    "details": "14 Monatsbeträge Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 V Nr. 2", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "I": {
    "details": "Wurde das Kind mindestens 16 Wochen vor dem Entbindungstermin geboren?",
    "refs": [{ "label": "§4 V Nr. 4", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "J": {
    "details": "15 Monatsbeträge Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 V Nr. 3", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "K": {
    "details": "16 Monatsbeträge Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 V Nr. 4", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "L": {
    "details": "Wollen beide Elternteile gleichzeitig Basiselterngeld beziehen?",
    "refs": [{ "label": "§4 VI", "href": "{{ELI}}#art-z4_abs-z6" }]
  },
  "M": {
    "details": "Liegt einer der ersten 12 Lebensmonate vor, oder eine Ausnahme (Mehrlinge, Frühgeburt, Behinderung, Geschwisterbonus)?",
    "refs": [{ "label": "§4 VI", "href": "{{ELI}}#art-z4_abs-z6" }]
  },
  "N": {
    "refs": [{ "label": "§4 VI", "href": "{{ELI}}#art-z4_abs-z6" }]
  },
  "O": {
    "details": "Gleichzeitiger Bezug ist unzulässig, die Monate müssen versetzt genommen werden."
  }
}
---
flowchart TD
    A(["Gemeinsame Bezugsdauer<br/>ermitteln"])
    B{"Mind. 6 Wochen zu früh?"}
    D["12 Monatsbeträge,<br/>ggf. 2 Partnermonate"]
    E{"Mind. 8 Wochen zu früh?"}
    F["13 Monatsbeträge"]
    G{"Mind. 12 Wochen zu früh?"}
    H["14 Monatsbeträge"]
    I{"Mind. 16 Wochen zu früh?"}
    J["15 Monatsbeträge"]
    K["16 Monatsbeträge"]
    L{"Gleichzeitiger Bezug<br/>gewünscht?"}
    M{"Erste 12 Lebensmonate<br/>oder Ausnahme?"}
    N["Gleichzeitiger Bezug zulässig"]
    O["Versetzter Bezug nötig"]
    P["Zeitlich versetzter Bezug"]
    Z(["Bezugsdauer und -verteilung<br/>festgelegt"])

    A --> B
    B -->|Nein| D
    B -->|Ja| E
    E -->|Nein| F
    E -->|Ja| G
    G -->|Nein| H
    G -->|Ja| I
    I -->|Nein| J
    I -->|Ja| K
    D --> L
    F --> L
    H --> L
    J --> L
    K --> L
    L -->|"Ja"| M
    M -->|Ja| N
    M -->|Nein| O
    L -->|Nein| P
    N --> Z
    O --> Z
    P --> Z

    style Z fill:#d4edda,stroke:#2d8a4a
    style O fill:#f8d7da,stroke:#c0392b
`;export{e as default};