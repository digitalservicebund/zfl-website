var e=`---
summary: "Über welches Nutzerkonto und mit welchem Vertrauensniveau sich Nutzer im Portalverbund identifizieren und authentifizieren müssen."
nodes: {
  "B": {
    "details": "Ist der Nutzer eine natürliche Person (Nutzer nach § 2 Absatz 4 Nummer 1)?",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "C": {
    "details": "Die Identifizierung erfolgt freiwillig über das zentrale Bürgerkonto des Bundes.",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "D": {
    "details": "Ist für die Verwaltungsleistung höchstens das Vertrauensniveau „substantiell“ erforderlich?",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "E": {
    "details": "Nachweis durch ein sicheres Verfahren nach § 87a Absatz 6 AO oder ein elektronisches Identifizierungsmittel mit dem Vertrauensniveau „substantiell“.",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "F": {
    "details": "Nachweis durch den elektronischen Identitätsnachweis (Personalausweis, eID-Karte, elektronischer Aufenthaltstitel) oder ein Identifizierungsmittel mit dem Vertrauensniveau „hoch“.",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "G": {
    "details": "Bietet die öffentliche Stelle ihre Verwaltungsleistung über den Portalverbund an?",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "H": {
    "details": "Die Verwendung des einheitlichen Organisationskontos ist verpflichtend.",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "I": {
    "details": "Nachweis durch ein sicheres Verfahren nach § 87a Absatz 6 AO oder ein elektronisches Identifizierungsmittel mit mindestens dem Vertrauensniveau „substantiell“.",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  }
}
---
flowchart TD
    A(["Nutzer will sich im<br/>Portalverbund identifizieren"])
    B{"Natürliche Person?"}
    C["Freiwillig über<br/>das Bürgerkonto"]
    D{"Niveau „substantiell“<br/>ausreichend?"}
    E(["Nachweis mit<br/>Niveau „substantiell“"])
    F(["Nachweis mit Niveau „hoch“"])
    G{"Leistung über<br/>Portalverbund?"}
    H["Organisationskonto<br/>verpflichtend"]
    I(["Nachweis mindestens<br/>„substantiell“"])
    J(["Organisationskonto<br/>nicht verpflichtend"])

    A --> B
    B -->|Ja| C
    C --> D
    D -->|Ja| E
    D -->|"Nein, „hoch“ erforderlich"| F
    B -->|"Nein, Unternehmen<br/>oder Behörde"| G
    G -->|Ja| H
    H --> I
    G -->|Nein| J

    style E fill:#d4edda,stroke:#2d8a4a
    style F fill:#d4edda,stroke:#2d8a4a
    style I fill:#d4edda,stroke:#2d8a4a
    style J fill:#fff3cd,stroke:#c9a227
`;export{e as default};