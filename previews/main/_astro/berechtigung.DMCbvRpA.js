var e=`---
summary: "Wer als natürliche Person wohngeldberechtigt ist (Mietzuschuss oder Lastenzuschuss), wie bei mehreren Berechtigten im selben Haushalt zu verfahren ist und welche Zusatzvoraussetzungen für ausländische Personen gelten."
nodes: {
  "Q1": {
    "details": "Hat die Person den Wohnraum gemietet und nutzt ihn selbst? Gleichgestellt sind u.a. eine mietähnliche Nutzung, Bewohner im eigenen Haus mit mehr als 2 Wohnungen und Heimbewohner.",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "Z1": {
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "Q2": {
    "details": "Hat die Person Eigentum an selbstgenutztem Wohnraum? Gleichgestellt sind u.a. Erbbaurecht, Dauerwohnrecht, Wohnungsrecht, Nießbrauch und ein Anspruch auf Übertragung.",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Z2": {
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Q3": {
    "details": "Ist die Person vom Wohngeld ausgeschlossen (§§ 7, 8 I), wohnt aber mit mindestens einem zu berücksichtigenden Haushaltsmitglied (§ 6) zusammen?",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "Z3": {
    "details": "Die Person ist dennoch nach Maßgabe von Abs. 1-3 wohngeldberechtigt.",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "Q4": {
    "details": "Erfüllen mehrere Personen für denselben Wohnraum die Voraussetzungen und sind sie zugleich Haushaltsmitglieder (§ 5)?",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "Z5": {
    "details": "Nur eine dieser Personen ist wohngeldberechtigt; die Personen bestimmen, welche.",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "Q5": {
    "details": "Ist die Person Ausländer im Sinne von § 2 I AufenthG?",
    "refs": [{ "label": "§3 V", "href": "{{ELI}}#art-z3_abs-z5" }]
  },
  "Q6": {
    "details": "Hält sich die Person tatsächlich im Bundesgebiet auf und hat sie ein Aufenthaltsrecht oder einen Aufenthaltstitel, eine Duldung, ein völkerrechtliches Aufenthaltsrecht oder eine Aufenthaltsgestattung, ist sie heimatloser Ausländer oder befreit?",
    "refs": [{ "label": "§3 V S.1", "href": "{{ELI}}#art-z3_abs-z5" }]
  },
  "Q7": {
    "details": "Ist die Person durch eine völkerrechtliche Vereinbarung von den deutschen Vorschriften zur sozialen Sicherheit befreit?",
    "refs": [{ "label": "§3 V S.2", "href": "{{ELI}}#art-z3_abs-z5" }]
  },
  "Q8": {
    "details": "Hat die Person einen Aufenthaltstitel nur zur Suche eines Ausbildungs- oder Arbeitsplatzes, eine Chancenkarte, einen Titel für ein Studienpraktikum oder einen europäischen Freiwilligendienst?",
    "refs": [{ "label": "§3 V S.3", "href": "{{ELI}}#art-z3_abs-z5" }]
  }
}
---
flowchart TD
    A(["Wohngeldberechtigung prüfen"])
    Q1{"Mieter oder gleichgestellt?"}
    Z1["Berechtigt für Mietzuschuss"]
    Q2{"Eigentümer oder<br/>gleichgestellt?"}
    Z2["Berechtigt für Lastenzuschuss"]
    Q3{"Ausgeschlossen, aber mit<br/>Haushaltsmitglied?"}
    Z3["Dennoch wohngeldberechtigt"]
    Z4(["Nicht wohngeldberechtigt"])
    Q4{"Mehrere Berechtigte<br/>im Haushalt?"}
    Z5["Nur eine Person berechtigt"]
    Z6["Berechtigung besteht<br/>wie festgestellt"]
    Q5{"Ausländische Person?"}
    Z7(["Berechtigung bleibt bestehen"])
    Q6{"Aufenthaltsrechtliche<br/>Voraussetzungen erfüllt?"}
    Z8(["Nicht wohngeldberechtigt"])
    Q7{"Von sozialer Sicherheit<br/>befreit?"}
    Z9(["Nicht wohngeldberechtigt"])
    Q8{"Titel nur zur Suche,<br/>Praktikum o.Ä.?"}
    Z10(["In der Regel nicht<br/>wohngeldberechtigt"])
    Z11(["Wohngeldberechtigt"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Z4
    Z1 --> Q4
    Z2 --> Q4
    Q4 -->|Ja| Z5
    Q4 -->|Nein| Z6
    Z5 --> Q5
    Z6 --> Q5
    Z3 --> Q5
    Q5 -->|Nein| Z7
    Q5 -->|Ja| Q6
    Q6 -->|Nein| Z8
    Q6 -->|Ja| Q7
    Q7 -->|Ja| Z9
    Q7 -->|Nein| Q8
    Q8 -->|Ja| Z10
    Q8 -->|Nein| Z11

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#f8d7da,stroke:#c0392b
    style Z5 fill:#fff3cd,stroke:#c9a227
    style Z6 fill:#d4edda,stroke:#2d8a4a
    style Z7 fill:#d4edda,stroke:#2d8a4a
    style Z8 fill:#f8d7da,stroke:#c0392b
    style Z9 fill:#f8d7da,stroke:#c0392b
    style Z10 fill:#f8d7da,stroke:#c0392b
    style Z11 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};