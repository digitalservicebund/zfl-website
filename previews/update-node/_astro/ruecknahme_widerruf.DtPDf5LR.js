var e=`---
summary: "Unter welchen Voraussetzungen die Registrierung eines homöopathischen Tierarzneimittels zurückgenommen, widerrufen oder zum Ruhen gebracht wird und welche Folgen dies für das Inverkehrbringen hat."
nodes: {
  "B": {
    "details": "Hat ein Versagungsgrund nach § 1 V Nr. 2-9 bereits bei der Erteilung vorgelegen?",
    "refs": [
      { "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§1 V Nr. 2-9", "href": "{{ELI}}#art-z1_abs-z5" }
    ]
  },
  "C": {
    "details": "Die Registrierung ist zurückzunehmen (gebundene Entscheidung).",
    "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "D": {
    "details": "Hat der Versagungsgrund nach § 1 V Nr. 1 vorgelegen oder wurden im Antrag bzw. in den Unterlagen unrichtige Angaben gemacht?",
    "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "E": {
    "details": "Die Registrierung kann zurückgenommen werden (Ermessen).",
    "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "F": {
    "details": "Ist ein Versagungsgrund nach § 1 V nachträglich eingetreten?",
    "refs": [{ "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "G": {
    "details": "Die Registrierung ist zu widerrufen (gebundene Entscheidung).",
    "refs": [{ "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "H": {
    "details": "Liegt ein sonstiger Widerrufsgrund vor, u. a. Auflage nicht erfüllt, Pharmakovigilanz-System oder -Pflichten verletzt, homöopathisches Zubereitungsverfahren nicht eingehalten?",
    "refs": [{ "label": "§6 IV", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "I": {
    "details": "Die Bundesoberbehörde kann zur Antragstellung auf Änderung der Registrierung auffordern.",
    "refs": [{ "label": "§6 VI", "href": "{{ELI}}#art-z6_abs-z6" }]
  },
  "J": {
    "details": "Die Registrierung kann widerrufen werden (Ermessen).",
    "refs": [{ "label": "§6 IV", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "O": {
    "details": "Die Inhaberin oder der Inhaber verzichtet auf die Registrierung (Erlöschen entsprechend § 9 V TAMG).",
    "refs": [{ "label": "§7", "href": "{{ELI}}#art-z7" }]
  },
  "L": {
    "details": "Statt Rücknahme oder Widerruf ist auch ein befristetes Ruhen der Registrierung möglich.",
    "refs": [{ "label": "§6 V", "href": "{{ELI}}#art-z6_abs-z5" }]
  },
  "M": {
    "details": "Das Tierarzneimittel darf nicht mehr auf dem Markt bereitgestellt werden; die Rückgabe an die Inhaberin oder den Inhaber der Registrierung bleibt zulässig.",
    "refs": [{ "label": "§6 VII", "href": "{{ELI}}#art-z6_abs-z7" }]
  },
  "N": {
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8" }]
  }
}
---
flowchart TD
    A(["Sachverhalt nach Erteilung<br/>der Registrierung festgestellt"])
    B{"Versagungsgrund schon<br/>bei Erteilung?"}
    C["Rücknahme zwingend"]
    D{"Nr. 1 oder unrichtige<br/>Angaben?"}
    E["Rücknahme nach Ermessen"]
    F{"Versagungsgrund<br/>nachträglich eingetreten?"}
    G["Widerruf zwingend"]
    H{"Sonstiger Widerrufsgrund?"}
    I(["Aufforderung zur Änderung"])
    J["Widerruf nach Ermessen"]
    K(["Registrierung bleibt bestehen"])
    O(["Verzicht auf die Registrierung"])
    L["Alternativ befristetes Ruhen"]
    M["Keine Bereitstellung<br/>auf dem Markt"]
    N(["Bekanntmachung im<br/>Bundesanzeiger"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D
    D -->|Ja| E
    D -->|Nein| F
    F -->|Ja| G
    F -->|Nein| H
    H -->|"Ja, behebbar"| I
    H -->|Ja| J
    H -->|Nein| K
    O --> N
    C --> L
    E --> L
    G --> L
    J --> L
    L --> M
    M --> N

    style C fill:#f8d7da,stroke:#c0392b
    style E fill:#f8d7da,stroke:#c0392b
    style G fill:#f8d7da,stroke:#c0392b
    style J fill:#f8d7da,stroke:#c0392b
    style K fill:#d4edda,stroke:#2d8a4a
    style I fill:#fff3cd,stroke:#c9a227
    style L fill:#fff3cd,stroke:#c9a227
    style O fill:#fff3cd,stroke:#c9a227
    style N fill:#fff3cd,stroke:#c9a227
`;export{e as default};