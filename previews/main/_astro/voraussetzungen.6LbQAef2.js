var e=`---
summary: "Die Voraussetzungen, unter denen ehemaligen Soldatinnen und Soldaten das Tragen der Uniform nach §§ 3, 4 und 6 UnifV genehmigt werden kann, einschließlich zulässiger Anlässe, Ausschlussgründen und der erforderlichen Gewähr für das Ansehen der Bundeswehr."
nodes: {
  "B": {
    "details": "Liegt ein Anlass nach § 3 vor?",
    "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }]
  },
  "D": {
    "details": "Ist ein Ausschlusstatbestand erfüllt: berufliche oder ehrenamtliche Teilnahme, außer bei Veranstaltungen nach § 3 Nr. 4, oder ein Anlass, bei dem auch aktive Soldatinnen und Soldaten keine Uniform tragen dürfen?",
    "refs": [
      { "label": "§4", "href": "{{ELI}}#art-z4" },
      { "label": "§3 Nr. 4", "href": "{{ELI}}#art-z3" }
    ]
  },
  "E": {
    "details": "Die Genehmigung darf nicht erteilt werden.",
    "refs": [{ "label": "§4", "href": "{{ELI}}#art-z4" }]
  },
  "F": {
    "details": "Bieten die Antragstellerin oder der Antragsteller bzw. Art und Umstände der Veranstaltung die Gewähr, dass das Ansehen der Bundeswehr nicht beeinträchtigt und die Trageberechtigung nicht missbraucht wird?",
    "refs": [{ "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "G": {
    "details": "Die Genehmigung wird nicht erteilt.",
    "refs": [{ "label": "§6 III", "href": "{{ELI}}#art-z6_abs-z3" }]
  },
  "H": {
    "details": "Weiter mit dem Zuständigkeits- und Antragsverfahren.",
    "refs": [{ "label": "§5", "href": "{{ELI}}#art-z5" }]
  }
}
---
flowchart TD
    A(["Ehemalige/r Soldat/in<br/>möchte Uniform tragen"])
    B{"Zulässiger Anlass?"}
    C(["Genehmigung scheidet aus"])
    D{"Ausschlussgrund?"}
    E(["Genehmigung ausgeschlossen"])
    F{"Gewähr für das Ansehen<br/>der Bundeswehr?"}
    G(["Keine Genehmigung"])
    H(["Genehmigungsfähig"])

    A --> B
    B -->|Nein| C
    B -->|Ja| D
    D -->|Ja| E
    D -->|Nein| F
    F -->|Nein| G
    F -->|Ja| H

    style C fill:#f8d7da,stroke:#c0392b
    style E fill:#f8d7da,stroke:#c0392b
    style G fill:#f8d7da,stroke:#c0392b
    style H fill:#d4edda,stroke:#2d8a4a
`;export{e as default};