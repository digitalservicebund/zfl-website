var e=`---
summary: "Das Anerkennungsverfahren für Kriegsdienstverweigerer nach dem KDVG, von der Antragstellung über die Prüfung von Vollständigkeit, Musterung und Beweggründen bis zur schriftlichen oder mündlichen Anhörung und der Entscheidung."
nodes: {
  "antrag": {
    "details": "Schriftlich oder zur Niederschrift, mit Berufung auf Art. 4 Abs. 3 S. 1 GG, vollständigem tabellarischem Lebenslauf und persönlicher ausführlicher Darstellung der Beweggründe. Stellungnahmen Dritter können beigefügt werden.",
    "refs": [
      { "label": "§2 Abs. 2", "href": "{{ELI}}#art-z2_abs-z2" },
      { "label": "§2 Abs. 3", "href": "{{ELI}}#art-z2_abs-z3" }
    ]
  },
  "vervollst": {
    "details": "Innerhalb eines Monats nach Aufforderung vervollständigt?",
    "refs": [{ "label": "§7 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "ladung": {
    "details": "Folgt der Antragsteller der Ladung zur mündlichen Anhörung? Sonst wird nach Aktenlage entschieden.",
    "refs": [{ "label": "§7 Abs. 2", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "anerkannt": {
    "details": "Anerkennung als Kriegsdienstverweigerin bzw. Kriegsdienstverweigerer.",
    "refs": [{ "label": "§5", "href": "{{ELI}}#art-z5" }]
  },
  "eingang": {
    "details": "Bestätigt den Eingang, nimmt den Antrag zur Grundakte der Personalakte und leitet sie dem Bundesamt zu: unverzüglich, bei ungedienten Wehrpflichtigen sobald der Musterungsbescheid unanfechtbar ist. Bei Berufs- und Zeitsoldaten mit Stellungnahme der oder des Disziplinarvorgesetzten und der personalbearbeitenden Stelle.",
    "refs": [{ "label": "§2 Abs. 6", "href": "{{ELI}}#art-z2_abs-z6" }]
  },
  "vorrang": {
    "details": "Vorrangig entschieden wird über Anträge von Soldatinnen und Soldaten, einberufenen oder als Ersatz benachrichtigten ungedienten Wehrpflichtigen sowie zu einer befristeten Übung oder Wehrübung einberufenen Reservistinnen und Reservisten.",
    "refs": [{ "label": "§4", "href": "{{ELI}}#art-z4" }]
  },
  "vollstaendig": {
    "details": "Ist der Antrag vollständig? Sonst wird zur Vervollständigung aufgefordert.",
    "refs": [
      { "label": "§2 Abs. 2", "href": "{{ELI}}#art-z2_abs-z2" },
      { "label": "§5 Nr. 1", "href": "{{ELI}}#art-z5" }
    ]
  },
  "abl2": {
    "refs": [{ "label": "§7 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "musterung": {
    "details": "Verweigert der Antragsteller die Musterung?",
    "refs": [{ "label": "§7 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "abl1": {
    "refs": [{ "label": "§7 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "beweg": {
    "details": "Sind die dargelegten Beweggründe geeignet, das Recht auf Kriegsdienstverweigerung zu begründen?",
    "refs": [{ "label": "§5 Nr. 2", "href": "{{ELI}}#art-z5" }]
  },
  "abl3": {
    "details": "Die Beweggründe vermögen das Recht auch nach schriftlicher und ggf. mündlicher Anhörung nicht zu begründen.",
    "refs": [{ "label": "§7 Abs. 1 Nr. 3", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "zweifel": {
    "details": "Begründen das tatsächliche Gesamtvorbringen und die dem Bundesamt bekannten sonstigen Tatsachen Zweifel an der Wahrheit der Angaben?",
    "refs": [{ "label": "§5 Nr. 3", "href": "{{ELI}}#art-z5" }]
  },
  "schriftlich": {
    "details": "Gelegenheit, sich binnen eines Monats ergänzend zu äußern und die Angaben zu belegen. Gegebenenfalls Führungszeugnis, wenn Zweifel dadurch aufklärbar sind, mit Unterrichtung; keine darüber hinausgehende Tatsachenaufklärung.",
    "refs": [
      { "label": "§6 Abs. 1 S. 1", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 Abs. 3", "href": "{{ELI}}#art-z6_abs-z3" },
      { "label": "§6 Abs. 4", "href": "{{ELI}}#art-z6_abs-z4" }
    ]
  },
  "befragung": {
    "details": "Bestehen weiterhin Zweifel und befragt das Bundesamt mündlich? Dann wird der Antragsteller geladen.",
    "refs": [{ "label": "§6 Abs. 1 S. 2", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "muendlich": {
    "details": "Nicht öffentlich, mit Protokoll. Die notwendigen Auslagen werden erstattet.",
    "refs": [
      { "label": "§6 Abs. 2", "href": "{{ELI}}#art-z6_abs-z2" },
      { "label": "§6 Abs. 5", "href": "{{ELI}}#art-z6_abs-z5" }
    ]
  },
  "zweifel3": {
    "refs": [{ "label": "§5 Nr. 3", "href": "{{ELI}}#art-z5" }]
  },
  "abl4": {
    "details": "Die Zweifel sind trotz schriftlicher oder mündlicher Anhörung nicht ausgeräumt.",
    "refs": [{ "label": "§7 Abs. 1 Nr. 4", "href": "{{ELI}}#art-z7_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller/in"]
        antrag(["Antrag auf Anerkennung"])

        ladung{"Folgt der Ladung?"}
        anerkannt(["Anerkennung"])
    end

    subgraph BAPersBw["Bundesamt für das Personalmanagement der Bundeswehr"]
        eingang["Eingangsbestätigung<br/>und Weiterleitung"]
    end

    subgraph BAFzA["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"]
        vorrang["Vorrang bestimmter Anträge"]
        vollstaendig{"Antrag vollständig?"}
        vervollst{"Binnen 1 Monat<br/>vervollständigt?"}
        abl2(["Ablehnung: unvollständig"])
        musterung{"Musterung verweigert?"}
        abl1(["Ablehnung: Musterung<br/>verweigert"])
        beweg{"Beweggründe geeignet?"}
        abl3(["Ablehnung: Beweggründe<br/>ungeeignet"])
        zweifel{"Zweifel an der Wahrheit<br/>der Angaben?"}
        schriftlich["Schriftliche Anhörung"]
        befragung{"Weiterhin Zweifel,<br/>mündliche Befragung?"}
        muendlich["Mündliche Anhörung"]
        zweifel3{"Zweifel ausgeräumt?"}
        abl4(["Ablehnung: Zweifel<br/>nicht ausgeräumt"])
    end

    antrag --> eingang
    eingang --> vorrang
    vorrang --> vollstaendig
    vollstaendig -->|"Nein: Aufforderung"| vervollst
    vervollst -->|Nein| abl2
    vervollst -->|Ja| musterung
    vollstaendig -->|Ja| musterung
    musterung -->|Ja| abl1
    musterung -->|Nein| beweg
    beweg -->|Nein| abl3
    beweg -->|Ja| zweifel
    zweifel -->|Nein| anerkannt
    zweifel -->|Ja| schriftlich
    schriftlich --> befragung
    befragung -->|Nein| zweifel3
    befragung -->|"Ja: Ladung"| ladung
    ladung -->|Ja| muendlich
    ladung -->|"Nein: nach Aktenlage"| zweifel3
    muendlich --> zweifel3
    zweifel3 -->|Ja| anerkannt
    zweifel3 -->|Nein| abl4

    style abl1 fill:#f8d7da,stroke:#c0392b
    style abl2 fill:#f8d7da,stroke:#c0392b
    style abl3 fill:#f8d7da,stroke:#c0392b
    style abl4 fill:#f8d7da,stroke:#c0392b
    style anerkannt fill:#d4edda,stroke:#2d8a4a
`;export{e as default};