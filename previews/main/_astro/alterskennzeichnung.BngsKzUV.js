var e=`---
summary: "Die Alterskennzeichnung von Filmen und Spielprogrammen nach §14 JuSchG: Anbieterkennzeichnung als Info- oder Lehrprogramm, Prüfung durch die oberste Landesbehörde oder eine Organisation der freiwilligen Selbstkontrolle, Beteiligung der Prüfstelle für jugendgefährdende Medien bei Inhaltsgleichheit und Mitteilung an die Strafverfolgungsbehörde."
nodes: {
  "start": {
    "details": "Auch zur Verbreitung in digitalen Diensten.",
    "refs": [{ "label": "§14 IX", "href": "{{ELI}}#art-z14_abs-z9" }]
  },
  "info": {
    "details": "Dient das Medium Informations-, Instruktions- oder Lehrzwecken und beeinträchtigt es offensichtlich nicht die Entwicklung oder Erziehung?",
    "refs": [{ "label": "§14 VII S.1", "href": "{{ELI}}#art-z14_abs-z7" }]
  },
  "infoKz": {
    "details": "Der Anbieter darf das Medium mit „Infoprogramm“ oder „Lehrprogramm“ kennzeichnen; die Absätze 1 bis 5 finden keine Anwendung. Die oberste Landesbehörde kann das Recht zur Anbieterkennzeichnung ausschließen und Kennzeichnungen des Anbieters aufheben.",
    "refs": [
      { "label": "§14 VII S.1-2", "href": "{{ELI}}#art-z14_abs-z7" },
      { "label": "§14 VII S.3", "href": "{{ELI}}#art-z14_abs-z7" }
    ]
  },
  "inhalte": {
    "details": "Hat das Medium einen Inhalt nach § 15 II Nr. 1-5 oder ist es in die Liste nach § 18 aufgenommen? Geprüft wird von der obersten Landesbehörde oder einer Organisation der freiwilligen Selbstkontrolle im Verfahren nach Absatz 6.",
    "refs": [
      { "label": "§14 III S.1", "href": "{{ELI}}#art-z14_abs-z3" },
      { "label": "§14 VI", "href": "{{ELI}}#art-z14_abs-z6" }
    ]
  },
  "keineKz": {
    "refs": [{ "label": "§14 III S.1", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "zweifel": {
    "details": "Ist im Einzelfall zweifelhaft, ob das Medium mit einem Listenmedium inhaltsgleich ist? Dann wird eine Entscheidung der Prüfstelle herbeigeführt.",
    "refs": [{ "label": "§14 IV S.4", "href": "{{ELI}}#art-z14_abs-z4" }]
  },
  "inhaltsgleich": {
    "details": "Ist das Medium ganz oder im Wesentlichen inhaltsgleich mit einem Listenmedium, oder sind die Voraussetzungen für eine Aufnahme in die Liste erfüllt? Das gilt nicht bei Freigaben nach § 11 I.",
    "refs": [
      { "label": "§14 IV S.1, S.3", "href": "{{ELI}}#art-z14_abs-z4" },
      { "label": "§14 IVa", "href": "{{ELI}}#art-z14_abs-z4a" }
    ]
  },
  "ausgeschlossen": {
    "refs": [{ "label": "§14 IV S.1", "href": "{{ELI}}#art-z14_abs-z4" }]
  },
  "alter": {
    "details": "Keine Freigabe für Altersstufen, deren Entwicklung das Medium beeinträchtigen kann. Titel, Zusätze und weitere Darstellungen werden mit berücksichtigt.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 VIII", "href": "{{ELI}}#art-z14_abs-z8" }
    ]
  },
  "kennzeichnung": {
    "details": "Kennzeichnung ohne Altersbeschränkung, ab 6, ab 12 oder ab 16 Jahren oder „Keine Jugendfreigabe“. Sie soll zusätzlich Symbole und weitere Mittel zu den wesentlichen Gründen und zur potenziellen Beeinträchtigung der persönlichen Integrität enthalten.",
    "refs": [
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§14 IIa", "href": "{{ELI}}#art-z14_abs-z2a" }
    ]
  },
  "pruefstelle": {
    "refs": [{ "label": "§14 IV S.2", "href": "{{ELI}}#art-z14_abs-z4" }]
  },
  "mitteilung": {
    "details": "Die oberste Landesbehörde teilt der zuständigen Strafverfolgungsbehörde Tatsachen mit, die auf einen Verstoß gegen § 15 I schließen lassen.",
    "refs": [{ "label": "§14 III S.2", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "abweichend": {
    "details": "Die oberste Landesbehörde kann für ihren Bereich abweichend entscheiden, wenn die Vereinbarung Kennzeichnungen der Selbstkontrolle als solche aller Länder bestimmt.",
    "refs": [{ "label": "§14 VI S.2", "href": "{{ELI}}#art-z14_abs-z6" }]
  },
  "strafverfolgung": {
    "refs": [{ "label": "§14 III S.2", "href": "{{ELI}}#art-z14_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph AN["Anbieter"]
        start(["Film oder Spielprogramm"])
        info{"Info- oder Lehrprogramm?"}
        infoKz(["Anbieterkennzeichnung als<br/>Info- oder Lehrprogramm"])
    end

    subgraph KS["Oberste Landesbehörde oder Selbstkontrolle"]
        inhalte{"Schwer jugendgefährdend<br/>oder gelistet?"}
        keineKz(["Keine Kennzeichnung"])
        zweifel{"Inhaltsgleichheit<br/>zweifelhaft?"}
        inhaltsgleich{"Inhaltsgleich oder<br/>listenfähig?"}
        ausgeschlossen(["Kennzeichnung ausgeschlossen"])
        alter["Prüfung der Altersstufe"]
        kennzeichnung(["Alterskennzeichnung"])
    end

    subgraph PS["Prüfstelle für jugendgefährdende Medien"]
        pruefstelle["Entscheidung über<br/>Inhaltsgleichheit"]
    end

    subgraph OLB["Oberste Landesbehörde"]
        mitteilung["Mitteilung an<br/>Strafverfolgungsbehörde"]
        abweichend(["Abweichende Entscheidung<br/>möglich"])
    end

    subgraph SV["Zuständige Strafverfolgungsbehörde"]
        strafverfolgung(["Erhält Mitteilung"])
    end

    start --> info
    info -->|Ja| infoKz
    info -->|Nein| inhalte
    inhalte -->|Ja| keineKz
    inhalte -->|Nein| zweifel
    keineKz -.->|"Verdacht auf Verstoß"| mitteilung
    mitteilung --> strafverfolgung
    zweifel -->|Ja| pruefstelle
    zweifel -->|Nein| inhaltsgleich
    pruefstelle --> inhaltsgleich
    inhaltsgleich -->|Ja| ausgeschlossen
    inhaltsgleich -->|Nein| alter
    alter --> kennzeichnung
    kennzeichnung -.-> abweichend
    keineKz ~~~ zweifel
    ausgeschlossen ~~~ alter

    style keineKz fill:#f8d7da,stroke:#c0392b
    style ausgeschlossen fill:#f8d7da,stroke:#c0392b
    style kennzeichnung fill:#d4edda,stroke:#2d8a4a
    style infoKz fill:#d4edda,stroke:#2d8a4a
    style abweichend fill:#fff3cd,stroke:#c9a227
    style strafverfolgung fill:#fff3cd,stroke:#c9a227
`;export{e as default};