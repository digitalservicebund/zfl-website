var e=`---
summary: "Wie die Fördermittel für politische Stiftungen nach dem StiftFinG verteilt werden: Verteilungsschlüssel nach den Wahlergebnissen der nahestehenden Parteien und die Abweichungen für Globalzuschüsse, Baumaßnahmen und Begabtenförderung."
nodes: {
  "HG": {
    "details": "Das Haushaltsgesetz legt die Höhe der jährlichen Fördermittel fest.",
    "refs": [{ "label": "§3 I S.2", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "KEY": {
    "details": "Ab dem auf eine Bundestagswahl folgenden Haushaltsjahr: Durchschnitt der Ergebnisse der jeweils nahestehenden Partei bei den letzten 4 Bundestagswahlen. Ist die Partei erst bei 3 Wahlen angetreten, zählt die fehlende Wahl mit 0 Stimmen.",
    "refs": [
      { "label": "§3 III S.1", "href": "{{ELI}}#art-z3_abs-z3" },
      { "label": "§3 III S.2", "href": "{{ELI}}#art-z3_abs-z3" }
    ]
  },
  "G": {
    "details": "Globalzuschüsse zur Bildungsarbeit: Jede förderberechtigte Stiftung erhält 1 % des Gesamtbetrags als Sockelförderung, im Übrigen gilt der Schlüssel.",
    "refs": [{ "label": "§3 IV", "href": "{{ELI}}#art-z3_abs-z4" }]
  },
  "B": {
    "details": "Bauliche Maßnahmen: Abweichung vom Schlüssel möglich, soweit sachliche Gründe sie erfordern.",
    "refs": [{ "label": "§3 V", "href": "{{ELI}}#art-z3_abs-z5" }]
  },
  "BF": {
    "details": "Begabtenförderung im Inland: Abweichung um bis zu 3 Prozentpunkte je Stiftung bei besonderen Umständen.",
    "refs": [{ "label": "§3 VI", "href": "{{ELI}}#art-z3_abs-z6" }]
  },
  "S": {
    "details": "Sonstige Mittel, die nur für politische Stiftungen bestimmt sind, werden nach dem Schlüssel verteilt.",
    "refs": [{ "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "Z": {
    "details": "Zuwendung an die förderfähigen Stiftungen nach der Bundeshaushaltsordnung. Gegebenenfalls Minderung nach teilweiser Aufhebung eines Bescheids.",
    "refs": [
      { "label": "§3 I S.3", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }
    ]
  }
}
---
flowchart TD
    HG(["Haushaltsgesetz legt<br/>Fördermittel fest"])
    KEY["Verteilungsschlüssel"]
    ART{"Art der Fördermittel?"}
    G["Sockelförderung 1 %,<br/>Rest nach Schlüssel"]
    B["Abweichung aus<br/>sachlichen Gründen"]
    BF["Abweichung bis zu<br/>3 Prozentpunkte"]
    S["Verteilung nach Schlüssel"]
    Z(["Zuwendung nach der BHO"])

    HG --> KEY
    KEY --> ART
    ART -->|"Globalzuschüsse"| G
    ART -->|"Bauliche Maßnahmen"| B
    ART -->|"Begabtenförderung"| BF
    ART -->|"Sonstige Mittel"| S
    G --> Z
    B --> Z
    BF --> Z
    S --> Z

    style Z fill:#d4edda,stroke:#2d8a4a
`;export{e as default};