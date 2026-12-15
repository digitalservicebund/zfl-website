var e=`---
summary: "Wann die laufende Förderung einer politischen Stiftung nach dem StiftFinG zu beenden ist und welche Folgen die einzelnen Beendigungsgründe für eine Auslauf- oder erneute Förderung haben."
nodes: {
  "START": {
    "details": "Die Förderung beendet die zuständige oberste Bundesbehörde. Die Feststellungen zu den Beendigungsgründen nach § 4 I Nr. 1 und 2 trifft das BMI.",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }
    ]
  },
  "Q1": {
    "details": "Stellt das BMI fest, dass die Anerkennung entfallen ist oder die Partei nicht mehr nach § 2 II im Bundestag vertreten ist?",
    "refs": [{ "label": "§4 I Nr.1", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "E1": {
    "details": "Die Förderung endet spätestens mit Ablauf des laufenden Haushaltsjahres. Bei Abwicklung kann das Haushaltsgesetz bis zu 1 Jahr weitere Förderung vorsehen, soweit dies für die wirtschaftliche Auflösung oder gegen soziale Härten geboten ist.",
    "refs": [
      { "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4 III S.1", "href": "{{ELI}}#art-z4_abs-z3" }
    ]
  },
  "Q2": {
    "details": "Stellt das BMI fest, dass die Gewähr nach § 2 IV oder die fehlende Ausrichtung nach § 2 V entfallen ist?",
    "refs": [{ "label": "§4 I Nr.2", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "E2": {
    "details": "Die Förderung endet spätestens mit Ablauf des laufenden Haushaltsjahres, ohne Auslaufförderung. Eine erneute Förderung ist in der laufenden Wahlperiode ausgeschlossen.",
    "refs": [
      { "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4 III S.2", "href": "{{ELI}}#art-z4_abs-z3" },
      { "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }
    ]
  },
  "Q3": {
    "details": "Ist die Partei von der staatlichen Parteienfinanzierung ausgeschlossen?",
    "refs": [{ "label": "§4 I Nr.3", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "E3": {
    "details": "Die Förderung endet spätestens mit Ablauf des laufenden Haushaltsjahres, ohne Auslaufförderung.",
    "refs": [
      { "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4 III S.2", "href": "{{ELI}}#art-z4_abs-z3" }
    ]
  },
  "Q4": {
    "details": "Liegt ein vollziehbares Vereinsverbot vor oder eine Aufhebung nach § 87a II Nr. 2 BGB wegen Gefährdung des Gemeinwohls?",
    "refs": [{ "label": "§4 I Nr.4, 5", "href": "{{ELI}}#art-z4_abs-z1" }]
  }
}
---
flowchart TD
    START(["Stiftung wird gefördert"])
    Q1{"Anerkennung entfallen oder<br/>Partei nicht im Bundestag?"}
    E1(["Förderung endet,<br/>Auslaufförderung möglich"])
    Q2{"Gewähr oder Ausrichtung<br/>entfallen?"}
    E2(["Förderung endet, Sperre<br/>für die Wahlperiode"])
    Q3{"Partei von Finanzierung<br/>ausgeschlossen?"}
    E3(["Förderung endet ohne<br/>Auslaufförderung"])
    Q4{"Vereinsverbot oder<br/>Aufhebung?"}
    WEITER(["Förderung läuft weiter"])

    START --> Q1
    Q1 -->|Ja| E1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| E2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| E3
    Q3 -->|Nein| Q4
    Q4 -->|Ja| E3
    Q4 -->|Nein| WEITER

    style WEITER fill:#d4edda,stroke:#2d8a4a
    style E1 fill:#fff3cd,stroke:#c9a227
    style E2 fill:#f8d7da,stroke:#c0392b
    style E3 fill:#f8d7da,stroke:#c0392b
`;export{e as default};