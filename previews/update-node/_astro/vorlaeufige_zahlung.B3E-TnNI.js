var e=`---
summary: "Wann eine vorläufige Zahlung des Wohngeldes möglich ist, wie es zur endgültigen Entscheidung kommt und welche Fristen eine vorläufige Zahlung kraft Fiktion endgültig werden lassen."
nodes: {
  "Q1": {
    "details": "Benötigt die Feststellung des Anspruchs voraussichtlich längere Zeit und besteht eine hinreichende Wahrscheinlichkeit eines Anspruchs?",
    "refs": [{ "label": "§26a I", "href": "{{ELI}}#art-z26a_abs-z1" }]
  },
  "B": {
    "details": "Vorläufige Zahlung auf Basis der Berechnungsgrößen nach § 4 möglich.",
    "refs": [{ "label": "§26a I", "href": "{{ELI}}#art-z26a_abs-z1" }]
  },
  "C": {
    "details": "Der Bewilligungsbescheid weist auf die Vorläufigkeit hin: Es ergeht eine endgültige Entscheidung, und eine Rückforderung ist möglich.",
    "refs": [{ "label": "§26a II", "href": "{{ELI}}#art-z26a_abs-z2" }]
  },
  "Q2": {
    "details": "Entspricht die vorläufige der endgültigen Entscheidung?",
    "refs": [{ "label": "§26a III S.3", "href": "{{ELI}}#art-z26a_abs-z3" }]
  },
  "Q3": {
    "details": "Ergeht innerhalb 1 Jahres nach Ablauf des Bewilligungszeitraums eine endgültige Entscheidung?",
    "refs": [{ "label": "§26a III S.4", "href": "{{ELI}}#art-z26a_abs-z3" }]
  },
  "Q4": {
    "details": "Beantragt die berechtigte Person fristgerecht eine endgültige Entscheidung, oder erlangt die Behörde Kenntnis von abweichenden Tatsachen und entscheidet binnen 1 Jahr danach (spätestens 10 Jahre nach Bekanntgabe)?",
    "refs": [{ "label": "§26a III S.5", "href": "{{ELI}}#art-z26a_abs-z3" }]
  },
  "Z4": {
    "details": "Die vorläufig bewilligte Zahlung gilt kraft Fiktion als endgültig festgesetzt.",
    "refs": [{ "label": "§26a III S.4", "href": "{{ELI}}#art-z26a_abs-z3" }]
  },
  "D": {
    "details": "Das vorläufig gezahlte Wohngeld wird auf das endgültige angerechnet.",
    "refs": [{ "label": "§26a IV", "href": "{{ELI}}#art-z26a_abs-z4" }]
  },
  "Q5": {
    "details": "Übersteigt die vorläufige die endgültige Zahlung?",
    "refs": [{ "label": "§26a IV", "href": "{{ELI}}#art-z26a_abs-z4" }]
  },
  "Z5": {
    "details": "Der übersteigende Betrag ist zu erstatten; die Bagatellgrenze nach § 30a gilt entsprechend.",
    "refs": [{ "label": "§26a IV", "href": "{{ELI}}#art-z26a_abs-z4" }]
  }
}
---
flowchart TD
    A(["Feststellung des<br/>Wohngeldanspruchs"])
    Q1{"Längere Prüfung und<br/>Anspruch wahrscheinlich?"}
    Z1(["Direkt endgültige Entscheidung"])
    B["Vorläufige Zahlung"]
    C["Bescheid mit Vorbehalt"]
    Q2{"Vorläufige entspricht<br/>endgültiger Entscheidung?"}
    Z2(["Keine gesonderte<br/>endgültige Entscheidung"])
    Q3{"Endgültige Entscheidung<br/>binnen 1 Jahr?"}
    Z3["Endgültige Entscheidung"]
    Q4{"Antrag oder neue Kenntnis<br/>der Behörde?"}
    Z4(["Vorläufige Zahlung gilt<br/>als endgültig"])
    D["Anrechnung auf<br/>endgültiges Wohngeld"]
    Q5{"Überzahlung?"}
    Z5(["Erstattung"])
    Z6(["Keine Erstattung"])

    A --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| B
    B --> C
    C --> Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Q4
    Q4 -->|Ja| Z3
    Q4 -->|Nein| Z4
    Z3 --> D
    D --> Q5
    Q5 -->|Ja| Z5
    Q5 -->|Nein| Z6

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#fff3cd,stroke:#c9a227
    style Z5 fill:#f8d7da,stroke:#c0392b
    style Z6 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};