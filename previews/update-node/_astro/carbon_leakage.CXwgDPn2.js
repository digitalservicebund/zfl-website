var e=`---
summary: "Wie ein von Carbon Leakage betroffenes Unternehmen nach §11 BEHG eine Billigkeitsleistung wegen unzumutbarer Härte beantragen kann und wie eine Rechtsverordnung zu Carbon-Leakage-Schutzmaßnahmen im Zustimmungsverfahren des Bundestages zustande kommt."
nodes: {
  "A": {
    "details": "Die Einführung des Brennstoffemissionshandels führt für ein betroffenes Unternehmen (und verbundene Unternehmen) zu einer unzumutbaren Härte.",
    "refs": [{ "label": "§11 Abs. 1 S. 1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "B": {
    "details": "Ist das Unternehmen selbst Verantwortlicher im Sinne des § 3 Nr. 3?",
    "refs": [{ "label": "§11 Abs. 1 S. 2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Z1": {
    "details": "Kein Anspruch auf Billigkeitsleistung.",
    "refs": [{ "label": "§11 Abs. 1 S. 2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "C": {
    "details": "Machen die Brennstoffkosten mehr als 20 % der betriebswirtschaftlichen Gesamtkosten oder die Zusatzkosten mehr als 20 % der Bruttowertschöpfung aus?",
    "refs": [{ "label": "§11 Abs. 1 S. 3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Z2": {
    "details": "In der Regel liegt keine unzumutbare Härte vor.",
    "refs": [{ "label": "§11 Abs. 1 S. 3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D": {
    "details": "Antrag auf Billigkeitsleistung bei der zuständigen Behörde.",
    "refs": [{ "label": "§11 Abs. 1 S. 1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "E": {
    "details": "Liegt eine beihilferechtliche Genehmigung der Europäischen Kommission im Einzelfall vor?",
    "refs": [{ "label": "§11 Abs. 1 S. 4", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Z3": {
    "details": "Keine Auszahlung, bis die Genehmigung vorliegt."
  },
  "F": {
    "details": "Eine finanzielle Kompensation in erforderlicher Höhe wird gewährt.",
    "refs": [{ "label": "§11 Abs. 1 S. 1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "G": {
    "details": "Rechtsverordnung zu Carbon-Leakage-Schutzmaßnahmen, vorrangig durch finanzielle Förderung klimafreundlicher Investitionen.",
    "refs": [{ "label": "§11 Abs. 3 S. 1-2", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "H": {
    "details": "Befasst sich der Bundestag innerhalb von 6 Sitzungswochen seit Eingang mit der Rechtsverordnung?",
    "refs": [{ "label": "§11 Abs. 3 S. 3-4", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "I": {
    "details": "Die Zustimmung ist erteilt; ohne Befassung binnen der Frist gilt sie als erteilt.",
    "refs": [{ "label": "§11 Abs. 3 S. 4", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Z4": {
    "details": "Die Rechtsverordnung kann nicht in Kraft treten."
  }
}
---
flowchart TD
    A(["Unzumutbare Härte<br/>für ein Unternehmen"])
    B{"Selbst Verantwortlicher?"}
    Z1(["Kein Anspruch"])
    C{"Kostenschwelle von<br/>20 % überschritten?"}
    Z2(["In der Regel<br/>keine Härte"])
    D["Antrag auf<br/>Billigkeitsleistung"]
    E{"Genehmigung der<br/>EU-Kommission?"}
    Z3(["Keine Auszahlung<br/>bis zur Genehmigung"])
    F(["Finanzielle Kompensation"])
    G(["Rechtsverordnung zu<br/>Schutzmaßnahmen"])
    H{"Befassung binnen<br/>6 Sitzungswochen?"}
    I["Zustimmung des Bundestages"]
    Z4(["Kein Inkrafttreten"])
    Z5(["Schutzmaßnahmen wirksam"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|Nein| Z2
    C -->|Ja| D
    D --> E
    E -->|Nein| Z3
    E -->|Ja| F
    G --> H
    H -->|Nein| I
    H -->|"Ja, Zustimmung erteilt"| I
    H -->|"Ja, verweigert"| Z4
    I --> Z5

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#f8d7da,stroke:#c0392b
    style F fill:#d4edda,stroke:#2d8a4a
    style Z5 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};