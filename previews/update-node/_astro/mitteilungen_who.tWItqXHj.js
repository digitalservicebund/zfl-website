var e=`---
summary: "Der Informationsweg zwischen deutschen Behörden und der Weltgesundheitsorganisation nach §§3 und 4 IGV-DG: Information der entscheidungsbefugten Behörde, Entscheidung über Mitteilungen an die WHO, Versand über die nationale IGV-Anlaufstelle und Weiterleitung eingehender WHO-Informationen an inländische Behörden."
nodes: {
  "start": {
    "details": "Zuständige Landesbehörden, Stellen der Bundeswehr, das Auswärtige Amt oder Bundesoberbehörden, die Gesundheitsgefahren überwachen, erlangen Kenntnis.",
    "refs": [{ "label": "§4 II S.1", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "anlass": {
    "details": [
      { "text": "Ereignis, das eine gesundheitliche Notlage von internationaler Tragweite darstellen könnte (Nr. 1)", "refs": [{ "label": "§4 II S.1 Nr. 1", "href": "{{ELI}}#art-z4_abs-z2" }] },
      { "text": "eingeschleppte Krankheitsfälle, Vektoren oder verseuchte Güter, die eine grenzüberschreitende Ausbreitung einer bedrohlichen Krankheit befürchten lassen (Nr. 2)", "refs": [{ "label": "§4 II S.1 Nr. 2", "href": "{{ELI}}#art-z4_abs-z2" }] },
      { "text": "zusätzliche Gesundheitsmaßnahmen über WHO-Empfehlungen hinaus, die den Verkehr mehr als nur unerheblich beeinträchtigen (Nr. 3)", "refs": [{ "label": "§4 II S.1 Nr. 3", "href": "{{ELI}}#art-z4_abs-z2" }] }
    ]
  },
  "informieren": {
    "details": "Unverzügliche Information der jeweils entscheidungsbefugten Behörde; auf deren Anforderung alle vorliegenden erforderlichen Informationen.",
    "refs": [
      { "label": "§4 II S.1", "href": "{{ELI}}#art-z4_abs-z2" },
      { "label": "§4 II S.2", "href": "{{ELI}}#art-z4_abs-z2" }
    ]
  },
  "erhalten": {
    "details": "Die bestimmten Behörden erhalten die Information der WHO.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "zust": {
    "details": [
      { "text": "übertragbare Krankheiten: Robert Koch-Institut (Nr. 1)", "refs": [{ "label": "§4 I Nr. 1", "href": "{{ELI}}#art-z4_abs-z1" }] },
      { "text": "chemische Gefahren: Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (Nr. 2)", "refs": [{ "label": "§4 I Nr. 2", "href": "{{ELI}}#art-z4_abs-z1" }] },
      { "text": "radionukleare Gefahren: Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit (Nr. 3)", "refs": [{ "label": "§4 I Nr. 3", "href": "{{ELI}}#art-z4_abs-z1" }] }
    ]
  },
  "entscheid": {
    "details": "Ist eine Mitteilung an die WHO zu machen, insbesondere nach Art. 6 bis 12 IGV?",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "keine": {
    "details": "Keine Mitteilung an die WHO; § 12 I IfSG bleibt unberührt.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "weiterEB": {
    "details": "Die entscheidungsbefugte Behörde entscheidet, an welche Behörden die Information weitergeleitet wird.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "senden": {
    "details": "Die Anlaufstelle ist das Gemeinsame Melde- und Lagezentrum von Bund und Ländern im BBK. Sie sendet die Mitteilung an die WHO (Aufgaben nach Art. 4 II IGV) und darf personenbezogene Daten verarbeiten und übermitteln.",
    "refs": [
      { "label": "§3 I S.1", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§3 I S.2", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }
    ]
  },
  "eingangAS": {
    "details": "Die Information der WHO geht über die nationale IGV-Anlaufstelle ein.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "who": {
    "details": "Die Mitteilung erreicht die IGV-Kontaktstelle der WHO.",
    "refs": [{ "label": "§1 II Nr. 28", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "whoInfo": {
    "details": "Die WHO sendet Informationen an die nationale IGV-Anlaufstelle.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph MB["Landesbehörden und weitere Stellen"]
        start(["Kenntnis einer<br/>Gesundheitsgefahr"])
        anlass["Meldeanlass"]
        informieren["Entscheidungsbefugte<br/>Behörde informieren"]
        erhalten(["Information der WHO<br/>erhalten"])
    end

    subgraph EB["Entscheidungsbefugte Behörde"]
        zust["Zuständigkeit nach Bereich"]
        entscheid{"Mitteilung an die WHO?"}
        keine(["Keine Mitteilung"])
        weiterEB["Über Weiterleitung<br/>entscheiden"]
    end

    subgraph AS["Nationale IGV-Anlaufstelle"]
        senden["Mitteilung an die<br/>WHO senden"]
        eingangAS["WHO-Information<br/>geht ein"]
    end

    subgraph WHO["Weltgesundheitsorganisation"]
        who(["Mitteilung erreicht<br/>IGV-Kontaktstelle"])
        whoInfo(["Informationen an die<br/>Anlaufstelle"])
    end

    start --> anlass
    anlass --> informieren
    informieren --> zust
    zust --> entscheid
    entscheid -->|Ja| senden
    entscheid -->|Nein| keine
    senden --> who
    whoInfo --> eingangAS
    eingangAS --> weiterEB
    weiterEB --> erhalten
    keine ~~~ whoInfo

    style keine fill:#fff3cd,stroke:#c9a227
    style who fill:#d4edda,stroke:#2d8a4a
    style erhalten fill:#d4edda,stroke:#2d8a4a
`;export{e as default};