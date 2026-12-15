var e=`---
summary: "Die gemeinsame Beschaffung medizinischer Gegenmaßnahmen durch Kommission und teilnehmende Länder: Vereinbarung, Bewertung der Kommission, Interessenbekundung und Entscheidung über die Beteiligung."
nodes: {
  "start": {
    "details": "Offen für alle Mitgliedstaaten, EFTA-Staaten, Bewerberländer, Andorra, Monaco, San Marino und die Vatikanstadt.",
    "refs": [
      { "label": "Art. 12 Abs. 1", "href": "{{ELI}}#012.001" },
      { "label": "Art. 12 Abs. 3 Buchst. a", "href": "{{ELI}}#012.003" }
    ]
  },
  "vereinbarung": {
    "details": "Vereinbarung zwischen den Beteiligten über die praktische Ausgestaltung, die Auswahl des Verfahrens, die Bewertung, die Bieter und die Auftragsvergabe.",
    "refs": [{ "label": "Art. 12 Abs. 2", "href": "{{ELI}}#012.002" }]
  },
  "interesse": {
    "details": "Frühzeitige Interessenbekundung auf Grundlage der Bewertung der Kommission; nur wer Interesse bekundet hat, entscheidet anschließend über die Beteiligung.",
    "refs": [{ "label": "Art. 12 Abs. 3 Buchst. c", "href": "{{ELI}}#012.003" }]
  },
  "beteiligung": {
    "details": "Entscheidung für die Beteiligung unter den mit der Kommission vereinbarten Bedingungen?",
    "refs": [{ "label": "Art. 12 Abs. 3 Buchst. c", "href": "{{ELI}}#012.003" }]
  },
  "nein": {
    "details": "Rechte und Pflichten bleiben gewahrt; keine direkten finanziellen Auswirkungen auf den Haushalt.",
    "refs": [{ "label": "Art. 12 Abs. 3 Buchst. b, e", "href": "{{ELI}}#012.003" }]
  },
  "verfahren": {
    "details": "Gemeinsames Beschaffungsverfahren nach Art. 165 Abs. 2 VO 2018/1046, ohne Beeinträchtigung des Binnenmarkts und ohne Diskriminierung, Handelsbeschränkung oder Wettbewerbsverzerrung.",
    "refs": [{ "label": "Art. 12 Abs. 3 Buchst. d", "href": "{{ELI}}#012.003" }]
  },
  "bewertung": {
    "details": "Bewertung der gemeinsamen Beschaffung vor ihrer Einleitung: allgemeine Bedingungen, mögliche Beschränkungen paralleler Beschaffungen und Verhandlungen, Versorgungssicherheit. Mit Angaben u.a. zu Preisspannen, Herstellern, Lieferfristen und zur Frist für die Entscheidung über die Beteiligung.",
    "refs": [{ "label": "Art. 12 Abs. 3 Buchst. c", "href": "{{ELI}}#012.003" }]
  },
  "ep": {
    "details": "Information des Europäischen Parlaments über die Verfahren; auf Anfrage Zugang zu den Verträgen.",
    "refs": [{ "label": "Art. 12 Abs. 5", "href": "{{ELI}}#012.005" }]
  }
}
---
swimlane-beta TD
    subgraph LAND["Mitgliedstaaten und weitere Länder"]
        start(["Vorabbeschaffung medizinischer<br/>Gegenmaßnahmen"])
        vereinbarung["Vereinbarung über die<br/>gemeinsame Beschaffung"]
        interesse["Interessenbekundung"]
        beteiligung{"Beteiligung?"}
        nein(["Keine Beteiligung"])
        verfahren["Gemeinsames<br/>Beschaffungsverfahren"]
    end

    subgraph KOM["Kommission"]
        bewertung["Bewertung vor Einleitung"]
        ep(["Information des<br/>Europäischen Parlaments"])
    end

    start --> vereinbarung
    vereinbarung --> bewertung
    bewertung --> interesse
    interesse --> beteiligung
    beteiligung -->|Ja| verfahren
    beteiligung -->|Nein| nein
    verfahren --> ep
    verfahren ~~~ nein

    style nein fill:#fff3cd,stroke:#c9a227
    style ep fill:#d4edda,stroke:#2d8a4a
`;export{e as default};