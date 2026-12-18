var e=`---
summary: "Unter welchen Voraussetzungen eine Befristung eines Arbeitsvertrags nach § 14 TzBfG zulässig ist – mit oder ohne Sachgrund, unter Beachtung des Vorbeschäftigungsverbots, mit Erleichterungen für Unternehmensgründungen und ältere Arbeitnehmer sowie dem Schriftformerfordernis."
nodes: {
  "Q1": {
    "details": "Liegt ein sachlicher Grund vor, z. B. vorübergehender Bedarf, Vertretung, Erprobung oder Gründe in der Person des Arbeitnehmers?",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "Z1": {
    "details": "Die Befristung mit Sachgrund ist zulässig; es gibt keine gesetzliche Höchstdauer.",
    "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "Q2": {
    "details": "Bestand mit demselben Arbeitgeber bereits zuvor ein befristetes oder unbefristetes Arbeitsverhältnis?",
    "refs": [{ "label": "§14 II S.2", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "N1": {
    "details": "Die sachgrundlose Befristung ist wegen des Vorbeschäftigungsverbots unzulässig.",
    "refs": [{ "label": "§14 II S.2", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "Q3": {
    "details": "Befindet sich das Unternehmen in den ersten 4 Jahren nach seiner Gründung?",
    "refs": [{ "label": "§14 IIa", "href": "{{ELI}}#art-z14_abs-z2a" }]
  },
  "Z2": {
    "details": "Sachgrundlose Befristung bis zu 4 Jahren zulässig; mehrfache Verlängerung möglich.",
    "refs": [{ "label": "§14 IIa S.1", "href": "{{ELI}}#art-z14_abs-z2a" }]
  },
  "Q4": {
    "details": "Hat der Arbeitnehmer bei Beginn das 52. Lebensjahr vollendet und war er zuvor mindestens 4 Monate beschäftigungslos, im Bezug von Transferkurzarbeitergeld oder in einer geförderten Beschäftigungsmaßnahme?",
    "refs": [{ "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "Z3": {
    "details": "Sachgrundlose Befristung bis zu 5 Jahren zulässig; mehrfache Verlängerung möglich.",
    "refs": [{ "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "Z4": {
    "details": "Sachgrundlose Befristung bis zu 2 Jahren zulässig; innerhalb dieser Gesamtdauer höchstens 3-malige Verlängerung. Ein Tarifvertrag kann Dauer und Anzahl der Verlängerungen abweichend regeln.",
    "refs": [
      { "label": "§14 II S.1", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§14 II S.3", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "F": {
    "details": "Die Befristung bedarf zu ihrer Wirksamkeit der Schriftform.",
    "refs": [{ "label": "§14 IV", "href": "{{ELI}}#art-z14_abs-z4" }]
  },
  "Q5": {
    "details": "Ist die Befristungsabrede schriftlich vereinbart?"
  },
  "E2": {
    "details": "Die Befristung ist unwirksam; der Vertrag gilt als auf unbestimmte Zeit geschlossen.",
    "refs": [{ "label": "§16 S.1", "href": "{{ELI}}#art-z16_abs-z" }]
  }
}
---
flowchart TD
    A(["Arbeitsvertrag soll befristet werden"])
    Q1{"Sachlicher Grund?"}
    Z1["Befristung mit Sachgrund<br/>zulässig"]
    Q2{"Vorbeschäftigung beim<br/>selben Arbeitgeber?"}
    N1(["Sachgrundlose Befristung<br/>unzulässig"])
    Q3{"In den ersten 4 Jahren<br/>nach Gründung?"}
    Z2["Befristung bis 4 Jahre<br/>zulässig"]
    Q4{"Ab 52 und weitere<br/>Voraussetzungen?"}
    Z3["Befristung bis 5 Jahre<br/>zulässig"]
    Z4["Befristung bis 2 Jahre<br/>zulässig"]
    F["Schriftform erforderlich"]
    Q5{"Schriftlich vereinbart?"}
    E1(["Befristung wirksam"])
    E2(["Befristung unwirksam"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| N1
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z2
    Q3 -->|Nein| Q4
    Q4 -->|Ja| Z3
    Q4 -->|Nein| Z4
    Z1 --> F
    Z2 --> F
    Z3 --> F
    Z4 --> F
    F --> Q5
    Q5 -->|Ja| E1
    Q5 -->|Nein| E2

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style N1 fill:#f8d7da,stroke:#c0392b
    style E1 fill:#d4edda,stroke:#2d8a4a
    style E2 fill:#f8d7da,stroke:#c0392b
`;export{e as default};