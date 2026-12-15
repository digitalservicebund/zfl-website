var e=`---
summary: "Wann Empfänger vorrangiger Transferleistungen (und mitbetroffene Haushaltsmitglieder) vom Wohngeld ausgeschlossen sind, welche Ausnahmen gelten und für welchen Zeitraum der Ausschluss wirkt."
nodes: {
  "Q1": {
    "details": "Empfängt die Person eine Leistung nach § 7 I, u.a. Bürgergeld, Grundsicherung oder Hilfe zum Lebensunterhalt nach SGB XII, Verletztengeld, Asylbewerberleistungen oder Jugendhilfe mit Unterkunftskosten?",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "Q2": {
    "details": "Ist die Person ein Haushaltsmitglied ohne eigenen Leistungsbezug, dessen Einkommen oder Vermögen bei der Berechnung der Leistung eines anderen Haushaltsmitglieds berücksichtigt wurde?",
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "Q3": {
    "details": "Wird die Leistung ausschließlich als Darlehen gewährt?",
    "refs": [{ "label": "§7 I S.3 Nr.1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "Q4": {
    "details": "Wird durch Wohngeld die Hilfebedürftigkeit vermieden oder beseitigt und ist die Leistung während des Verwaltungsverfahrens noch nicht erbracht oder der Träger nach § 104 SGB X nachrangig verpflichtet?",
    "refs": [{ "label": "§7 I S.3 Nr.2", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "Z2": {
    "refs": [{ "label": "§7", "href": "{{ELI}}#art-z7" }]
  },
  "Q5": {
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z3": {
    "details": "Bei Antragstellung auf eine Leistung nach § 7 I beginnt der Ausschluss am 1. des Antragsmonats (bzw. des nächsten Monats).",
    "refs": [{ "label": "§8 I S.2 Nr.1", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z4": {
    "details": "Ab Bewilligung einer Leistung nach § 7 I beginnt der Ausschluss am 1. des Bewilligungsmonats (bzw. des nächsten Monats).",
    "refs": [{ "label": "§8 I S.2 Nr.2", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z5": {
    "details": "Der Ausschluss dauert bis zum Ende der Leistungsbewilligung, also bis zum Monatsletzten (bzw. Vormonat).",
    "refs": [{ "label": "§8 I S.2 Nr.3", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Q6": {
    "details": "Wurde der Antrag zurückgenommen, die Leistung abgelehnt, versagt, entzogen oder nur als Darlehen gewährt, der Bewilligungsbescheid aufgehoben, ist der Anspruch nachträglich entfallen oder nachrangig oder wurde die Leistung voll erstattet?",
    "refs": [{ "label": "§8 I S.3", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z6": {
    "details": "Der Ausschluss gilt für diesen Zeitraum als nicht erfolgt.",
    "refs": [{ "label": "§8 I S.3", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Q7": {
    "details": "Verzichtet das Haushaltsmitglied auf die Leistung nach § 7 I, um Wohngeld zu beantragen?",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "Z7": {
    "details": "Der Ausschluss gilt ab dem Zeitpunkt, zu dem der Verzicht wirkt, als nicht erfolgt.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "Z8": {
    "details": "Der Ausschluss bleibt für den festgestellten Zeitraum bestehen."
  }
}
---
flowchart TD
    A(["Ausschluss vom Wohngeld prüfen"])
    Q1{"Bezug einer<br/>Transferleistung?"}
    Q2{"Bei Leistung eines anderen<br/>berücksichtigt?"}
    Z1(["Kein Ausschluss vom Wohngeld"])
    Q3{"Nur als Darlehen?"}
    Q4{"Wohngeld beseitigt<br/>Hilfebedürftigkeit?"}
    Z2["Ausschluss vom Wohngeld"]
    Q5{"Zeitraum des Ausschlusses?"}
    Z3["Ab Antragsmonat"]
    Z4["Ab Bewilligungsmonat"]
    Z5["Bis Ende der Bewilligung"]
    Q6{"Leistung entfallen<br/>oder erstattet?"}
    Z6(["Ausschluss gilt als<br/>nicht erfolgt"])
    Q7{"Verzicht auf Leistung?"}
    Z7(["Ausschluss gilt ab Verzicht<br/>als nicht erfolgt"])
    Z8(["Ausschluss bleibt bestehen"])

    A --> Q1
    Q1 -->|Nein| Q2
    Q2 -->|Nein| Z1
    Q1 -->|Ja| Q3
    Q2 -->|Ja| Q3
    Q3 -->|Ja| Z1
    Q3 -->|Nein| Q4
    Q4 -->|Ja| Z1
    Q4 -->|Nein| Z2
    Z2 --> Q5
    Q5 -->|"ab Antragstellung"| Z3
    Q5 -->|"ab Bewilligung"| Z4
    Q5 -->|"bis Bewilligungsende"| Z5
    Z3 --> Q6
    Z4 --> Q6
    Z5 --> Q6
    Q6 -->|Ja| Z6
    Q6 -->|Nein| Q7
    Q7 -->|Ja| Z7
    Q7 -->|Nein| Z8

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#fff3cd,stroke:#c9a227
    style Z5 fill:#fff3cd,stroke:#c9a227
    style Z6 fill:#d4edda,stroke:#2d8a4a
    style Z7 fill:#d4edda,stroke:#2d8a4a
    style Z8 fill:#f8d7da,stroke:#c0392b
`;export{e as default};