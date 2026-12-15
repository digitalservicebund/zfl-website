var e=`---
summary: "Wann eine unterschiedliche Behandlung im Beschäftigungsverhältnis wegen beruflicher Anforderungen, Religion/Weltanschauung oder Alters nach dem AGG ausnahmsweise zulässig ist."
nodes: {
  "A": {
    "details": "Um welchen Grund der unterschiedlichen Behandlung geht es: eine berufliche Anforderung, Religion oder Weltanschauung, oder das Alter?"
  },
  "B": {
    "details": "Stellt der Grund wegen der Art der auszuübenden Tätigkeit oder der Bedingungen ihrer Ausübung eine wesentliche und entscheidende berufliche Anforderung dar, sofern der Zweck rechtmäßig und die Anforderung angemessen ist?",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "C": {
    "details": "Wird zugleich für gleiche oder gleichwertige Arbeit eine geringere Vergütung vereinbart?",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "N1": {
    "details": "Die geringere Vergütung wird nicht dadurch gerechtfertigt, dass besondere Schutzvorschriften gelten.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "N2": {
    "details": "Unzulässige Benachteiligung: Verstoß gegen das Benachteiligungsverbot.",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "D": {
    "details": "Erfolgt die Beschäftigung bei einer Religionsgemeinschaft, einer ihr zugeordneten Einrichtung oder einer Weltanschauungsvereinigung, und ist die Religion oder Weltanschauung nach deren Selbstverständnis eine gerechtfertigte berufliche Anforderung?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "Z2": {
    "details": "Zulässig, einschließlich des Rechts, von den Beschäftigten ein loyales und aufrichtiges Verhalten zu verlangen.",
    "refs": [{ "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "E": {
    "details": "Ist die Behandlung objektiv und angemessen und durch ein legitimes Ziel gerechtfertigt, und sind die Mittel zur Erreichung dieses Ziels angemessen und erforderlich?",
    "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10_abs-z" }]
  },
  "Z3": {
    "details": "Zulässig, zum Beispiel Altersgrenzen, Mindestanforderungen an Erfahrung oder nach Alter gestaffelte Abfindungen.",
    "refs": [{ "label": "§10 Nr. 1-6", "href": "{{ELI}}#art-z10_abs-z" }]
  }
}
---
flowchart TD
    S0(["Unterschiedliche Behandlung im<br/>Beschäftigungsverhältnis"])
    A{"Welcher Grund?"}
    B{"Wesentliche berufliche<br/>Anforderung?"}
    C{"Geringere Vergütung?"}
    N1(["Unzulässig"])
    Z1(["Zulässig"])
    N2(["Unzulässig"])
    D{"Gerechtfertigt nach<br/>Selbstverständnis?"}
    Z2(["Zulässig"])
    E{"Durch legitimes Ziel<br/>gerechtfertigt?"}
    Z3(["Zulässig"])

    S0 --> A
    A -->|"Berufliche Anforderung"| B
    B -->|Ja| C
    C -->|Ja| N1
    C -->|Nein| Z1
    B -->|Nein| N2
    A -->|"Religion/Weltanschauung"| D
    D -->|Ja| Z2
    D -->|Nein| N2
    A -->|"Alter"| E
    E -->|Ja| Z3
    E -->|Nein| N2

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style N1 fill:#f8d7da,stroke:#c0392b
    style N2 fill:#f8d7da,stroke:#c0392b
`;export{e as default};