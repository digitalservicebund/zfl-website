---
name: "Berechnungskaskade Entgelt"
visType: flowchart
summary: "Die Berechnungskaskade der Entgeltbescheinigung nach § 1 EBV: von der Erfassung einzelner Bezüge und Abzüge über das Gesamtbruttoentgelt bis zur Ermittlung von Nettoentgelt und Auszahlungsbetrag."
laws: ["EBV"]
order: 1
articles:
  - "§1"
patterns: [calculation]
nodes:
  "A":
    details: "Sämtliche Bezüge und Abzüge werden einzeln nach ihrer Art erfasst, außer Beiträgen zur freiwilligen oder privaten Kranken- und Pflegeversicherung und dem Arbeitgeberanteil zur berufsständischen Versorgung."
    refs:
      - { label: "§1 Abs. 2 Nr. 1", at: "#art-z1_abs-z2" }
  "B":
    details: "Für jede Kategorie wird der Saldo der Bezüge und Abzüge gebildet."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 2",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2",
        }
  "C":
    details: "Steuerpflichtiger Arbeitslohn, getrennt nach laufenden und sonstigen Bezügen."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 2 Bst. a",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n1",
        }
  "D":
    details: "Sozialversicherungsbruttoentgelt, gegebenenfalls je Versicherungszweig getrennt."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 2 Bst. b",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n2",
        }
  "E":
    details: "Gesamtbruttoentgelt ohne Trennung nach laufenden und einmaligen Bezügen."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 2 Bst. c",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n3",
        }
  "F":
    details: "Pauschal besteuerte Bezüge, getrennt nach ihrer gesetzlichen Grundlage."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 2 Bst. d",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n4",
        }
  "G":
    details: "Wie wirkt sich der einzelne Wert auf das Gesamtbruttoentgelt aus?"
    refs:
      - { label: "§1 Abs. 3", at: "#art-z1_abs-z3" }
  "H":
    details: "Erhöhend wirken z. B. Aufstockungsbeträge bei Altersteilzeit, Nebenbezüge und Arbeitgeberzuschüsse zu Entgeltersatzleistungen."
    refs:
      - {
          label: "§1 Abs. 3 Nr. 1",
          at: "#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n1",
        }
  "I":
    details: "Mindernd wirken z. B. übernommene Arbeitgeberleistungen und Einstellungen in ein Wertguthaben."
    refs:
      - {
          label: "§1 Abs. 3 Nr. 2",
          at: "#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n2",
        }
  "J":
    details: "Unberücksichtigt bleiben z. B. Entgeltumwandlung und Beiträge zur Zukunftssicherung."
    refs:
      - {
          label: "§1 Abs. 3 Nr. 3",
          at: "#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n3",
        }
  "K":
    details: "Gesetzliche Abzüge: Lohn- und Kirchensteuer, Solidaritätszuschlag und Arbeitnehmerbeiträge zur Sozialversicherung."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 3",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n3",
        }
  "L":
    details: "Nettoentgelt ist das Gesamtbruttoentgelt abzüglich der gesetzlichen Abzüge."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 4",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n4",
        }
  "M":
    details: "Weitere Bezüge und Abzüge, Verrechnungen und Einbehalte ohne Bruttowirkung (Nr. 6) sowie der Arbeitgeberzuschuss zur freiwilligen oder privaten Kranken- und Pflegeversicherung (Nr. 5)."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 6",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n6",
        }
      - {
          label: "§1 Abs. 2 Nr. 5",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n5",
        }
  "N":
    details: "Auszahlungsbetrag ist das Nettoentgelt, saldiert mit den Beträgen nach Nr. 5 und 6."
    refs:
      - {
          label: "§1 Abs. 2 Nr. 7",
          at: "#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n7",
        }
---

```mermaid
flowchart TD
    A(["Bezüge und Abzüge<br/>einzeln erfassen"])
    B["Saldo je Kategorie"]
    C(["Steuerpflichtiger Arbeitslohn"])
    D(["Sozialversicherungsbruttoentgelt"])
    E["Gesamtbruttoentgelt"]
    F(["Pauschal besteuerte Bezüge"])
    G{"Wirkung auf das<br/>Gesamtbruttoentgelt?"}
    H["Wert erhöht das<br/>Gesamtbruttoentgelt"]
    I["Wert mindert das<br/>Gesamtbruttoentgelt"]
    J["Wert bleibt<br/>unberücksichtigt"]
    K["Gesetzliche Abzüge"]
    L["Nettoentgelt"]
    M["Weitere Bezüge und Abzüge"]
    N(["Auszahlungsbetrag"])

    A --> B
    B --> C
    B --> D
    B --> E
    B --> F
    E --> G
    G -->|"erhöhend"| H
    G -->|"mindernd"| I
    G -->|"neutral"| J
    H --> K
    I --> K
    J --> K
    K --> L
    L --> M
    M --> N

    style N fill:#d4edda,stroke:#2d8a4a
```
