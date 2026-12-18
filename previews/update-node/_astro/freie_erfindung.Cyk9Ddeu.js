var e=`---
summary: "Welche Pflichten ein Arbeitnehmer bei einer freien Erfindung hat: die Mitteilung an den Arbeitgeber mit dessen dreimonatiger Bestreitensfrist und die Pflicht, dem Arbeitgeber vor anderweitiger Verwertung ein Benutzungsrecht anzubieten."
nodes: {
  "start": {
    "details": "Der Arbeitnehmer macht während des Arbeitsverhältnisses eine freie Erfindung, also keine Diensterfindung.",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "verwendbar": {
    "details": "Ist die Erfindung offensichtlich im Arbeitsbereich des Betriebs nicht verwendbar? Dann besteht keine Mitteilungspflicht.",
    "refs": [{ "label": "§18 III", "href": "{{ELI}}#art-z18_abs-z3" }]
  },
  "mitteilung": {
    "details": "Unverzüglich in Textform; so viel über die Erfindung und ihre Entstehung, dass der Arbeitgeber beurteilen kann, ob sie frei ist.",
    "refs": [{ "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "bestreiten": {
    "details": "Bestreitet der Arbeitgeber binnen 3 Monaten nach Zugang der Mitteilung in Textform, dass die Erfindung frei ist?",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  },
  "streitig": {
    "details": "Eine Inanspruchnahme als Diensterfindung ist nicht ausgeschlossen; die Schiedsstelle kann angerufen werden.",
    "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "gesperrt": {
    "details": "Die Erfindung kann nicht mehr als Diensterfindung in Anspruch genommen werden.",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  },
  "arbeitsbereich": {
    "details": "Will der Arbeitnehmer die Erfindung während des Arbeitsverhältnisses anderweitig verwerten, und fällt sie in den vorhandenen oder vorbereiteten Arbeitsbereich des Betriebs?",
    "refs": [{ "label": "§19 I S.1", "href": "{{ELI}}#art-z19_abs-z1" }]
  },
  "angebot": {
    "details": "Angebot mindestens eines nichtausschließlichen Benutzungsrechts zu angemessenen Bedingungen, auch zugleich mit der Mitteilung.",
    "refs": [{ "label": "§19 I", "href": "{{ELI}}#art-z19_abs-z1" }]
  },
  "annahme": {
    "details": "Nimmt der Arbeitgeber das Angebot binnen 3 Monaten an bzw. erklärt er sich zum Erwerb bereit?",
    "refs": [
      { "label": "§19 II", "href": "{{ELI}}#art-z19_abs-z2" },
      { "label": "§19 III", "href": "{{ELI}}#art-z19_abs-z3" }
    ]
  },
  "erloschen": {
    "details": "Das Vorrecht des Arbeitgebers erlischt.",
    "refs": [{ "label": "§19 II", "href": "{{ELI}}#art-z19_abs-z2" }]
  },
  "bedingungen": {
    "details": "Macht der Arbeitgeber geltend, die Bedingungen seien nicht angemessen?",
    "refs": [{ "label": "§19 III", "href": "{{ELI}}#art-z19_abs-z3" }]
  },
  "erworben": {
    "details": "Der Arbeitgeber erwirbt das Benutzungsrecht zu den angebotenen Bedingungen.",
    "refs": [{ "label": "§19 I", "href": "{{ELI}}#art-z19_abs-z1" }]
  },
  "gericht": {
    "details": "Das Gericht setzt auf Antrag des Arbeitgebers oder des Arbeitnehmers die Bedingungen fest. Bei wesentlicher Änderung der maßgeblichen Umstände kann jede Seite eine andere Festsetzung beantragen.",
    "refs": [
      { "label": "§19 III", "href": "{{ELI}}#art-z19_abs-z3" },
      { "label": "§19 IV", "href": "{{ELI}}#art-z19_abs-z4" }
    ]
  }
}
---
flowchart TD
    start(["Freie Erfindung während<br/>des Arbeitsverhältnisses"])
    verwendbar{"Offensichtlich nicht<br/>verwendbar?"}
    mitteilung["Mitteilung an den Arbeitgeber"]
    bestreiten{"Arbeitgeber bestreitet<br/>binnen 3 Monaten?"}
    streitig(["Einordnung streitig"])
    gesperrt["Keine Inanspruchnahme<br/>mehr möglich"]
    arbeitsbereich{"Anbietungspflicht?"}
    keinAngebot(["Keine Anbietungspflicht"])
    angebot["Angebot eines<br/>Benutzungsrechts"]
    annahme{"Binnen 3 Monaten<br/>angenommen?"}
    erloschen(["Vorrecht des Arbeitgebers<br/>erlischt"])
    bedingungen{"Bedingungen<br/>unangemessen?"}
    erworben(["Arbeitgeber erwirbt<br/>das Benutzungsrecht"])
    gericht(["Festsetzung der<br/>Bedingungen durch Gericht"])

    start --> verwendbar
    verwendbar -->|Ja| arbeitsbereich
    verwendbar -->|Nein| mitteilung
    mitteilung --> bestreiten
    bestreiten -->|Ja| streitig
    bestreiten -->|Nein| gesperrt
    gesperrt --> arbeitsbereich
    arbeitsbereich -->|Nein| keinAngebot
    arbeitsbereich -->|Ja| angebot
    angebot --> annahme
    annahme -->|Nein| erloschen
    annahme -->|Ja| bedingungen
    bedingungen -->|Nein| erworben
    bedingungen -->|Ja| gericht

    style keinAngebot fill:#d4edda,stroke:#2d8a4a
    style erloschen fill:#d4edda,stroke:#2d8a4a
    style erworben fill:#d4edda,stroke:#2d8a4a
    style streitig fill:#fff3cd,stroke:#c9a227
    style gericht fill:#fff3cd,stroke:#c9a227
`;export{e as default};