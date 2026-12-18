var e=`---
summary: "Unter welchen Voraussetzungen die Abgabe alkoholischer Getränke an Kinder und Jugendliche nach §9 JuSchG zulässig ist, abhängig von Getränkeart, Alter und Begleitung durch personensorgeberechtigte Personen."
nodes: {
  "A": {
    "details": "Ein alkoholisches Getränk wird in einer Gaststätte, einer Verkaufsstelle oder sonst in der Öffentlichkeit an ein Kind oder eine jugendliche Person abgegeben, oder ihnen wird der Verzehr gestattet.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "Q1": {
    "details": "Handelt es sich um Bier, Wein, weinähnliche Getränke, Schaumwein oder Mischungen mit nichtalkoholischen Getränken, oder um andere alkoholische Getränke bzw. Lebensmittel, die andere alkoholische Getränke in nicht nur geringfügiger Menge enthalten?",
    "refs": [
      { "label": "§9 I Nr.1", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 I Nr.2", "href": "{{ELI}}#art-z9_abs-z1" }
    ]
  },
  "Q2": {
    "refs": [{ "label": "§1 I Nr.1-2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Z1": {
    "details": "Bei anderen alkoholischen Getränken gilt das Verbot ohne Altersausnahme.",
    "refs": [{ "label": "§9 I Nr.2", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "Q3": {
    "details": "Wird die Person von einer personensorgeberechtigten Person begleitet?",
    "refs": [{ "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "Z3": {
    "refs": [{ "label": "§9 I Nr.1", "href": "{{ELI}}#art-z9_abs-z1" }]
  }
}
---
flowchart TD
    A(["Abgabe von Alkohol an<br/>Kind oder Jugendlichen"])
    Q1{"Art des Getränks?"}
    Q2{"Mindestens 16 Jahre?"}
    Z1(["Generell verboten"])
    Z2(["Abgabe und Verzehr gestattet"])
    Q3{"Begleitung durch<br/>Personensorgeberechtigte?"}
    Z3(["Abgabe und Verzehr verboten"])

    A --> Q1
    Q1 -->|"Bier, Wein o.Ä."| Q2
    Q1 -->|"Andere"| Z1
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z2
    Q3 -->|Nein| Z3

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
`;export{e as default};