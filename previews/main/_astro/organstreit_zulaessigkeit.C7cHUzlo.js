var e=`---
summary: "Das Prüfschema für die Zulässigkeit eines Organstreitverfahrens: Beteiligtenfähigkeit, Antragsbefugnis, Formerfordernisse und die sechsmonatige Antragsfrist."
nodes: {
  "BET": {
    "details": "Sind Antragsteller und Antragsgegner Bundespräsident, Bundestag, Bundesrat, Bundesregierung oder ein mit eigenen Rechten ausgestatteter Organteil?",
    "refs": [{ "label": "§63", "href": "{{ELI}}#art-z63" }]
  },
  "BEF": {
    "details": "Macht der Antragsteller geltend, durch eine Maßnahme oder Unterlassung des Antragsgegners in seinen eigenen Rechten aus dem Grundgesetz verletzt oder unmittelbar gefährdet zu sein?",
    "refs": [{ "label": "§64 I", "href": "{{ELI}}#art-z64_abs-z1" }]
  },
  "FORM": {
    "details": "Bezeichnet der Antrag die verletzte Bestimmung des Grundgesetzes?",
    "refs": [{ "label": "§64 II", "href": "{{ELI}}#art-z64_abs-z2" }]
  },
  "FRIST": {
    "details": "Wurde der Antrag binnen 6 Monaten gestellt, nachdem die beanstandete Maßnahme oder Unterlassung bekannt geworden ist?",
    "refs": [{ "label": "§64 III", "href": "{{ELI}}#art-z64_abs-z3" }]
  },
  "UEB": {
    "details": "War die Frist bereits bei Inkrafttreten des Gesetzes verstrichen? Dann gilt eine Übergangsfrist von 3 Monaten nach Inkrafttreten. Wurde sie eingehalten?",
    "refs": [{ "label": "§64 IV", "href": "{{ELI}}#art-z64_abs-z4" }]
  },
  "ZUL": {
    "details": "Das Bundesverfassungsgericht unterrichtet Bundespräsident, Bundestag, Bundesrat und Bundesregierung.",
    "refs": [{ "label": "§65 II", "href": "{{ELI}}#art-z65_abs-z2" }]
  },
  "ENT": {
    "details": "Das Bundesverfassungsgericht stellt fest, ob die Maßnahme oder Unterlassung gegen eine Bestimmung des Grundgesetzes verstößt.",
    "refs": [{ "label": "§67", "href": "{{ELI}}#art-z67" }]
  }
}
---
flowchart TD
    START(["Streit zwischen<br/>Verfassungsorganen"])
    BET{"Beteiligtenfähig?"}
    U1(["Unzulässig:<br/>keine Beteiligtenfähigkeit"])
    BEF{"Antragsbefugt?"}
    U2(["Unzulässig:<br/>keine Antragsbefugnis"])
    FORM{"Verletzte Norm bezeichnet?"}
    U3(["Unzulässig:<br/>Formmangel"])
    FRIST{"Binnen 6 Monaten?"}
    UEB{"Übergangsfrist<br/>eingehalten?"}
    ZUL["Zulässig"]
    U4(["Unzulässig: verfristet"])
    ENT(["Entscheidung"])

    START --> BET
    BET -->|Nein| U1
    BET -->|Ja| BEF
    BEF -->|Nein| U2
    BEF -->|Ja| FORM
    FORM -->|Nein| U3
    FORM -->|Ja| FRIST
    FRIST -->|Ja| ZUL
    FRIST -->|Nein| UEB
    UEB -->|"Ja, eingehalten"| ZUL
    UEB -->|Nein| U4
    ZUL --> ENT

    style U1 fill:#f8d7da,stroke:#c0392b
    style U2 fill:#f8d7da,stroke:#c0392b
    style U3 fill:#f8d7da,stroke:#c0392b
    style U4 fill:#f8d7da,stroke:#c0392b
    style ZUL fill:#d4edda,stroke:#2d8a4a
    style ENT fill:#d4edda,stroke:#2d8a4a
`;export{e as default};