---
name: "Anrechnung bei Doppelbesteuerung"
visType: flowchart
summary: "Wie sich eine Ermäßigung der Einkommen- oder Körperschaftsteuer aufgrund eines Doppelbesteuerungsabkommens auf den Solidaritätszuschlag auswirkt, indem die Ermäßigung zunächst auf den Zuschlag angerechnet wird."
laws: ["SolZG"]
order: 3
articles:
  - "§5"
patterns: [calculation]
nodes:
  "A":
    details: "Werden im Geltungsbereich des SolZG erhobene Steuern vom Einkommen aufgrund eines Abkommens zur Vermeidung der Doppelbesteuerung ermäßigt?"
    refs:
      - { label: "§5", at: "#art-z5_abs-z" }
  "Z1":
    details: "Keine Anrechnungsbesonderheit; der Solidaritätszuschlag bleibt in voller Höhe bestehen."
  "B":
    details: "Die Ermäßigung ist zuerst auf den Solidaritätszuschlag zu beziehen."
    refs:
      - { label: "§5", at: "#art-z5_abs-z" }
  "C":
    details: "Übersteigt die Ermäßigung aufgrund des Doppelbesteuerungsabkommens den festgesetzten Solidaritätszuschlag?"
  "Z2":
    details: "Der Solidaritätszuschlag wird in Höhe der Ermäßigung gemindert; die zugrunde liegende Einkommen- oder Körperschaftsteuer bleibt unverändert."
  "Z3":
    details: "Der Solidaritätszuschlag entfällt vollständig; der übersteigende Betrag mindert die zugrunde liegende Einkommen- oder Körperschaftsteuer."
---

```mermaid
flowchart TD
    S0(["Solidaritätszuschlag<br/>wird festgesetzt"])
    A{"Ermäßigung durch<br/>DBA?"}
    Z1(["Zuschlag in voller Höhe"])
    B["Ermäßigung zuerst<br/>auf den Zuschlag"]
    C{"Ermäßigung höher<br/>als der Zuschlag?"}
    Z2(["Zuschlag gemindert"])
    Z3(["Zuschlag entfällt,<br/>Rest mindert die Steuer"])

    S0 --> A
    A -->|Nein| Z1
    A -->|Ja| B
    B --> C
    C -->|Nein| Z2
    C -->|Ja| Z3

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
```
