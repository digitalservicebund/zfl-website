var e=`---
summary: "Unter welchen Voraussetzungen eine politische Stiftung nach dem StiftFinG dem Grunde nach aus dem Bundeshaushalt förderfähig ist und wann eine Förderung für die laufende Wahlperiode ausgeschlossen ist."
nodes: {
  "START": {
    "details": "Antrag einer Stiftung auf Förderung aus dem Bundeshaushalt.",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "BMI": {
    "details": "Prüfung und Feststellung durch das Bundesministerium des Innern.",
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "Q1": {
    "details": "Ist die Stiftung von der nahestehenden Partei im gegenseitigen Einvernehmen anerkannt? Eine Partei kann nur eine Stiftung anerkennen; sechs bereits geförderte Stiftungen gelten als anerkannt.",
    "refs": [
      { "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§1 I S.2", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§9", "href": "{{ELI}}#art-z9_abs-z" }
    ]
  },
  "Q2": {
    "details": "Ist die Partei mindestens in der 3. Wahlperiode in Folge in Fraktionsstärke im Bundestag vertreten?",
    "refs": [{ "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "Q2B": {
    "details": "Wurde die Stiftung schon 2 Wahlperioden in Folge gefördert und ist die Partei nur 1 Wahlperiode nicht im Bundestag vertreten?",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "Q3": {
    "details": "Ist die Partei von der staatlichen Parteienfinanzierung ausgeschlossen?",
    "refs": [{ "label": "§2 III", "href": "{{ELI}}#art-z2_abs-z3" }]
  },
  "NF": {
    "refs": [{ "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "Q4": {
    "details": "Bietet die Stiftung in einer Gesamtschau Gewähr für aktives Eintreten für die freiheitliche demokratische Grundordnung und die Völkerverständigung? Dagegen können vor allem sprechen: bisherige Stiftungsarbeit, Veröffentlichungen, einflussreiche Personen mit Verdacht auf verfassungsfeindliche Bestrebungen, eine verfassungsfeindlich geprägte politische Grundströmung.",
    "refs": [
      { "label": "§2 IV S.1", "href": "{{ELI}}#art-z2_abs-z4" },
      { "label": "§2 IV S.2", "href": "{{ELI}}#art-z2_abs-z4" }
    ]
  },
  "AUS": {
    "details": "Der Antrag wird abgelehnt, die Förderung ist für die laufende Wahlperiode ausgeschlossen.",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Q5": {
    "details": "Ist die Stiftung auf die Beseitigung von Verfassungsgrundsätzen (§ 4 II BVerfSchG) ausgerichtet? Das ist in der Regel anzunehmen bei Einstufung durch das BfV als Verdachtsfall oder gesichert extremistisch.",
    "refs": [
      { "label": "§2 V S.1", "href": "{{ELI}}#art-z2_abs-z5" },
      { "label": "§2 V S.2", "href": "{{ELI}}#art-z2_abs-z5" }
    ]
  },
  "OK": {
    "refs": [{ "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" }]
  }
}
---
flowchart TD
    START(["Antrag auf Förderung"])
    BMI["Prüfung durch das BMI"]
    Q1{"Von der Partei anerkannt?"}
    Q2{"Partei 3 Wahlperioden<br/>im Bundestag?"}
    Q2B{"Nur 1 Wahlperiode<br/>nicht vertreten?"}
    Q3{"Partei von Finanzierung<br/>ausgeschlossen?"}
    NF(["Nicht förderfähig"])
    Q4{"Gewähr für FDGO?"}
    AUS(["Ablehnung, Sperre für<br/>die Wahlperiode"])
    Q5{"Verfassungsfeindlich<br/>ausgerichtet?"}
    OK(["Dem Grunde nach förderfähig"])

    START --> BMI
    BMI --> Q1
    Q1 -->|Nein| NF
    Q1 -->|Ja| Q2
    Q2 -->|Nein| Q2B
    Q2B -->|Nein| NF
    Q2B -->|Ja| Q3
    Q2 -->|Ja| Q3
    Q3 -->|Ja| NF
    Q3 -->|Nein| Q4
    Q4 -->|Nein| AUS
    Q4 -->|Ja| Q5
    Q5 -->|Ja| AUS
    Q5 -->|Nein| OK

    style OK fill:#d4edda,stroke:#2d8a4a
    style NF fill:#f8d7da,stroke:#c0392b
    style AUS fill:#f8d7da,stroke:#c0392b
`;export{e as default};