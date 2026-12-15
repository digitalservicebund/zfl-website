var e=`---
summary: "Das Verfahren einer Zuwendung des Bundes nach der BHO von der Prüfung des erheblichen Bundesinteresses über den Zuwendungsbescheid bis zur Prüfung des Verwendungsnachweises, einschließlich der Festbetragsförderung für Kommunen und der Prüfung durch den Bundesrechnungshof."
nodes: {
  "brh": {
    "details": "Der Bundesrechnungshof kann beim Zuwendungsempfänger prüfen, auch dessen sonstige Haushalts- und Wirtschaftsführung.",
    "refs": [
      { "label": "§91 I Nr. 3", "href": "{{ELI}}#art-z91_abs-z1" },
      { "label": "§91 II", "href": "{{ELI}}#art-z91_abs-z2" }
    ]
  },
  "antrag": {
    "details": "Antrag auf eine Zuwendung für ein Vorhaben einer Stelle außerhalb der Bundesverwaltung (VV-BHO zu § 44)."
  },
  "vorhaben": {
    "details": "Der Zuwendungsempfänger führt das Vorhaben durch und ruft die Mittel nach Bedarf ab (VV-BHO zu § 44)."
  },
  "vn": {
    "details": "Der Zuwendungsempfänger legt den Verwendungsnachweis vor, mit Sachbericht und zahlenmäßigem Nachweis (VV-BHO zu § 44)."
  },
  "interesse": {
    "details": "Hat der Bund an der Erfüllung des Zwecks ein erhebliches Interesse, das ohne die Zuwendung nicht oder nicht im notwendigen Umfang befriedigt werden kann?",
    "refs": [
      { "label": "§44 I S.1", "href": "{{ELI}}#art-z44_abs-z1" },
      { "label": "§23 S.1", "href": "{{ELI}}#art-z23_abs-z" }
    ]
  },
  "bescheid": {
    "details": "Der Bescheid bestimmt, wie die zweckentsprechende Verwendung nachzuweisen ist, und legt ein Prüfungsrecht fest. Zuwendungen an Kommunen bis 6 Mio. Euro werden grundsätzlich als Festbetrag mit vereinfachtem Verwendungsnachweis gewährt.",
    "refs": [
      { "label": "§44 I S.2-3", "href": "{{ELI}}#art-z44_abs-z1" },
      { "label": "§44 II S.1-2", "href": "{{ELI}}#art-z44_abs-z2" }
    ]
  },
  "pruefung": {
    "details": "Wurde die Zuwendung zweckentsprechend verwendet? Die Bewilligungsbehörde prüft den Verwendungsnachweis (VV-BHO zu § 44)."
  },
  "widerruf": {
    "details": "Widerruf des Bescheids und Erstattung nach §§ 49, 49a VwVfG."
  }
}
---
swimlane-beta TD
    subgraph BRH["Bundesrechnungshof"]
        brh(["Prüfung beim<br/>Zuwendungsempfänger"])
    end

    subgraph ZE["Zuwendungsempfänger"]
        antrag(["Antrag auf Zuwendung"])
        abgelehnt(["Keine Zuwendung"])
        vorhaben["Durchführung des Vorhabens"]
        vn["Verwendungsnachweis"]
    end

    subgraph ZG["Zuwendungsgeber (Bewilligungsbehörde)"]
        eingang["Antrag geht ein"]
        interesse{"Erhebliches Bundesinteresse?"}
        bescheid["Zuwendungsbescheid"]
        pruefung{"Zweckentsprechend<br/>verwendet?"}
        abschluss(["Verfahren abgeschlossen"])
        widerruf(["Widerruf und Erstattung"])
    end

    antrag --> eingang
    eingang --> interesse
    interesse -->|Nein| abgelehnt
    interesse -->|Ja| bescheid
    bescheid --> vorhaben
    vorhaben --> vn
    vn --> pruefung
    vn -.-> brh
    pruefung -->|Ja| abschluss
    pruefung -->|Nein| widerruf

    style abgelehnt fill:#f8d7da,stroke:#c0392b
    style abschluss fill:#d4edda,stroke:#2d8a4a
    style widerruf fill:#f8d7da,stroke:#c0392b
`;export{e as default};