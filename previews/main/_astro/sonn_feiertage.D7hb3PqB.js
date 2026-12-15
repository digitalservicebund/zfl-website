var e=`---
summary: "Unter welchen Voraussetzungen eine Beschäftigung an Sonn- und Feiertagen nach dem ArbZG zulässig ist und welcher Ersatzruhetag sowie welche Mindestzahl beschäftigungsfreier Sonntage im Jahr einzuhalten sind."
nodes: {
  "Q1": {
    "details": "Liegt der Einsatz an einem Sonntag oder gesetzlichen Feiertag (0 bis 24 Uhr)?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "ZUL": {
    "details": "Zulässig; es gelten die allgemeinen Werktagsregeln."
  },
  "Q2": {
    "details": "Fällt die Tätigkeit unter einen Ausnahmetatbestand des Katalogs, z.B. Not- und Rettungsdienst, Krankenhaus, Gaststätte, Energie- und Wasserversorgung oder Rundfunk?",
    "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "Q3": {
    "details": "Können die Arbeiten an Werktagen vorgenommen werden?",
    "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "Q4": {
    "details": "Findet die Beschäftigung an einem Sonntag statt (und nicht an einem auf einen Werktag fallenden Feiertag)?",
    "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "ERSATZ_SO": {
    "details": "Ersatzruhetag innerhalb eines den Beschäftigungstag einschließenden Zeitraums von zwei Wochen.",
    "refs": [{ "label": "§11 III S.1", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "ERSATZ_FT": {
    "details": "Bei Beschäftigung an einem auf einen Werktag fallenden Feiertag: Ersatzruhetag innerhalb eines den Beschäftigungstag einschließenden Zeitraums von acht Wochen.",
    "refs": [{ "label": "§11 III S.2", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Q5": {
    "details": "Bleiben mindestens 15 Sonntage im Jahr beschäftigungsfrei?",
    "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "KOMBI": {
    "details": "Der Ersatzruhetag ist unmittelbar mit einer Ruhezeit nach § 5 zu verbinden, soweit technisch oder organisatorisch möglich.",
    "refs": [{ "label": "§11 IV", "href": "{{ELI}}#art-z11_abs-z4" }]
  },
  "UNZUL_JAHR": {
    "details": "Unzulässig: Die Jahresmindestzahl beschäftigungsfreier Sonntage ist unterschritten."
  },
  "OK": {
    "details": "Die Sonn- oder Feiertagsbeschäftigung und ihr Ausgleich sind ordnungsgemäß."
  }
}
---
flowchart TD
    START(["Geplante Beschäftigung"])
    Q1{"Sonn- oder Feiertag?"}
    ZUL(["Zulässig"])
    Q2{"Ausnahmetatbestand?"}
    VERBOTEN(["Beschäftigung unzulässig"])
    Q3{"An Werktagen möglich?"}
    Q4{"Sonntag?"}
    ERSATZ_SO["Ersatzruhetag binnen 2 Wochen"]
    ERSATZ_FT["Ersatzruhetag binnen 8 Wochen"]
    Q5{"15 freie Sonntage<br/>im Jahr?"}
    KOMBI["Ersatzruhetag mit Ruhezeit<br/>verbinden"]
    UNZUL_JAHR(["Unzulässig"])
    OK(["Ordnungsgemäß"])

    START --> Q1
    Q1 -->|Nein| ZUL
    Q1 -->|Ja| Q2
    Q2 -->|Nein| VERBOTEN
    Q2 -->|Ja| Q3
    Q3 -->|Ja| VERBOTEN
    Q3 -->|Nein| Q4
    Q4 -->|Ja| ERSATZ_SO
    Q4 -->|"Nein, Feiertag<br/>auf Werktag"| ERSATZ_FT
    ERSATZ_SO --> Q5
    Q5 -->|Ja| KOMBI
    Q5 -->|Nein| UNZUL_JAHR
    ERSATZ_FT --> KOMBI
    KOMBI --> OK

    style ZUL fill:#d4edda,stroke:#2d8a4a
    style OK fill:#d4edda,stroke:#2d8a4a
    style VERBOTEN fill:#f8d7da,stroke:#c0392b
    style UNZUL_JAHR fill:#f8d7da,stroke:#c0392b
    style ERSATZ_SO fill:#fff3cd,stroke:#c9a227
    style ERSATZ_FT fill:#fff3cd,stroke:#c9a227
`;export{e as default};