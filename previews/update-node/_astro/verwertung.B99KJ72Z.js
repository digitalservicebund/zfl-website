var e=`---
summary: "Wann der Pfandleiher nach Fälligkeit des Darlehens das Pfand verwerten darf und muss, wie Zustimmung und Verlangen des Verpfänders sowie eine Fristverlängerung durch die zuständige Behörde darauf einwirken und welche Bekanntmachung vor der Versteigerung nötig ist."
nodes: {
  "zustimmung": {
    "details": "Der Verpfänder kann nach Eintritt der Fälligkeit einer früheren Verwertung zustimmen.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "verlangen": {
    "details": "Verlangt der Verpfänder eine andere Verwertungsfrist, die mit dem Pfandleiher vereinbart wird? Dann gilt die vereinbarte Frist, §9 II S.1 findet keine Anwendung.",
    "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "start": {
    "details": "Die Fälligkeit des gesamten Darlehens tritt ein.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "berechtigt": {
    "details": "Der Pfandleiher darf sich frühestens 1 Monat nach Fälligkeit aus dem Pfand befriedigen, bei Zustimmung des Verpfänders früher.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "frist6": {
    "details": "Der Pfandleiher muss spätestens 6 Monate nach Eintritt der Verwertungsberechtigung verwerten. Die Frist ist gehemmt, solange eine gerichtliche oder behördliche Maßnahme die fristgerechte Verwertung verhindert.",
    "refs": [
      { "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§9 II S.3", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  },
  "antrag": {
    "details": "Beantragt der Pfandleiher eine Verlängerung der Frist aus wichtigem Grund?",
    "refs": [{ "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "bekanntmachung": {
    "details": "Der Pfandleiher veranlasst die Bekanntmachung der Versteigerung mindestens 1 und höchstens 2 Wochen vorher in einer Tageszeitung, einer sonstigen Zeitung oder auf seiner Homepage, mit Ort, Zeit, allgemeiner Bezeichnung der Pfänder, Name oder Firma, Vertragsnummern oder Serie und Zeitraum der Verpfändungen.",
    "refs": [{ "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "pruefung": {
    "details": "Wurde die Versteigerung rechtzeitig und vorschriftsmäßig bekanntgemacht und das Pfand fristgerecht verwertet?"
  },
  "owi": {
    "details": "Ordnungswidrig ist die nicht rechtzeitige oder nicht vorschriftsmäßige Bekanntmachung sowie die Verwertung nach Ablauf der Frist nach §9 II S.1.",
    "refs": [{ "label": "§12a Nr.4", "href": "{{ELI}}#art-z12a" }]
  },
  "verlaengerung": {
    "details": "Die Behörde kann die Frist auf Antrag aus wichtigem Grund verlängern. Danach gilt die verlängerte oder die 6-Monats-Frist.",
    "refs": [{ "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph VP["Verpfänder"]
        zustimmung(["Zustimmung zu<br/>früherer Verwertung"])
        verlangen{"Andere Frist verlangt<br/>und vereinbart?"}
    end

    subgraph PL["Pfandleiher"]
        start(["Fälligkeit des Darlehens"])
        berechtigt["Verwertungsberechtigung"]
        frist6["Verwertung binnen 6 Monaten"]
        antrag{"Verlängerung beantragt?"}
        bekanntmachung["Bekanntmachung der<br/>Versteigerung"]
        pruefung{"Rechtzeitig bekanntgemacht<br/>und verwertet?"}
        verwertet(["Fristgerechte Versteigerung"])
        owi(["Ordnungswidrigkeit"])
    end

    subgraph BH["Zuständige Behörde"]
        verlaengerung["Fristverlängerung"]
    end

    start --> berechtigt
    zustimmung -.-> berechtigt
    berechtigt --> verlangen
    verlangen -->|"Ja: vereinbarte Frist"| bekanntmachung
    verlangen -->|Nein| frist6
    frist6 --> antrag
    antrag -->|Ja| verlaengerung
    antrag -->|Nein| bekanntmachung
    verlaengerung -->|"Frist ggf. verlängert"| bekanntmachung
    bekanntmachung --> pruefung
    pruefung -->|Ja| verwertet
    pruefung -->|Nein| owi
    start ~~~ zustimmung
    verwertet ~~~ owi

    style verwertet fill:#d4edda,stroke:#2d8a4a
    style owi fill:#f8d7da,stroke:#c0392b
`;export{e as default};