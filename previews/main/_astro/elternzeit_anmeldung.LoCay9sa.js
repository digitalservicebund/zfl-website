var e=`---
summary: "Die Anmeldefristen für die Elternzeit nach § 16 BEEG je nach Zeitraum, mögliche Ausnahmen bei dringenden Gründen und die Regeln für die Verteilung der Elternzeit auf mehrere Abschnitte."
nodes: {
  "B": {
    "details": "Für welchen Zeitraum soll die Elternzeit genommen werden: bis zum vollendeten 3. Lebensjahr des Kindes oder zwischen dem 3. Geburtstag und dem vollendeten 8. Lebensjahr?",
    "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "C": {
    "details": "Spätestens 7 Wochen vor Beginn, in Textform beim Arbeitgeber, mit Festlegung für 2 Jahre.",
    "refs": [{ "label": "§16 I S.1 Nr. 1, S.2", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "D": {
    "details": "Spätestens 13 Wochen vor Beginn, in Textform beim Arbeitgeber.",
    "refs": [{ "label": "§16 I S.1 Nr. 2", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "E": {
    "details": "Liegen dringende Gründe für eine kürzere Frist vor?",
    "refs": [{ "label": "§16 I S.3", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "F": {
    "details": "Ausnahmsweise ist eine angemessene kürzere Frist möglich.",
    "refs": [{ "label": "§16 I S.3", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "H": {
    "details": "Konnte die Frist aus einem nicht zu vertretenden Grund nicht rechtzeitig eingehalten werden (Anschluss an Mutterschutz)?",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "I": {
    "details": "Die Anmeldung kann innerhalb einer Woche nach Wegfall des Grundes nachgeholt werden.",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "J": {
    "details": "Soll die Elternzeit auf mehrere Zeitabschnitte verteilt werden?",
    "refs": [{ "label": "§16 I S.6, 7", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "K": {
    "details": "Verteilung ohne Zustimmung des Arbeitgebers zulässig.",
    "refs": [{ "label": "§16 I S.6", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "L": {
    "details": "Liegt der weitere Abschnitt zwischen dem 3. und 8. Geburtstag des Kindes?",
    "refs": [{ "label": "§16 I S.7", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "M": {
    "details": "Der Arbeitgeber kann binnen 8 Wochen nach Zugang aus dringenden betrieblichen Gründen ablehnen.",
    "refs": [{ "label": "§16 I S.7", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "N": {
    "details": "Nur mit Zustimmung des Arbeitgebers zulässig.",
    "refs": [{ "label": "§16 I S.6", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "Z": {
    "refs": [{ "label": "§16", "href": "{{ELI}}#art-z16" }]
  }
}
---
flowchart TD
    A(["Arbeitnehmer/in möchte<br/>Elternzeit beanspruchen"])
    B{"Zeitraum der Elternzeit?"}
    C["Anmeldung 7 Wochen vorher"]
    D["Anmeldung 13 Wochen vorher"]
    E{"Dringende Gründe?"}
    F["Kürzere Frist möglich"]
    G["Regelfrist gilt"]
    H{"Frist unverschuldet<br/>versäumt?"}
    I["Nachholung binnen<br/>einer Woche"]
    J{"Mehrere Abschnitte?"}
    K["Ohne Zustimmung zulässig"]
    L{"Zwischen 3. und 8.<br/>Geburtstag?"}
    M["Ablehnung binnen<br/>8 Wochen möglich"]
    N["Nur mit Zustimmung"]
    Z(["Elternzeit wirksam angemeldet"])

    A --> B
    B -->|"Bis 3. Geburtstag"| C
    B -->|"3. bis 8. Geburtstag"| D
    C --> E
    D --> E
    E -->|Ja| F
    E -->|Nein| G
    F --> H
    G --> H
    H -->|Ja| I
    H -->|Nein| J
    I --> J
    J -->|"Bis zu 3 Abschnitte"| K
    J -->|"Weiterer (4.) Abschnitt"| L
    L -->|Ja| M
    L -->|Nein| N
    K --> Z
    M --> Z
    N --> Z

    style Z fill:#d4edda,stroke:#2d8a4a
`;export{e as default};