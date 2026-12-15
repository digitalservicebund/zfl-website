var e=`---
summary: "Das Prüfschema für die Zulässigkeit einer Verfassungsbeschwerde: Beschwerdefähigkeit, Rechtswegerschöpfung, Form und die je nach Angriffsgegenstand unterschiedlichen Fristen."
nodes: {
  "START": {
    "details": "Behauptet wird die Verletzung eines Grundrechts oder grundrechtsgleichen Rechts durch die öffentliche Gewalt."
  },
  "BF": {
    "details": "Beschwerdefähig ist jedermann, außerdem Gemeinden und Gemeindeverbände wegen Verletzung des Art. 28 GG.",
    "refs": [
      { "label": "§90 I", "href": "{{ELI}}#art-z90_abs-z1" },
      { "label": "§91", "href": "{{ELI}}#art-z91" }
    ]
  },
  "RW": {
    "details": "Ist gegen die Verletzung ein Rechtsweg eröffnet?",
    "refs": [{ "label": "§90 II S.1", "href": "{{ELI}}#art-z90_abs-z2" }]
  },
  "AUSN": {
    "details": "Ausnahme: Ist die Beschwerde von allgemeiner Bedeutung, oder entstünde dem Beschwerdeführer ein schwerer und unabwendbarer Nachteil, wenn er zunächst auf den Rechtsweg verwiesen würde?",
    "refs": [{ "label": "§90 II S.2", "href": "{{ELI}}#art-z90_abs-z2" }]
  },
  "FORM": {
    "details": "Sind in der Begründung das verletzte Recht und die beanstandete Handlung oder Unterlassung bezeichnet?",
    "refs": [{ "label": "§92", "href": "{{ELI}}#art-z92" }]
  },
  "F1M": {
    "details": "Wurde die Beschwerde binnen 1 Monat ab Zustellung oder Bekanntgabe der Entscheidung erhoben und begründet?",
    "refs": [{ "label": "§93 I", "href": "{{ELI}}#art-z93_abs-z1" }]
  },
  "ZUL": {
    "details": "Die Beschwerde ist zulässig; weiter im Annahmeverfahren."
  },
  "WE": {
    "details": "War der Beschwerdeführer ohne Verschulden an der Fristwahrung gehindert und hat er die Wiedereinsetzung binnen 2 Wochen nach Wegfall des Hindernisses beantragt, spätestens binnen 1 Jahr?",
    "refs": [{ "label": "§93 II", "href": "{{ELI}}#art-z93_abs-z2" }]
  },
  "F1J": {
    "details": "Wurde die Beschwerde binnen 1 Jahr seit Inkrafttreten des Gesetzes bzw. Erlass des Hoheitsakts erhoben?",
    "refs": [{ "label": "§93 III", "href": "{{ELI}}#art-z93_abs-z3" }]
  }
}
---
flowchart TD
    START(["Grundrechtsverletzung<br/>durch öffentliche Gewalt"])
    BF{"Beschwerdefähig?"}
    U1(["Unzulässig:<br/>keine Beschwerdefähigkeit"])
    RW{"Rechtsweg eröffnet?"}
    ERSCH{"Rechtsweg erschöpft?"}
    AUSN{"Ausnahme von der<br/>Rechtswegerschöpfung?"}
    U2(["Unzulässig:<br/>Rechtsweg nicht erschöpft"])
    FORM{"Recht und Akt bezeichnet?"}
    U3(["Unzulässig: Form- und<br/>Begründungsmangel"])
    GEGEN{"Gegen gerichtliche<br/>Entscheidung?"}
    F1M{"Binnen 1 Monat?"}
    ZUL(["Zulässig"])
    WE{"Wiedereinsetzung?"}
    U4(["Unzulässig: verfristet"])
    F1J{"Binnen 1 Jahr?"}

    START --> BF
    BF -->|Nein| U1
    BF -->|Ja| RW
    RW -->|Nein| FORM
    RW -->|Ja| ERSCH
    ERSCH -->|Ja| FORM
    ERSCH -->|Nein| AUSN
    AUSN -->|Nein| U2
    AUSN -->|Ja| FORM
    FORM -->|Nein| U3
    FORM -->|Ja| GEGEN
    GEGEN -->|Ja| F1M
    F1M -->|Ja| ZUL
    F1M -->|Nein| WE
    WE -->|Ja| ZUL
    WE -->|Nein| U4
    GEGEN -->|"Nein: Gesetz, Hoheitsakt"| F1J
    F1J -->|Ja| ZUL
    F1J -->|Nein| U4

    style U1 fill:#f8d7da,stroke:#c0392b
    style U2 fill:#f8d7da,stroke:#c0392b
    style U3 fill:#f8d7da,stroke:#c0392b
    style U4 fill:#f8d7da,stroke:#c0392b
    style ZUL fill:#d4edda,stroke:#2d8a4a
`;export{e as default};