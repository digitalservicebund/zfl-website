var e=`---
summary: "Welche Behörde bei einem Betrieb mit Tätigkeit an wechselnden Orten welche Daten erhebt: die erteilende Behörde vor Erteilung der Erlaubnis, die kontrollierende Behörde bei einer Kontrolle."
nodes: {
  "A": {
    "details": "Betrieb im Sinne von § 11 Abs. 1 S. 1 Nr. 8 Buchst. d TierSchG, der Tiere an wechselnden Orten zur Schau stellt.",
    "refs": [{ "label": "§1", "href": "{{ELI}}#art-z1" }]
  },
  "B": {
    "details": "Wurde ein Antrag auf Erlaubnis nach § 11 Abs. 1 S. 1 Nr. 8 Buchst. d TierSchG gestellt?"
  },
  "C": {
    "details": "Die erteilende Behörde erhebt vor Erteilung: Personendaten des Antragstellers, Angaben zu Betrieb und Betriebsinhaber, Räumen und Einrichtungen, Tierarten und verantwortlicher Person.",
    "refs": [{ "label": "§3 Abs. 1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "Z1": {
    "details": "Keine Erhebungspflicht nach dieser Verordnung."
  },
  "D": {
    "details": "Kontrolle eines Betriebes nach § 16 Abs. 1 Nr. 4 TierSchG."
  },
  "E": {
    "details": "Liegen die erforderlichen Daten der erteilenden Behörde bereits vor und sind sie aktuell?"
  },
  "F": {
    "details": "Die kontrollierende Behörde erhebt die Tierzahl je Art samt Kennzeichnung sowie die in § 3 Abs. 1 genannten Daten.",
    "refs": [{ "label": "§3 Abs. 2", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Z2": {
    "details": "Keine erneute Erhebung erforderlich."
  }
}
---
flowchart TD
    A(["Betrieb mit Tieren an<br/>wechselnden Orten"])
    B{"Antrag auf Erlaubnis<br/>gestellt?"}
    C(["Datenerhebung vor<br/>Erteilung"])
    Z1(["Keine Erhebungspflicht"])
    D(["Kontrolle des Betriebes"])
    E{"Daten liegen aktuell vor?"}
    F(["Datenerhebung bei<br/>der Kontrolle"])
    Z2(["Keine erneute Erhebung"])

    A --> B
    B -->|Ja| C
    B -->|Nein| Z1
    D --> E
    E -->|Nein| F
    E -->|Ja| Z2

    style C fill:#d4edda,stroke:#2d8a4a
    style F fill:#d4edda,stroke:#2d8a4a
    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#fff3cd,stroke:#c9a227
`;export{e as default};