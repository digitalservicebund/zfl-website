var e=`---
summary: "Die Berechnung der gesetzlichen Mindestruhezeit von elf Stunden nach Ende der täglichen Arbeitszeit nach dem ArbZG sowie die zulässigen Verkürzungen in bestimmten Branchen und deren Ausgleich."
nodes: {
  "BASE": {
    "details": "Grundsatz: Nach Beendigung der täglichen Arbeitszeit ist eine ununterbrochene Ruhezeit von mindestens elf Stunden einzuhalten.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "Q1": {
    "details": "Tätigkeit in Krankenhaus oder Pflege, Gaststätte oder Beherbergung, Verkehrsbetrieb, Rundfunk, Landwirtschaft oder Tierhaltung?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "STANDARD": {
    "details": "Die Ruhezeit von elf Stunden ist einzuhalten."
  },
  "Q1B": {
    "details": "Wird die Ruhezeit durch Inanspruchnahme während der Rufbereitschaft in einem Krankenhaus oder einer Pflegeeinrichtung gekürzt?",
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Q3B": {
    "details": "Beträgt die Inanspruchnahme nicht mehr als die Hälfte der Ruhezeit und wird sie zu anderen Zeiten ausgeglichen?",
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "VERKUERZT2": {
    "details": "Die Verkürzung durch Inanspruchnahme während der Rufbereitschaft ist zulässig."
  },
  "UNZUL": {
    "details": "Unzulässig: Die Ruhezeit ist nicht ordnungsgemäß gewahrt."
  },
  "Q2": {
    "details": "Ist eine Verkürzung der Ruhezeit um bis zu eine Stunde vorgesehen?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "Q3": {
    "details": "Wird die Verkürzung innerhalb eines Kalendermonats oder innerhalb von vier Wochen durch Verlängerung einer anderen Ruhezeit auf mindestens zwölf Stunden ausgeglichen?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "VERKUERZT": {
    "details": "Die Verkürzung um bis zu eine Stunde ist zulässig."
  }
}
---
flowchart TD
    START(["Ende der täglichen Arbeitszeit"])
    BASE["Ruhezeit von 11 Stunden"]
    Q1{"Bestimmte Branche?"}
    STANDARD(["11 Stunden einzuhalten"])
    Q1B{"Kürzung durch<br/>Rufbereitschaft?"}
    Q3B{"Höchstens Hälfte<br/>und Ausgleich?"}
    VERKUERZT2(["Verkürzung zulässig"])
    UNZUL(["Unzulässig"])
    Q2{"Verkürzung um bis<br/>zu 1 Stunde?"}
    Q3{"Ausgleich auf<br/>12 Stunden?"}
    VERKUERZT(["Verkürzung zulässig"])

    START --> BASE
    BASE --> Q1
    Q1 -->|Nein| STANDARD
    Q1 -->|Ja| Q1B
    Q1B -->|Ja| Q3B
    Q3B -->|Ja| VERKUERZT2
    Q3B -->|Nein| UNZUL
    Q1B -->|Nein| Q2
    Q2 -->|Nein| STANDARD
    Q2 -->|Ja| Q3
    Q3 -->|Ja| VERKUERZT
    Q3 -->|Nein| UNZUL

    style STANDARD fill:#d4edda,stroke:#2d8a4a
    style VERKUERZT fill:#d4edda,stroke:#2d8a4a
    style VERKUERZT2 fill:#d4edda,stroke:#2d8a4a
    style UNZUL fill:#f8d7da,stroke:#c0392b
`;export{e as default};