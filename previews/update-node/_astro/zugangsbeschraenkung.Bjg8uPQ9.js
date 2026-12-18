var e=`---
summary: "Das gerichtliche Verfahren nach §29 DDG, mit dem die Koordinierungsstelle für digitale Dienste beim Amtsgericht eine zeitlich befristete Zugangs- oder Schnittstellenbeschränkung nach der Verordnung (EU) 2022/2065 beantragen kann."
nodes: {
  "S": {
    "details": "Die Koordinierungsstelle für digitale Dienste oder die zuständige Behörde will eine Maßnahme nach Art. 51 III Unterabs. 1 Buchst. b VO (EU) 2022/2065 erwirken, z.B. eine Zugangs- oder Schnittstellenbeschränkung."
  },
  "Q1": {
    "details": "Wird der Antrag von der Koordinierungsstelle oder der zuständigen Behörde nach §12 II S.1, III gestellt?",
    "refs": [{ "label": "§29 III S.1", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "Z1": {
    "details": "Der Antrag ist unzulässig; das Gericht darf die Maßnahme nur auf Antrag dieser Stellen anordnen.",
    "refs": [{ "label": "§29 III S.1", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "A1": {
    "details": "Der Antrag ist beim zuständigen Amtsgericht (Sitz der Koordinierungsstelle) zu stellen und zu begründen.",
    "refs": [
      { "label": "§29 I S.1", "href": "{{ELI}}#art-z29_abs-z1" },
      { "label": "§29 III S.2", "href": "{{ELI}}#art-z29_abs-z3" }
    ]
  },
  "Q2": {
    "details": "Enthält die Begründung Angaben zu den Voraussetzungen (Nr.1), zur Art der Einschränkung, also Zugang oder Online-Schnittstelle (Nr.2), zum Kommissionsverlangen (Nr.3) und gegebenenfalls zur Verlängerung über 4 Wochen hinaus (Nr.4)?",
    "refs": [{ "label": "§29 III S.3 Nr.1-4", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "Z2": {
    "details": "Der Antrag ist unvollständig; eine Nachbesserung ist erforderlich."
  },
  "Q3": {
    "details": "Sind die Angaben zum Vorliegen der Voraussetzungen (Nr.1) glaubhaft gemacht?",
    "refs": [{ "label": "§29 III S.4", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "Z3": {
    "details": "Die Voraussetzungen sind nicht glaubhaft gemacht; keine Anordnung.",
    "refs": [{ "label": "§29 III S.4", "href": "{{ELI}}#art-z29_abs-z3" }]
  },
  "A2": {
    "details": "Das Verfahren richtet sich nach dem FamFG, mit Ausnahme der §§49-57 FamFG.",
    "refs": [
      { "label": "§29 I S.2", "href": "{{ELI}}#art-z29_abs-z1" },
      { "label": "§29 II", "href": "{{ELI}}#art-z29_abs-z2" }
    ]
  },
  "Z4": {
    "details": "Das Amtsgericht kann die Zugangs- oder Schnittstellenbeschränkung anordnen. Geltungszeitraum 4 Wochen, auf Antrag verlängerbar.",
    "refs": [{ "label": "§29 III S.3 Nr.4", "href": "{{ELI}}#art-z29_abs-z3" }]
  }
}
---
flowchart TD
    S(["Beschränkung soll<br/>erwirkt werden"])
    Q1{"Antrag durch<br/>befugte Stelle?"}
    Z1(["Antrag unzulässig"])
    A1["Begründeter Antrag<br/>beim Amtsgericht"]
    Q2{"Begründung vollständig?"}
    Z2(["Nachbesserung erforderlich"])
    Q3{"Voraussetzungen<br/>glaubhaft gemacht?"}
    Z3(["Keine Anordnung"])
    A2["Verfahren nach FamFG"]
    Z4(["Beschränkung kann<br/>angeordnet werden"])

    S --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| A1
    A1 --> Q2
    Q2 -->|Nein| Z2
    Q2 -->|Ja| Q3
    Q3 -->|Nein| Z3
    Q3 -->|Ja| A2
    A2 --> Z4

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};