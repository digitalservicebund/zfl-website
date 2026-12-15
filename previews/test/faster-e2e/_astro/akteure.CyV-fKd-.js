var e=`---
summary: "Die Akteure des nationalen Brennstoffemissionshandels mit dem Umweltbundesamt als zuständiger Behörde im Zentrum: Pflichten der Verantwortlichen, Verifizierung durch Prüfstellen, Datenübermittlung anderer Behörden sowie Evaluierung durch Bundesregierung und Bundestag."
nodes: {
  "UBA": {
    "details": [
      { "text": "zuständige Behörde", "refs": [{ "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }] },
      { "text": "überwacht die Durchführung des Gesetzes", "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }] },
      { "text": "veräußert die Emissionszertifikate", "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }] },
      { "text": "führt das nationale Emissionshandelsregister", "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }] }
    ]
  },
  "BReg": {
    "details": [
      { "text": "evaluiert das Gesetz und legt dem Bundestag einen Erfahrungsbericht vor", "refs": [{ "label": "§23 I", "href": "{{ELI}}#art-z23_abs-z1" }] },
      { "text": "regelt Ermittlung und Berichterstattung per Rechtsverordnung", "refs": [{ "label": "§7 IV", "href": "{{ELI}}#art-z7_abs-z4" }] },
      { "text": "kann weiteren Stellen die Prüfberechtigung erteilen", "refs": [{ "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }] }
    ]
  },
  "BMWK": {
    "details": [
      { "text": "erhält vom Umweltbundesamt Daten zur Rechts- und Fachaufsicht", "refs": [{ "label": "§14 V", "href": "{{ELI}}#art-z14_abs-z5" }] },
      { "text": "beteiligt die betroffenen Bundesministerien am Erfahrungsbericht; das Umweltbundesamt unterstützt", "refs": [{ "label": "§23 II", "href": "{{ELI}}#art-z23_abs-z2" }] }
    ]
  },
  "BT": {
    "details": [
      { "text": "erhält den Erfahrungsbericht", "refs": [{ "label": "§23 I", "href": "{{ELI}}#art-z23_abs-z1" }] },
      { "text": "stimmt Rechtsverordnungen der Bundesregierung zur Kompensation zu", "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }, { "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }] }
    ]
  },
  "Andere": {
    "details": [
      { "text": "übermitteln dem Umweltbundesamt auf Ersuchen Daten aus Energiesteuer-, §37c-BImSchG- und Herkunftsnachweisverfahren", "refs": [{ "label": "§14 IV", "href": "{{ELI}}#art-z14_abs-z4" }] }
    ]
  },
  "VA": {
    "details": [
      { "text": "Überwachungsplan einreichen; Genehmigung durch das Umweltbundesamt", "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }] },
      { "text": "Brennstoffemissionen ermitteln und berichten", "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }] },
      { "text": "Emissionszertifikate abgeben", "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8" }] },
      { "text": "Überwachung durch das Umweltbundesamt: Zutritt, Prüfungen und Auskünfte gestatten", "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }, { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }] },
      { "text": "Sanktionen bei Verstößen: Kontosperrung, Zahlungspflicht", "refs": [{ "label": "§20", "href": "{{ELI}}#art-z20" }, { "label": "§21 I", "href": "{{ELI}}#art-z21_abs-z1" }] }
    ]
  },
  "PS": {
    "details": [
      { "text": "akkreditierte Prüfstellen, Umweltgutachter, weitere nach Rechtsverordnung; nehmen Aufgaben nur im öffentlichen Interesse wahr", "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }] },
      { "text": "verifizieren den Emissionsbericht der Verantwortlichen", "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }] },
      { "text": "das Umweltbundesamt kann Formularvorlagen vorschreiben", "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }] }
    ]
  },
  "UN": {
    "details": [
      { "text": "Kompensation durch die zuständige Behörde bei unzumutbarer Härte auf Antrag", "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }] }
    ]
  }
}
---
flowchart TD
    UBA["<b>Umweltbundesamt</b><br/>zuständige Behörde"]

    subgraph Bund["Bundesregierung und Bundestag"]
        BReg["<b>Bundesregierung</b>"]
        BMWK["<b>Bundesministerium für<br/>Wirtschaft und Klimaschutz</b><br/>Rechts- und Fachaufsicht"]
        BT["<b>Bundestag</b>"]
    end

    subgraph Weitere["Weitere Behörden"]
        Andere["<b>Andere Behörden</b><br/>Datenübermittlung"]
    end

    subgraph Beteiligte["Verantwortliche, Prüfstellen und Unternehmen"]
        VA["<b>Verantwortliche</b><br/>Bericht und Zertifikatsabgabe"]
        PS["<b>Prüfstellen</b><br/>Verifizierung"]
        UN["<b>Betroffene Unternehmen</b><br/>Kompensation bei Härte"]
    end

    VA -->|"Plan, Bericht, Abgabe"| UBA
    UBA -->|"Genehmigung, Aufsicht"| VA
    PS -->|verifizieren| VA
    UBA -->|Formularvorlagen| PS
    UBA -->|Kompensation| UN
    Andere -->|Daten| UBA
    UBA -->|"Daten, Unterstützung"| BMWK
    BReg -->|Erfahrungsbericht| BT
    BT -->|Zustimmung| BReg
    BReg -->|Prüfberechtigung| PS

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class UBA zentral
    class Andere behoerde
    class VA,PS,UN privat
    class BReg,BMWK,BT parlament
`;export{e as default};