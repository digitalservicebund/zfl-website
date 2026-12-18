var e=`---
summary: "Unter welchen Voraussetzungen Personen, deren Qualifikation aus EU, EWR oder Schweiz einem Pflegeberuf nur teilweise entspricht, eine Erlaubnis zur partiellen Berufsausübung oder eine Genehmigung für vorübergehende Dienstleistungen erhalten."
nodes: {
  "start": {
    "details": "Antrag bei der Behörde des Landes, in dem die Tätigkeit ausgeübt bzw. die Dienstleistung erbracht werden soll.",
    "refs": [{ "label": "§52 Ia", "href": "{{ELI}}#art-z52_abs-z1a" }]
  },
  "ziel": {
    "details": "Soll der Beruf dauerhaft ausgeübt werden (§48a) oder vorübergehend und gelegentlich als Dienstleistung (§48b)?",
    "refs": [
      { "label": "§48a", "href": "{{ELI}}#art-z48a" },
      { "label": "§48b", "href": "{{ELI}}#art-z48b" }
    ]
  },
  "staat": {
    "refs": [{ "label": "§48b I Nr.1", "href": "{{ELI}}#art-z48b_abs-z1" }]
  },
  "niedergelassen": {
    "details": "In einem dieser Staaten rechtmäßig niedergelassen?",
    "refs": [{ "label": "§48b I Nr.2", "href": "{{ELI}}#art-z48b_abs-z1" }]
  },
  "regl": {
    "details": "Ist der Beruf im Niederlassungsstaat reglementiert?",
    "refs": [{ "label": "§48b I Nr.2 a", "href": "{{ELI}}#art-z48b_abs-z1" }]
  },
  "praxis": {
    "details": "Mindestens 1 Jahr Berufspraxis in den letzten 10 Jahren?",
    "refs": [{ "label": "§48b I Nr.2 b", "href": "{{ELI}}#art-z48b_abs-z1" }]
  },
  "n1": {
    "details": "Ist die Person in EU, EWR oder Schweiz uneingeschränkt qualifiziert für eine Tätigkeit, die einem Pflegeberuf nur partiell entspricht?",
    "refs": [{ "label": "§48a I Nr.1", "href": "{{ELI}}#art-z48a_abs-z1" }]
  },
  "n2": {
    "details": "Sind die Unterschiede so groß, dass Anpassungsmaßnahmen einer vollständigen Ausbildung gleichkämen?",
    "refs": [{ "label": "§48a I Nr.2", "href": "{{ELI}}#art-z48a_abs-z1" }]
  },
  "n3": {
    "details": "Umfasst die Tätigkeit vorbehaltene Aufgaben nach §4?",
    "refs": [{ "label": "§48a I Nr.3", "href": "{{ELI}}#art-z48a_abs-z1" }]
  },
  "n4": {
    "details": "Sind die Voraussetzungen nach §2 Nr.2-4 erfüllt?",
    "refs": [{ "label": "§48a I Nr.4", "href": "{{ELI}}#art-z48a_abs-z1" }]
  },
  "schutz": {
    "details": "Steht der Patientenschutz oder der Schutz der öffentlichen Gesundheit entgegen?",
    "refs": [{ "label": "§48a II Nr.1", "href": "{{ELI}}#art-z48a_abs-z2" }]
  },
  "auto": {
    "refs": [{ "label": "§48a II Nr.2", "href": "{{ELI}}#art-z48a_abs-z2" }]
  },
  "neinDL": {
    "details": "Keine Genehmigung zur Dienstleistungserbringung.",
    "refs": [{ "label": "§48b I", "href": "{{ELI}}#art-z48b_abs-z1" }]
  },
  "versagt": {
    "details": "Die Erlaubnis bzw. Genehmigung darf nicht erteilt werden.",
    "refs": [{ "label": "§48a II", "href": "{{ELI}}#art-z48a_abs-z2" }]
  },
  "erlaubnis": {
    "details": "Beschränkt auf die nachgewiesenen Tätigkeiten. Ausgeübt wird unter der Berufsbezeichnung des Herkunftsstaats mit Hinweis auf Staat und Tätigkeit, im Umfang der Erlaubnis mit gleichen Rechten und Pflichten. Rücknahme, Widerruf und Ruhen richten sich nach §3.",
    "refs": [
      { "label": "§48a I", "href": "{{ELI}}#art-z48a_abs-z1" },
      { "label": "§48a III", "href": "{{ELI}}#art-z48a_abs-z3" },
      { "label": "§48a IV", "href": "{{ELI}}#art-z48a_abs-z4" },
      { "label": "§48a V", "href": "{{ELI}}#art-z48a_abs-z5" },
      { "label": "§48a VI", "href": "{{ELI}}#art-z48a_abs-z6" }
    ]
  },
  "genehmigung": {
    "details": "Genehmigung zur Dienstleistungserbringung im Rahmen partieller Berufsausübung, im Umfang der Genehmigung mit gleichen Rechten und Pflichten. Die Meldung nach §46, die Bezeichnung nach §48a IV, §3 und §44 II, III gelten entsprechend.",
    "refs": [
      { "label": "§48b I", "href": "{{ELI}}#art-z48b_abs-z1" },
      { "label": "§48b II", "href": "{{ELI}}#art-z48b_abs-z2" },
      { "label": "§48b III", "href": "{{ELI}}#art-z48b_abs-z3" }
    ]
  }
}
---
flowchart TD
    start(["Antrag auf partielle<br/>Berufsausübung"])
    ziel{"Dauerhaft oder<br/>Dienstleistung?"}
    staat{"Staatsangehörige von<br/>EU, EWR oder Schweiz?"}
    niedergelassen{"Dort rechtmäßig<br/>niedergelassen?"}
    regl{"Beruf dort<br/>reglementiert?"}
    praxis{"1 Jahr Berufspraxis?"}
    n1{"Qualifiziert für<br/>Teil des Berufs?"}
    n2{"Ausgleich käme voller<br/>Ausbildung gleich?"}
    n3{"Vorbehaltene<br/>Aufgaben umfasst?"}
    n4{"Übrige Voraussetzungen<br/>erfüllt?"}
    schutz{"Patientenschutz<br/>steht entgegen?"}
    auto{"Automatische<br/>Anerkennung möglich?"}
    nein(["Keine Erlaubnis<br/>bzw. Genehmigung"])
    neinDL(["Keine Genehmigung"])
    versagt(["Darf nicht erteilt werden"])
    erlaubnis(["Erlaubnis zur partiellen<br/>Berufsausübung"])
    genehmigung(["Genehmigung zur<br/>Dienstleistung"])

    start --> ziel
    ziel -->|Dauerhaft| n1
    ziel -->|Dienstleistung| staat
    staat -->|Ja| niedergelassen
    staat -->|Nein| neinDL
    niedergelassen -->|Ja| regl
    niedergelassen -->|Nein| neinDL
    regl -->|Ja| n1
    regl -->|Nein| praxis
    praxis -->|Ja| n1
    praxis -->|Nein| neinDL
    n1 -->|Ja| n2
    n1 -->|Nein| nein
    n2 -->|Ja| n3
    n2 -->|Nein| nein
    n3 -->|Ja| n4
    n3 -->|Nein| nein
    n4 -->|Ja| schutz
    n4 -->|Nein| nein
    schutz -->|Ja| versagt
    schutz -->|"Nein: dauerhaft"| auto
    schutz -->|"Nein: Dienstleistung"| genehmigung
    auto -->|Ja| versagt
    auto -->|Nein| erlaubnis

    style erlaubnis fill:#d4edda,stroke:#2d8a4a
    style genehmigung fill:#d4edda,stroke:#2d8a4a
    style neinDL fill:#f8d7da,stroke:#c0392b
    style nein fill:#f8d7da,stroke:#c0392b
    style versagt fill:#f8d7da,stroke:#c0392b
`;export{e as default};