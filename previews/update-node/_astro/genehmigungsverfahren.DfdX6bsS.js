var e=`---
summary: "Das förmliche Genehmigungsverfahren für Anlagen nach dem BImSchG: Antrag, Vollständigkeitsprüfung, öffentliche Bekanntmachung mit Auslegung und Einwendungen, Beteiligung der berührten Behörden (Sternverfahren), optionale Erörterung und Entscheidung der Genehmigungsbehörde."
nodes: {
  "einw": {
    "details": "Schriftlich oder elektronisch bis 2 Wochen nach Ende der Auslegung (IE-Anlagen: 1 Monat); spätere Einwendungen sind ausgeschlossen.",
    "refs": [
      { "label": "§10 III S.8-9", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "antrag": {
    "details": "Schriftlich oder elektronisch, mit den Unterlagen zur Prüfung nach § 6; Geheimnisse gekennzeichnet; bei IE-Anlagen mit Bericht über den Ausgangszustand.",
    "refs": [
      { "label": "§10 I S.1-2", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 II", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 Ia", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "ergaenzt": {
    "details": "Auf Verlangen der Behörde innerhalb angemessener Frist.",
    "refs": [
      { "label": "§10 I S.3", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "vollst": {
    "refs": [
      { "label": "§10 III S.1", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "bekannt": {
    "details": "Die Behörde macht das Vorhaben auf ihrer Internetseite bekannt (Angaben nach § 10 IV) und legt Antrag und Unterlagen 1 Monat online aus.",
    "refs": [
      { "label": "§10 III S.1-3", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 IV", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "einholen": {
    "details": "Stellungnahmen der Behörden einholen, deren Aufgabenbereich berührt ist.",
    "refs": [
      { "label": "§10 V S.1", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "frist": {
    "details": "Ist die Stellungnahme binnen eines Monats eingegangen? Eingegangene Stellungnahmen werden an den Antragsteller weitergeleitet.",
    "refs": [
      { "label": "§10 V S.3", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 V S.2", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "ersatz": {
    "details": "Die beteiligte Behörde gilt als nicht äußerungswillig: Gutachten zu ihren Lasten oder eigene Stellungnahme.",
    "refs": [
      { "label": "§10 V S.3, S.5", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "pruef": {
    "details": "Auf Antrag des Antragstellers ggf. Erörterung der rechtzeitigen Einwendungen (auch online, per Video oder Telefon). Entscheidung binnen 7 Monaten ab vollständigem Antrag, einmal um bis zu 3 Monate verlängerbar.",
    "refs": [
      { "label": "§10 VI", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 VIa", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "vor": {
    "details": "Sind die Voraussetzungen der Genehmigung erfüllt?",
    "refs": [
      { "label": "§6 I", "href": "https://www.gesetze-im-internet.de/bimschg/__6.html" }
    ]
  },
  "genehm": {
    "details": "Genehmigungsbescheid: schriftlich, begründet, Zustellung an Antragsteller und Einwender; ersetzbar durch öffentliche Bekanntmachung.",
    "refs": [
      { "label": "§10 VII", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" },
      { "label": "§10 VIII", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  },
  "stell": {
    "details": "Die beteiligten Behörden geben eine Stellungnahme ab; vor Versagung einer Zustimmung wird der Antragsteller angehört.",
    "refs": [
      { "label": "§10 V S.9", "href": "https://www.gesetze-im-internet.de/bimschg/__10.html" }
    ]
  }
}
---
swimlane-beta TD
    subgraph OE["Betroffene Öffentlichkeit"]
        einw["Einwendungen"]
    end

    subgraph AS["Antragsteller"]
        antrag(["Antrag stellen"])
        ergaenzt["Unterlagen ergänzen"]
    end

    subgraph GB["Genehmigungsbehörde"]
        eingang["Antrag geht ein"]
        vollst{"Unterlagen vollständig?"}
        bekannt["Bekanntmachung und Auslegung"]
        einholen["Behörden beteiligen"]
        frist{"Stellungnahme<br/>binnen 1 Monat?"}
        ersatz["Gutachten oder<br/>eigene Stellungnahme"]
        pruef["Erörterung und Prüfung"]
        vor{"Voraussetzungen erfüllt?"}
        genehm(["Genehmigung"])
        ablehn(["Antrag wird abgelehnt"])
    end

    subgraph BB["Beteiligte Behörden"]
        stell["Stellungnahme"]
    end

    antrag --> eingang
    eingang --> vollst
    vollst -->|Nein| ergaenzt
    ergaenzt --> bekannt
    vollst -->|Ja| bekannt
    bekannt -->|"Auslegung"| einw
    bekannt --> einholen
    einholen --> stell
    stell --> frist
    frist -->|Ja| pruef
    frist -->|Nein| ersatz
    ersatz --> pruef
    einw -->|"nach Ablauf der<br/>Einwendungsfrist"| pruef
    pruef --> vor
    vor -->|Nein| ablehn
    vor -->|Ja| genehm

    style genehm fill:#d4edda,stroke:#2d8a4a
    style ablehn fill:#f8d7da,stroke:#c0392b
`;export{e as default};