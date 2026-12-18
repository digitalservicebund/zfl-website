var e=`---
summary: "Der Weg eines Altfahrzeugs vom Fahrzeugeigner über Sammelstelle oder zugelassene Behandlungsanlage bis zum Verwertungsnachweis, dessen elektronischer Übermittlung an die zuständigen Behörden und der Aufhebung der Zulassung."
nodes: {
  "kosten": {
    "details": "Die Übergabe ist kostenlos, außer es fehlen wesentliche Teile oder es wurden Abfälle hinzugefügt. Kostenlos bleibt sie trotz fehlender Batterie mit Behandlungsnachweis oder bei Totalschaden.",
    "refs": [
      { "label": "Art. 24 Abs. 2", "href": "{{ELI}}#024.002" },
      { "label": "Art. 24 Abs. 4", "href": "{{ELI}}#024.004" },
      { "label": "Art. 24 Abs. 5", "href": "{{ELI}}#024.005" }
    ]
  },
  "uebergabe": {
    "details": "Unverzügliche Übergabe an eine Sammelstelle oder an eine zugelassene Behandlungsanlage.",
    "refs": [{ "label": "Art. 24 Abs. 1", "href": "{{ELI}}#024.001" }]
  },
  "erhalt": {
    "details": "Elektronische Empfangsbestätigung an den Eigner und die zuständigen Behörden.",
    "refs": [{ "label": "Art. 23 Abs. 6", "href": "{{ELI}}#023.006" }]
  },
  "verbringen": {
    "details": "Verbringung in eine zugelassene Behandlungsanlage binnen zwei Monaten.",
    "refs": [{ "label": "Art. 23 Abs. 5 Buchst. c", "href": "{{ELI}}#023.005" }]
  },
  "nachweis": {
    "details": "Verwertungsnachweis für den letzten Eigner nach dem Muster in Anhang X.",
    "refs": [{ "label": "Art. 25 Abs. 1", "href": "{{ELI}}#025.001" }]
  },
  "mitteilung": {
    "details": "Elektronische Übermittlung an die zuständigen Behörden, Kopie an den Eigner.",
    "refs": [{ "label": "Art. 25 Abs. 2", "href": "{{ELI}}#025.002" }]
  },
  "anderer": {
    "details": "Ist das Fahrzeug in einem anderen Mitgliedstaat zugelassen?",
    "refs": [{ "label": "Art. 25 Abs. 3", "href": "{{ELI}}#025.003" }]
  },
  "unterrichtung": {
    "details": "Mitteilung an die zuständigen Behörden des Zulassungsmitgliedstaats; der Verwertungsnachweis wird dort anerkannt.",
    "refs": [
      { "label": "Art. 25 Abs. 3", "href": "{{ELI}}#025.003" },
      { "label": "Art. 25 Abs. 5", "href": "{{ELI}}#025.005" }
    ]
  },
  "aufhebung": {
    "details": "Die Zulassung wird erst nach Erhalt des Verwertungsnachweises aufgehoben.",
    "refs": [{ "label": "Art. 25 Abs. 4", "href": "{{ELI}}#025.004" }]
  }
}
---
swimlane-beta TD
    subgraph Eigner["Fahrzeugeigner"]
        start(["Fahrzeug wird zum Altfahrzeug"])
        kosten["Kostenlose Übergabe"]
        uebergabe{"Übergabe an wen?"}
    end

    subgraph BA["Zugelassene Behandlungsanlage"]
        nachweis["Verwertungsnachweis"]
        mitteilung["Elektronische Übermittlung"]
    end

    subgraph SSt["Sammelstelle"]
        erhalt["Empfangsbestätigung"]
        verbringen["Verbringung zur<br/>Behandlungsanlage"]
    end

    subgraph ZB["Zuständige Behörden"]
        anderer{"In anderem Mitgliedstaat<br/>zugelassen?"}
        unterrichtung["Mitteilung an<br/>Zulassungsmitgliedstaat"]
    end

    subgraph FZB["Fahrzeugzulassungsbehörde"]
        aufhebung(["Aufhebung der Zulassung"])
    end

    start --> kosten
    kosten --> uebergabe
    uebergabe -->|"an Sammelstelle"| erhalt
    uebergabe -->|"an Behandlungsanlage"| nachweis
    erhalt --> verbringen
    verbringen --> nachweis
    nachweis --> mitteilung
    mitteilung --> anderer
    anderer -->|Ja| unterrichtung
    anderer -->|Nein| aufhebung
    unterrichtung --> aufhebung

    style aufhebung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};