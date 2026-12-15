var e=`---
summary: "Die Berechnung der Elterngeldhöhe nach dem BEEG anhand der Ersatzrate des vorgeburtlichen Einkommens sowie die Anrechnung von Mutterschaftsleistungen und anderem Erwerbsersatzeinkommen auf das Elterngeld."
nodes: {
  "B": {
    "details": "Lag das zu versteuernde Einkommen im Vorjahr über 175.000 € (bzw. die Summe beider Elternteile)?",
    "refs": [{ "label": "§1 VIII", "href": "{{ELI}}#art-z1_abs-z8" }]
  },
  "Z1": {
    "details": "Der Anspruch entfällt vollständig.",
    "refs": [{ "label": "§1 VIII", "href": "{{ELI}}#art-z1_abs-z8" }]
  },
  "C": {
    "details": "Lag das Einkommen aus Erwerbstätigkeit vor der Geburt unter 1.000 €?",
    "refs": [{ "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "D": {
    "details": "Die Ersatzrate steigt von 67 % um 0,1 Prozentpunkte je 2 € Unterschreitung, bis höchstens 100 %.",
    "refs": [{ "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "E": {
    "details": "Lag das Einkommen vor der Geburt über 1.200 €?",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "F": {
    "details": "Die Ersatzrate sinkt von 67 % um 0,1 Prozentpunkte je 2 € Überschreitung, bis mindestens 65 %.",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "G": {
    "refs": [{ "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "H": {
    "details": "Elterngeld = Ersatzrate × Einkommen aus Erwerbstätigkeit vor der Geburt (gegebenenfalls Unterschiedsbetrag zum Einkommen danach), mindestens 300 €.",
    "refs": [
      { "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" },
      { "label": "§2 III", "href": "{{ELI}}#art-z2_abs-z3" },
      { "label": "§2 IV", "href": "{{ELI}}#art-z2_abs-z4" }
    ]
  },
  "I": {
    "details": "Bezug von Mutterschaftsleistungen, vergleichbaren Auslandsleistungen oder sonstigem Erwerbsersatzeinkommen?",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "K": {
    "details": "Übersteigen diese Einnahmen den Anrechnungsfreibetrag von 300 € (je weiterem Mehrlingskind zusätzlich 300 €)?",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "L": {
    "details": "Der übersteigende Betrag wird auf das Elterngeld angerechnet.",
    "refs": [
      { "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }
    ]
  }
}
---
flowchart TD
    A(["Anspruch und Höhe<br/>ermitteln"])
    B{"Einkommen über<br/>175.000 €?"}
    Z1(["Anspruch entfällt"])
    C{"Einkommen unter 1.000 €?"}
    D["Ersatzrate steigt"]
    E{"Einkommen über 1.200 €?"}
    F["Ersatzrate sinkt"]
    G["Ersatzrate bleibt bei 67 %"]
    H["Elterngeld berechnen"]
    I{"Anrechenbare Leistungen?"}
    J["Ungekürzte Auszahlung"]
    K{"Über dem Freibetrag?"}
    L["Anrechnung auf<br/>das Elterngeld"]
    Z2(["Elterngeld wird ausgezahlt"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|Ja| D
    C -->|Nein| E
    E -->|Ja| F
    E -->|Nein| G
    D --> H
    F --> H
    G --> H
    H --> I
    I -->|Nein| J
    I -->|Ja| K
    K -->|Nein| J
    K -->|Ja| L
    J --> Z2
    L --> Z2

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};