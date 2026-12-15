var e=`---
summary: "Die Prüfung, ob für einen Herkunfts- oder Drittstaat eine gesetzliche Sicherheitsvermutung nach dem AsylG greift, und welche Folgen dies für die Berufung auf das Asylrecht und die Einstufung des Antrags hat."
nodes: {
  "B": {
    "details": "Ist der Ausländer aus einem Drittstaat im Sinne des Art. 16a Abs. 2 GG eingereist (EU-Mitgliedstaaten und Staaten der Anlage I)?",
    "refs": [
      { "label": "§26a Abs. 1", "href": "{{ELI}}#art-z26a_abs-z1" },
      { "label": "§26a Abs. 2", "href": "{{ELI}}#art-z26a_abs-z2" }
    ]
  },
  "C": {
    "details": "Besaß der Ausländer bei der Einreise einen Aufenthaltstitel, ist Deutschland zuständig, oder liegt eine Anordnung nach § 18 Abs. 4 Nr. 2 vor?",
    "refs": [{ "label": "§26a Abs. 1 Nr. 1-3", "href": "{{ELI}}#art-z26a_abs-z1" }]
  },
  "D": {
    "details": "Berufung auf Art. 16a Abs. 1 GG möglich, reguläres Asylverfahren."
  },
  "E": {
    "details": "Keine Berufung auf das Asylgrundrecht und keine Anerkennung als Asylberechtigter; Einreiseverweigerung bzw. Zurückschiebung an der Grenze.",
    "refs": [
      { "label": "§26a Abs. 1 S. 1, 2", "href": "{{ELI}}#art-z26a_abs-z1" },
      { "label": "§18 Abs. 2 Nr. 1", "href": "{{ELI}}#art-z18_abs-z2" }
    ]
  },
  "F": {
    "details": "Ist der Staat durch Rechtsverordnung als sicherer Drittstaat im Sinne des Art. 64 VO (EU) 2024/1348 bestimmt?",
    "refs": [{ "label": "§27 Abs. 1", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "G": {
    "details": "Unzulässigkeit möglich, sofern die Übernahme oder Rückübernahme durch diesen Staat gesichert ist.",
    "refs": [{ "label": "§27 Abs. 1", "href": "{{ELI}}#art-z27_abs-z1" }]
  },
  "H": {
    "details": "Ist der Herkunftsstaat (Staatsangehörigkeit) in Anlage II als sicherer Herkunftsstaat im Sinne des Art. 16a Abs. 3 GG gelistet?",
    "refs": [{ "label": "§29a Abs. 2", "href": "{{ELI}}#art-z29a_abs-z2" }]
  },
  "I": {
    "details": "Regelvermutung der offensichtlichen Unbegründetheit, im Einzelfall widerlegbar.",
    "refs": [{ "label": "§29a Abs. 1", "href": "{{ELI}}#art-z29a_abs-z1" }]
  },
  "J": {
    "details": "Ist der Herkunftsstaat durch Rechtsverordnung als sicherer Herkunftsstaat im Sinne des Art. 64 VO (EU) 2024/1348 bestimmt?",
    "refs": [{ "label": "§29b Abs. 1", "href": "{{ELI}}#art-z29b_abs-z1" }]
  },
  "K": {
    "details": "Beschleunigte Begründetheitsprüfung, gegebenenfalls Ausschluss bestimmter Vergünstigungen.",
    "refs": [
      { "label": "§29b Abs. 1", "href": "{{ELI}}#art-z29b_abs-z1" },
      { "label": "§29b Abs. 2", "href": "{{ELI}}#art-z29b_abs-z2" }
    ]
  },
  "L": {
    "details": "Keine gesetzliche Sicherheitsvermutung: reguläres Asylverfahren."
  }
}
---
flowchart TD
    A(["Prüfung einer gesetzlichen<br/>Sicherheitsvermutung"])
    B{"Einreise aus sicherem<br/>Drittstaat?"}
    C{"Ausnahme?"}
    D(["Asylgrundrecht anwendbar"])
    E(["Keine Berufung auf<br/>das Asylgrundrecht"])
    F{"Sicherer Drittstaat<br/>per Verordnung?"}
    G(["Unzulässigkeit möglich"])
    H{"Herkunftsstaat in<br/>Anlage II?"}
    I(["Regelvermutung: offensichtlich<br/>unbegründet"])
    J{"Sicherer Herkunftsstaat<br/>per Verordnung?"}
    K(["Beschleunigte Prüfung"])
    L(["Reguläres Asylverfahren"])

    A --> B
    B -->|Ja| C
    C -->|Ja| D
    C -->|Nein| E
    B -->|Nein| F
    F -->|Ja| G
    F -->|Nein| H
    H -->|Ja| I
    H -->|Nein| J
    J -->|Ja| K
    J -->|Nein| L

    style D fill:#d4edda,stroke:#2d8a4a
    style E fill:#f8d7da,stroke:#c0392b
    style G fill:#fff3cd,stroke:#c9a227
    style I fill:#fff3cd,stroke:#c9a227
    style K fill:#fff3cd,stroke:#c9a227
    style L fill:#d4edda,stroke:#2d8a4a
`;export{e as default};