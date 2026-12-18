var e=`---
summary: "Das Prüfschema der Ausschlussgründe nach §§3 bis 6 IFG: Schutz besonderer öffentlicher Belange, des behördlichen Entscheidungsprozesses, des geistigen Eigentums und von Betriebs- oder Geschäftsgeheimnissen sowie personenbezogener Daten, mit teilweiser Stattgabe nach §7 Abs. 2."
nodes: {
  "start": {
    "details": "Der Anspruch nach dem IFG ist eröffnet. Greift ein Ausschlussgrund nur für einen Teil, wird stattgegeben, soweit dies ohne Preisgabe geheimhaltungsbedürftiger Informationen möglich ist.",
    "refs": [
      { "label": "§1 Abs. 1", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§7 Abs. 2", "href": "{{ELI}}#art-z7_abs-z2" }
    ]
  },
  "oeffentlich": {
    "refs": [{ "label": "§3 Nr. 1-8", "href": "{{ELI}}#art-z3" }]
  },
  "aus3": {
    "details": "Kein Anspruch, z.B. bei internationalen Beziehungen, öffentlicher Sicherheit, Beratungen von Behörden, Geheimhaltungspflichten, fiskalischen Interessen oder Nachrichtendiensten.",
    "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }]
  },
  "entscheidung": {
    "details": "Geht es um einen Entwurf oder die unmittelbare Vorbereitung einer Entscheidung, deren Erfolg durch vorzeitige Bekanntgabe vereitelt würde? Beweisergebnisse, Gutachten und Stellungnahmen Dritter dienen in der Regel nicht der unmittelbaren Vorbereitung.",
    "refs": [
      { "label": "§4 Abs. 1 S. 1", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4 Abs. 1 S. 2", "href": "{{ELI}}#art-z4_abs-z1" }
    ]
  },
  "aus4": {
    "details": "Der Antrag soll abgelehnt werden, soweit und solange dies der Fall ist. Über den Abschluss des Verfahrens wird informiert.",
    "refs": [
      { "label": "§4 Abs. 1 S. 1", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§4 Abs. 2", "href": "{{ELI}}#art-z4_abs-z2" }
    ]
  },
  "eigentum": {
    "details": "Steht der Schutz geistigen Eigentums entgegen?",
    "refs": [{ "label": "§6 S. 1", "href": "{{ELI}}#art-z6" }]
  },
  "aus6a": {
    "refs": [{ "label": "§6 S. 1", "href": "{{ELI}}#art-z6" }]
  },
  "geheimnis": {
    "refs": [{ "label": "§6 S. 2", "href": "{{ELI}}#art-z6" }]
  },
  "einwilligung6": {
    "details": "Hat der Betroffene eingewilligt?",
    "refs": [{ "label": "§6 S. 2", "href": "{{ELI}}#art-z6" }]
  },
  "aus6b": {
    "refs": [{ "label": "§6 S. 2", "href": "{{ELI}}#art-z6" }]
  },
  "personen": {
    "details": "Sind personenbezogene Daten eines Dritten betroffen?",
    "refs": [{ "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "besondere": {
    "details": "Handelt es sich um besondere Kategorien personenbezogener Daten nach Art. 9 Abs. 1 DSGVO?"
  },
  "aus5a": {
    "details": "Übermittlung nur bei ausdrücklicher Einwilligung des Dritten.",
    "refs": [{ "label": "§5 Abs. 1 S. 2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "bearbeiter": {
    "details": "Geht es nur um Name, Titel, Grad, Berufs- und Funktionsbezeichnung, Büroanschrift und -telefonnummer von Bearbeitern, als Ausdruck amtlicher Tätigkeit? Dann ist der Zugang nicht ausgeschlossen.",
    "refs": [{ "label": "§5 Abs. 4", "href": "{{ELI}}#art-z5_abs-z4" }]
  },
  "einwilligung5": {
    "details": "Hat der Dritte eingewilligt?",
    "refs": [{ "label": "§5 Abs. 1 S. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "dienst": {
    "details": "Betrifft die Information das Dienst-, Amts- oder Mandatsverhältnis des Dritten oder ein Berufs- bzw. Amtsgeheimnis?",
    "refs": [{ "label": "§5 Abs. 2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "aus5b": {
    "details": "Das Informationsinteresse überwiegt nicht; kein Zugang.",
    "refs": [{ "label": "§5 Abs. 2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "abwaegung": {
    "details": "Überwiegt das Informationsinteresse das schutzwürdige Interesse des Dritten? In der Regel ja bei Name, Titel, Grad, Berufs- und Funktionsbezeichnung sowie Büroanschrift und -telefonnummer von Gutachtern, Sachverständigen oder ähnlichen, die in einem Verfahren Stellung genommen haben.",
    "refs": [
      { "label": "§5 Abs. 1 S. 1", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 Abs. 3", "href": "{{ELI}}#art-z5_abs-z3" }
    ]
  },
  "aus5c": {
    "refs": [{ "label": "§5 Abs. 1 S. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "zugang": {
    "details": "Kein Ausschlussgrund: Der Zugang ist zu gewähren.",
    "refs": [{ "label": "§7 Abs. 5", "href": "{{ELI}}#art-z7_abs-z5" }]
  }
}
---
flowchart TD
    start(["Anspruch nach dem IFG eröffnet"])
    oeffentlich{"Besonderer öffentlicher<br/>Belang berührt?"}
    aus3(["Kein Anspruch"])
    entscheidung{"Vorbereitung einer<br/>Entscheidung?"}
    aus4(["Ablehnung, soweit<br/>und solange"])
    eigentum{"Geistiges Eigentum?"}
    aus6a(["Kein Anspruch"])
    geheimnis{"Betriebs- oder<br/>Geschäftsgeheimnis?"}
    einwilligung6{"Einwilligung des<br/>Betroffenen?"}
    aus6b(["Kein Zugang"])
    personen{"Personenbezogene<br/>Daten Dritter?"}
    besondere{"Besondere Kategorien<br/>personenbezogener Daten?"}
    aus5a(["Nur mit ausdrücklicher<br/>Einwilligung"])
    bearbeiter{"Nur Bearbeiterdaten?"}
    einwilligung5{"Einwilligung<br/>des Dritten?"}
    dienst{"Dienstverhältnis oder<br/>Berufsgeheimnis?"}
    aus5b(["Kein Zugang"])
    abwaegung{"Informationsinteresse<br/>überwiegt?"}
    aus5c(["Kein Zugang zu den<br/>personenbezogenen Daten"])
    zugang(["Zugang ist zu gewähren"])

    start --> oeffentlich
    oeffentlich -->|Ja| aus3
    oeffentlich -->|Nein| entscheidung
    entscheidung -->|Ja| aus4
    entscheidung -->|Nein| eigentum
    eigentum -->|Ja| aus6a
    eigentum -->|Nein| geheimnis
    geheimnis -->|Ja| einwilligung6
    einwilligung6 -->|Nein| aus6b
    einwilligung6 -->|Ja| personen
    geheimnis -->|Nein| personen
    personen -->|Nein| zugang
    personen -->|Ja| besondere
    besondere -->|Ja| aus5a
    besondere -->|Nein| bearbeiter
    bearbeiter -->|"Ja: nicht<br/>ausgeschlossen"| zugang
    bearbeiter -->|Nein| einwilligung5
    einwilligung5 -->|Ja| zugang
    einwilligung5 -->|Nein| dienst
    dienst -->|Ja| aus5b
    dienst -->|Nein| abwaegung
    abwaegung -->|Nein| aus5c
    abwaegung -->|Ja| zugang

    style zugang fill:#d4edda,stroke:#2d8a4a
    style aus3 fill:#f8d7da,stroke:#c0392b
    style aus4 fill:#f8d7da,stroke:#c0392b
    style aus6a fill:#f8d7da,stroke:#c0392b
    style aus6b fill:#f8d7da,stroke:#c0392b
    style aus5a fill:#fff3cd,stroke:#c9a227
    style aus5b fill:#f8d7da,stroke:#c0392b
    style aus5c fill:#f8d7da,stroke:#c0392b
`;export{e as default};