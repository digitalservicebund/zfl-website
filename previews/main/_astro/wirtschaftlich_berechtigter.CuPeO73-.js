var e=`---
summary: "Die Ermittlung des wirtschaftlich Berechtigten nach §3 GwG für juristische Personen und Gesellschaften sowie für Stiftungen und Trusts, einschließlich der Regeln zum fiktiven wirtschaftlich Berechtigten, wenn keine natürliche Person ermittelt werden kann."
nodes: {
  "B": {
    "details": "Ist der Vertragspartner eine rechtsfähige Stiftung oder eine treuhänderische Rechtsgestaltung (z. B. ein Trust)? Wenn nicht, handelt es sich um eine juristische Person oder Gesellschaft.",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "C": {
    "details": "Ist der Vertragspartner an einem organisierten Markt mit gleichwertigen Transparenzanforderungen notiert?",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "D": {
    "details": "Keine Ermittlung nach § 3 II erforderlich.",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "E": {
    "details": "Hält eine natürliche Person mittelbar oder unmittelbar mehr als 25 % der Kapitalanteile oder Stimmrechte oder übt sie vergleichbare Kontrolle aus?",
    "refs": [{ "label": "§3 II S.1", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "F": {
    "details": "Diese natürliche Person ist wirtschaftlich Berechtigter.",
    "refs": [{ "label": "§3 II S.1", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "G": {
    "details": "Ist trotz umfassender Prüfungen kein wirtschaftlich Berechtigter ermittelbar und liegen keine Anhaltspunkte nach § 43 I vor?",
    "refs": [{ "label": "§3 II S.5", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "H": {
    "details": "Als fiktiver wirtschaftlich Berechtigter gilt der gesetzliche Vertreter, geschäftsführende Gesellschafter oder Partner des Vertragspartners.",
    "refs": [{ "label": "§3 II S.5", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "I": {
    "details": "Weitere Ermittlungen sind erforderlich, bevor die Geschäftsbeziehung begründet werden kann."
  },
  "J": {
    "details": "Wirtschaftlich Berechtigte sind Treugeber (Settlor), Trustee, Protektor, Vorstandsmitglieder, bestimmte oder bestimmbare Begünstigte sowie sonstige Personen mit beherrschendem Einfluss.",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  }
}
---
flowchart TD
    A(["Vertragspartner ist keine<br/>natürliche Person"])
    B{"Stiftung oder Trust?"}
    C{"An organisiertem<br/>Markt notiert?"}
    D(["Keine Ermittlung erforderlich"])
    E{"Über 25 % oder Kontrolle?"}
    F(["Wirtschaftlich Berechtigter<br/>ermittelt"])
    G{"Niemand ermittelbar?"}
    H(["Fiktiver wirtschaftlich<br/>Berechtigter"])
    I(["Weitere Ermittlungen"])
    J(["Wirtschaftlich Berechtigte<br/>bei Stiftung oder Trust"])

    A --> B
    B -->|"Nein: jur. Person"| C
    C -->|Ja| D
    C -->|Nein| E
    E -->|Ja| F
    E -->|Nein| G
    G -->|Ja| H
    G -->|Nein| I
    B -->|"Ja: Stiftung/Trust"| J

    style F fill:#d4edda,stroke:#2d8a4a
    style D fill:#d4edda,stroke:#2d8a4a
    style J fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
    style I fill:#f8d7da,stroke:#c0392b
`;export{e as default};