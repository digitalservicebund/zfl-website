var e=`---
summary: "Wie sich der Elterngeldanspruch je nach Wahl von Basiselterngeld, ElterngeldPlus und Partnerschaftsbonus nach dem BEEG zusammensetzt und wie viele Monate dabei jeweils zur Verfügung stehen."
nodes: {
  "A": {
    "details": "Die Eltern legen für jeden Lebensmonat die Bezugsform fest.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "B": {
    "details": "Bezug als voller Monatsbetrag bis zur Vollendung des 14. Lebensmonats?",
    "refs": [{ "label": "§4 I S.3", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "C": {
    "details": "Berechnung ausschließlich nach §§ 2 bis 3.",
    "refs": [{ "label": "§4a I", "href": "{{ELI}}#art-z4a_abs-z1" }]
  },
  "D": {
    "details": "Bezug bis zur Vollendung des 32. Lebensmonats, je Monat höchstens die Hälfte des Basiselterngeldes.",
    "refs": [
      { "label": "§4 I S.4", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4a II", "href": "{{ELI}}#art-z4a_abs-z2" }
    ]
  },
  "E": {
    "details": "Ist das Einkommen aus Erwerbstätigkeit eines Elternteils in zwei Lebensmonaten gemindert?",
    "refs": [{ "label": "§4 III S.2", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "F": {
    "details": "2 zusätzliche Partnermonate Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 III S.2", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "G": {
    "details": "12 Monatsbeträge Basiselterngeld gemeinsam.",
    "refs": [{ "label": "§4 III S.1", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "H": {
    "details": "1 Basiselterngeld-Monat kann gegen 2 ElterngeldPlus-Monate getauscht werden.",
    "refs": [{ "label": "§4 III S.3", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "I": {
    "details": "Sind beide Elternteile im Durchschnitt des Lebensmonats mit 24 bis 32 Wochenstunden erwerbstätig und erfüllen sie die Voraussetzungen des § 1?",
    "refs": [{ "label": "§4b I", "href": "{{ELI}}#art-z4b_abs-z1" }]
  },
  "J": {
    "details": "Liegen die Voraussetzungen gleichzeitig und in mindestens 2 Monaten je Elternteil vor, erhält jeder Elternteil bis zu 4 zusätzliche ElterngeldPlus-Monatsbeträge.",
    "refs": [
      { "label": "§4b I", "href": "{{ELI}}#art-z4b_abs-z1" },
      { "label": "§4b II", "href": "{{ELI}}#art-z4b_abs-z2" },
      { "label": "§4b III", "href": "{{ELI}}#art-z4b_abs-z3" }
    ]
  },
  "L": {
    "details": "Höchstens 12 (bzw. 14 mit Partnermonaten) Basiselterngeld-Monate zuzüglich höchstens 4 Partnerschaftsbonus-Monate.",
    "refs": [{ "label": "§4 IV", "href": "{{ELI}}#art-z4_abs-z4" }]
  }
}
---
flowchart TD
    A(["Bezugsform je<br/>Lebensmonat festlegen"])
    B{"Voller Monatsbetrag?"}
    C["Basiselterngeld"]
    D["ElterngeldPlus"]
    E{"Einkommen in zwei Monaten<br/>gemindert?"}
    F["2 Partnermonate zusätzlich"]
    G["12 Monatsbeträge gemeinsam"]
    H["Tausch: 1 Basis- gegen<br/>2 Plus-Monate"]
    I{"Beide 24 bis 32<br/>Wochenstunden tätig?"}
    J["Partnerschaftsbonus"]
    K["Kein Partnerschaftsbonus"]
    L(["Gesamtanspruch je Elternteil"])

    A --> B
    B -->|Ja| C
    B -->|"Nein: gestreckter Bezug"| D
    C --> E
    E -->|Ja| F
    E -->|Nein| G
    D --> H
    H --> I
    I -->|Ja| J
    I -->|Nein| K
    F --> L
    G --> L
    J --> L
    K --> L

    style L fill:#d4edda,stroke:#2d8a4a
`;export{e as default};