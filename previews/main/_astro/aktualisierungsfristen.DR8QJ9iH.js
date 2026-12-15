var e=`---
summary: "Die Fristen für die Aktualisierung der von den Landesjustizverwaltungen an das Unternehmensregister übermittelten Indexdaten nach § 5 URV, die je nach Art der Eintragung unverzüglich oder täglich erfolgen muss."
nodes: {
  "START": {
    "details": "Die Landesjustizverwaltung übermittelt Daten an das Unternehmensregister im Wege der Datenfernübertragung.",
    "refs": [{ "label": "§4", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "VERB": {
    "details": "Übermittlung über eine nach dem Stand der Technik gesicherte, vereinbarte Verbindung in einem vereinbarten strukturierten Format.",
    "refs": [{ "label": "§5 I-II", "href": "{{ELI}}#art-z5" }]
  },
  "SOFORT": {
    "details": "Bei Eintragungen im Handels-, Genossenschafts-, Gesellschafts- oder Partnerschaftsregister (§ 6) sind die Änderungen unverzüglich zu übermitteln.",
    "refs": [{ "label": "§5 III S.1", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "TAEGLICH1": {
    "details": "Registerbekanntmachungen (§ 7) sind täglich zu aktualisieren.",
    "refs": [{ "label": "§5 III S.2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "TAEGLICH2": {
    "details": "Insolvenzbekanntmachungen (§ 8) sind täglich zu aktualisieren.",
    "refs": [{ "label": "§5 III S.2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Q2": {
    "details": "Ist in Absprache mit der registerführenden Stelle eine häufigere Aktualisierung oder eine vollständige Neuübermittlung möglich, ohne dass der Betrieb beeinträchtigt wird?",
    "refs": [{ "label": "§5 III S.3", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "HAEUF": {
    "details": "Häufigere Aktualisierung bzw. vollständige Neuübermittlung.",
    "refs": [{ "label": "§5 III S.3", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "ENDE": {
    "details": "Die reguläre Aktualisierungsfrist bleibt maßgeblich."
  }
}
---
flowchart TD
    START(["Datenübermittlung durch<br/>Landesjustizverwaltung"])
    VERB["Gesicherte Übermittlung"]
    Q1{"Art der Indexdaten?"}
    SOFORT["Unverzügliche Übermittlung"]
    TAEGLICH1["Tägliche Aktualisierung"]
    TAEGLICH2["Tägliche Aktualisierung"]
    Q2{"Häufiger nach Absprache?"}
    HAEUF["Häufigere Aktualisierung"]
    ENDE(["Aktualisierungsfrist maßgeblich"])

    START --> VERB
    VERB --> Q1
    Q1 -->|"Registereintragungen"| SOFORT
    Q1 -->|"Registerbekanntmachungen"| TAEGLICH1
    Q1 -->|"Insolvenzbekanntmachungen"| TAEGLICH2
    SOFORT --> Q2
    TAEGLICH1 --> Q2
    TAEGLICH2 --> Q2
    Q2 -->|Ja| HAEUF
    Q2 -->|Nein| ENDE
    HAEUF --> ENDE

    style SOFORT fill:#fff3cd,stroke:#c9a227
    style TAEGLICH1 fill:#fff3cd,stroke:#c9a227
    style TAEGLICH2 fill:#fff3cd,stroke:#c9a227
    style ENDE fill:#d4edda,stroke:#2d8a4a
`;export{e as default};