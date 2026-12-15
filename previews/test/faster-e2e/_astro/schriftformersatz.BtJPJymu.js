var e=`---
summary: "Die Schutzmechanismen bei der elektronischen Abgabe von Erklärungen über Verwaltungsportale und wann dadurch die gesetzliche Schriftform ersetzt wird."
nodes: {
  "B": {
    "details": "Dient die Verwaltungsleistung der Ausführung von Bundesgesetzen oder der Durchführung unmittelbar geltender EU-Rechtsakte mit Bundeskompetenz, ohne abweichende bundesgesetzliche Regelung?",
    "refs": [{ "label": "§9a I", "href": "{{ELI}}#art-z9a_abs-z1" }]
  },
  "Z": {
    "details": "Die Grundsätze dieser Vorschrift sind nicht anwendbar; andere Regelungen sind maßgeblich."
  },
  "C": {
    "details": "Vor der Abgabe erhält der Nutzer Gelegenheit, die Erklärung auf Vollständigkeit und Richtigkeit zu prüfen.",
    "refs": [{ "label": "§9a II", "href": "{{ELI}}#art-z9a_abs-z2" }]
  },
  "D": {
    "details": "Der Nutzer wird durch geeignete Maßnahmen vor einer übereilten Abgabe gewarnt.",
    "refs": [{ "label": "§9a III", "href": "{{ELI}}#art-z9a_abs-z3" }]
  },
  "F": {
    "details": "Nach der Abgabe erhält der Nutzer eine Kopie seiner Erklärung zum Abruf.",
    "refs": [{ "label": "§9a IV", "href": "{{ELI}}#art-z9a_abs-z4" }]
  },
  "G": {
    "details": "Hat der Nutzer den Identitätsnachweis nach § 3 Absatz 4 über ein Nutzerkonto erbracht und die Erklärung, für die Schriftform vorgeschrieben ist, über ein Online-Formular abgegeben?",
    "refs": [{ "label": "§9a V", "href": "{{ELI}}#art-z9a_abs-z5" }]
  },
  "H": {
    "refs": [{ "label": "§9a V", "href": "{{ELI}}#art-z9a_abs-z5" }]
  },
  "I": {
    "details": "Wird stattdessen ein elektronischer Verwaltungsakt oder ein sonstiges elektronisches Dokument der Behörde mit qualifiziertem elektronischem Siegel an das Postfach des Nutzerkontos übermittelt?",
    "refs": [{ "label": "§9a VI", "href": "{{ELI}}#art-z9a_abs-z6" }]
  },
  "J": {
    "refs": [{ "label": "§9a VI", "href": "{{ELI}}#art-z9a_abs-z6" }]
  },
  "K": {
    "details": "Das gesetzliche Schriftformerfordernis bleibt bestehen."
  }
}
---
flowchart TD
    A(["Erklärung per Online-Formular<br/>im Verwaltungsportal"])
    B{"Bundesgesetz oder<br/>EU-Rechtsakt?"}
    Z(["Vorschrift nicht anwendbar"])
    C["Prüfung vor Abgabe"]
    D["Warnung vor<br/>übereilter Abgabe"]
    E["Erklärung wird abgegeben"]
    F["Kopie zum Abruf"]
    G{"Nutzerkonto und<br/>Online-Formular?"}
    H(["Schriftform ersetzt"])
    I{"Dokument mit Siegel<br/>ans Postfach?"}
    J(["Schriftform ersetzt"])
    K(["Schriftform nicht ersetzt"])

    A --> B
    B -->|Nein| Z
    B -->|Ja| C
    C --> D
    D --> E
    E --> F
    F --> G
    G -->|Ja| H
    G -->|Nein| I
    I -->|Ja| J
    I -->|Nein| K

    style Z fill:#fff3cd,stroke:#c9a227
    style H fill:#d4edda,stroke:#2d8a4a
    style J fill:#d4edda,stroke:#2d8a4a
    style K fill:#f8d7da,stroke:#c0392b
`;export{e as default};