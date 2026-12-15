var e=`---
summary: "Unter welchen Voraussetzungen sich Kinder und Jugendliche nach §4 JuSchG in Gaststätten aufhalten dürfen, einschließlich der Ausnahmen für Nachtbars, Jugendhilfeveranstaltungen und behördliche Ausnahmegenehmigungen."
nodes: {
  "Q1": {
    "details": "Handelt es sich um eine Nachtbar, einen Nachtclub oder einen vergleichbaren Vergnügungsbetrieb?",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "Z1": {
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "Q2": {
    "details": "Nimmt die Person an einer Veranstaltung eines anerkannten Trägers der Jugendhilfe teil oder befindet sie sich auf Reisen?",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "Z2": {
    "details": "Absatz 1 gilt nicht; der Aufenthalt ist gestattet.",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "Q3": {
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Q4": {
    "details": "Wird die Person von einer personensorgeberechtigten oder erziehungsbeauftragten Person begleitet?",
    "refs": [{ "label": "§4 I S.1", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Q6": {
    "details": "Hält sich die Person zwischen 24 Uhr und 5 Uhr morgens ohne Begleitung in der Gaststätte auf?",
    "refs": [{ "label": "§4 I S.2", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Q5": {
    "details": "Hält sich die Person zwischen 5 Uhr und 23 Uhr auf und nur, um eine Mahlzeit oder ein Getränk einzunehmen?",
    "refs": [{ "label": "§4 I S.1", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Z4": {
    "refs": [{ "label": "§4 I S.1", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Z5": {
    "refs": [{ "label": "§4 I S.2", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "Q7": {
    "details": "Hat die zuständige Behörde eine Ausnahme genehmigt?",
    "refs": [{ "label": "§4 IV", "href": "{{ELI}}#art-z4_abs-z4" }]
  }
}
---
flowchart TD
    A(["Aufenthalt in einer Gaststätte"])
    Q1{"Nachtbar oder Nachtclub?"}
    Z1(["Aufenthalt nicht gestattet"])
    Q2{"Jugendhilfe oder Reise?"}
    Z2(["Aufenthalt gestattet"])
    Q3{"Altersgruppe?"}
    Q4{"Begleitet?"}
    Q6{"Zwischen 24 und 5 Uhr<br/>ohne Begleitung?"}
    Z3(["Aufenthalt gestattet"])
    Q5{"Mahlzeit oder Getränk<br/>zwischen 5 und 23 Uhr?"}
    Z4["Ohne Begleitung<br/>nicht gestattet"]
    Z5["Ohne Begleitung<br/>nicht gestattet"]
    Q7{"Ausnahme genehmigt?"}
    Z6(["Aufenthalt bleibt untersagt"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|"unter 16 Jahre"| Q4
    Q3 -->|"ab 16 Jahre"| Q6
    Q4 -->|Ja| Z3
    Q4 -->|Nein| Q5
    Q5 -->|Ja| Z3
    Q5 -->|Nein| Z4
    Q6 -->|Nein| Z3
    Q6 -->|Ja| Z5
    Z4 --> Q7
    Z5 --> Q7
    Q7 -->|Ja| Z3
    Q7 -->|Nein| Z6

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#fff3cd,stroke:#c9a227
    style Z5 fill:#fff3cd,stroke:#c9a227
    style Z6 fill:#f8d7da,stroke:#c0392b
`;export{e as default};