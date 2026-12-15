var e=`---
summary: "Unter welchen Voraussetzungen ein Arbeitgeber bei Notfällen oder außergewöhnlichen Fällen von den Höchstarbeitszeit- und Ruhezeitvorschriften des ArbZG abweichen darf und wie die 48-Stunden-Durchschnittsgrenze dabei zu beachten ist."
nodes: {
  "Q1": {
    "details": "Handelt es sich um vorübergehende Arbeiten in einem Notfall oder außergewöhnlichen Fall, der unabhängig vom Willen der Beteiligten eintritt und dessen Folgen nicht anders zu beseitigen sind (z.B. drohender Verderb, Mißlingen der Arbeit)?",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "ABW1": {
    "details": "Abweichung von §§ 3 bis 5, 6 II, §§ 7, 9 bis 11 zulässig.",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "Q2": {
    "details": "Wird nur eine verhältnismäßig geringe Zahl von Arbeitnehmern vorübergehend beschäftigt, deren Nichterledigung das Arbeitsergebnis gefährden oder einen unverhältnismäßigen Schaden zur Folge hätte?",
    "refs": [{ "label": "§14 II Nr.1", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "ABW2": {
    "details": "Abweichung von §§ 3 bis 5, 6 II, § 7, 11 I bis III und § 12 zulässig.",
    "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "Q3": {
    "details": "Geht es um Forschung und Lehre, unaufschiebbare Vor- und Abschlussarbeiten oder unaufschiebbare Pflege- und Behandlungsarbeiten an einzelnen Tagen, die dem Arbeitgeber nicht anders zugemutet werden können?",
    "refs": [{ "label": "§14 II Nr.2", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "UNZUL": {
    "details": "Keine Abweichung zulässig; die regulären Arbeitszeitvorschriften gelten."
  },
  "CAP": {
    "details": "Übersteigt die Arbeitszeit im Durchschnitt von sechs Kalendermonaten oder 24 Wochen 48 Stunden wöchentlich?",
    "refs": [{ "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "UEBERSCHRITTEN": {
    "details": "Unzulässig: Die 48-Stunden-Durchschnittsgrenze ist überschritten."
  }
}
---
flowchart TD
    START(["Arbeitgeber will von Arbeits-<br/>und Ruhezeiten abweichen"])
    Q1{"Notfall oder<br/>außergewöhnlicher Fall?"}
    ABW1["Abweichung zulässig"]
    Q2{"Wenige Arbeitnehmer,<br/>Schaden droht?"}
    ABW2["Abweichung zulässig"]
    Q3{"Forschung, Lehre oder<br/>unaufschiebbare Arbeiten?"}
    UNZUL(["Keine Abweichung zulässig"])
    CAP{"Mehr als 48 Stunden<br/>im Schnitt?"}
    UEBERSCHRITTEN(["Unzulässig"])
    ZULAESSIG(["Abweichung insgesamt zulässig"])

    START --> Q1
    Q1 -->|Ja| ABW1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| ABW2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| ABW2
    Q3 -->|Nein| UNZUL
    ABW1 --> CAP
    ABW2 --> CAP
    CAP -->|Ja| UEBERSCHRITTEN
    CAP -->|Nein| ZULAESSIG

    style ZULAESSIG fill:#d4edda,stroke:#2d8a4a
    style UNZUL fill:#f8d7da,stroke:#c0392b
    style UEBERSCHRITTEN fill:#f8d7da,stroke:#c0392b
    style ABW1 fill:#fff3cd,stroke:#c9a227
    style ABW2 fill:#fff3cd,stroke:#c9a227
`;export{e as default};