var e=`---
summary: "Der Kern der Sorgfaltspflichten: jährliche und anlassbezogene Risikoanalyse, Präventionsmaßnahmen bei festgestellten Risiken und Abhilfemaßnahmen bei eingetretenen oder drohenden Verletzungen bis hin zum Abbruch einer Geschäftsbeziehung als letztem Mittel."
nodes: {
  "anlass": {
    "details": "Jährlich sowie anlassbezogen, wenn das Unternehmen mit einer wesentlich veränderten Risikolage rechnen muss.",
    "refs": [{ "label": "§5 IV S.1", "href": "{{ELI}}#art-z5_abs-z4" }]
  },
  "analyse": {
    "details": "Risikoanalyse im eigenen Geschäftsbereich und bei unmittelbaren Zulieferern. Bei mittelbaren Zulieferern bei substantiierter Kenntnis anlassbezogen: Analyse, Prävention und Konzept.",
    "refs": [
      { "label": "§5 I S.1", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  },
  "gewichten": {
    "details": "Risiken gewichten und priorisieren; die Ergebnisse intern an die Entscheidungsträger kommunizieren.",
    "refs": [
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }
    ]
  },
  "risiko": {
    "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "keinRisiko": {
    "details": "Im Bericht plausibel darlegen, dass kein Risiko festgestellt wurde.",
    "refs": [{ "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }]
  },
  "grundsatz": {
    "details": "Grundsatzerklärung der Unternehmensleitung.",
    "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "praevention": {
    "details": "Unverzüglich Präventionsmaßnahmen im eigenen Geschäftsbereich und bei unmittelbaren Zulieferern.",
    "refs": [
      { "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" },
      { "label": "§6 IV", "href": "{{ELI}}#art-z6_abs-z4" }
    ]
  },
  "verletzung": {
    "details": "Ist eine Verletzung eingetreten oder steht sie unmittelbar bevor?",
    "refs": [{ "label": "§7 I S.1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "wo": {
    "details": "Tritt die Verletzung im eigenen Geschäftsbereich ein oder bei einem unmittelbaren Zulieferer?",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "abhilfeEigen": {
    "details": "Unverzüglich Abhilfe; im Inland muss sie zur Beendigung der Verletzung führen, im Ausland in der Regel.",
    "refs": [{ "label": "§7 I S.3, 4", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "absehbar": {
    "details": "Kann die Verletzung beim unmittelbaren Zulieferer in absehbarer Zeit beendet werden?",
    "refs": [{ "label": "§7 II S.1", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "abhilfeZ": {
    "details": "Unverzüglich Abhilfe: die Verletzung verhindern, beenden oder minimieren.",
    "refs": [{ "label": "§7 I S.1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "konzept": {
    "details": "Konzept mit konkretem Zeitplan erstellen und umsetzen, z.B. Brancheninitiative oder temporäres Aussetzen.",
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "abbruch": {
    "details": "Ist die Verletzung sehr schwerwiegend, blieb das Konzept erfolglos und gibt es keine milderen Mittel? Die fehlende Ratifikation eines Übereinkommens allein genügt nicht.",
    "refs": [
      { "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" },
      { "label": "§7 III S.2", "href": "{{ELI}}#art-z7_abs-z3" }
    ]
  },
  "abbruchJa": {
    "details": "Der Abbruch der Geschäftsbeziehung ist geboten.",
    "refs": [{ "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "wirksamkeit": {
    "details": "Wirksamkeit jährlich und anlassbezogen prüfen und gegebenenfalls aktualisieren.",
    "refs": [
      { "label": "§6 V", "href": "{{ELI}}#art-z6_abs-z5" },
      { "label": "§7 IV", "href": "{{ELI}}#art-z7_abs-z4" }
    ]
  }
}
---
flowchart TD
    anlass(["Jährlich und anlassbezogen"])
    analyse["Risikoanalyse"]
    gewichten["Gewichtung und Priorisierung"]
    risiko{"Risiko festgestellt?"}
    keinRisiko["Darlegung im Bericht"]
    grundsatz["Grundsatzerklärung"]
    praevention["Präventionsmaßnahmen"]
    verletzung{"Verletzung eingetreten<br/>oder bevorstehend?"}
    wo{"Eigener<br/>Geschäftsbereich?"}
    abhilfeEigen["Abhilfe im eigenen<br/>Geschäftsbereich"]
    absehbar{"In absehbarer Zeit<br/>beendbar?"}
    abhilfeZ["Abhilfe beim Zulieferer"]
    konzept["Konzept mit Zeitplan"]
    abbruch{"Abbruch geboten?"}
    abbruchJa(["Abbruch der<br/>Geschäftsbeziehung"])
    wirksamkeit(["Wirksamkeitsprüfung"])

    anlass --> analyse
    analyse --> gewichten
    gewichten --> risiko
    risiko -->|Nein| keinRisiko
    risiko -->|Ja| grundsatz
    grundsatz --> praevention
    praevention --> verletzung
    keinRisiko --> verletzung
    verletzung -->|Nein| wirksamkeit
    verletzung -->|Ja| wo
    wo -->|Ja| abhilfeEigen
    wo -->|"Nein: Zulieferer"| absehbar
    absehbar -->|Ja| abhilfeZ
    absehbar -->|Nein| konzept
    konzept --> abbruch
    abbruch -->|Ja| abbruchJa
    abbruch -->|"Nein: Konzept fortführen"| wirksamkeit
    abhilfeEigen --> wirksamkeit
    abhilfeZ --> wirksamkeit

    style wirksamkeit fill:#d4edda,stroke:#2d8a4a
    style abbruchJa fill:#f8d7da,stroke:#c0392b
    style keinRisiko fill:#fff3cd,stroke:#c9a227
`;export{e as default};