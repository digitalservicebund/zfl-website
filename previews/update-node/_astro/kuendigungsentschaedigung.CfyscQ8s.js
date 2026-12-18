var e=`---
summary: "Wann dem Pächter nach Kündigung des Kleingartenpachtvertrags ein Entschädigungsanspruch für eingebrachte Anpflanzungen und Anlagen nach §11 BKleingG zusteht und wer zur Zahlung dieser Entschädigung verpflichtet ist."
nodes: {
  "Q1": {
    "details": "Wurde nach § 9 I Nr. 2 bis 6 gekündigt?",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }
    ]
  },
  "Z1": {
    "details": "Kein Entschädigungsanspruch nach § 11."
  },
  "B1": {
    "details": "Der Pächter hat Anspruch auf angemessene Entschädigung für eingebrachte oder entgeltlich übernommene Anpflanzungen und Anlagen, soweit sie im Rahmen der kleingärtnerischen Nutzung üblich sind.",
    "refs": [{ "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Q2": {
    "details": "Bestehen von den Ländern aufgestellte oder von einer Kleingärtnerorganisation beschlossene und von der zuständigen Behörde genehmigte Bewertungsregeln?",
    "refs": [{ "label": "§11 I S.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "B2": {
    "details": "Diese Regeln sind der Bemessung zugrunde zu legen.",
    "refs": [{ "label": "§11 I S.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "B3": {
    "details": "Keine Bindung an Bewertungsregeln; die Entschädigung muss angemessen sein.",
    "refs": [{ "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Q3": {
    "details": "Wurde nach § 9 I Nr. 5 oder 6 gekündigt?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "B4": {
    "details": "Zusätzlich sind die Grundsätze der Enteignungsentschädigung zu beachten.",
    "refs": [{ "label": "§11 I S.3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Q4": {
    "details": "Wer ist zur Entschädigung verpflichtet? Das hängt vom Kündigungsgrund nach § 9 I ab.",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "Z2": {
    "details": "Bei Kündigung nach § 9 I Nr. 2, 3 oder 4 ist der Verpächter zur Entschädigung verpflichtet.",
    "refs": [{ "label": "§11 II S.1", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "Z3": {
    "details": "Bei Kündigung nach § 9 I Nr. 5 oder 6 ist derjenige zur Entschädigung verpflichtet, der die Fläche in Anspruch nimmt.",
    "refs": [{ "label": "§11 II S.2", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "F": {
    "details": "Der Anspruch wird fällig, sobald das Pachtverhältnis beendet und der Kleingarten geräumt ist.",
    "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }]
  }
}
---
flowchart TD
    A(["Pachtvertrag gekündigt"])
    Q1{"Kündigung nach<br/>Nr.2 bis 6?"}
    Z1(["Kein Entschädigungsanspruch"])
    B1["Anspruch auf<br/>angemessene Entschädigung"]
    Q2{"Bewertungsregeln<br/>vorhanden?"}
    B2["Bemessung nach<br/>Bewertungsregeln"]
    B3["Angemessene Entschädigung"]
    Q3{"Kündigung nach<br/>Nr.5 oder 6?"}
    B4["Grundsätze der<br/>Enteignungsentschädigung"]
    Q4{"Wer ist verpflichtet?"}
    Z2["Verpächter verpflichtet"]
    Z3["Bedarfsträger verpflichtet"]
    F(["Fälligkeit nach Räumung"])

    A --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| B1
    B1 --> Q2
    Q2 -->|Ja| B2
    Q2 -->|Nein| B3
    B2 --> Q3
    B3 --> Q3
    Q3 -->|Ja| B4
    Q3 -->|Nein| Q4
    B4 --> Q4
    Q4 -->|"Kündigung nach<br/>Nr.2, 3 oder 4"| Z2
    Q4 -->|"Kündigung nach<br/>Nr.5 oder 6"| Z3
    Z2 --> F
    Z3 --> F

    style Z1 fill:#f8d7da,stroke:#c0392b
    style F fill:#d4edda,stroke:#2d8a4a
`;export{e as default};