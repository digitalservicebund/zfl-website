var e=`---
summary: "Die risikobasierte Kontrolle durch das Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA) nach §§14 ff. LkSG: Tätigwerden auf Antrag oder von Amts wegen, Ermittlungsbefugnisse und Mitwirkungspflichten des Unternehmens, Anordnungen sowie Zwangsgeld, Bußgeld und Ausschluss von öffentlichen Aufträgen."
nodes: {
  "ausschluss": {
    "details": "Ausschluss von Vergabeverfahren bis zur Selbstreinigung, höchstens für 3 Jahre, nach Anhörung. Im Regelfall nach einer rechtskräftigen Geldbuße ab 175.000 €.",
    "refs": [
      { "label": "§22 I", "href": "{{ELI}}#art-z22_abs-z1" },
      { "label": "§22 II", "href": "{{ELI}}#art-z22_abs-z2" },
      { "label": "§22 III", "href": "{{ELI}}#art-z22_abs-z3" }
    ]
  },
  "antrag": {
    "details": "Die antragstellende Person macht substantiiert geltend, wegen der Nichterfüllung von Pflichten aus §§ 3-9 in einer geschützten Rechtsposition verletzt zu sein oder dass dies unmittelbar bevorsteht.",
    "refs": [{ "label": "§14 I Nr.2", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "taetig": {
    "details": "Das BAFA wird auf Antrag oder von Amts wegen nach pflichtgemäßem Ermessen tätig, risikobasiert.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§19 II", "href": "{{ELI}}#art-z19_abs-z2" }
    ]
  },
  "ermittlung": {
    "details": "Das BAFA lädt Personen, verlangt Auskünfte und Unterlagen, betritt Geschäftsräume und prüft Unterlagen.",
    "refs": [
      { "label": "§15 S.2 Nr.1", "href": "{{ELI}}#art-z15" },
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§16", "href": "{{ELI}}#art-z16" }
    ]
  },
  "verstoss": {
    "details": "Liegt ein Verstoß gegen Pflichten nach §§ 3-10 I vor?",
    "refs": [{ "label": "§15 S.1", "href": "{{ELI}}#art-z15" }]
  },
  "anordnung": {
    "details": "Das BAFA ordnet einen Plan zur Behebung der Missstände binnen 3 Monaten oder konkrete Handlungen an. Daneben Bußgeld für den Verstoß, bis 800.000 € bzw. 2 % des Umsatzes.",
    "refs": [
      { "label": "§15 S.2 Nr.2", "href": "{{ELI}}#art-z15" },
      { "label": "§15 S.2 Nr.3", "href": "{{ELI}}#art-z15" },
      { "label": "§24 II", "href": "{{ELI}}#art-z24_abs-z2" },
      { "label": "§24 III", "href": "{{ELI}}#art-z24_abs-z3" }
    ]
  },
  "zwang": {
    "details": "Zwangsgeld bis 50.000 €; Geldbuße bei Verstoß gegen die Anordnung eines Plans.",
    "refs": [
      { "label": "§23", "href": "{{ELI}}#art-z23" },
      { "label": "§24 I Nr.13", "href": "{{ELI}}#art-z24_abs-z1" }
    ]
  },
  "mitwirkung": {
    "details": "Das Unternehmen erteilt Auskünfte, auch zu Zulieferern, gibt Unterlagen heraus, duldet Maßnahmen und wirkt mit. Bei Gefahr der Selbstbelastung besteht ein Auskunftsverweigerungsrecht.",
    "refs": [
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§18", "href": "{{ELI}}#art-z18" },
      { "label": "§17 III", "href": "{{ELI}}#art-z17_abs-z3" }
    ]
  },
  "umsetzung": {
    "refs": [{ "label": "§15 S.2 Nr.2, 3", "href": "{{ELI}}#art-z15" }]
  }
}
---
swimlane-beta TD
    subgraph OA["Öffentliche Auftraggeber"]
        ausschluss(["Ausschluss von<br/>Vergabeverfahren"])
    end

    subgraph AS["Antragstellende Person"]
        antrag(["Antrag"])
    end

    subgraph BAFA["Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA)"]
        taetig["Tätigwerden"]
        ermittlung["Ermittlungen"]
        verstoss{"Pflichtverstoß?"}
        anordnung["Anordnung"]
        zwang["Zwangsgeld und Geldbuße"]
    end

    subgraph U["Unternehmen"]
        mitwirkung["Auskunft und Mitwirkung"]
        keinVerstoss(["Verfahren ohne<br/>Anordnung beendet"])
        umsetzung["Plan vorlegen oder<br/>Handlungen umsetzen"]
        befolgt{"Anordnung befolgt?"}
        behoben(["Missstände behoben"])
    end

    antrag --> taetig
    taetig --> ermittlung
    ermittlung -.-> mitwirkung
    mitwirkung --> verstoss
    verstoss -->|Nein| keinVerstoss
    verstoss -->|Ja| anordnung
    anordnung --> umsetzung
    umsetzung --> befolgt
    befolgt -->|Ja| behoben
    befolgt -->|Nein| zwang
    zwang -->|"Geldbuße ab 175.000 €"| ausschluss

    style keinVerstoss fill:#d4edda,stroke:#2d8a4a
    style behoben fill:#d4edda,stroke:#2d8a4a
    style zwang fill:#f8d7da,stroke:#c0392b
    style ausschluss fill:#f8d7da,stroke:#c0392b
`;export{e as default};