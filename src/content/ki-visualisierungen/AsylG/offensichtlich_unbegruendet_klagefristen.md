---
name: "Offensichtlich unbegründet & Klagefristen"
visType: flowchart
summary: "Wann das Bundesamt einen Asylantrag als offensichtlich unbegründet ablehnt, etwa bei sicheren Herkunftsstaaten, und welche verkürzten Klage- und Eilantragsfristen sich daraus im Vergleich zum Regelfall ergeben."
laws: ["AsylG"]
order: 2
articles:
  - "§29a"
  - "§30"
  - "§36"
  - "§74"
  - "§75"
patterns: [application, remedy]
nodes:
  "B":
    details: "Ist der Herkunftsstaat ein sicherer Herkunftsstaat nach Art. 16a Abs. 3 GG (Anlage II)?"
    refs:
      - { label: "§29a Abs. 1", at: "#art-z29a_abs-z1" }
  "C":
    details: "Begründen die vom Ausländer angegebenen Tatsachen abweichend von der allgemeinen Lage im Herkunftsstaat eine Verfolgungsgefahr oder die Gefahr unmenschlicher oder erniedrigender Behandlung?"
    refs:
      - { label: "§29a Abs. 1 S. 1", at: "#art-z29a_abs-z1" }
  "D":
    details: "Die Regelvermutung ist widerlegt: keine offensichtliche Unbegründetheit, normale inhaltliche Prüfung."
    refs:
      - { label: "§29a Abs. 1 S. 1", at: "#art-z29a_abs-z1" }
  "F":
    details: "Liegt zum Abschluss der Prüfung ein Umstand nach Art. 42 Abs. 1 bzw. bei unbegleiteten Minderjährigen nach Art. 42 Abs. 3 Buchst. a-c VO (EU) 2024/1348 vor?"
    refs:
      - { label: "§30", at: "#art-z30_abs-z" }
  "E":
    refs:
      - { label: "§30", at: "#art-z30_abs-z" }
  "G":
    details: "Ablehnung als (einfach) unbegründet bzw. Zuerkennung des Schutzstatus."
  "H":
    details: "Die Klagefrist ist auf eine Woche verkürzt."
    refs:
      - { label: "§74 Abs. 1 S. 2, 3", at: "#art-z74_abs-z1" }
  "I":
    details: "Regelfall."
    refs:
      - { label: "§74 Abs. 1 S. 1", at: "#art-z74_abs-z1" }
  "J":
    refs:
      - { label: "§75", at: "#art-z75_abs-z" }
  "K":
    details: "Eilantrag gegen die Abschiebungsandrohung binnen einer Woche; Vollzug erst nach ablehnender Gerichtsentscheidung."
    refs:
      - { label: "§36 Abs. 2", at: "#art-z36_abs-z2" }
  "L":
    details: "Begründungsfrist für die Klage: ein Monat nach Zustellung der Entscheidung."
    refs:
      - { label: "§74 Abs. 2", at: "#art-z74_abs-z2" }
---

```mermaid
flowchart TD
    A(["Bundesamt prüft den Asylantrag"])
    B{"Sicherer<br/>Herkunftsstaat?"}
    C{"Individuelle Gefahr<br/>dargelegt?"}
    D(["Regelvermutung widerlegt"])
    F{"Offensichtlich<br/>unbegründet?"}
    E["Ablehnung als offensichtlich<br/>unbegründet"]
    G["Ablehnung als unbegründet<br/>oder Schutzstatus"]
    H["Klagefrist: eine Woche"]
    I["Klagefrist: zwei Wochen"]
    J(["Keine aufschiebende<br/>Wirkung der Klage"])
    K(["Eilantrag binnen einer Woche"])
    L(["Klagebegründung binnen<br/>eines Monats"])

    A --> B
    B -->|Ja| C
    C -->|Ja| D
    C -->|Nein| E
    B -->|Nein| F
    F -->|Ja| E
    F -->|Nein| G
    E --> H
    G --> I
    H --> J
    H --> K
    I --> L

    style D fill:#d4edda,stroke:#2d8a4a
    style J fill:#f8d7da,stroke:#c0392b
    style K fill:#fff3cd,stroke:#c9a227
    style L fill:#fff3cd,stroke:#c9a227
```
