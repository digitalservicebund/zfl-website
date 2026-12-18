---
name: "Auskunftsrecht und Fristen"
visType: flowchart
summary: "Der Ablauf und die Fristen bei einem Antrag einer betroffenen Person auf Auskunft oder Ausübung anderer Betroffenenrechte nach Art. 12 bis 22 DSGVO, von der Identitätsprüfung über die Monatsfrist bis zur fristgerechten Beantwortung oder Ablehnung."
laws: ["DSGVO"]
order: 1
articles:
  - "Art. 12"
patterns: [entitlement, digital]
nodes:
  "A":
    details: "Antrag der betroffenen Person auf Ausübung eines Rechts nach Art. 15 bis 22 (Art. 12 Abs. 1)."
  "B":
    details: "Kann die betroffene Person identifiziert werden? (Art. 12 Abs. 2)"
  "ID":
    details: "Bestehen Zweifel an der Identität, kann der Verantwortliche zusätzliche Informationen zur Bestätigung der Identität anfordern (Art. 12 Abs. 6)."
  "F":
    details: "Ist der Antrag offenkundig unbegründet oder exzessiv? Der Verantwortliche muss das nachweisen (Art. 12 Abs. 5)."
  "G":
    details: "Der Verantwortliche kann ein angemessenes Entgelt verlangen oder sich weigern, tätig zu werden (Art. 12 Abs. 5 lit. a, b)."
  "M1":
    details: "Frist: 1 Monat nach Eingang des Antrags (Art. 12 Abs. 3 S. 1)."
  "V":
    details: "Erfordern die Komplexität oder die Anzahl der Anträge eine Verlängerung?"
  "M2":
    details: "Verlängerung um bis zu 2 weitere Monate; die betroffene Person ist binnen 1 Monat mit Gründen zu unterrichten (Art. 12 Abs. 3 S. 2–3)."
  "OK":
    details: "Information oder Maßnahme werden fristgerecht und unentgeltlich bereitgestellt (Art. 12 Abs. 3, Abs. 5)."
  "ABL":
    details: "Unterrichtung über die Gründe sowie über die Möglichkeit von Beschwerde und Rechtsbehelf, spätestens binnen 1 Monat (Art. 12 Abs. 4)."
---

```mermaid
flowchart TD
    A(["Antrag der betroffenen Person"])
    B{"Person identifizierbar?"}
    R(["Tätigwerden kann<br/>verweigert werden"])
    ID["Identitätsbestätigung anfordern"]
    F{"Offenkundig unbegründet<br/>oder exzessiv?"}
    G(["Entgelt oder Weigerung"])
    M1["Frist: 1 Monat"]
    V{"Verlängerung nötig?"}
    M2["Verlängerung um bis<br/>zu 2 Monate"]
    T{"Innerhalb der Frist<br/>tätig geworden?"}
    OK(["Fristgerechte Auskunft<br/>oder Maßnahme"])
    ABL(["Unterrichtung über<br/>Nichttätigwerden"])

    A --> B
    B -->|Nein| R
    B -->|"Ja, mit Zweifeln"| ID
    B -->|Ja| F
    ID --> F
    F -->|Ja| G
    F -->|Nein| M1
    M1 --> V
    V -->|Ja| M2
    V -->|Nein| T
    M2 --> T
    T -->|Ja| OK
    T -->|Nein| ABL

    style OK fill:#d4edda,stroke:#2d8a4a
    style R fill:#f8d7da,stroke:#c0392b
    style ABL fill:#f8d7da,stroke:#c0392b
    style G fill:#fff3cd,stroke:#c9a227
```
