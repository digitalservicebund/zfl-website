---
name: "Form und Dauer"
visType: flowchart
summary: "Die Form und Geltungsdauer der Genehmigung zum Tragen der Uniform nach § 6 UnifV, die je nach Anlass mündlich oder schriftlich erteilt wird und befristet oder unbefristet gilt."
laws: ["UnifV"]
order: 2
articles:
  - "§3"
  - "§6"
patterns: [digital]
nodes:
  "B":
    details: "Liegt ein Anlass nach § 3 Nr. 6 vor und ist die Zuziehung ausnahmsweise nur mündlich erfolgt?"
    refs:
      - { label: "§3 Nr. 6", at: "#art-z3" }
  "C":
    details: "Die Genehmigung kann ebenfalls mündlich erteilt werden. Angaben zur Erreichbarkeit der genehmigenden Stelle sind bereitzuhalten."
    refs:
      - { label: "§6 I S.3", at: "#art-z6_abs-z1" }
      - { label: "§6 IV S.3", at: "#art-z6_abs-z4" }
  "D":
    details: "Die Genehmigung bedarf der Schriftform."
    refs:
      - { label: "§6 I S.1", at: "#art-z6_abs-z1" }
  "E":
    details: "Anlass nach § 3 Nr. 6 (dienstliche Veranstaltung)?"
    refs:
      - { label: "§3 Nr. 6", at: "#art-z3" }
  "F":
    details: "Die Genehmigung kann mit der Entscheidung über die Zuziehung verbunden werden; sie gilt nur für den bestimmten Anlass."
    refs:
      - { label: "§6 I S.2", at: "#art-z6_abs-z1" }
      - { label: "§6 II S.1", at: "#art-z6_abs-z2" }
  "G":
    details: "Anlass nach § 3 Nr. 1 bis 4? Andernfalls liegt ein Anlass nach Nr. 5 vor."
    refs:
      - { label: "§3 Nr. 1-4", at: "#art-z3" }
  "H":
    details: "Die Genehmigung wird unbefristet erteilt und umfasst Hin- und Rückreise."
    refs:
      - { label: "§6 II S.1", at: "#art-z6_abs-z2" }
      - { label: "§6 II S.2", at: "#art-z6_abs-z2" }
  "I":
    details: "Die Genehmigung gilt nur für den bestimmten Anlass und umfasst Hin- und Rückreise."
    refs:
      - { label: "§6 II S.1", at: "#art-z6_abs-z2" }
      - { label: "§6 II S.2", at: "#art-z6_abs-z2" }
  "J":
    details: "Der Genehmigungsbescheid ist beim Uniformtragen mitzuführen und auf Verlangen der Polizei oder der Feldjäger vorzuzeigen."
    refs:
      - { label: "§6 IV S.1-2", at: "#art-z6_abs-z4" }
---

```mermaid
flowchart TD
    A(["Genehmigung wird erteilt"])
    B{"Zuziehung nur mündlich?"}
    C["Mündliche Genehmigung"]
    D["Schriftliche Genehmigung"]
    E{"Dienstliche Veranstaltung?"}
    F["Verbindung mit der Zuziehung"]
    G{"Anlass nach Nr. 1 bis 4?"}
    H["Unbefristete Genehmigung"]
    I["Genehmigung nur für<br/>den Anlass"]
    J(["Bescheid mitführen"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D
    D --> E
    E -->|Ja| F
    E -->|Nein| G
    G -->|Ja| H
    G -->|"Nein: Nr. 5"| I
    C --> J
    F --> J
    H --> J
    I --> J

    style J fill:#d4edda,stroke:#2d8a4a
```
