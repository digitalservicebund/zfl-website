var e=`---
summary: "Nach welcher Frist welche Kategorie gespeicherter Daten zu löschen ist: ein Jahr nach Einstellung der Zurschaustellung, fünf Jahre nach der letzten Kontrolle oder ein Jahr nach unanfechtbarer Antragsablehnung."
nodes: {
  "A": {
    "details": "Daten, die nach §§ 3 und 4 gespeichert sind.",
    "refs": [
      { "label": "§3", "href": "{{ELI}}#art-z3" },
      { "label": "§4", "href": "{{ELI}}#art-z4" }
    ]
  },
  "C": {
    "details": "Daten nach §§ 3, 4 Abs. 1 S. 2 Nr. 1-7: Hat der Erlaubnisinhaber das Zurschaustellen oder Zurverfügungstellen der Tiere eingestellt?"
  },
  "D": {
    "details": "Erlangt die zuständige Behörde hiervon innerhalb eines Jahres Kenntnis?"
  },
  "E": {
    "details": "Löschung ein Jahr nach Einstellung.",
    "refs": [{ "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "F": {
    "details": "Unverzügliche Löschung nach Kenntniserlangung.",
    "refs": [{ "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "G": {
    "details": "Keine Löschung nach Absatz 1."
  },
  "H": {
    "details": "Daten nach § 3 Abs. 2 Nr. 1, § 4 Abs. 1 S. 2 Nr. 4-7: Wurden sie bereits nach Absatz 1 gelöscht?"
  },
  "I": {
    "details": "Die Daten sind bereits gelöscht; eine erneute Löschung nach Absatz 2 ist nicht nötig.",
    "refs": [{ "label": "§5 Abs. 2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "J": {
    "details": "Löschung durch die kontrollierende Behörde fünf Jahre nach dem Datum der Kontrolle.",
    "refs": [{ "label": "§5 Abs. 2", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "K": {
    "details": "Daten nach § 3 Abs. 1, § 4 Abs. 1 S. 2 Nr. 8: Wurde der Antrag auf Erlaubnis unanfechtbar abgelehnt?"
  },
  "L": {
    "details": "Löschung durch die zuständige Behörde ein Jahr nach unanfechtbarer Ablehnung.",
    "refs": [{ "label": "§5 Abs. 3", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "M": {
    "details": "Keine Löschung nach Absatz 3."
  }
}
---
flowchart TD
    A(["Gespeicherte Daten"])
    B{"Welche Datenkategorie?"}
    C{"Tätigkeit eingestellt?"}
    D{"Kenntnis binnen<br/>eines Jahres?"}
    E(["Löschung nach einem Jahr"])
    F(["Unverzügliche Löschung"])
    G(["Keine Löschung"])
    H{"Bereits gelöscht?"}
    I(["Bereits gelöscht"])
    J(["Löschung nach fünf Jahren"])
    K{"Antrag unanfechtbar<br/>abgelehnt?"}
    L(["Löschung nach einem Jahr"])
    M(["Keine Löschung"])

    A --> B
    B -->|"Erlaubnis und Kontrolle"| C
    C -->|Ja| D
    D -->|Ja| E
    D -->|Nein| F
    C -->|Nein| G
    B -->|Kontrolldaten| H
    H -->|Ja| I
    H -->|Nein| J
    B -->|Antragsdaten| K
    K -->|Ja| L
    K -->|Nein| M
    style E fill:#d4edda,stroke:#2d8a4a
    style F fill:#d4edda,stroke:#2d8a4a
    style J fill:#d4edda,stroke:#2d8a4a
    style L fill:#d4edda,stroke:#2d8a4a
    style G fill:#fff3cd,stroke:#c9a227
    style I fill:#fff3cd,stroke:#c9a227
    style M fill:#fff3cd,stroke:#c9a227
`;export{e as default};