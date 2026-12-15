var e=`---
summary: "Das Verfahren der Unstimmigkeitsmeldung an das Transparenzregister nach §23a GwG: Meldung durch Verpflichtete oder Behörden, Prüfung durch die registerführende Stelle unter Mitwirkung der betroffenen Vereinigung oder Rechtsgestaltung und gegebenenfalls Übergabe an das Bundesverwaltungsamt."
nodes: {
  "start": {
    "details": "Eintragungen nach § 20 I oder § 21 I und II fehlen, Angaben nach § 19 I weichen ab oder es wurden abweichende wirtschaftlich Berechtigte ermittelt (Ermittlung nach § 3).",
    "refs": [{ "label": "§23a I", "href": "{{ELI}}#art-z23a_abs-z1" }]
  },
  "ausnahme": {
    "details": "Gilt eine Ausnahme von der Meldepflicht? Für Verpflichtete gilt § 43 II entsprechend (Rechtsberatung oder Prozessvertretung); Aufsichtsbehörden, Behörden nach § 25 VI und § 56 V S.2 sowie die FIU sind ausgenommen, wenn die Meldung ihre Aufgabenwahrnehmung beeinträchtigen würde.",
    "refs": [{ "label": "§23a I S.2-3", "href": "{{ELI}}#art-z23a_abs-z1" }]
  },
  "meldung": {
    "details": "Unverzügliche Meldung über die Vorkehrung auf der Internetseite des Transparenzregisters.",
    "refs": [
      { "label": "§23a I S.1", "href": "{{ELI}}#art-z23a_abs-z1" },
      { "label": "§23a II", "href": "{{ELI}}#art-z23a_abs-z2" }
    ]
  },
  "erhalt": {
    "details": "Erhält die ermittelten Angaben und Übersichten. Sie dürfen nur zur Erfüllung der eigenen Sorgfaltspflichten verwendet und nicht weitergegeben werden.",
    "refs": [{ "label": "§23a V S.3", "href": "{{ELI}}#art-z23a_abs-z5" }]
  },
  "vermerk": {
    "details": "Vermerk auf dem Registerauszug, dass die Angaben der Prüfung unterliegen.",
    "refs": [{ "label": "§23a VI S.1", "href": "{{ELI}}#art-z23a_abs-z6" }]
  },
  "pruefung": {
    "details": "Unverzügliche Prüfung; die registerführende Stelle kann vom Erstatter oder von der Vereinigung bzw. Rechtsgestaltung die erforderlichen Informationen und Unterlagen verlangen. Soweit im Einzelfall erforderlich, erstellt sie Übersichten über die Eigentums- und Kontrollstruktur, die nicht Teil der Eintragung sind.",
    "refs": [
      { "label": "§23a III", "href": "{{ELI}}#art-z23a_abs-z3" },
      { "label": "§23a IIIa", "href": "{{ELI}}#art-z23a_abs-z3a" }
    ]
  },
  "ausgeraeumt": {
    "details": "Ist die Unstimmigkeit aufgrund der Erkenntnisse oder einer neuen oder berichtigenden Mitteilung ausgeräumt?",
    "refs": [{ "label": "§23a V S.4", "href": "{{ELI}}#art-z23a_abs-z5" }]
  },
  "abschluss": {
    "details": "Das Verfahren wird mit einem Vermerk auf dem Registerauszug abgeschlossen. Die ermittelten Angaben nach § 19 I und die Übersichten werden dem Erstatter unverzüglich übermittelt.",
    "refs": [
      { "label": "§23a VI S.2", "href": "{{ELI}}#art-z23a_abs-z6" },
      { "label": "§23a V S.1-2", "href": "{{ELI}}#art-z23a_abs-z5" }
    ]
  },
  "auskunft": {
    "details": "Informationen und Unterlagen auf Verlangen der registerführenden Stelle; gegebenenfalls neue oder berichtigende Mitteilung.",
    "refs": [
      { "label": "§23a III S.2", "href": "{{ELI}}#art-z23a_abs-z3" },
      { "label": "§23a V S.4", "href": "{{ELI}}#art-z23a_abs-z5" }
    ]
  },
  "uebergabe": {
    "details": "Sind die Angaben nicht zutreffend oder ist die Prüfung wegen unklarer Sachlage nicht abschließbar, erhält das Bundesverwaltungsamt die Meldung mit allen erforderlichen Unterlagen zur Verfolgung von Ordnungswidrigkeiten nach § 56 I S.1 Nr. 54-66.",
    "refs": [
      { "label": "§23a IV", "href": "{{ELI}}#art-z23a_abs-z4" },
      { "label": "§56 V S.2", "href": "{{ELI}}#art-z56_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph ER["Erstatter der Meldung (Verpflichtete, Behörden)"]
        start(["Unstimmigkeit festgestellt"])
        ausnahme{"Ausnahme von der<br/>Meldepflicht?"}
        keineMeldung(["Keine Meldepflicht"])
        meldung["Meldung an das<br/>Transparenzregister"]
        erhalt(["Erhält Angaben und Übersichten"])
    end

    subgraph RS["Registerführende Stelle"]
        vermerk["Prüfvermerk im Registerauszug"]
        pruefung["Prüfung"]
        ausgeraeumt{"Unstimmigkeit ausgeräumt?"}
        abschluss["Abschluss und Übermittlung"]
    end

    subgraph VR["Vereinigung (§20) / Rechtsgestaltung (§21)"]
        auskunft["Informationen und Unterlagen"]
    end

    subgraph BVA["Bundesverwaltungsamt"]
        uebergabe["Verfolgung von<br/>Ordnungswidrigkeiten"]
    end

    start --> ausnahme
    ausnahme -->|"Ja"| keineMeldung
    ausnahme -->|"Nein"| meldung
    meldung --> vermerk
    vermerk --> pruefung
    pruefung -.->|"Verlangen"| auskunft
    auskunft -.-> ausgeraeumt
    pruefung --> ausgeraeumt
    ausgeraeumt -->|"Ja"| abschluss
    ausgeraeumt -->|"Nein"| uebergabe
    uebergabe -->|"Unstimmigkeit ausgeräumt"| abschluss
    abschluss --> erhalt
    keineMeldung ~~~ meldung

    style keineMeldung fill:#d4edda,stroke:#2d8a4a
    style erhalt fill:#d4edda,stroke:#2d8a4a
    style uebergabe fill:#fff3cd,stroke:#c9a227
`;export{e as default};