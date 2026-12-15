var e=`---
summary: "Die Grundpflichten eines Verantwortlichen im Brennstoffemissionshandel mit zuständiger Behörde und Prüfstelle: Genehmigung des (vereinfachten) Überwachungsplans, jährliche Ermittlung, Verifizierung und Berichterstattung der Brennstoffemissionen sowie fristgerechte Abgabe der Emissionszertifikate."
nodes: {
  "pruef": {
    "details": "Entspricht der Überwachungsplan den Vorgaben der Rechtsverordnung nach Abs. 5? Beim vereinfachten Plan: Liegt die Erklärung vor, nur Standardemissionsfaktoren anzuwenden, und entspricht die Methodik zur Erfassung von Art und Menge der Brennstoffe diesen Vorgaben?",
    "refs": [
      { "label": "§6 Abs. 2 S. 1", "href": "{{ELI}}#art-z6_abs-z2" },
      { "label": "§6 Abs. 3 S. 1", "href": "{{ELI}}#art-z6_abs-z3" }
    ]
  },
  "aufforderung": {
    "details": "Fordert die Behörde binnen 2 Monaten nach Einreichung auf, festgestellte Mängel zu beseitigen oder fehlende Erläuterungen nachzureichen? Sonst gilt die Genehmigung als erteilt.",
    "refs": [{ "label": "§6 Abs. 3 S. 3", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "genehmigung": {
    "details": "Die Genehmigung wird erteilt oder gilt als erteilt, gegebenenfalls mit Auflagen für Überwachung und Berichterstattung.",
    "refs": [
      { "label": "§6 Abs. 1 S. 3", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 Abs. 2 S. 3", "href": "{{ELI}}#art-z6_abs-z2" }
    ]
  },
  "start": {
    "details": "Der Verantwortliche reicht für jede Handelsperiode bei der zuständigen Behörde einen Überwachungsplan ein. Ermittelt er ausschließlich unter Anwendung von Standardemissionsfaktoren, genügt ein vereinfachter Überwachungsplan.",
    "refs": [
      { "label": "§6 Abs. 1 S. 1", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 Abs. 1 S. 2", "href": "{{ELI}}#art-z6_abs-z1" }
    ]
  },
  "maengel": {
    "details": "Festgestellte Mängel innerhalb der festgesetzten Frist beseitigen und den geänderten Plan vorlegen.",
    "refs": [
      { "label": "§6 Abs. 2 S. 2", "href": "{{ELI}}#art-z6_abs-z2" },
      { "label": "§6 Abs. 3 S. 2", "href": "{{ELI}}#art-z6_abs-z3" }
    ]
  },
  "ermitteln": {
    "details": "Der Verantwortliche ermittelt die Brennstoffemissionen der im Kalenderjahr in Verkehr gebrachten Brennstoffe auf Grundlage des Überwachungsplans. Bei Änderungen nach § 6 Abs. 4 Nr. 1-3 ist der Plan unverzüglich anzupassen und einzureichen.",
    "refs": [
      { "label": "§7 Abs. 1", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§6 Abs. 4", "href": "{{ELI}}#art-z6_abs-z4" }
    ]
  },
  "bericht": {
    "details": "Bericht an die zuständige Behörde über die Brennstoffemissionen bis zum 31. Juli des Folgejahres.",
    "refs": [{ "label": "§7 Abs. 1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "abgabe": {
    "details": "Abgabe von Emissionszertifikaten entsprechend der nach § 7 berichteten Gesamtmenge des Vorjahres an die zuständige Behörde bis zum 30. September.",
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8" }]
  },
  "verifizierung": {
    "details": "Eine Prüfstelle nach § 15 verifiziert die Angaben im Emissionsbericht.",
    "refs": [
      { "label": "§15", "href": "{{ELI}}#art-z15" },
      { "label": "§7 Abs. 3", "href": "{{ELI}}#art-z7_abs-z3" }
    ]
  }
}
---
swimlane-beta TD
    subgraph ZB["Zuständige Behörde"]
        pruef{"Plan entspricht<br/>den Vorgaben?"}
        aufforderung{"Aufforderung binnen<br/>2 Monaten?"}
        genehmigung["Genehmigung"]
    end

    subgraph VA["Verantwortlicher"]
        start(["Überwachungsplan<br/>einreichen"])
        maengel(["Mängel beseitigen"])
        ermitteln["Emissionen ermitteln"]
        bericht["Bericht bis 31. Juli"]
        abgabe(["Zertifikate abgeben<br/>bis 30. September"])
    end

    subgraph PS["Prüfstelle"]
        verifizierung["Verifizierung des<br/>Emissionsberichts"]
    end

    start --> pruef
    pruef -->|"Nein: Überwachungsplan"| maengel
    pruef -->|"Nein: vereinfachter Plan"| aufforderung
    aufforderung -->|Ja| maengel
    aufforderung -->|"Nein: gilt als erteilt"| genehmigung
    pruef -->|Ja| genehmigung
    genehmigung --> ermitteln
    ermitteln --> verifizierung
    verifizierung --> bericht
    bericht --> abgabe
    maengel ~~~ ermitteln

    style maengel fill:#fff3cd,stroke:#c9a227
    style abgabe fill:#d4edda,stroke:#2d8a4a
`;export{e as default};