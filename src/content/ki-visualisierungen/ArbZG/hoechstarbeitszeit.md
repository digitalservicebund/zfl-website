---
name: "Werktägliche Höchstarbeitszeit"
visType: flowchart
summary: "Die Prüfung der werktäglichen Höchstarbeitszeit nach dem ArbZG, einschließlich der absoluten Grenze von zehn Stunden und der Möglichkeit, eine Verlängerung über acht Stunden durch einen Ausgleich im Bezugszeitraum zulässig zu machen."
laws: ["ArbZG"]
order: 0
articles:
  - "§3"
patterns: [duties]
nodes:
  "Q1":
    details: "Überschreitet die werktägliche Arbeitszeit acht Stunden?"
    refs:
      - { label: "§3 S.1", at: "#art-z3_abs-z" }
  "OK1":
    details: "Das Grundmaß von acht Stunden ist eingehalten."
  "Q2":
    details: "Überschreitet die werktägliche Arbeitszeit zehn Stunden?"
    refs:
      - { label: "§3 S.2", at: "#art-z3_abs-z" }
  "UNZUL":
    details: "Die absolute Höchstgrenze von zehn Stunden ist überschritten."
  "Q3":
    details: "Wird im Durchschnitt von sechs Kalendermonaten oder 24 Wochen eine werktägliche Arbeitszeit von acht Stunden nicht überschritten?"
    refs:
      - { label: "§3 S.2", at: "#art-z3_abs-z" }
  "OK2":
    details: "Die Verlängerung auf bis zu zehn Stunden ist zulässig."
  "AUSGLEICH":
    details: "Ist der Ausgleich noch offen oder nicht erfolgt, muss er innerhalb des Bezugszeitraums noch erfolgen, sonst ist die Verlängerung unzulässig."
---

```mermaid
flowchart TD
    START(["Werktägliche Arbeitszeit"])
    Q1{"Mehr als 8 Stunden?"}
    OK1(["Zulässig"])
    Q2{"Mehr als 10 Stunden?"}
    UNZUL(["Unzulässig"])
    Q3{"Ausgleich auf<br/>8 Stunden im Schnitt?"}
    OK2(["Verlängerung zulässig"])
    AUSGLEICH(["Ausgleich noch erforderlich"])

    START --> Q1
    Q1 -->|Nein| OK1
    Q1 -->|Ja| Q2
    Q2 -->|Ja| UNZUL
    Q2 -->|Nein| Q3
    Q3 -->|Ja| OK2
    Q3 -->|"Noch offen /<br/>Nein"| AUSGLEICH

    style OK1 fill:#d4edda,stroke:#2d8a4a
    style OK2 fill:#d4edda,stroke:#2d8a4a
    style UNZUL fill:#f8d7da,stroke:#c0392b
    style AUSGLEICH fill:#fff3cd,stroke:#c9a227
```
