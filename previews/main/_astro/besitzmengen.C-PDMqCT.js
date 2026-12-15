var e=`---
summary: "Die Einordnung des Besitzes von Cannabis oder Cannabispflanzen je nach Besitzort und Menge als erlaubte Handlung, Ordnungswidrigkeit oder Straftat nach dem KCanG."
nodes: {
  "Start": {
    "details": "Besitz von Cannabis (Blüten, Blätter, Pflanzenmaterial; Trockengewicht) oder lebenden Cannabispflanzen."
  },
  "ORT": {
    "details": "Befindet sich das Cannabis am Wohnsitz oder gewöhnlichen Aufenthalt oder andernorts?"
  },
  "LEGAL_A": {
    "refs": [{ "label": "§3 Abs.1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "OWI_A": {
    "details": "Ordnungswidrigkeit, Bußgeld bis 30.000 €.",
    "refs": [
      { "label": "§36 Abs.1 Nr.1a", "href": "{{ELI}}#art-z36_abs-z1" },
      { "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" }
    ]
  },
  "STRAF_A": {
    "details": "Freiheitsstrafe bis 3 Jahre oder Geldstrafe.",
    "refs": [{ "label": "§34 Abs.1 Nr.1a", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "OWI_B": {
    "details": "Ordnungswidrigkeit, Bußgeld bis 30.000 €.",
    "refs": [
      { "label": "§36 Abs.1 Nr.1b", "href": "{{ELI}}#art-z36_abs-z1" },
      { "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" }
    ]
  },
  "STRAF_B": {
    "details": "Freiheitsstrafe bis 3 Jahre oder Geldstrafe.",
    "refs": [{ "label": "§34 Abs.1 Nr.1b", "href": "{{ELI}}#art-z34_abs-z1" }]
  },
  "LEGAL_B": {
    "details": "Erlaubter Besitz. In Summe mit dem Besitz nach Abs. 1 höchstens 50 g.",
    "refs": [
      { "label": "§3 Abs.2 Nr.1 u. 2", "href": "{{ELI}}#art-z3_abs-z2" },
      { "label": "§3 Abs.1", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§3 Abs.2 S.2", "href": "{{ELI}}#art-z3_abs-z2" }
    ]
  },
  "STRAF_C": {
    "details": "Freiheitsstrafe bis 3 Jahre oder Geldstrafe.",
    "refs": [{ "label": "§34 Abs.1 Nr.1c", "href": "{{ELI}}#art-z34_abs-z1" }]
  }
}
---
flowchart TD
    Start(["Besitz von Cannabis<br/>oder Cannabispflanzen"])
    ORT{"Besitzort?"}
    A1{"Menge getrocknetes Cannabis?"}
    B1{"Menge getrocknetes Cannabis?"}
    LEGAL_A(["Erlaubter Besitz"])
    OWI_A(["Ordnungswidrigkeit"])
    STRAF_A(["Straftat"])
    B2{"Zahl lebender<br/>Cannabispflanzen?"}
    OWI_B(["Ordnungswidrigkeit"])
    STRAF_B(["Straftat"])
    LEGAL_B(["Erlaubter Besitz"])
    STRAF_C(["Straftat"])

    Start --> ORT
    ORT -->|Andernorts| A1
    ORT -->|"Am Wohnsitz"| B1
    A1 -->|"≤ 25 g"| LEGAL_A
    A1 -->|"> 25 g bis 30 g"| OWI_A
    A1 -->|"> 30 g"| STRAF_A
    B1 -->|"≤ 50 g"| B2
    B1 -->|"> 50 g bis 60 g"| OWI_B
    B1 -->|"> 60 g"| STRAF_B
    B2 -->|"≤ 3 Pflanzen"| LEGAL_B
    B2 -->|"> 3 Pflanzen"| STRAF_C

    style LEGAL_A fill:#d4edda,stroke:#2d8a4a
    style LEGAL_B fill:#d4edda,stroke:#2d8a4a
    style OWI_A fill:#fff3cd,stroke:#c9a227
    style OWI_B fill:#fff3cd,stroke:#c9a227
    style STRAF_A fill:#f8d7da,stroke:#c0392b
    style STRAF_B fill:#f8d7da,stroke:#c0392b
    style STRAF_C fill:#f8d7da,stroke:#c0392b
`;export{e as default};