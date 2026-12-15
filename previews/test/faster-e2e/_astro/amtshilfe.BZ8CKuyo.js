var e=`---
summary: "Der Ablauf der Amtshilfe zwischen Behörden nach dem VwVfG: Abgrenzung, Ersuchen, Verbots- und Verweigerungsgründe der ersuchten Behörde, Streitentscheidung durch die Aufsichtsbehörde, Durchführung und Kostenerstattung."
nodes: {
  "aufsicht": {
    "details": "Es entscheidet die gemeinsame fachlich zuständige Aufsichtsbehörde, sonst die Aufsichtsbehörde der ersuchten Behörde: Besteht eine Pflicht zur Amtshilfe?",
    "refs": [{ "label": "§5 V S.2", "href": "{{ELI}}#art-z5_abs-z5" }]
  },
  "pflicht": {
    "details": "Die ersuchte Behörde muss die Amtshilfe leisten.",
    "refs": [{ "label": "§5 V S.2", "href": "{{ELI}}#art-z5_abs-z5" }]
  },
  "start": {
    "details": "Die Behörde benötigt Hilfe, z.B. weil sie die Amtshandlung rechtlich oder tatsächlich nicht selbst vornehmen kann, ihr Tatsachen oder Beweismittel fehlen oder ihr Aufwand wesentlich größer wäre.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "abgrenzung": {
    "details": "Besteht ein Weisungsverhältnis, oder ist die Hilfe eine eigene Aufgabe der anderen Behörde?",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "keineAH": {
    "details": "Keine Amtshilfe: Hilfe im Weisungsweg oder als eigene Aufgabe.",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "ersuchen": {
    "details": "Ersuchen um Amtshilfe, möglichst an eine Behörde der untersten Stufe des eigenen Verwaltungszweigs.",
    "refs": [
      { "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§6", "href": "{{ELI}}#art-z6_abs-z" }
    ]
  },
  "bestehen": {
    "details": "Besteht die ersuchende Behörde auf der Amtshilfe?",
    "refs": [{ "label": "§5 V S.2", "href": "{{ELI}}#art-z5_abs-z5" }]
  },
  "erstattung": {
    "details": "Die ersuchende Behörde erstattet die Auslagen auf Anforderung; eine Verwaltungsgebühr fällt nicht an.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "verbot": {
    "details": "Ist die ersuchte Behörde rechtlich nicht in der Lage zu helfen, oder brächte die Hilfe erhebliche Nachteile für Bund oder Land?",
    "refs": [{ "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "verbotEnd": {
    "refs": [{ "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "ermessen": {
    "details": "Kann eine andere Behörde wesentlich einfacher helfen, wäre der Aufwand unverhältnismäßig, wären eigene Aufgaben ernstlich gefährdet, oder steht Geheimhaltung entgegen?",
    "refs": [
      { "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" },
      { "label": "§5 II S.2", "href": "{{ELI}}#art-z5_abs-z2" }
    ]
  },
  "mitteilung": {
    "details": "Die ersuchte Behörde hält sich nicht für verpflichtet und teilt dies mit. Unzweckmäßigkeit ist kein Grund für die Ablehnung.",
    "refs": [
      { "label": "§5 V S.1", "href": "{{ELI}}#art-z5_abs-z5" },
      { "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" }
    ]
  },
  "durchfuehrung": {
    "details": "Die ersuchte Behörde führt die Amtshilfe nach ihrem Recht durch und verantwortet die Durchführung; die ersuchende Behörde verantwortet die Rechtmäßigkeit der Maßnahme. Kosten Dritter stehen der ersuchten Behörde zu.",
    "refs": [
      { "label": "§7", "href": "{{ELI}}#art-z7" },
      { "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }
    ]
  },
  "kosten": {
    "details": "Übersteigen die Auslagen 35 Euro, und gehören die Behörden verschiedenen Rechtsträgern an?",
    "refs": [{ "label": "§8 I S.2-3", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "keineKosten": {
    "details": "Keine Erstattung der Auslagen; keine Verwaltungsgebühr.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph AB["Aufsichtsbehörde"]
        aufsicht{"Pflicht zur Amtshilfe?"}
        keinePflicht(["Keine Pflicht zur Amtshilfe"])
        pflicht(["Amtshilfe ist zu leisten"])
    end

    subgraph EB["Ersuchende Behörde"]
        start(["Benötigt Hilfe"])
        abgrenzung{"Weisung oder<br/>eigene Aufgabe?"}
        keineAH(["Keine Amtshilfe"])
        ersuchen["Ersuchen um Amtshilfe"]
        bestehen{"Besteht auf Amtshilfe?"}
        verzicht(["Keine Amtshilfe durch<br/>diese Behörde"])
        erstattung(["Erstattung der Auslagen"])
    end

    subgraph EH["Ersuchte Behörde"]
        eingang["Ersuchen geht ein"]
        verbot{"Rechtlich gehindert oder<br/>erhebliche Nachteile?"}
        verbotEnd(["Hilfe darf nicht<br/>geleistet werden"])
        ermessen{"Verweigerungsgrund?"}
        mitteilung["Mitteilung der Ablehnung"]
        durchfuehrung["Durchführung der Amtshilfe"]
        kosten{"Auslagen über 35 Euro,<br/>anderer Rechtsträger?"}
        keineKosten(["Keine Erstattung"])
    end

    start --> abgrenzung
    abgrenzung -->|Ja| keineAH
    abgrenzung -->|Nein| ersuchen
    ersuchen --> eingang
    eingang --> verbot
    verbot -->|Ja| verbotEnd
    verbot -->|Nein| ermessen
    ermessen -->|Nein| durchfuehrung
    ermessen -->|"Ja, Hilfe wird<br/>abgelehnt"| mitteilung
    mitteilung --> bestehen
    bestehen -->|Nein| verzicht
    bestehen -->|Ja| aufsicht
    aufsicht -->|Nein| keinePflicht
    aufsicht -->|Ja| pflicht
    durchfuehrung --> kosten
    kosten -->|Ja| erstattung
    kosten -->|Nein| keineKosten

    verbotEnd ~~~ ermessen

    style keineAH fill:#fff3cd,stroke:#c9a227
    style verzicht fill:#f8d7da,stroke:#c0392b
    style verbotEnd fill:#f8d7da,stroke:#c0392b
    style keinePflicht fill:#f8d7da,stroke:#c0392b
    style pflicht fill:#fff3cd,stroke:#c9a227
    style erstattung fill:#d4edda,stroke:#2d8a4a
    style keineKosten fill:#d4edda,stroke:#2d8a4a
`;export{e as default};