var e=`---
summary: "Welche Stelle je nach Anlass und Fallkonstellation nach § 5 UnifV für die Entscheidung über die Genehmigung zum Tragen der Uniform zuständig ist."
nodes: {
  "A": {
    "details": "Genehmigungsfähiger Antrag bzw. Zuziehung zu einer dienstlichen Veranstaltung.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "B": {
    "details": "Anlass nach § 3 Nr. 6 (dienstliche Veranstaltung)?",
    "refs": [{ "label": "§3 Nr. 6", "href": "{{ELI}}#art-z3" }]
  },
  "C": {
    "details": "Die Genehmigung erfolgt von Amts wegen; die für die Zuziehung zuständige Stelle entscheidet.",
    "refs": [
      { "label": "§5 I S.2", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" }
    ]
  },
  "D": {
    "details": "Soll die Uniform im Einzelfall im Ausland getragen werden?",
    "refs": [{ "label": "§5 III Nr. 2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "E": {
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "F": {
    "details": "Antrag einer Generalin, eines Generals, einer Admiralin oder eines Admirals bei später gestellten Anträgen oder Anlässen nach § 3 Nr. 5?",
    "refs": [
      { "label": "§5 III Nr. 3", "href": "{{ELI}}#art-z5_abs-z3" },
      { "label": "§3 Nr. 5", "href": "{{ELI}}#art-z3" }
    ]
  },
  "G": {
    "details": "Wurde der Antrag vor Beendigung des Wehrdienstverhältnisses gestellt und liegt ein Anlass nach § 3 Nr. 1 bis 4 vor?",
    "refs": [{ "label": "§3 Nr. 1-4", "href": "{{ELI}}#art-z3" }]
  },
  "H": {
    "details": "Die oder der letzte Disziplinarvorgesetzte entscheidet.",
    "refs": [{ "label": "§5 II S.1", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "I": {
    "details": "Besteht eine Zuständigkeit nach § 5 II?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "J": {
    "details": "Das für den Wohnsitz zuständige Landeskommando entscheidet.",
    "refs": [{ "label": "§5 II S.2", "href": "{{ELI}}#art-z5_abs-z2" }]
  }
}
---
flowchart TD
    A(["Genehmigungsfähiger Antrag"])
    B{"Dienstliche Veranstaltung?"}
    C(["Genehmigung von Amts wegen"])
    D{"Tragen im Ausland?"}
    E(["Streitkräfteamt entscheidet"])
    F{"General/Admiral oder<br/>Anlass Nr. 5?"}
    G{"Antrag vor Dienstende,<br/>Anlass Nr. 1 bis 4?"}
    H(["Letzte/r Disziplinarvorgesetzte/r<br/>entscheidet"])
    I{"Zuständigkeit nach Abs. 2?"}
    J(["Landeskommando entscheidet"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D
    D -->|Ja| E
    D -->|Nein| F
    F -->|Ja| E
    F -->|Nein| G
    G -->|Ja| H
    G -->|Nein| I
    I -->|Nein| E
    I -->|Ja| J

    style C fill:#d4edda,stroke:#2d8a4a
    style E fill:#d4edda,stroke:#2d8a4a
    style H fill:#d4edda,stroke:#2d8a4a
    style J fill:#d4edda,stroke:#2d8a4a
`;export{e as default};