---
name: "Enteignungsverfahren"
visType: flowchart
summary: "Die Voraussetzungen für die Begründung eines Kleingartenpachtvertrags durch Enteignung zugunsten Pachtwilliger nach §15 BKleingG, einschließlich Allgemeinwohl, Erforderlichkeit und vorherigem Angebot an den Eigentümer."
laws: ["BKleingG"]
order: 5
articles:
  - "§15"
nodes:
  "Q1":
    details: "Ist die Fläche im Bebauungsplan für Dauerkleingärten festgesetzt?"
    refs:
      - { label: "§15 I", at: "#art-z15_abs-z1" }
  "Z1":
    details: "Eine Enteignung nach § 15 ist nicht möglich."
  "Q2":
    details: "Erfordert das Wohl der Allgemeinheit die Enteignung?"
    refs:
      - {
          label: "§15 II Nr.1",
          at: "#art-z15_abs-z2_inhalt-n1_liste-n1_listenelem-n1",
        }
  "Q3":
    details: "Kann der Enteignungszweck auf andere zumutbare Weise erreicht werden?"
    refs:
      - {
          label: "§15 II Nr.2",
          at: "#art-z15_abs-z2_inhalt-n1_liste-n1_listenelem-n2",
        }
  "Z2":
    details: "Die Enteignung ist unzulässig, weil die Erforderlichkeit fehlt."
  "Q4":
    details: "Wurde dem Eigentümer ein angemessenes Angebot zur Begründung des Pachtvertrags gemacht?"
    refs:
      - {
          label: "§15 II Nr.3",
          at: "#art-z15_abs-z2_inhalt-n1_liste-n1_listenelem-n3",
        }
  "Z3":
    details: "Die Enteignung ist (noch) unzulässig."
  "B1":
    details: "Das Angebot gilt als angemessen, wenn die Pacht § 5 entspricht."
    refs:
      - {
          label: "§15 II Nr.3",
          at: "#art-z15_abs-z2_inhalt-n1_liste-n1_listenelem-n3",
        }
  "Z4":
    details: "Die Enteignung ist zulässig: Ein Kleingartenpachtvertrag wird zugunsten Pachtwilliger begründet."
    refs:
      - { label: "§15 I", at: "#art-z15_abs-z1" }
  "B2":
    details: "Die als Entschädigung festzusetzende Pacht bemisst sich nach § 5."
    refs:
      - { label: "§15 III", at: "#art-z15_abs-z3" }
  "Z5":
    details: "Im Übrigen gilt das Enteignungsrecht der Länder."
    refs:
      - { label: "§15 IV", at: "#art-z15_abs-z4" }
---

```mermaid
flowchart TD
    A(["Enteignung zugunsten<br/>Pachtwilliger wird geprüft"])
    Q1{"Als Dauerkleingarten<br/>festgesetzt?"}
    Z1(["Enteignung nicht möglich"])
    Q2{"Wohl der Allgemeinheit?"}
    Q3{"Zweck anders erreichbar?"}
    Z2(["Enteignung unzulässig"])
    Q4{"Angemessenes Angebot<br/>an Eigentümer?"}
    Z3(["Enteignung (noch) unzulässig"])
    B1["Angemessenheit des Angebots"]
    Z4["Pachtvertrag durch<br/>Enteignung begründet"]
    B2["Pacht als Entschädigung"]
    Z5(["Landesenteignungsrecht<br/>im Übrigen"])

    A --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| Q2
    Q2 -->|Nein| Z1
    Q2 -->|Ja| Q3
    Q3 -->|Ja| Z2
    Q3 -->|Nein| Q4
    Q4 -->|Nein| Z3
    Q4 -->|Ja| B1
    B1 --> Z4
    Z4 --> B2
    B2 --> Z5

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style Z5 fill:#d4edda,stroke:#2d8a4a
```
