var e=`---
summary: "Welche Handlungen bei unerlaubter Beteiligung an Rennwetten als Straftat oder als Ordnungswidrigkeit einzustufen sind, etwa der Betrieb eines Totalisators ohne Erlaubnis oder das unerlaubte Verbreiten von Rennvoraussagen."
nodes: {
  "STRAF1": {
    "details": "Wer ohne Erlaubnis einen Totalisator betreibt oder gewerbsmäßig Rennwetten abschließt oder vermittelt, wird mit Freiheitsstrafe bis zu zwei Jahren oder mit Geldstrafe bestraft.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "ZUGELASSEN": {
    "details": "Wer gewerbsmäßig zum Abschluss oder zur Vermittlung auffordert, sich dazu erbietet oder Angebote entgegennimmt: Handelt es sich um einen zugelassenen Wettunternehmer oder dessen erlaubten Vermittler im Auftrag?",
    "refs": [{ "label": "§4 II S.2", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "STRAF2": {
    "details": "Freiheitsstrafe bis zu sechs Monaten oder Geldstrafe bis zu 180 Tagessätzen.",
    "refs": [{ "label": "§4 II S.1", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "KEIN_VERSTOSS": {
    "refs": [{ "label": "§4 II S.2", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "OWI1": {
    "details": "Ein Buchmacher oder Gehilfe schließt oder vermittelt Wetten außerhalb der erlaubten Örtlichkeiten.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "REDAKTION": {
    "details": "Wer gegen Entgelt Voraussagen über den Ausgang von Rennen verbreitet: Handelt es sich um eine redaktionelle Veröffentlichung in einer periodisch erscheinenden Druckschrift, die nicht überwiegend der Verbreitung von Voraussagen dient?",
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "KEINE_OWI": {
    "details": "Die Ausnahme greift; es liegt keine Ordnungswidrigkeit vor.",
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "OWI2": {
    "details": "Verbreiten von Voraussagen über den Ausgang von Rennen gegen Entgelt.",
    "refs": [{ "label": "§5 II Nr.2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "OWI3": {
    "details": "Sonstiges pflichtwidriges Verhalten: unerlaubte Werbung für den Wettabschluss, Duldung in nicht zugelassenen Räumen, Verstoß gegen Aufzeichnungs- oder Mitteilungspflichten.",
    "refs": [{ "label": "§5 II Nr.1, 3-5", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "BUSSGELD": {
    "details": "Die Ordnungswidrigkeit kann mit einer Geldbuße bis zu 5.000 Euro geahndet werden.",
    "refs": [{ "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" }]
  }
}
---
flowchart TD
    S0(["Unerlaubte Beteiligung an Rennwetten"])
    START{"Welche Handlung liegt vor?"}
    STRAF1(["Straftat: bis 2 Jahre<br/>oder Geldstrafe"])
    ZUGELASSEN{"Zugelassener Unternehmer<br/>oder Vermittler?"}
    STRAF2(["Straftat: bis 6 Monate<br/>oder Geldstrafe"])
    KEIN_VERSTOSS(["Kein Verbotsverstoß"])
    OWI1["Ordnungswidrigkeit"]
    REDAKTION{"Redaktionelle<br/>Veröffentlichung?"}
    KEINE_OWI(["Keine Ordnungswidrigkeit"])
    OWI2["Ordnungswidrigkeit"]
    OWI3["Ordnungswidrigkeit"]
    BUSSGELD(["Geldbuße bis 5.000 Euro"])

    S0 --> START
    START -->|"Wetten ohne Erlaubnis"| STRAF1
    START -->|"Aufforderung zu Wetten"| ZUGELASSEN
    ZUGELASSEN -->|Nein| STRAF2
    ZUGELASSEN -->|Ja| KEIN_VERSTOSS
    START -->|"Außerhalb erlaubter Orte"| OWI1
    START -->|"Entgeltliche Voraussagen"| REDAKTION
    REDAKTION -->|Ja| KEINE_OWI
    REDAKTION -->|Nein| OWI2
    START -->|"Sonstige Pflichtverstöße"| OWI3
    OWI1 --> BUSSGELD
    OWI2 --> BUSSGELD
    OWI3 --> BUSSGELD

    style STRAF1 fill:#f8d7da,stroke:#c0392b
    style STRAF2 fill:#f8d7da,stroke:#c0392b
    style BUSSGELD fill:#fff3cd,stroke:#c9a227
    style KEIN_VERSTOSS fill:#d4edda,stroke:#2d8a4a
    style KEINE_OWI fill:#d4edda,stroke:#2d8a4a
`;export{e as default};