var e=`---
summary: "Wann verstärkte Sorgfaltspflichten nach §15 GwG bei erhöhtem Geldwäscherisiko greifen (z. B. politisch exponierte Personen, Hochrisiko-Drittstaaten, komplexe Transaktionen oder Korrespondenzbeziehungen) und welche zusätzlichen Maßnahmen jeweils erforderlich sind."
nodes: {
  "A": {
    "details": "Anhand der Risikofaktoren aus den Anlagen 1 und 2.",
    "refs": [{ "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "B": {
    "details": "Wurde ein höheres Risiko der Geldwäsche oder Terrorismusfinanzierung festgestellt? Fallgruppen: politisch exponierte Person, Familienmitglied oder nahestehende Person; Drittstaat mit hohem Risiko; komplexe oder ungewöhnliche Transaktion; Korrespondenzbeziehung mit Drittstaat.",
    "refs": [{ "label": "§15 III", "href": "{{ELI}}#art-z15_abs-z3" }]
  },
  "Z": {
    "details": "Die allgemeinen Sorgfaltspflichten nach § 10 genügen.",
    "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10" }]
  },
  "C": {
    "details": "Bei politisch exponierten Personen, ihren Familienmitgliedern oder nahestehenden Personen: Zustimmung der Führungsebene, Herkunft der Vermögenswerte klären, verstärkte kontinuierliche Überwachung.",
    "refs": [{ "label": "§15 IV", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "D": {
    "details": "Bei Drittstaaten mit hohem Risiko: zusätzliche Informationen einholen, Zustimmung der Führungsebene, verstärkte Überwachung; gegebenenfalls weitere Maßnahmen der Aufsichtsbehörde.",
    "refs": [
      { "label": "§15 V", "href": "{{ELI}}#art-z15_abs-z5" },
      { "label": "§15 Va", "href": "{{ELI}}#art-z15_abs-z5a" }
    ]
  },
  "E": {
    "details": "Bei komplexen oder ungewöhnlichen Transaktionen: Transaktion, Hintergrund und Zweck untersuchen, eine Meldepflicht prüfen, die Geschäftsbeziehung verstärkt überwachen.",
    "refs": [
      { "label": "§15 VI", "href": "{{ELI}}#art-z15_abs-z6" },
      { "label": "§43 I", "href": "{{ELI}}#art-z43_abs-z1" }
    ]
  },
  "F": {
    "details": "Bei Korrespondenzbeziehungen mit Drittstaaten: Informationen über den Respondenten einholen, Zustimmung der Führungsebene, Verantwortlichkeiten dokumentieren, Bank-Mantelgesellschaften ausschließen.",
    "refs": [{ "label": "§15 VII", "href": "{{ELI}}#art-z15_abs-z7" }]
  },
  "G": {
    "details": "Können die verstärkten Sorgfaltspflichten erfüllt werden?",
    "refs": [{ "label": "§15 IX", "href": "{{ELI}}#art-z15_abs-z9" }]
  },
  "I": {
    "details": "Geschäftsbeziehung nicht begründen, nicht fortsetzen oder beenden, Transaktion nicht durchführen.",
    "refs": [
      { "label": "§15 IX", "href": "{{ELI}}#art-z15_abs-z9" },
      { "label": "§10 IX", "href": "{{ELI}}#art-z10_abs-z9" }
    ]
  }
}
---
flowchart TD
    A(["Risikoanalyse oder<br/>Einzelfallprüfung"])
    B{"Höheres Risiko?"}
    Z(["Allgemeine Sorgfaltspflichten<br/>genügen"])
    C["Maßnahmen bei PEP"]
    D["Maßnahmen bei<br/>Hochrisiko-Drittstaat"]
    E["Transaktion untersuchen"]
    F["Maßnahmen bei<br/>Korrespondenzbeziehung"]
    G{"Pflichten erfüllbar?"}
    H(["Geschäftsbeziehung oder<br/>Transaktion möglich"])
    I(["Ablehnung oder Beendigung"])

    A --> B
    B -->|Nein| Z
    B -->|"PEP/Familie/nahestehend"| C
    B -->|"Drittstaat hohes Risiko"| D
    B -->|"Komplex/ungewöhnlich"| E
    B -->|"Korrespondenzbeziehung"| F
    C --> G
    D --> G
    E --> G
    F --> G
    G -->|Ja| H
    G -->|Nein| I

    style H fill:#d4edda,stroke:#2d8a4a
    style Z fill:#d4edda,stroke:#2d8a4a
    style I fill:#f8d7da,stroke:#c0392b
`;export{e as default};