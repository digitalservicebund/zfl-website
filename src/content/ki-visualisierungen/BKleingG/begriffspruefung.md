---
name: "Kleingarten-Begriffsprüfung"
visType: flowchart
summary: "Wie geprüft wird, ob eine Fläche als Kleingarten im Sinne des Bundeskleingartengesetzes gilt und ob sie als Dauerkleingarten mit besonderem Bestandsschutz oder als einfacher Kleingarten einzuordnen ist."
laws: ["BKleingG"]
order: 0
articles:
  - "§1"
patterns: [scope]
nodes:
  "Q1":
    details: "Dient die Fläche der nichterwerbsmäßigen gärtnerischen Nutzung für den Eigenbedarf und zur Erholung, und liegt sie in einer Anlage mit mehreren Einzelgärten und gemeinschaftlichen Einrichtungen?"
    refs:
      - { label: "§1 I", at: "#art-z1_abs-z1" }
  "Z1":
    details: "Die Fläche ist kein Kleingarten im Sinne des Gesetzes; das Gesetz ist nicht anwendbar."
  "Q2":
    details:
      - text: "Eigentümergarten"
        refs:
          - {
              label: "§1 II Nr.1",
              at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n1",
            }
      - text: "Wohnungsgarten"
        refs:
          - {
              label: "§1 II Nr.2",
              at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2",
            }
      - text: "Arbeitnehmergarten"
        refs:
          - {
              label: "§1 II Nr.3",
              at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n3",
            }
      - text: "Fläche mit vertraglich beschränktem Anbau"
        refs:
          - {
              label: "§1 II Nr.4",
              at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n4",
            }
      - text: "Grabeland"
        refs:
          - {
              label: "§1 II Nr.5",
              at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n5",
            }
    refs:
      - { label: "§1 II", at: "#art-z1_abs-z2" }
  "Q3":
    details: "Ist die Fläche im Bebauungsplan für Dauerkleingärten festgesetzt?"
    refs:
      - { label: "§1 III", at: "#art-z1_abs-z3" }
  "Z2":
    details:
      - text: "Pachtvertrag nur auf unbestimmte Zeit"
        refs:
          - { label: "§6", at: "#art-z6" }
      - text: "ordentliche Kündigung nur nach § 9"
        refs:
          - { label: "§9", at: "#art-z9" }
      - text: "Enteignung zugunsten Pachtwilliger möglich"
        refs:
          - { label: "§15", at: "#art-z15" }
  "Z3":
    details: "Der 2. Abschnitt des Gesetzes gilt, jedoch ohne den besonderen Bestandsschutz als Dauerkleingarten."
---

```mermaid
flowchart TD
    A(["Prüfung: Kleingarten?"])
    Q1{"Kleingartennutzung<br/>in einer Anlage?"}
    Z1(["Kein Kleingarten"])
    Q2{"Ausschlusstatbestand?"}
    Q3{"Als Dauerkleingarten<br/>festgesetzt?"}
    Z2(["Dauerkleingarten"])
    Z3(["Einfacher Kleingarten"])

    A --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| Q2
    Q2 -->|Ja| Z1
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z2
    Q3 -->|Nein| Z3

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#fff3cd,stroke:#c9a227
```
