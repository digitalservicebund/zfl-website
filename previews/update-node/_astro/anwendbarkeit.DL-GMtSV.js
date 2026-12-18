var e=`---
summary: "Ob der allgemeine Kündigungsschutz des KSchG auf ein Arbeitsverhältnis anwendbar ist, abhängig von Organstellung, Wartezeit und der Betriebsgröße einschließlich der Bestandsschutzregelung für Alt-Arbeitnehmer."
nodes: {
  "A": {
    "details": "Ist der allgemeine Kündigungsschutz nach dem 1. Abschnitt des KSchG anwendbar?"
  },
  "Q1": {
    "details": "Ist der Arbeitnehmer Mitglied des Organs, das zur gesetzlichen Vertretung berufen ist (z.B. GmbH-Geschäftsführer)?",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "Z1": {
    "details": "Der 1. Abschnitt des KSchG gilt nicht.",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "Q2": {
    "details": "Ist er leitender Angestellter mit Befugnis zur Einstellung oder Entlassung?",
    "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "Z2": {
    "details": "Der 1. Abschnitt gilt, außer § 3 (kein Einspruchsrecht beim Betriebsrat); der Auflösungsantrag des Arbeitgebers bedarf keiner Begründung.",
    "refs": [
      { "label": "§3", "href": "{{ELI}}#art-z3" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "Q3": {
    "details": "Hat das Arbeitsverhältnis im selben Betrieb oder Unternehmen ohne Unterbrechung länger als 6 Monate bestanden?",
    "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Z3": {
    "details": "Die Wartezeit ist nicht erfüllt; kein Schutz nach §§ 1 bis 3, 8 bis 14."
  },
  "Q4": {
    "details": "Vollzeitbeschäftigte zählen 1, Teilzeitbeschäftigte mit bis zu 20 Wochenstunden 0,5, mit bis zu 30 Wochenstunden 0,75; Auszubildende zählen nicht mit.",
    "refs": [{ "label": "§23 I", "href": "{{ELI}}#art-z23_abs-z1" }]
  },
  "Q5": {
    "details": "Wie viele Arbeitnehmer werden in der Regel beschäftigt?"
  },
  "Z4": {
    "details": "§§ 1 bis 3 und 8 bis 14 gelten nicht; anwendbar sind nur §§ 4 bis 7 und § 13 I S.1-2.",
    "refs": [
      { "label": "§13 I S.1-2", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§23 I S.2", "href": "{{ELI}}#art-z23_abs-z1" }
    ]
  },
  "Q6": {
    "details": "Hat das Arbeitsverhältnis dieses Arbeitnehmers vor dem 1.1.2004 begonnen?",
    "refs": [{ "label": "§23 I S.3", "href": "{{ELI}}#art-z23_abs-z1" }]
  },
  "Z5": {
    "details": "Der volle Kündigungsschutz nach §§ 1 bis 3, 8 bis 14 ist anwendbar."
  },
  "Z6": {
    "details": "Bestandsschutz: voller Schutz für diesen Alt-Arbeitnehmer; er zählt zudem bei der Schwelle von 10 Arbeitnehmern nicht mit.",
    "refs": [{ "label": "§23 I S.3-4", "href": "{{ELI}}#art-z23_abs-z1" }]
  }
}
---
flowchart TD
    A(["Allgemeiner Kündigungsschutz<br/>anwendbar?"])
    Q1{"Organmitglied?"}
    Z1(["1. Abschnitt gilt nicht"])
    Q2{"Leitender Angestellter?"}
    Z2(["1. Abschnitt gilt<br/>eingeschränkt"])
    Q3{"Länger als 6 Monate<br/>beschäftigt?"}
    Z3(["Wartezeit nicht erfüllt"])
    Q4["Betriebsgröße ermitteln"]
    Q5{"Zahl der Arbeitnehmer?"}
    Z4(["Kein allgemeiner<br/>Kündigungsschutz"])
    Q6{"Beginn vor 2004?"}
    Z5(["Voller Kündigungsschutz"])
    Z6(["Bestandsschutz"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Nein| Z3
    Q3 -->|Ja| Q4
    Q4 --> Q5
    Q5 -->|"≤ 5"| Z4
    Q5 -->|"6 bis 10"| Q6
    Q5 -->|"> 10"| Z5
    Q6 -->|Ja| Z6
    Q6 -->|Nein| Z4

    style Z1 fill:#f5f5f5,stroke:#999
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#f5f5f5,stroke:#999
    style Z4 fill:#f5f5f5,stroke:#999
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style Z6 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};