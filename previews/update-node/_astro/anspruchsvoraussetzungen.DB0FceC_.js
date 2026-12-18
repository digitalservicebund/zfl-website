var e=`---
summary: "Die Prüfung der Anspruchsvoraussetzungen für Elterngeld nach dem BEEG, von Wohnsitz und Betreuung des Kindes über die zulässige Erwerbstätigkeit bis zur Einkommensgrenze von 175.000 Euro."
nodes: {
  "B": {
    "details": "Wohnsitz oder gewöhnlicher Aufenthalt in Deutschland?",
    "refs": [{ "label": "§1 I Nr. 1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "C": {
    "details": "Sonderfall: Auslandstätigkeit im Sozialversicherungs-, Entwicklungshilfe- oder Entsendungsverhältnis?",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "D": {
    "details": "Lebt die Person mit dem Kind in einem Haushalt und betreut und erzieht es selbst?",
    "refs": [{ "label": "§1 I Nr. 2, 3", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "E": {
    "details": "Sonderfall: Adoptionspflege, Stiefkind oder ungeklärte Vaterschaft?",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "G": {
    "details": "Sonderfall: Verwandte bis zum 3. Grad bei schwerer Krankheit, Schwerbehinderung oder Tod der Eltern?",
    "refs": [{ "label": "§1 IV", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "F": {
    "details": "Keine oder keine volle Erwerbstätigkeit (höchstens 32 Wochenstunden im Monatsdurchschnitt)?",
    "refs": [
      { "label": "§1 I Nr. 4", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§1 VI", "href": "{{ELI}}#art-z1_abs-z6" }
    ]
  },
  "H": {
    "details": "Lag das zu versteuernde Einkommen im letzten Veranlagungszeitraum vor der Geburt über 175.000 € (bzw. die Summe beider Elternteile)?",
    "refs": [{ "label": "§1 VIII", "href": "{{ELI}}#art-z1_abs-z8" }]
  },
  "Z2": {
    "refs": [{ "label": "§1 VIII", "href": "{{ELI}}#art-z1_abs-z8" }]
  }
}
---
flowchart TD
    A(["Person möchte Elterngeld<br/>beantragen"])
    B{"Wohnsitz in Deutschland?"}
    C{"Auslandstätigkeit?"}
    Z1(["Kein Anspruch auf Elterngeld"])
    D{"Kind im Haushalt und<br/>selbst betreut?"}
    E{"Adoptionspflege, Stiefkind<br/>oder Vaterschaft offen?"}
    G{"Verwandte bei Ausfall<br/>der Eltern?"}
    F{"Keine volle<br/>Erwerbstätigkeit?"}
    H{"Einkommen über<br/>175.000 €?"}
    Z2(["Anspruch entfällt"])
    Z3(["Anspruch auf Elterngeld besteht"])

    A --> B
    B -->|Nein| C
    C -->|Nein| Z1
    C -->|Ja| D
    B -->|Ja| D
    D -->|Ja| F
    D -->|Nein| E
    E -->|Ja| F
    E -->|Nein| G
    G -->|Ja| F
    G -->|Nein| Z1
    F -->|Nein| Z1
    F -->|Ja| H
    H -->|Ja| Z2
    H -->|Nein| Z3

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};