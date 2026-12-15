var e=`---
summary: "Der Ablauf vom Wohngeldantrag über die Entscheidung der Wohngeldbehörde bis zur Festlegung des Bewilligungszeitraums, einschließlich der Sonderregeln für den Beginn bei vorheriger Ablehnung einer Transferleistung."
nodes: {
  "A": {
    "refs": [{ "label": "§22 I", "href": "{{ELI}}#art-z22_abs-z1" }]
  },
  "Q1": {
    "details": "Erfüllen mehrere Personen die Voraussetzungen nach § 3 III für denselben Wohnraum?",
    "refs": [{ "label": "§22 II", "href": "{{ELI}}#art-z22_abs-z2" }]
  },
  "Z1": {
    "details": "Es wird vermutet, dass die antragstellende Person die von den anderen Haushaltsmitgliedern bestimmte wohngeldberechtigte Person ist.",
    "refs": [{ "label": "§22 II", "href": "{{ELI}}#art-z22_abs-z2" }]
  },
  "Q2": {
    "details": "Zieht die wohngeldberechtigte Person aus oder verstirbt sie?",
    "refs": [{ "label": "§22 III", "href": "{{ELI}}#art-z22_abs-z3" }]
  },
  "Z2": {
    "details": "Ein anderes Haushaltsmitglied, das die Voraussetzungen nach § 3 I oder II erfüllt, kann einen Änderungsantrag stellen.",
    "refs": [{ "label": "§22 III", "href": "{{ELI}}#art-z22_abs-z3" }]
  },
  "B": {
    "refs": [{ "label": "§24", "href": "{{ELI}}#art-z24" }]
  },
  "Q3": {
    "details": "Wurde der Antrag für die Zeit nach Ablauf des laufenden Bewilligungszeitraums früher als 2 Monate vor dessen Ablauf gestellt?",
    "refs": [{ "label": "§22 IV", "href": "{{ELI}}#art-z22_abs-z4" }]
  },
  "Z3": {
    "details": "Als Zeitpunkt der Antragstellung gilt der 1. des 2. Monats vor Ablauf des Bewilligungszeitraums.",
    "refs": [{ "label": "§22 IV", "href": "{{ELI}}#art-z22_abs-z4" }]
  },
  "C": {
    "details": "Die Entscheidung beruht auf den im Bewilligungszeitraum zu erwartenden Verhältnissen im Zeitpunkt der Antragstellung.",
    "refs": [{ "label": "§24 II", "href": "{{ELI}}#art-z24_abs-z2" }]
  },
  "D": {
    "details": "Der Bewilligungsbescheid wird schriftlich erlassen.",
    "refs": [{ "label": "§24 II", "href": "{{ELI}}#art-z24_abs-z2" }]
  },
  "Q4": {
    "details": "Wurde vor der Antragstellung eine Leistung nach § 7 I abgelehnt (oder gilt der Ausschluss nach § 8 I S.3 oder II als nicht erfolgt) und wurde der Antrag rechtzeitig gestellt?",
    "refs": [{ "label": "§25 III", "href": "{{ELI}}#art-z25_abs-z3" }]
  },
  "Z5": {
    "details": "Der Bewilligungszeitraum beginnt am 1. des Monats, in dem die Leistung abgelehnt wurde.",
    "refs": [{ "label": "§25 III", "href": "{{ELI}}#art-z25_abs-z3" }]
  },
  "Q5": {
    "details": "Treten die Voraussetzungen für die Bewilligung erst später ein?",
    "refs": [{ "label": "§25 II", "href": "{{ELI}}#art-z25_abs-z2" }]
  },
  "Z6": {
    "details": "Der Bewilligungszeitraum beginnt am 1. des Monats, in dem die Voraussetzungen eintreten.",
    "refs": [{ "label": "§25 II S.2", "href": "{{ELI}}#art-z25_abs-z2" }]
  },
  "Z7": {
    "details": "Der Bewilligungszeitraum beginnt am 1. des Monats, in dem der Antrag gestellt wurde.",
    "refs": [{ "label": "§25 II S.1", "href": "{{ELI}}#art-z25_abs-z2" }]
  },
  "E": {
    "details": "Der Bewilligungszeitraum beträgt grundsätzlich 12 Monate; er kann verkürzt, geteilt oder bei gleichbleibenden Verhältnissen auf bis zu 24 Monate verlängert werden.",
    "refs": [{ "label": "§25 I", "href": "{{ELI}}#art-z25_abs-z1" }]
  }
}
---
flowchart TD
    A(["Wohngeldantrag stellen"])
    Q1{"Mehrere Berechtigte für<br/>denselben Wohnraum?"}
    Z1["Antragsteller gilt als<br/>bestimmte Person"]
    Q2{"Berechtigte Person zieht<br/>aus oder verstirbt?"}
    Z2["Änderungsantrag durch<br/>anderes Haushaltsmitglied"]
    B["Prüfung des Antrags"]
    Q3{"Antrag verfrüht gestellt?"}
    Z3["Antrag gilt als<br/>später gestellt"]
    Z4["Tatsächlicher Antragszeitpunkt"]
    C["Entscheidung nach<br/>erwarteten Verhältnissen"]
    D["Schriftlicher Bewilligungsbescheid"]
    Q4{"Vorher Transferleistung<br/>abgelehnt?"}
    Z5["Beginn: Monat der Ablehnung"]
    Q5{"Voraussetzungen erst später?"}
    Z6["Beginn: Monat des Eintritts"]
    Z7["Beginn: Antragsmonat"]
    E(["Dauer des<br/>Bewilligungszeitraums"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| B
    Z1 --> B
    Z2 --> B
    B --> Q3
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Z4
    Z3 --> C
    Z4 --> C
    C --> D
    D --> Q4
    Q4 -->|Ja| Z5
    Q4 -->|Nein| Q5
    Q5 -->|Ja| Z6
    Q5 -->|Nein| Z7
    Z5 --> E
    Z6 --> E
    Z7 --> E

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style Z6 fill:#d4edda,stroke:#2d8a4a
    style Z7 fill:#d4edda,stroke:#2d8a4a
    style E fill:#d4edda,stroke:#2d8a4a
`;export{e as default};