var e=`---
summary: "Wann eine zuständige nationale Behörde eine Warnmeldung über das Frühwarn- und Reaktionssystem (EWRS) übermitteln muss und wie die Kommission daraufhin Informationen und eine Risikobewertung durch ECDC oder andere Agenturen der Union bereitstellt."
nodes: {
  "start": {
    "details": "Entstehung oder Entwicklung einer schwerwiegenden grenzüberschreitenden Gesundheitsgefahr.",
    "refs": [{ "label": "Art. 2 Abs. 1", "href": "{{ELI}}#002.001" }]
  },
  "krit": {
    "details": "Bedingungen, jeweils tatsächlich oder potenziell: a) für Ort und Zeitpunkt ungewöhnlich oder unerwartet, erhebliche Morbidität oder Mortalität, rasch anwachsend oder über den nationalen Reaktionskapazitäten; b) mehr als ein Mitgliedstaat betroffen; c) koordinierte Reaktion auf Unionsebene erforderlich.",
    "refs": [{ "label": "Art. 19 Abs. 1", "href": "{{ELI}}#019.001" }]
  },
  "erfuellt": {
    "details": "Sind alle drei Bedingungen a, b und c erfüllt?",
    "refs": [{ "label": "Art. 19 Abs. 1", "href": "{{ELI}}#019.001" }]
  },
  "who": {
    "details": "Wird eine mögliche gesundheitliche Notlage von internationaler Tragweite an die WHO gemeldet, ohne volle Interoperabilität mit dem EWRS?",
    "refs": [{ "label": "Art. 19 Abs. 2", "href": "{{ELI}}#019.002" }]
  },
  "keine": {
    "details": "Keine Pflicht zur Warnmeldung nach Art. 19.",
    "refs": [{ "label": "Art. 19", "href": "{{ELI}}#art_19" }]
  },
  "warn": {
    "details": "Bei einer WHO-Meldung gleichzeitig. Mit allen relevanten Informationen, z.B. Auslöser, Ort, Übertragungswege, Risiken, Maßnahmen und Bedarf an Gegenmaßnahmen. Personenbezogene Daten zur Kontaktnachverfolgung nur über die selektive Mitteilungsfunktion.",
    "refs": [
      { "label": "Art. 19 Abs. 1", "href": "{{ELI}}#019.001" },
      { "label": "Art. 19 Abs. 3", "href": "{{ELI}}#019.003" },
      { "label": "Art. 28 Abs. 2", "href": "{{ELI}}#028.002" }
    ]
  },
  "update": {
    "details": "Die Mitgliedstaaten aktualisieren die Informationen, sobald neue Daten verfügbar sind. Weiter mit der Koordinierung der Reaktion im Gesundheitssicherheitsausschuss nach Art. 21.",
    "refs": [
      { "label": "Art. 19 Abs. 5", "href": "{{ELI}}#019.005" },
      { "label": "Art. 21", "href": "{{ELI}}#art_21" }
    ]
  },
  "info": {
    "details": "Die Kommission stellt alle für die Koordinierung nützlichen Informationen über das EWRS bereit. Sie kann auch selbst Warnmeldungen übermitteln.",
    "refs": [
      { "label": "Art. 19 Abs. 4", "href": "{{ELI}}#019.004" },
      { "label": "Art. 19 Abs. 1", "href": "{{ELI}}#019.001" }
    ]
  },
  "bedarf": {
    "details": "Ist eine Risikobewertung für die Koordinierung notwendig, auf Ersuchen des Ausschusses nach Art. 4 oder auf eigene Initiative? Sonst erfolgt keine Risikobewertung.",
    "refs": [{ "label": "Art. 20 Abs. 1", "href": "{{ELI}}#020.001" }]
  },
  "mandat": {
    "details": "Liegt die Bewertung im Mandat einer Agentur oder Einrichtung der Union?",
    "refs": [{ "label": "Art. 20 Abs. 3", "href": "{{ELI}}#020.003" }]
  },
  "adhoc": {
    "refs": [{ "label": "Art. 20 Abs. 3", "href": "{{ELI}}#020.003" }]
  },
  "bereit": {
    "details": "Unverzüglich über das EWRS an die nationalen Behörden und an den Gesundheitssicherheitsausschuss; vor einer Veröffentlichung 24 Stunden vorab an die Behörden, außer bei Dringlichkeit.",
    "refs": [{ "label": "Art. 20 Abs. 4", "href": "{{ELI}}#020.004" }]
  },
  "bewertung": {
    "details": "Je nach Gefahr durch ECDC, EMA, EFSA, ECHA, Europäische Umweltagentur oder EMCDDA; mit Europol bei terroristischen oder kriminellen Aktivitäten, mit der EMA bei Bezug zu Arzneimitteln.",
    "refs": [{ "label": "Art. 20 Abs. 1 Buchst. a-f", "href": "{{ELI}}#020.001" }]
  }
}
---
swimlane-beta TD
    subgraph NB["Zuständige nationale Behörde"]
        start(["Schwerwiegende grenzüberschreitende<br/>Gesundheitsgefahr"])
        krit["Prüfung der Bedingungen"]
        erfuellt{"Bedingungen a, b<br/>und c erfüllt?"}
        who{"WHO-Meldung ohne<br/>Interoperabilität?"}
        keine(["Keine Warnmeldepflicht"])
        warn["Warnmeldung über das EWRS"]
        update(["Aktualisierung und<br/>Koordinierung"])
    end

    subgraph KOM["Kommission"]
        info["Bereitstellung von<br/>Informationen"]
        bedarf{"Risikobewertung<br/>notwendig?"}
        mandat{"Mandat einer Agentur?"}
        adhoc["Ad-hoc-Risikobewertung"]
        bereit["Übermittlung der<br/>Risikobewertung"]
    end

    subgraph AG["ECDC und weitere Agenturen der Union"]
        bewertung["Risikobewertung"]
    end

    start --> krit
    krit --> erfuellt
    erfuellt -->|Ja| warn
    erfuellt -->|Nein| who
    who -->|Ja| warn
    who -->|Nein| keine
    warn --> info
    info --> bedarf
    bedarf -->|Ja| mandat
    bedarf -->|Nein| update
    mandat -->|Ja| bewertung
    mandat -->|Nein| adhoc
    bewertung --> bereit
    adhoc --> bereit
    bereit --> update

    style keine fill:#f8d7da,stroke:#c0392b
    style update fill:#d4edda,stroke:#2d8a4a
`;export{e as default};