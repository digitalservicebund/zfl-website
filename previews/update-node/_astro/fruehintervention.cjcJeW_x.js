var e=`---
summary: "Die Frühintervention nach dem KCanG, wenn eine minderjährige Person mit Cannabis angetroffen wird: Die Polizei- oder Ordnungsbehörde informiert die Personensorgeberechtigten und, wenn das Kindeswohl gefährdet sein könnte, das Jugendamt, das auf die Teilnahme an einem Frühinterventionsprogramm hinwirkt."
nodes: {
  "start": {
    "details": "Die minderjährige Person verstößt gegen das Verbot von Besitz, Anbau oder Erwerb bzw. Entgegennahme.",
    "refs": [{ "label": "§2 I Nr.1, 2, 12", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "programm": {
    "details": "Nimmt ein Frühinterventionsprogramm oder eine vergleichbare Maßnahme in Anspruch.",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "strafbar": {
    "details": "Ist der Verstoß zugleich strafbar nach § 34 I Nr. 1, 2 oder 12?",
    "refs": [{ "label": "§34 I Nr.1, 2 oder 12", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "strafverfolgung": {
    "refs": [{ "label": "§34", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "infoPSB": {
    "details": "Informiert unverzüglich die Personensorgeberechtigten.",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "gefaehrdung": {
    "details": "Gibt es gewichtige Anhaltspunkte für eine Kindeswohlgefährdung, z.B. riskantes Konsumverhalten oder Alter?",
    "refs": [{ "label": "§7 II S.1-2", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "infoJH": {
    "details": "Informiert unverzüglich den örtlichen Träger der Jugendhilfe und übermittelt Daten zur Gefährdungseinschätzung. § 4 Abs. 2 KKG gilt entsprechend.",
    "refs": [
      { "label": "§7 II S.1", "href": "{{ELI}}#art-z7_abs-z2" },
      { "label": "§7 II S.3", "href": "{{ELI}}#art-z7_abs-z2" }
    ]
  },
  "informiert": {
    "details": "Werden über den Verstoß informiert."
  },
  "einbezogen": {
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "hinwirken": {
    "details": "Wirkt auf die Inanspruchnahme geeigneter Frühinterventionsprogramme oder vergleichbarer Maßnahmen hin.",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph MJ["Minderjährige Person"]
        start(["Verstoß gegen Besitz-,<br/>Anbau- oder Erwerbsverbot"])
        programm(["Teilnahme an<br/>Frühintervention"])
    end

    subgraph POL["Polizei- und Ordnungsbehörde"]
        strafbar{"Zugleich strafbar?"}
        strafverfolgung(["Strafverfolgung"])
        infoPSB["Personensorgeberechtigte<br/>informieren"]
        gefaehrdung{"Anhaltspunkte für<br/>Kindeswohlgefährdung?"}
        keineWeitere(["Keine Information<br/>der Jugendhilfe"])
        infoJH["Jugendhilfe informieren"]
    end

    subgraph PSB["Personensorgeberechtigte"]
        informiert(["Werden informiert"])
        einbezogen(["Einbeziehung in die<br/>Frühintervention"])
    end

    subgraph JH["Träger der öffentlichen Jugendhilfe"]
        eingang["Eingang der Information<br/>und Daten"]
        hinwirken["Hinwirken auf<br/>Frühintervention"]
    end

    start --> strafbar
    strafbar -->|Ja| strafverfolgung
    strafbar -->|Nein| infoPSB
    infoPSB --> informiert
    infoPSB --> gefaehrdung
    gefaehrdung -->|Nein| keineWeitere
    gefaehrdung -->|Ja| infoJH
    infoJH --> eingang
    eingang --> hinwirken
    hinwirken -.-> einbezogen
    hinwirken --> programm
    strafverfolgung ~~~ infoPSB
    informiert ~~~ gefaehrdung
    keineWeitere ~~~ infoJH

    style programm fill:#d4edda,stroke:#2d8a4a
    style strafverfolgung fill:#f8d7da,stroke:#c0392b
    style keineWeitere fill:#fff3cd,stroke:#c9a227
`;export{e as default};