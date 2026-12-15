var e=`---
summary: "Ob eine natürliche Person oder Körperschaft aufgrund ihrer Einkommen- oder Körperschaftsteuerpflicht dem Solidaritätszuschlag unterliegt, sofern diese Steuerpflicht nicht bereits vor dem 14. Mai 1991 geendet hat."
nodes: {
  "A": {
    "details": "Der Solidaritätszuschlag wird zur Einkommensteuer und Körperschaftsteuer erhoben.",
    "refs": [{ "label": "§1", "href": "{{ELI}}#art-z1" }]
  },
  "B": {
    "details": "Natürliche Person, die nach § 1 EStG einkommensteuerpflichtig ist?",
    "refs": [{ "label": "§2 Nr. 1", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "C": {
    "details": "Körperschaft, Personenvereinigung oder Vermögensmasse, die nach § 1 oder § 2 KStG körperschaftsteuerpflichtig ist?",
    "refs": [{ "label": "§2 Nr. 2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z1": {
    "details": "Keine Abgabepflicht zum Solidaritätszuschlag."
  },
  "D": {
    "details": "Hat die jeweilige Steuerpflicht bereits vor dem 14. Mai 1991 geendet?",
    "refs": [{ "label": "§2 aE", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z2": {
    "details": "Abgabepflichtig zum Solidaritätszuschlag.",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  }
}
---
flowchart TD
    A(["Person oder Körperschaft<br/>wird geprüft"])
    B{"Einkommensteuerpflichtige<br/>natürliche Person?"}
    C{"Körperschaftsteuerpflichtig?"}
    Z1(["Keine Abgabepflicht"])
    D{"Steuerpflicht vor dem<br/>14. Mai 1991 beendet?"}
    Z2(["Abgabepflichtig"])

    A --> B
    B -->|Ja| D
    B -->|Nein| C
    C -->|Nein| Z1
    C -->|Ja| D
    D -->|Ja| Z1
    D -->|Nein| Z2

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};