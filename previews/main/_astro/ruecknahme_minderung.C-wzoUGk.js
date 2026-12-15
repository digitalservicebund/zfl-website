var e=`---
summary: "Die Rücknahme und der Widerruf von Zuwendungsbescheiden nach dem StiftFinG und wann die Förderung einer politischen Stiftung im Folgejahr um den aufgehobenen Betrag zu mindern ist."
nodes: {
  "START": {
    "details": "Zuwendungsbescheid auf Antrag nach § 3 I S.1.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "Q1": {
    "details": "Liegt ein Rücknahme- oder Widerrufsgrund nach §§ 48-49a VwVfG vor?",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "AUF": {
    "details": "Durch die zuständige oberste Bundesbehörde im Einvernehmen mit dem BMI.",
    "refs": [{ "label": "§7 I S.3", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "Q2": {
    "details": "Wurde der Bescheid teilweise aufgehoben, weil einzelne Maßnahmen § 2 IV oder V nicht erfüllen?",
    "refs": [{ "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "VWVFG": {
    "details": "Die Folgen richten sich allein nach dem VwVfG.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "Q3": {
    "details": "Führt der Umstand zur Feststellung einer Beendigung nach § 4 I Nr. 2?",
    "refs": [{ "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "ENDE": {
    "details": "Die Förderung endet; eine erneute Förderung ist in der laufenden Wahlperiode ausgeschlossen.",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "MIN": {
    "details": "Die Förderung wird im Haushaltsjahr nach Bestandskraft des Bescheids um den aufgehobenen Betrag gemindert. Die Förderung der anderen politischen Stiftungen bleibt unberührt.",
    "refs": [
      { "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§5 II S.2", "href": "{{ELI}}#art-z5_abs-z2" }
    ]
  }
}
---
flowchart TD
    START(["Zuwendungsbescheid liegt vor"])
    Q1{"Rücknahme- oder<br/>Widerrufsgrund?"}
    BLEIBT(["Bescheid bleibt bestehen"])
    AUF["Rücknahme oder Widerruf"]
    Q2{"Teilaufhebung wegen<br/>einzelner Maßnahmen?"}
    VWVFG(["Folgen nach VwVfG"])
    Q3{"Beendigung festgestellt?"}
    ENDE(["Förderung endet, Sperre<br/>für die Wahlperiode"])
    MIN(["Minderung der Förderung"])

    START --> Q1
    Q1 -->|Nein| BLEIBT
    Q1 -->|Ja| AUF
    AUF --> Q2
    Q2 -->|Nein| VWVFG
    Q2 -->|Ja| Q3
    Q3 -->|Ja| ENDE
    Q3 -->|Nein| MIN

    style BLEIBT fill:#d4edda,stroke:#2d8a4a
    style VWVFG fill:#fff3cd,stroke:#c9a227
    style MIN fill:#f8d7da,stroke:#c0392b
    style ENDE fill:#f8d7da,stroke:#c0392b
`;export{e as default};