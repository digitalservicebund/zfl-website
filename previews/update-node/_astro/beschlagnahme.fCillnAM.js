var e=`---
summary: "Die Beschlagnahme von Beweismitteln nach §26 DDG mit Koordinierungsstelle bzw. zuständiger Behörde, Betroffenen und Amtsgericht: Bekanntgabe, Pflicht zur Beantragung der gerichtlichen Bestätigung binnen drei Tagen und das jederzeitige Antragsrecht der Betroffenen."
nodes: {
  "start": {
    "details": "Beschlagnahme von Gegenständen, die als Beweismittel für die Ermittlung von Bedeutung sein können.",
    "refs": [{ "label": "§26 I S.1", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "bekanntgabe": {
    "details": "Die Beschlagnahme ist den Betroffenen unverzüglich bekanntzugeben. Sie sind über ihr Recht zu belehren, eine gerichtliche Entscheidung zu beantragen.",
    "refs": [
      { "label": "§26 I S.2", "href": "{{ELI}}#art-z26_abs-z1" },
      { "label": "§26 II S.2", "href": "{{ELI}}#art-z26_abs-z2" }
    ]
  },
  "anwesend": {
    "details": "War bei der Beschlagnahme weder die betroffene Person noch ein erwachsener Angehöriger anwesend (Nr.1), oder hat die betroffene Person bzw. bei ihrer Abwesenheit ein erwachsener Angehöriger ausdrücklich widersprochen (Nr.2)?",
    "refs": [{ "label": "§26 I S.3", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "keinBestaetigungsantrag": {
    "details": "Ein Antrag auf gerichtliche Bestätigung ist nicht erforderlich.",
    "refs": [{ "label": "§26 I S.3", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "bestaetigungsantrag": {
    "details": "Die gerichtliche Bestätigung ist innerhalb von drei Tagen zu beantragen.",
    "refs": [{ "label": "§26 I S.3", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "antrag": {
    "details": "Die betroffene Person kann jederzeit eine gerichtliche Entscheidung beantragen.",
    "refs": [{ "label": "§26 II S.1", "href": "{{ELI}}#art-z26_abs-z2" }]
  },
  "bestaetigung": {
    "details": "Zuständig ist das Amtsgericht, in dessen Bezirk die Beschlagnahme stattgefunden hat.",
    "refs": [{ "label": "§26 I S.3", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "entscheidung": {
    "details": "Über den Antrag entscheidet das nach Abs. 1 S.3 zuständige Gericht.",
    "refs": [{ "label": "§26 II S.3", "href": "{{ELI}}#art-z26_abs-z2" }]
  },
  "beschwerde": {
    "details": "Gegen die gerichtliche Entscheidung ist die Beschwerde zulässig; §§306-310 und §311a StPO gelten entsprechend.",
    "refs": [{ "label": "§26 II S.4, 5", "href": "{{ELI}}#art-z26_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph BH["Koordinierungsstelle für digitale Dienste / zuständige Behörde"]
        start(["Beschlagnahme von Beweismitteln"])
        bekanntgabe["Bekanntgabe und Belehrung"]
        anwesend{"Niemand anwesend<br/>oder Widerspruch?"}
        keinBestaetigungsantrag(["Kein Bestätigungsantrag<br/>erforderlich"])
        bestaetigungsantrag["Bestätigung binnen<br/>3 Tagen beantragen"]
    end

    subgraph BT["Betroffene/r"]
        antrag["Antrag auf gerichtliche<br/>Entscheidung"]
    end

    subgraph AG["Amtsgericht"]
        bestaetigung(["Gerichtliche Bestätigung"])
        entscheidung["Entscheidung über<br/>den Antrag"]
        beschwerde(["Beschwerde zulässig"])
    end

    start --> bekanntgabe
    bekanntgabe --> anwesend
    bekanntgabe -.->|"jederzeit"| antrag
    anwesend -->|Nein| keinBestaetigungsantrag
    anwesend -->|Ja| bestaetigungsantrag
    bestaetigungsantrag --> bestaetigung
    antrag -.->|Antrag| entscheidung
    entscheidung --> beschwerde
    keinBestaetigungsantrag ~~~ bestaetigungsantrag

    style keinBestaetigungsantrag fill:#d4edda,stroke:#2d8a4a
    style bestaetigung fill:#fff3cd,stroke:#c9a227
    style beschwerde fill:#fff3cd,stroke:#c9a227
`;export{e as default};