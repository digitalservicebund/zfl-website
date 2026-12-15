var e=`---
summary: "Das Visumverfahren an den deutschen Auslandsvertretungen nach dem AufenthG: Unterscheidung von Schengen-Visum und nationalem Visum, Sicherheitsabgleich, Zustimmung der Ausländerbehörde nach § 31 AufenthV und Zustimmung der Bundesagentur für Arbeit bis zur Entscheidung über das Visum."
nodes: {
  "start": {
    "details": "Der Visumantrag wird bei der zuständigen Auslandsvertretung gestellt.",
    "refs": [{ "label": "§71 II S.1", "href": "{{ELI}}#art-z71_abs-z2" }]
  },
  "erteilt": {
    "details": "Das Visum wird erteilt. Zeiten mit nationalem Visum zählen für spätere Aufenthaltstitel.",
    "refs": [{ "label": "§6 III S.3", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "art": {
    "details": "Prüfung nach Aufenthaltszweck und -dauer: bis 90 Tage je 180 Tage Schengen-Visum nach dem Visakodex; längerfristig nationales Visum nach den Regeln des Aufenthaltstitels.",
    "refs": [
      { "label": "§6 I Nr.1", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }
    ]
  },
  "sicherheit": {
    "details": "Die Antragsdaten werden über das Bundesverwaltungsamt an BND, BfV, MAD, BKA, Bundespolizei und ZKA übermittelt.",
    "refs": [{ "label": "§73 I", "href": "{{ELI}}#art-z73_abs-z1" }]
  },
  "zustpfl": {
    "details": "Ist die Zustimmung der Ausländerbehörde nach § 31 I S.1 AufenthV nötig? Das ist u.a. der Fall bei über 90 Tagen Aufenthalt nicht zu Ausbildung oder Erwerb, bei selbständiger Tätigkeit, nach Aufenthalt mit Duldung oder auf Anordnung des BMI nach dem Sicherheitsabgleich."
  },
  "abh": {
    "details": "Die Ausländerbehörde am künftigen Aufenthaltsort prüft und stimmt zu oder widerspricht (§ 31 I AufenthV). Nach Aufenthalt mit Duldung und bei Anordnung des BMI gilt die Zustimmung als erteilt, wenn sie nicht binnen 10 Tagen widerspricht (§ 31 I S.3-4 AufenthV). Eine Vorabzustimmung vor dem Antrag ist möglich (§ 31 III AufenthV)."
  },
  "beschaeft": {
    "details": "Soll eine Beschäftigung ausgeübt werden, die der Zustimmung der Bundesagentur für Arbeit bedarf?",
    "refs": [{ "label": "§39 I", "href": "{{ELI}}#art-z39_abs-z1" }]
  },
  "ba": {
    "details": "Die Bundesagentur für Arbeit prüft die Zustimmung zur Beschäftigung, u.a. ob keine ungünstigeren Arbeitsbedingungen vorliegen, gegebenenfalls mit Vorrangprüfung.",
    "refs": [
      { "label": "§39 II", "href": "{{ELI}}#art-z39_abs-z2" },
      { "label": "§39 III", "href": "{{ELI}}#art-z39_abs-z3" }
    ]
  },
  "entscheid": {
    "details": "Sind die Voraussetzungen erfüllt, liegen keine Versagungsgründe vor und liegen die nötigen Zustimmungen vor?",
    "refs": [
      { "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller/in"]
        start(["Visumantrag"])
        erteilt(["Erteilung des Visums"])
        abgelehnt(["Versagung des Visums"])
    end

    subgraph AV["Auslandsvertretung"]
        art["Prüfung der Visumart"]
        sicherheit["Sicherheitsabgleich"]
        zustpfl{"Zustimmung der<br/>Ausländerbehörde nötig?"}
        beschaeft{"Zustimmungspflichtige<br/>Beschäftigung?"}
        entscheid{"Voraussetzungen<br/>erfüllt?"}
    end

    subgraph ABH["Ausländerbehörde"]
        abh["Zustimmung oder<br/>Widerspruch"]
    end

    subgraph BA["Bundesagentur für Arbeit"]
        ba["Prüfung der Zustimmung<br/>zur Beschäftigung"]
    end

    start --> art
    art --> sicherheit
    sicherheit --> zustpfl
    zustpfl -->|Ja| abh
    zustpfl -->|Nein| beschaeft
    abh --> beschaeft
    beschaeft -->|Ja| ba
    beschaeft -->|Nein| entscheid
    ba --> entscheid
    entscheid -->|Ja| erteilt
    entscheid -->|Nein| abgelehnt

    style erteilt fill:#d4edda,stroke:#2d8a4a
    style abgelehnt fill:#f8d7da,stroke:#c0392b
`;export{e as default};