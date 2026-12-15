var e=`---
summary: "Ob sich geänderte Verhältnisse während des Bewilligungszeitraums als Erhöhungsanspruch auf Antrag, als Verminderung/Wegfall von Amts wegen oder als bloße Mitteilungspflicht auswirken."
nodes: {
  "Q1": {
    "details": "Hat sich die Zahl der Haushaltsmitglieder erhöht, die Miete oder Belastung abzüglich der Heizkostenentlastung um mehr als 10 % erhöht oder das Gesamteinkommen um mehr als 10 % verringert (auch durch Haushaltsverkleinerung)?",
    "refs": [{ "label": "§27 I", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "Z1": {
    "details": "Das Wohngeld ist auf Antrag der wohngeldberechtigten Person neu zu bewilligen.",
    "refs": [{ "label": "§27 I S.1", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "Q2": {
    "details": "Hat sich die Miete oder Belastung rückwirkend um mehr als 10 % erhöht?",
    "refs": [{ "label": "§27 I S.2", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "Z2": {
    "details": "Bei einer Mieterhöhung kann auch rückwirkend bewilligt werden, frühestens ab Beginn des laufenden Bewilligungszeitraums.",
    "refs": [{ "label": "§27 I S.2", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "Q3": {
    "details": "Hat sich die Zahl der Haushaltsmitglieder auf mindestens 1 verringert, die Miete oder Belastung abzüglich der Heizkostenentlastung um mehr als 15 % verringert oder das Gesamteinkommen um mehr als 15 % erhöht, sodass das Wohngeld wegfällt oder sich verringert, und nicht nur vorübergehend?",
    "refs": [{ "label": "§27 II", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "Z3": {
    "details": "Neuentscheidung von Amts wegen mit Wirkung ab dem Zeitpunkt der Änderung, unter Aufhebung des Bewilligungsbescheides.",
    "refs": [{ "label": "§27 II", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "Q4": {
    "details": "Ergeht die Neuentscheidung binnen 1 Jahr, nachdem die Wohngeldbehörde von der Änderung Kenntnis erlangt hat?",
    "refs": [{ "label": "§27 II S.7", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "Q5": {
    "details": "Haushaltsverkleinerung bzw. Ausschluss-Erhöhung, Miete oder Belastung um mehr als 15 % verringert oder Einkommen um mehr als 15 % erhöht, jeweils nicht nur vorübergehend?",
    "refs": [{ "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "Z7": {
    "details": "Die wohngeldberechtigte Person muss die Änderung der Wohngeldbehörde unverzüglich mitteilen.",
    "refs": [{ "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "Z8": {
    "refs": [{ "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "Q6": {
    "details": "Wird die Änderung erst nach Ablauf des Bewilligungszeitraums bekannt und wirkt sie zurück?",
    "refs": [{ "label": "§27 IV", "href": "{{ELI}}#art-z27_abs-z4" }]
  },
  "Z9": {
    "details": "Wurde die Änderung nicht mitgeteilt, ist eine Entscheidung nach Abs. 2 längstens für 10 Jahre seit der Änderung zulässig.",
    "refs": [{ "label": "§27 IV S.3", "href": "{{ELI}}#art-z27_abs-z4" }]
  },
  "Z10": {
    "details": "Hat die Wohngeldbehörde erst nachträglich Kenntnis erlangt, ist eine Entscheidung nach Abs. 2 längstens für 3 Jahre vor der Kenntniserlangung zulässig.",
    "refs": [{ "label": "§27 IV S.2", "href": "{{ELI}}#art-z27_abs-z4" }]
  },
  "Z11": {
    "details": "Es gelten die regulären Fristen nach Abs. 2 und 3."
  }
}
---
flowchart TD
    A(["Änderung im laufenden<br/>Bewilligungszeitraum"])
    Q1{"Änderung zugunsten<br/>über 10 %?"}
    Z1["Neubewilligung auf Antrag"]
    Q2{"Rückwirkende Erhöhung<br/>über 10 %?"}
    Z2(["Rückwirkende Bewilligung"])
    Q3{"Wohngeld fällt weg oder<br/>verringert sich?"}
    Z3["Neuentscheidung von Amts wegen"]
    Z4["Keine Neuentscheidung<br/>von Amts wegen"]
    Q4{"Binnen 1 Jahr nach Kenntnis?"}
    Z5(["Neuentscheidung wirksam"])
    Z6(["Neuentscheidung unzulässig"])
    Q5{"Mitteilungspflichtige<br/>Änderung?"}
    Z7["Unverzügliche Mitteilung"]
    Z8(["Keine Mitteilungspflicht"])
    Q6{"Erst nachträglich bekannt?"}
    Z9(["Höchstens 10 Jahre zurück"])
    Z10(["Höchstens 3 Jahre<br/>vor Kenntnis"])
    Z11(["Reguläre Fristen"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Z1 --> Z2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Z4
    Z3 --> Q4
    Q4 -->|Ja| Z5
    Q4 -->|Nein| Z6
    Z4 --> Q5
    Q5 -->|Ja| Z7
    Q5 -->|Nein| Z8
    Z7 --> Q6
    Q6 -->|"Ja, nicht mitgeteilt"| Z9
    Q6 -->|"Ja, nachträglich bekannt"| Z10
    Q6 -->|Nein| Z11

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f5f5f5,stroke:#999
    style Z5 fill:#f8d7da,stroke:#c0392b
    style Z6 fill:#f5f5f5,stroke:#999
    style Z7 fill:#fff3cd,stroke:#c9a227
    style Z8 fill:#f5f5f5,stroke:#999
    style Z9 fill:#fff3cd,stroke:#c9a227
    style Z10 fill:#fff3cd,stroke:#c9a227
    style Z11 fill:#f5f5f5,stroke:#999
`;export{e as default};