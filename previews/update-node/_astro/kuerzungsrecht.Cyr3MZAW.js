var e=`---
summary: "Die Kürzungsgründe und die Berechnung des Kürzungsanspruchs des Nutzers nach §12 HeizkostenV, etwa bei fehlender verbrauchsabhängiger Abrechnung, fehlender fernablesbarer Ausstattung oder unterlassener Verbrauchsinformation."
nodes: {
  "A": {
    "details": "Geht es um das Verhältnis eines Wohnungseigentümers zur Gemeinschaft der Wohnungseigentümer?",
    "refs": [{ "label": "§12 IV", "href": "{{ELI}}#art-z12" }]
  },
  "Z0": {
    "details": "Kein Kürzungsrecht nach § 12; es gelten die allgemeinen Vorschriften (z.B. Mängelrechte).",
    "refs": [{ "label": "§12", "href": "{{ELI}}#art-z12" }]
  },
  "B": {
    "details": "Die Kürzungsgründe werden unabhängig voneinander geprüft; die Ergebnisse summieren sich."
  },
  "C1": {
    "details": "Wurden die Kosten entgegen den Vorschriften (§§ 6 bis 9) nicht verbrauchsabhängig abgerechnet?",
    "refs": [{ "label": "§12 I S.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "C2": {
    "details": "Ist entgegen § 5 II oder III keine fernablesbare Ausstattung installiert?",
    "refs": [
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" },
      { "label": "§12 I S.2", "href": "{{ELI}}#art-z12_abs-z1" }
    ]
  },
  "C3": {
    "details": "Wurden die Informationen nach § 6a nicht oder nicht vollständig mitgeteilt?",
    "refs": [
      { "label": "§6a", "href": "{{ELI}}#art-z6a" },
      { "label": "§12 I S.3", "href": "{{ELI}}#art-z12_abs-z1" }
    ]
  },
  "P1": {
    "refs": [{ "label": "§12 I S.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "P2": {
    "refs": [{ "label": "§12 I S.2", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "P3": {
    "refs": [{ "label": "§12 I S.3", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "S": {
    "details": "Der Gesamt-Kürzungsanspruch des Nutzers ist die Summe der zutreffenden Sätze, von 0 % bis höchstens 21 %."
  },
  "T": {
    "details": "Der Nutzer nimmt die Kürzung einseitig bei der nächsten Abrechnung vor; ein Gerichtsverfahren ist nicht erforderlich, im Streitfall ist die Kürzung aber überprüfbar."
  }
}
---
flowchart TD
    A(["Wohnungseigentümer<br/>gegenüber Gemeinschaft?"])
    Z0(["Kein Kürzungsrecht"])
    B["Prüfung der Kürzungsgründe"]
    C1{"Nicht verbrauchsabhängig<br/>abgerechnet?"}
    C2{"Keine fernablesbare<br/>Ausstattung?"}
    C3{"Informationen nicht<br/>mitgeteilt?"}
    P1["+15%"]
    N1["+0%"]
    P2["+3%"]
    N2["+0%"]
    P3["+3%"]
    N3["+0%"]
    S["Gesamt-Kürzungsanspruch"]
    T(["Kürzung bei der<br/>nächsten Abrechnung"])

    A -->|Ja| Z0
    A -->|Nein| B
    B --> C1
    B --> C2
    B --> C3
    C1 -->|Ja| P1
    C1 -->|Nein| N1
    C2 -->|Ja| P2
    C2 -->|Nein| N2
    C3 -->|Ja| P3
    C3 -->|Nein| N3
    P1 --> S
    N1 --> S
    P2 --> S
    N2 --> S
    P3 --> S
    N3 --> S
    S --> T

    style Z0 fill:#f5f5f5,stroke:#999
    style P1 fill:#d4edda,stroke:#2d8a4a
    style P2 fill:#d4edda,stroke:#2d8a4a
    style P3 fill:#d4edda,stroke:#2d8a4a
    style N1 fill:#f5f5f5,stroke:#999
    style N2 fill:#f5f5f5,stroke:#999
    style N3 fill:#f5f5f5,stroke:#999
    style S fill:#cfe2f3,stroke:#2b6ea3
    style T fill:#fff3cd,stroke:#c9a227
`;export{e as default};