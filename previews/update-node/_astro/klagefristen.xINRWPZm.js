var e=`---
summary: "Die Berechnung der dreiwöchigen Klagefrist nach dem KSchG ab Zugang einer Kündigung sowie die Möglichkeit der nachträglichen Zulassung einer verspäteten Kündigungsschutzklage."
nodes: {
  "F1": {
    "details": "Bedarf die Kündigung der Zustimmung einer Behörde?",
    "refs": [{ "label": "§4 S.4", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "F1B": {
    "details": "Die Klagefrist beginnt erst mit der Bekanntgabe der Entscheidung der Behörde an den Arbeitnehmer.",
    "refs": [{ "label": "§4 S.4", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "F1C": {
    "details": "Die Klagefrist beginnt mit dem Zugang der Kündigung."
  },
  "FRIST": {
    "details": "Klage beim Arbeitsgericht innerhalb von 3 Wochen auf Feststellung, dass das Arbeitsverhältnis fortbesteht.",
    "refs": [{ "label": "§4", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "Q1": {
    "details": "Wurde die Klage innerhalb der 3-Wochen-Frist erhoben?"
  },
  "VERF": {
    "details": "Der Arbeitnehmer kann bis zum Schluss der mündlichen Verhandlung erster Instanz auch Unwirksamkeitsgründe nachschieben, die er nicht innerhalb der Klagefrist geltend gemacht hat.",
    "refs": [{ "label": "§6", "href": "{{ELI}}#art-z6_abs-z" }]
  },
  "URT": {
    "details": "Das Arbeitsgericht entscheidet über die Wirksamkeit der Kündigung."
  },
  "Q2": {
    "details": "War der Arbeitnehmer trotz aller ihm zumutbaren Sorgfalt an der rechtzeitigen Klageerhebung gehindert, oder hat eine Frau erst nach Fristablauf unverschuldet von ihrer Schwangerschaft Kenntnis erlangt?",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "W7": {
    "details": "Die Kündigung gilt als von Anfang an rechtswirksam; ein Vorbehalt nach § 2 erlischt.",
    "refs": [
      { "label": "§2", "href": "{{ELI}}#art-z2_abs-z" },
      { "label": "§7", "href": "{{ELI}}#art-z7_abs-z" }
    ]
  },
  "ANTRAG": {
    "details": "Antrag auf nachträgliche Zulassung, verbunden mit der Klageerhebung, binnen 2 Wochen nach Behebung des Hindernisses, spätestens 6 Monate nach Ende der versäumten Frist.",
    "refs": [
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }
    ]
  },
  "Q3": {
    "details": "Wird der Antrag vom Arbeitsgericht (ggf. per Zwischenurteil) zugelassen?",
    "refs": [{ "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" }]
  }
}
---
flowchart TD
    K(["Schriftliche Kündigung<br/>geht zu"])
    F1{"Behördliche Zustimmung<br/>erforderlich?"}
    F1B["Fristbeginn mit Bekanntgabe<br/>der Behördenentscheidung"]
    F1C["Fristbeginn mit Zugang"]
    FRIST["3-Wochen-Frist zur Klage"]
    Q1{"Klage rechtzeitig?"}
    VERF["Verfahren läuft"]
    URT(["Gerichtliche Entscheidung"])
    Q2{"Ohne Verschulden<br/>verhindert?"}
    W7(["Kündigung gilt als wirksam"])
    ANTRAG["Antrag auf nachträgliche<br/>Zulassung"]
    Q3{"Antrag zugelassen?"}

    K --> F1
    F1 -->|Ja| F1B
    F1 -->|Nein| F1C
    F1B --> FRIST
    F1C --> FRIST
    FRIST --> Q1
    Q1 -->|Ja| VERF
    VERF --> URT
    Q1 -->|Nein| Q2
    Q2 -->|Nein| W7
    Q2 -->|Ja| ANTRAG
    ANTRAG --> Q3
    Q3 -->|Ja| VERF
    Q3 -->|Nein| W7

    style W7 fill:#f8d7da,stroke:#c0392b
    style URT fill:#d4edda,stroke:#2d8a4a
    style ANTRAG fill:#fff3cd,stroke:#c9a227
`;export{e as default};