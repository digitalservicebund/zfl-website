---
name: "Kündigungsarten und -fristen"
visType: flowchart
summary: "Die Kündigungsarten des Kleingartenpachtvertrags durch den Verpächter, von der außerordentlichen Kündigung ohne Frist nach §8 bis zu den Gründen und Fristen der ordentlichen Kündigung nach §9 BKleingG."
laws: ["BKleingG"]
order: 2
articles:
  - "§§7-9"
nodes:
  "Q0":
    details: "Wurde die Kündigung in schriftlicher Form erklärt?"
    refs:
      - { label: "§7", at: "#art-z7_abs-z" }
  "Z0":
    details: "Die Kündigung ist formunwirksam."
  "Q1":
    details:
      - text: "Zahlungsverzug mit der Pacht für mindestens ein Vierteljahr, trotz Mahnung nicht binnen zwei Monaten erfüllt"
        refs:
          - {
              label: "§8 Nr.1",
              at: "#art-z8_abs-z_inhalt-n1_liste-n1_listenelem-n1",
            }
      - text: "schwerwiegende Pflichtverletzung oder nachhaltige Störung des Friedens"
        refs:
          - {
              label: "§8 Nr.2",
              at: "#art-z8_abs-z_inhalt-n1_liste-n1_listenelem-n2",
            }
    refs:
      - { label: "§8", at: "#art-z8_abs-z" }
  "Z1":
    details: "Die Kündigung ist sofort wirksam, keine Frist einzuhalten."
  "Q2":
    details:
      - text: "Pflichtverletzung"
        refs:
          - {
              label: "§9 I Nr.1",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n1",
            }
      - text: "Neuordnung"
        refs:
          - {
              label: "§9 I Nr.2",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n2",
            }
      - text: "Eigenbedarf des Eigentümers"
        refs:
          - {
              label: "§9 I Nr.3",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n3",
            }
      - text: "andere Nutzung planungsrechtlich zulässig"
        refs:
          - {
              label: "§9 I Nr.4",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n4",
            }
      - text: "Bebauungsplan"
        refs:
          - {
              label: "§9 I Nr.5",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n5",
            }
      - text: "Planfeststellung"
        refs:
          - {
              label: "§9 I Nr.6",
              at: "#art-z9_abs-z1_inhalt-n1_liste-n1_listenelem-n6",
            }
    refs:
      - { label: "§9 I", at: "#art-z9_abs-z1" }
  "Z2":
    details: "Keine Kündigung möglich."
  "Q3":
    details: "Wurde der Vertrag auf bestimmte Zeit geschlossen?"
    refs:
      - { label: "§9 III", at: "#art-z9_abs-z3" }
  "Z3":
    details: "Die Kündigung nach § 9 I Nr. 3 oder 4 ist bei einem Vertrag auf bestimmte Zeit unzulässig."
    refs:
      - { label: "§9 III", at: "#art-z9_abs-z3" }
  "Q4":
    details: "Welcher Kündigungsgrund liegt vor? Davon hängt die Kündigungsfrist ab."
    refs:
      - { label: "§9 II", at: "#art-z9_abs-z2" }
  "F1":
    details: "Kündigung spätestens am 3. Werktag im August, Vertragsende 30. November."
    refs:
      - {
          label: "§9 II Nr.1",
          at: "#art-z9_abs-z2_inhalt-n1_liste-n1_listenelem-n1",
        }
  "F2":
    details: "Kündigung spätestens am 3. Werktag im Februar, Vertragsende 30. November."
    refs:
      - {
          label: "§9 II Nr.2",
          at: "#art-z9_abs-z2_inhalt-n1_liste-n1_listenelem-n2",
        }
  "Q5":
    details: "Erfordern dringende Gründe die vorzeitige Inanspruchnahme der Fläche?"
    refs:
      - { label: "§9 II S.2", at: "#art-z9_abs-z2_inhalt-n1_text-n2" }
  "F3":
    details: "Verkürzte Frist: Kündigung spätestens am 3. Werktag eines Monats, Vertragsende mit Ablauf des nächsten Monats."
    refs:
      - { label: "§9 II S.2", at: "#art-z9_abs-z2_inhalt-n1_text-n2" }
---

```mermaid
flowchart TD
    A(["Verpächter will<br/>Pachtvertrag beenden"])
    Q0{"Schriftform gewahrt?"}
    Z0(["Kündigung formunwirksam"])
    Q1{"Grund für fristlose<br/>Kündigung?"}
    Z1(["Kündigung sofort wirksam"])
    Q2{"Grund für ordentliche<br/>Kündigung?"}
    Z2(["Keine Kündigung möglich"])
    Q3{"Vertrag befristet?"}
    Z3(["Kündigung unzulässig"])
    Q4{"Welcher Grund?"}
    F1(["Kündigung bis August,<br/>Ende 30. November"])
    F2(["Kündigung bis Februar,<br/>Ende 30. November"])
    Q5{"Dringende Gründe?"}
    F3(["Verkürzte Frist"])

    A --> Q0
    Q0 -->|Nein| Z0
    Q0 -->|Ja| Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Nein| Z2
    Q2 -->|"Nr.3 oder 4"| Q3
    Q2 -->|"Nr.1, 2, 5 oder 6"| Q4
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Q4
    Q4 -->|Nr.1| F1
    Q4 -->|"Nr.2, 3 oder 4"| F2
    Q4 -->|"Nr.5 oder 6"| Q5
    Q5 -->|Nein| F2
    Q5 -->|Ja| F3

    style Z0 fill:#f8d7da,stroke:#c0392b
    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style F1 fill:#d4edda,stroke:#2d8a4a
    style F2 fill:#d4edda,stroke:#2d8a4a
    style F3 fill:#d4edda,stroke:#2d8a4a
```
