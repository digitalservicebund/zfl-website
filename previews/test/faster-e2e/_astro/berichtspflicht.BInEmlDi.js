var e=`---
summary: "Die jährliche Berichtspflicht nach dem LkSG mit Unternehmen und Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA): Dokumentation, Erstellung, Veröffentlichung und Einreichung des Berichts sowie die behördliche Berichtsprüfung mit möglicher Nachbesserung und Bußgeld."
nodes: {
  "doku": {
    "details": "Das Unternehmen dokumentiert die Erfüllung der Sorgfaltspflichten fortlaufend und bewahrt die Dokumentation mindestens 7 Jahre auf.",
    "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "bericht": {
    "details": "Bericht über Risiken, Maßnahmen, deren Bewertung und Schlussfolgerungen. Wurde nichts festgestellt, genügt eine plausible Darlegung.",
    "refs": [
      { "label": "§10 II S.2", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }
    ]
  },
  "veroeffentlichen": {
    "details": "Spätestens 4 Monate nach Ende des Geschäftsjahres, für 7 Jahre kostenfrei im Internet. Geschäftsgeheimnisse sind zu wahren.",
    "refs": [
      { "label": "§10 II S.1", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 IV", "href": "{{ELI}}#art-z10_abs-z4" }
    ]
  },
  "einreichen": {
    "details": "Auf Deutsch und elektronisch, spätestens 4 Monate nach Ende des Geschäftsjahres.",
    "refs": [
      { "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" },
      { "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }
    ]
  },
  "nachbessern": {
    "details": "Das BAFA hat Nachbesserung verlangt. Hat das Unternehmen fristgerecht nachgebessert?",
    "refs": [{ "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" }]
  },
  "pruefung": {
    "details": "Liegt der Bericht vor und erfüllt er die Anforderungen nach § 10 II und III? Sonst verlangt das BAFA Nachbesserung.",
    "refs": [
      { "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" }
    ]
  },
  "erfuellt": {
    "details": "Anonyme Auswertung im Rechenschaftsbericht.",
    "refs": [{ "label": "§21 II", "href": "{{ELI}}#art-z21_abs-z2" }]
  },
  "bussgeld": {
    "details": "Ordnungswidrigkeit: Geldbuße bis 500.000 €.",
    "refs": [
      { "label": "§24 I Nr.13", "href": "{{ELI}}#art-z24_abs-z1" },
      { "label": "§24 II S.1 Nr.2", "href": "{{ELI}}#art-z24_abs-z2" }
    ]
  }
}
---
swimlane-beta TD
    subgraph U["Unternehmen"]
        doku(["Fortlaufende Dokumentation"])
        bericht["Jährlicher Bericht"]
        veroeffentlichen["Veröffentlichung im Internet"]
        einreichen["Einreichung beim BAFA"]
        nachbessern{"Fristgerecht<br/>nachgebessert?"}
    end

    subgraph BAFA["Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA)"]
        pruefung{"Bericht vollständig?"}
        erfuellt(["Berichtspflicht erfüllt"])
        bussgeld(["Geldbuße"])
    end

    doku --> bericht
    bericht --> veroeffentlichen
    veroeffentlichen --> einreichen
    einreichen --> pruefung
    pruefung -->|Ja| erfuellt
    pruefung -->|Nein| nachbessern
    nachbessern -->|Ja| erfuellt
    nachbessern -->|Nein| bussgeld

    style erfuellt fill:#d4edda,stroke:#2d8a4a
    style bussgeld fill:#f8d7da,stroke:#c0392b
`;export{e as default};