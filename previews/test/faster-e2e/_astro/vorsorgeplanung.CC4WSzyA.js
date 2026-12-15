var e=`---
summary: "Der Dreijahreszyklus der Präventions-, Vorsorge- und Reaktionsplanung: nationale Pläne im Einklang mit dem Unionsplan, Berichte der Mitgliedstaaten, Bewertung und Empfehlungen des ECDC, Maßnahmenpläne sowie Berichte der Kommission an den Gesundheitssicherheitsausschuss und an Parlament und Rat."
nodes: {
  "plan": {
    "details": "Nationale Pläne im Benehmen mit dem Gesundheitssicherheitsausschuss und in Abstimmung mit der Kommission, für Kohärenz mit dem Unionsplan. Wesentliche Änderungen sind unverzüglich zu melden.",
    "refs": [
      { "label": "Art. 6 Abs. 1", "href": "{{ELI}}#006.001" },
      { "label": "Art. 6 Abs. 3", "href": "{{ELI}}#006.003" }
    ]
  },
  "bericht": {
    "details": "Bericht an Kommission und Agenturen bis 27.12.2023, danach alle drei Jahre, auf Grundlage gemeinsamer Indikatoren und Formatvorlagen.",
    "refs": [
      { "label": "Art. 7 Abs. 1", "href": "{{ELI}}#007.001" },
      { "label": "Art. 7 Abs. 3", "href": "{{ELI}}#007.003" }
    ]
  },
  "massnahmen": {
    "details": "Gegebenenfalls Maßnahmenplan an Kommission und ECDC binnen neun Monaten nach Eingang der Schlussfolgerungen. Wird einer Empfehlung nicht gefolgt, sind die Gründe anzugeben.",
    "refs": [{ "label": "Art. 8 Abs. 3", "href": "{{ELI}}#008.003" }]
  },
  "bewertung": {
    "details": "Bewertung der Umsetzung der nationalen Pläne alle drei Jahre anhand vereinbarter Indikatoren.",
    "refs": [{ "label": "Art. 8 Abs. 1", "href": "{{ELI}}#008.001" }]
  },
  "empf": {
    "details": "Gegebenenfalls Empfehlungen an die Mitgliedstaaten.",
    "refs": [{ "label": "Art. 8 Abs. 2", "href": "{{ELI}}#008.002" }]
  },
  "unionsplan": {
    "details": "Erstellt mit den Mitgliedstaaten und den Agenturen.",
    "refs": [{ "label": "Art. 5 Abs. 1", "href": "{{ELI}}#005.001" }]
  },
  "hscbericht": {
    "details": "Bericht alle drei Jahre, erstellt mit dem ECDC: Länderprofile, ggf. allgemeine Empfehlungen. Der Ausschuss berät über Fortschritte und Defizite.",
    "refs": [{ "label": "Art. 7 Abs. 2", "href": "{{ELI}}#007.002" }]
  },
  "eprat": {
    "details": "Bericht an das Europäische Parlament und den Rat bis 27.12.2023, danach alle drei Jahre; ggf. allgemeine Empfehlungen.",
    "refs": [
      { "label": "Art. 9 Abs. 1", "href": "{{ELI}}#009.001" },
      { "label": "Art. 9 Abs. 3", "href": "{{ELI}}#009.003" }
    ]
  }
}
---
swimlane-beta TD
    subgraph MS["Mitgliedstaaten"]
        plan["Nationale Pläne"]
        bericht["Bericht über die Planung"]
        massnahmen(["Maßnahmenplan"])
    end

    subgraph ECDC["ECDC"]
        bewertung["Bewertung der Umsetzung"]
        empf["Empfehlungen"]
    end

    subgraph KOM["Kommission"]
        unionsplan(["Präventions-, Vorsorge- und<br/>Reaktionsplan der Union"])
        hscbericht["Bericht an den<br/>Gesundheitssicherheitsausschuss"]
        eprat(["Bericht an Parlament<br/>und Rat"])
    end

    unionsplan --> plan
    plan --> bericht
    bericht --> bewertung
    bewertung --> empf
    empf --> massnahmen
    bewertung -->|"Ergebnisse"| hscbericht
    hscbericht --> eprat

    style massnahmen fill:#fff3cd,stroke:#c9a227
    style eprat fill:#d4edda,stroke:#2d8a4a
`;export{e as default};