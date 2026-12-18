var e=`---
summary: "Die Folgen des Ablaufs oder der gerichtlichen Feststellung der Unwirksamkeit einer Befristung nach §§ 15-17 TzBfG, insbesondere die Fortsetzungsfiktion bei Weiterarbeit, die dreiwöchige Klagefrist und die Umwandlung in ein unbefristetes Arbeitsverhältnis."
nodes: {
  "A": {
    "details": "Das befristete Arbeitsverhältnis endet mit Ablauf der Zeit oder mit Erreichen des Zwecks.",
    "refs": [{ "label": "§15 I, II", "href": "{{ELI}}#art-z15" }]
  },
  "Q1": {
    "details": "Wird das Arbeitsverhältnis mit Wissen des Arbeitgebers fortgesetzt?",
    "refs": [{ "label": "§15 VI", "href": "{{ELI}}#art-z15_abs-z6" }]
  },
  "Q2": {
    "details": "Widerspricht der Arbeitgeber unverzüglich oder teilt er die Zweckerreichung unverzüglich mit?",
    "refs": [{ "label": "§15 VI", "href": "{{ELI}}#art-z15_abs-z6" }]
  },
  "Z1": {
    "details": "Das Arbeitsverhältnis gilt als auf unbestimmte Zeit verlängert.",
    "refs": [{ "label": "§15 VI", "href": "{{ELI}}#art-z15_abs-z6" }]
  },
  "K": {
    "details": "Klage beim Arbeitsgericht auf Feststellung, dass das Arbeitsverhältnis fortbesteht, binnen 3 Wochen nach dem vereinbarten Ende.",
    "refs": [{ "label": "§17 S.1", "href": "{{ELI}}#art-z17_abs-z" }]
  },
  "Q3": {
    "details": "Ist die Klage fristgerecht erhoben oder entsprechend §§5-7 KSchG nachträglich zugelassen worden?",
    "refs": [{ "label": "§17 S.2", "href": "{{ELI}}#art-z17_abs-z" }]
  },
  "N1": {
    "details": "Die Befristung gilt als von Anfang an rechtswirksam."
  },
  "Q4": {
    "details": "Stellt das Arbeitsgericht die Rechtsunwirksamkeit der Befristung fest?"
  },
  "Z2": {
    "details": "Der Arbeitsvertrag gilt als auf unbestimmte Zeit geschlossen.",
    "refs": [{ "label": "§16 S.1", "href": "{{ELI}}#art-z16_abs-z" }]
  },
  "Q5": {
    "details": "Ist die Befristung nur wegen Mangels der Schriftform unwirksam?",
    "refs": [{ "label": "§16 S.2", "href": "{{ELI}}#art-z16_abs-z" }]
  },
  "Z3": {
    "details": "Der Arbeitgeber kann auch vor dem vereinbarten Ende ordentlich kündigen.",
    "refs": [{ "label": "§16 S.2", "href": "{{ELI}}#art-z16_abs-z" }]
  },
  "Z4": {
    "details": "Der Arbeitgeber kann frühestens zum vereinbarten Ende ordentlich kündigen.",
    "refs": [{ "label": "§16 S.1", "href": "{{ELI}}#art-z16_abs-z" }]
  }
}
---
flowchart TD
    A(["Befristetes Arbeitsverhältnis<br/>endet"])
    Q1{"Fortsetzung mit Wissen<br/>des Arbeitgebers?"}
    Q2{"Unverzüglicher<br/>Widerspruch?"}
    Z1(["Unbefristet verlängert"])
    END1(["Arbeitsverhältnis endet<br/>wie vereinbart"])
    B["Arbeitnehmer hält Befristung<br/>für unwirksam"]
    K["Entfristungsklage"]
    Q3{"Klage rechtzeitig?"}
    N1(["Befristung gilt als wirksam"])
    Q4{"Unwirksamkeit<br/>festgestellt?"}
    END2(["Arbeitsverhältnis endet<br/>wie vereinbart"])
    Z2["Vertrag gilt als unbefristet"]
    Q5{"Nur Schriftform<br/>fehlt?"}
    Z3(["Ordentliche Kündigung<br/>auch vorher möglich"])
    Z4(["Ordentliche Kündigung<br/>frühestens zum Ende"])

    A --> Q1
    Q1 -->|Ja| Q2
    Q2 -->|Nein| Z1
    Q2 -->|Ja| END1
    Q1 -->|Nein| END1
    A --> B
    B --> K
    K --> Q3
    Q3 -->|Nein| N1
    Q3 -->|Ja| Q4
    Q4 -->|Nein| END2
    Q4 -->|Ja| Z2
    Z2 --> Q5
    Q5 -->|Ja| Z3
    Q5 -->|Nein| Z4

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style N1 fill:#f8d7da,stroke:#c0392b
    style END1 fill:#f5f5f5,stroke:#999
    style END2 fill:#f5f5f5,stroke:#999
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#fff3cd,stroke:#c9a227
`;export{e as default};