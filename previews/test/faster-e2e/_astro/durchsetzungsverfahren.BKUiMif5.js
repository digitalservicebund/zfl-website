var e=`---
summary: "Das Durchsetzungsverfahren nach §27 DDG zwischen Koordinierungsstelle bzw. zuständiger Behörde und Anbieter von Vermittlungsdiensten: Aufforderung zu Stellungnahme und Abhilfe, Anordnung der erforderlichen Maßnahmen und Durchsetzung per Zwangsgeld."
nodes: {
  "start": {
    "details": "Die Behörde stellt fest, dass ein Anbieter von Vermittlungsdiensten Verpflichtungen nach der VO (EU) 2022/2065 oder nach §25 I nicht erfüllt.",
    "refs": [
      { "label": "§25 I", "href": "{{ELI}}#art-z25_abs-z1" },
      { "label": "§27 II S.1", "href": "{{ELI}}#art-z27_abs-z2" }
    ]
  },
  "aufforderung": {
    "details": "Aufforderung an den Anbieter zu Stellungnahme und Abhilfe. Das Abhilfeverlangen ist nur gleichzeitig mit der Anordnung nach Abs. 3 anfechtbar.",
    "refs": [
      { "label": "§27 II S.1", "href": "{{ELI}}#art-z27_abs-z2" },
      { "label": "§27 II S.2", "href": "{{ELI}}#art-z27_abs-z2" }
    ]
  },
  "reaktion": {
    "details": "Der Anbieter wird aufgefordert, innerhalb angemessener Frist 1. zur Nichterfüllung Stellung zu nehmen und 2. der Nichterfüllung abzuhelfen (oder unverzüglich).",
    "refs": [{ "label": "§27 II S.1 Nr.1, 2", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "abhilfe": {
    "details": "Ist der Anbieter dem Abhilfeverlangen (Nr. 2) innerhalb der gesetzten Frist nachgekommen?",
    "refs": [{ "label": "§27 III S.1", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "keineAnordnung": {
    "details": "Keine Anordnung nach §27 III.",
    "refs": [{ "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "anordnung": {
    "details": "Die Behörde kann die erforderlichen Maßnahmen zur Sicherstellung der Einhaltung anordnen und setzt eine angemessene Frist.",
    "refs": [{ "label": "§27 III", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "umsetzung": {
    "details": "Der Anbieter erhält eine angemessene Frist, um den Maßnahmen entsprechen zu können.",
    "refs": [{ "label": "§27 III S.2", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "entsprochen": {
    "details": "Hat der Anbieter den Maßnahmen innerhalb der Frist entsprochen?",
    "refs": [{ "label": "§27 III S.2", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "zwangsgeld": {
    "details": "Zur Durchsetzung der Anordnung Zwangsgeld nach dem Verwaltungsvollstreckungsgesetz bis zu 5% des durchschnittlichen weltweiten Tagesumsatzes oder der durchschnittlichen weltweiten Tageseinnahmen im vorangegangenen Geschäftsjahr, berechnet ab dem in der Androhung genannten Datum.",
    "refs": [{ "label": "§27 IV", "href": "{{ELI}}#art-z27_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph BH["Koordinierungsstelle für digitale Dienste / zuständige Behörde"]
        start(["Pflichtverstoß festgestellt"])
        aufforderung["Aufforderung zu Stellungnahme<br/>und Abhilfe"]
        abhilfe{"Abhilfe binnen Frist?"}
        anordnung["Anordnung der<br/>erforderlichen Maßnahmen"]
        entsprochen{"Maßnahmen binnen<br/>Frist entsprochen?"}
        erledigt(["Maßnahmen entsprochen"])
        zwangsgeld(["Zwangsgeld"])
    end

    subgraph AN["Anbieter von Vermittlungsdiensten"]
        reaktion["Stellungnahme und Abhilfe"]
        keineAnordnung(["Keine Anordnung"])
        umsetzung["Maßnahmen umsetzen"]
    end

    start --> aufforderung
    aufforderung --> reaktion
    reaktion --> abhilfe
    abhilfe -->|Ja| keineAnordnung
    abhilfe -->|Nein| anordnung
    anordnung --> umsetzung
    umsetzung --> entsprochen
    entsprochen -->|Ja| erledigt
    entsprochen -->|Nein| zwangsgeld

    style keineAnordnung fill:#d4edda,stroke:#2d8a4a
    style erledigt fill:#d4edda,stroke:#2d8a4a
    style zwangsgeld fill:#f8d7da,stroke:#c0392b
`;export{e as default};