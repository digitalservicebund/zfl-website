---
name: "Prüfschema Benachteiligung"
visType: flowchart
summary: "Das allgemeine Prüfschema, ob eine Behandlung eine unzulässige Benachteiligung nach dem AGG darstellt, von den geschützten Merkmalen über mögliche Rechtfertigungen bis zur Beweislastverteilung im Streitfall."
laws: ["AGG"]
order: 0
articles:
  - "§§1-5"
  - "§§7-10"
  - "§20"
  - "§22"
patterns: [duties]
nodes:
  "A":
    details: "Die Behandlung fällt in den sachlichen Anwendungsbereich des AGG."
    refs:
      - { label: "§2", at: "#art-z2" }
  "B":
    details: "Erfolgt die Behandlung wegen der Rasse oder ethnischen Herkunft, des Geschlechts, der Religion oder Weltanschauung, einer Behinderung, des Alters oder der sexuellen Identität?"
    refs:
      - { label: "§1", at: "#art-z1_abs-z" }
  "C":
    details: "Dient die Behandlung dem Ausgleich bestehender Nachteile durch eine geeignete und angemessene Maßnahme?"
    refs:
      - { label: "§5", at: "#art-z5_abs-z" }
  "D":
    details: "Die Benachteiligung liegt vor als unmittelbare oder mittelbare Benachteiligung, Belästigung oder Anweisung dazu."
    refs:
      - { label: "§3", at: "#art-z3" }
  "E":
    details: "Beruht die Benachteiligung auf mehreren der in § 1 genannten Gründe gleichzeitig? Dann muss die Rechtfertigung alle Gründe abdecken."
    refs:
      - { label: "§4", at: "#art-z4_abs-z" }
  "F":
    details: "Ist die unterschiedliche Behandlung nach § 8, § 9, § 10 oder § 20 gerechtfertigt?"
    refs:
      - { label: "§8", at: "#art-z8" }
      - { label: "§9", at: "#art-z9" }
      - { label: "§10", at: "#art-z10" }
      - { label: "§20", at: "#art-z20" }
  "G":
    refs:
      - { label: "§7 I", at: "#art-z7_abs-z1" }
  "H":
    details: "Beweist eine Partei im Streitfall Indizien, die eine Benachteiligung vermuten lassen?"
    refs:
      - { label: "§22", at: "#art-z22_abs-z" }
  "Z4":
    details: "Die andere Partei trägt die Beweislast dafür, dass kein Verstoß vorliegt."
    refs:
      - { label: "§22", at: "#art-z22_abs-z" }
---

```mermaid
flowchart TD
    A(["Behandlung im<br/>Anwendungsbereich"])
    B{"Wegen eines<br/>geschützten Merkmals?"}
    Z1(["Keine Benachteiligung i.S.d. AGG"])
    C{"Positive Maßnahme?"}
    Z2(["Zulässige positive Maßnahme"])
    D["Benachteiligung liegt vor"]
    E{"Mehrere Gründe?"}
    F{"Gerechtfertigt?"}
    G["Verstoß gegen<br/>Benachteiligungsverbot"]
    H{"Indizien bewiesen?"}
    Z3(["Anspruch scheitert<br/>an der Beweislast"])
    Z4(["Beweislast bei der<br/>anderen Partei"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C -->|Ja| Z2
    C -->|Nein| D
    D --> E
    E -->|Ja| F
    E -->|Nein| F
    F -->|Ja| Z2
    F -->|Nein| G
    G --> H
    H -->|Nein| Z3
    H -->|Ja| Z4

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style G fill:#fff3cd,stroke:#c9a227
```
