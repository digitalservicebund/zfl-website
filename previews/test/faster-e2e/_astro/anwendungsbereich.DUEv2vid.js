var e=`---
summary: "Ob ein Unternehmen unter das LkSG fällt: Sitz oder Zweigniederlassung im Inland und in der Regel mindestens 1.000 im Inland beschäftigte Arbeitnehmer, einschließlich der Zurechnung von Leiharbeitnehmern und Konzerngesellschaften."
nodes: {
  "start": {
    "details": "Unternehmen ungeachtet seiner Rechtsform.",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "sitz": {
    "details": "Hat das Unternehmen seine Hauptverwaltung, seine Hauptniederlassung, seinen Verwaltungssitz oder seinen satzungsmäßigen Sitz im Inland?",
    "refs": [{ "label": "§1 I S.1 Nr.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "zweig": {
    "details": "Hat das Unternehmen eine Zweigniederlassung nach § 13d HGB im Inland?",
    "refs": [{ "label": "§1 I S.2 Nr.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "zaehlenSitz": {
    "details": "Ins Ausland entsandte Arbeitnehmer zählen mit.",
    "refs": [{ "label": "§1 I S.1 Nr.2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "konzern": {
    "details": "Ist das Unternehmen Obergesellschaft verbundener Unternehmen nach § 15 AktG?",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "konzernAN": {
    "details": "Die im Inland beschäftigten Arbeitnehmer aller Konzerngesellschaften werden zugerechnet, ins Ausland entsandte inklusive.",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "zaehlenZweig": {
    "refs": [{ "label": "§1 I S.2 Nr.2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "leih": {
    "details": "Leiharbeitnehmer zählen mit, wenn die Einsatzdauer 6 Monate übersteigt.",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "schwelle": {
    "details": "Beschäftigt das Unternehmen in der Regel mindestens 1.000 Arbeitnehmer im Inland? Bis 2023 lag die Schwelle bei 3.000.",
    "refs": [{ "label": "§1 I S.3", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "anwendbar": {
    "details": "Das Unternehmen hat die Sorgfaltspflichten in der Lieferkette zu beachten. Aus dem LkSG folgt keine zivilrechtliche Haftung; eine anderweitig begründete Haftung bleibt unberührt.",
    "refs": [
      { "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }
    ]
  }
}
---
flowchart TD
    start(["Unternehmen"])
    sitz{"Sitz im Inland?"}
    zweig{"Zweigniederlassung<br/>im Inland?"}
    zaehlenSitz["Arbeitnehmer im Inland zählen"]
    konzern{"Obergesellschaft<br/>verbundener Unternehmen?"}
    konzernAN["Arbeitnehmer der<br/>Konzerngesellschaften zurechnen"]
    zaehlenZweig["Arbeitnehmer im Inland zählen"]
    leih["Leiharbeitnehmer mitzählen"]
    schwelle{"In der Regel mind.<br/>1.000 Arbeitnehmer?"}
    anwendbar(["LkSG anwendbar"])
    nicht(["LkSG nicht anwendbar"])

    start --> sitz
    sitz -->|Ja| zaehlenSitz
    sitz -->|Nein| zweig
    zweig -->|Ja| zaehlenZweig
    zweig -->|Nein| nicht
    zaehlenSitz --> konzern
    konzern -->|Ja| konzernAN
    konzern -->|Nein| leih
    konzernAN --> leih
    zaehlenZweig --> leih
    leih --> schwelle
    schwelle -->|Ja| anwendbar
    schwelle -->|Nein| nicht

    style anwendbar fill:#d4edda,stroke:#2d8a4a
    style nicht fill:#f8d7da,stroke:#c0392b
`;export{e as default};