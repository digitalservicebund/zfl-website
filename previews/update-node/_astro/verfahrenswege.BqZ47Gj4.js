var e=`---
summary: "Die beiden möglichen Verfahrenswege zur Durchführung des Einbürgerungstests nach §§ 2 und 3 EinbTestV: Nutzung der vom Bundesamt benannten Prüfstellen gegen Kostenpauschale oder eigenständige Organisation durch das Land."
nodes: {
  "organisation": {
    "details": "Organisiert das Land die gesamte technische Durchführung in seinem Zuständigkeitsbereich selbst, mittels seiner Behörden oder von ihm beauftragter Stellen? Andernfalls nutzt es die Prüfstellen des Bundesamtes.",
    "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }]
  },
  "landselbst": {
    "details": "Das Land erhält die zugelassenen Fragebögen und sorgt für den ordnungsgemäßen Prüfungsablauf entsprechend § 2 III (individueller Fragebogen, Identitätsprüfung), für die Testauswertung und für die Ausstellung einer Bescheinigung nach einheitlichem Vordruck.",
    "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }]
  },
  "pruefstellen": {
    "details": "Das Bundesamt benennt den Ländern nach Maßgabe von Verwaltungsvereinbarungen Prüfstellen aus dem Kreis seiner Träger, die für den Test zum Orientierungskurs zugelassen sind und bundesweit vorgehalten werden. Es stellt pro Prüfungsteilnehmer eine Kostenpauschale von 25 Euro in Rechnung.",
    "refs": [
      { "label": "§2 I S.1", "href": "{{ELI}}#art-z2_abs-z1" },
      { "label": "§2 I S.2", "href": "{{ELI}}#art-z2_abs-z1" }
    ]
  },
  "benennung": {
    "details": "Die Einbürgerungsbehörde benennt der Person, die den Test ablegen möchte, eine Prüfstelle.",
    "refs": [{ "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "termin": {
    "details": "Die Person vereinbart mit der benannten Prüfstelle einen Prüfungstermin unter Angabe der in § 4 S.1 genannten Daten.",
    "refs": [
      { "label": "§4 S.1", "href": "{{ELI}}#art-z4" },
      { "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }
    ]
  },
  "fragebogen": {
    "details": "Die Prüfstelle erhält je Prüfungsteilnehmer einen zugelassenen Fragebogen, der nicht mit denen anderer Teilnehmer desselben Termins identisch ist.",
    "refs": [{ "label": "§2 III S.1", "href": "{{ELI}}#art-z2_abs-z3" }]
  },
  "identitaet": {
    "details": "Die Prüfstelle prüft die Identität des Prüfungsteilnehmers anhand eines amtlichen Identitätspapiers.",
    "refs": [{ "label": "§2 III S.2", "href": "{{ELI}}#art-z2_abs-z3" }]
  },
  "kurs": {
    "details": "Ein Kursanbieter, der nicht selbst vom Bundesamt zugelassene Prüfstelle ist, kann für seine Teilnehmer einen kursbezogenen Prüfungstermin mit einer Prüfstelle vereinbaren.",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph LA["Land"]
        ausgang(["Einbürgerungstest im Land"])
        organisation{"Eigene Organisation<br/>durch das Land?"}
        landselbst(["Durchführung durch das Land"])
    end

    subgraph BA["Bundesamt für Migration und Flüchtlinge"]
        pruefstellen["Benennung von Prüfstellen"]
    end

    subgraph EB["Zuständige Einbürgerungsbehörde"]
        benennung["Benennung einer Prüfstelle"]
    end

    subgraph TN["Prüfungsteilnehmer/in"]
        termin["Terminvereinbarung"]
    end

    subgraph PS["Prüfstelle"]
        fragebogen["Individueller Fragebogen"]
        identitaet(["Identitätsprüfung"])
    end

    subgraph KA["Anbieter eines Einbürgerungskurses"]
        kurs(["Kursbezogener Prüfungstermin"])
    end

    ausgang --> organisation
    organisation -->|Ja| landselbst
    organisation -->|"Nein: Prüfstellen nutzen"| pruefstellen
    pruefstellen --> benennung
    benennung --> termin
    termin --> fragebogen
    kurs -.->|optional| fragebogen
    fragebogen --> identitaet
    benennung ~~~ kurs

    style landselbst fill:#d4edda,stroke:#2d8a4a
    style identitaet fill:#d4edda,stroke:#2d8a4a
`;export{e as default};