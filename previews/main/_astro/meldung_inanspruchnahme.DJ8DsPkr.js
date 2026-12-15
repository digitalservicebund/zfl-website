var e=`---
summary: "Der Weg einer Diensterfindung vom Arbeitnehmer zum Arbeitgeber: Meldung in Textform, Eingangsbestätigung und Ergänzungsfrist von zwei Monaten sowie die Inanspruchnahme, die nach vier Monaten ohne Freigabe als erklärt gilt."
nodes: {
  "start": {
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "dienst": {
    "details": "Ist die Erfindung aus der dem Arbeitnehmer obliegenden Tätigkeit entstanden, oder beruht sie maßgeblich auf Erfahrungen oder Arbeiten des Betriebs?",
    "refs": [{ "label": "§4 II Nr. 1, 2", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "freieErf": {
    "details": "Bei einer freien Erfindung bestehen nur die Mitteilungs- und die Anbietungspflicht.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "meldung": {
    "details": "Unverzüglich, gesondert und in Textform; mit Aufgabe, Lösung und Zustandekommen der Erfindung.",
    "refs": [
      { "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }
    ]
  },
  "ergaenzt": {
    "details": "Der Arbeitnehmer ergänzt die Meldung, soweit erforderlich mit Unterstützung des Arbeitgebers.",
    "refs": [{ "label": "§5 III S.2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "frei": {
    "details": "Der Arbeitnehmer verfügt über die Erfindung ohne die Beschränkungen der §§ 18, 19.",
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8_abs-z" }]
  },
  "verguetung": {
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "bestaetigung": {
    "details": "Der Arbeitgeber bestätigt den Zeitpunkt des Eingangs unverzüglich in Textform.",
    "refs": [{ "label": "§5 I S.3", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "ergaenzung": {
    "details": "Erklärt der Arbeitgeber binnen 2 Monaten, dass und worin die Meldung einer Ergänzung bedarf? Sonst gilt die Meldung als ordnungsgemäß.",
    "refs": [{ "label": "§5 III S.1", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "erklaerung": {
    "details": "Gibt der Arbeitgeber die Diensterfindung binnen 4 Monaten nach Eingang der ordnungsgemäßen Meldung in Textform frei? Erklärt er die Inanspruchnahme oder gibt er nicht frei, gilt die Inanspruchnahme als erklärt.",
    "refs": [
      { "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }
    ]
  },
  "inanspruch": {
    "details": "Alle vermögenswerten Rechte an der Diensterfindung gehen auf den Arbeitgeber über; frühere Verfügungen des Arbeitnehmers sind insoweit unwirksam.",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AN["Arbeitnehmer"]
        start(["Erfindung während des<br/>Arbeitsverhältnisses"])
        dienst{"Diensterfindung?"}
        freieErf(["Freie Erfindung"])
        meldung["Meldung der Diensterfindung"]
        ergaenzt["Ergänzung der Meldung"]
        frei(["Diensterfindung wird frei"])
        verguetung(["Anspruch auf<br/>angemessene Vergütung"])
    end

    subgraph AG["Arbeitgeber"]
        bestaetigung["Eingangsbestätigung"]
        ergaenzung{"Ergänzung binnen<br/>2 Monaten verlangt?"}
        erklaerung{"Freigabe binnen<br/>4 Monaten?"}
        inanspruch["Inanspruchnahme"]
    end

    start --> dienst
    dienst -->|Nein| freieErf
    dienst -->|Ja| meldung
    meldung --> bestaetigung
    bestaetigung --> ergaenzung
    ergaenzung -->|Ja| ergaenzt
    ergaenzung -->|Nein| erklaerung
    ergaenzt -->|"ordnungsgemäße<br/>Meldung"| erklaerung
    erklaerung -->|Ja| frei
    erklaerung -->|"Nein: gilt als<br/>erklärt"| inanspruch
    inanspruch --> verguetung

    style freieErf fill:#fff3cd,stroke:#c9a227
    style frei fill:#fff3cd,stroke:#c9a227
    style verguetung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};