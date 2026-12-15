var e=`---
summary: "Welche Betriebskosten für Antennen- und Kabelanschlussanlagen nach §2 Nr. 15 BetrKV umlagefähig sind, abhängig vom Errichtungszeitpunkt der Anlage und der jeweiligen Anlagenart."
nodes: {
  "A": {
    "details": "Wurde die Anlage (Antenne oder Verteilanlage) ab dem 1. Dezember 2021 errichtet?",
    "refs": [{ "label": "§2 Nr.15 S.2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z1": {
    "details": "§ 2 Nr. 15 Buchst. a und b ist nicht anwendbar: Betriebsstrom und Nutzungsentgelt für Antenne oder Breitband sind nicht umlagefähig.",
    "refs": [
      { "label": "§2 Nr.15 Buchst. a und b", "href": "{{ELI}}#art-z2_abs-z" },
      { "label": "§2 Nr.15 S.2", "href": "{{ELI}}#art-z2_abs-z" }
    ]
  },
  "B": {
    "details": "Gemeinschafts-Antennenanlage, private mit einem Breitbandnetz verbundene Verteilanlage, oder gebäudeinterne Verteilanlage, die vollständig per Glasfaser angebunden ist, bei freier Anbieterwahl?",
    "refs": [{ "label": "§2 Nr.15", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "C": {
    "details": "Betriebsstrom sowie Prüfung und Einstellung durch eine Fachkraft.",
    "refs": [{ "label": "§2 Nr.15 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "D": {
    "details": "Betriebsstrom und laufende monatliche Grundgebühren.",
    "refs": [{ "label": "§2 Nr.15 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "G": {
    "details": "Bei einer gebäudeinternen Verteilanlage, die vollständig mittels Glasfaser an ein Netz mit sehr hoher Kapazität angebunden ist, und freier Anbieterwahl: Betriebsstrom und Bereitstellungsentgelt gemäß § 72 I TKG, zeitlich unbefristet.",
    "refs": [{ "label": "§2 Nr.15 Buchst. c", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "E": {
    "refs": [{ "label": "§2 Nr.15 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "F": {
    "refs": [{ "label": "§2 Nr.15 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z2": {
    "details": "Zusätzlich umlagefähig sind das Nutzungsentgelt für eine anlagenfremde Antenne und Urheberrechtsgebühren für die Kabelweitersendung.",
    "refs": [{ "label": "§2 Nr.15 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z3": {
    "refs": [{ "label": "§2 Nr.15 Buchst. a", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z4": {
    "details": "Zusätzlich umlagefähig sind weitere Kosten entsprechend Buchstabe a.",
    "refs": [{ "label": "§2 Nr.15 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z5": {
    "refs": [{ "label": "§2 Nr.15 Buchst. b", "href": "{{ELI}}#art-z2_abs-z" }]
  }
}
---
flowchart TD
    S0(["Kosten einer Antennen- oder<br/>Verteilanlage umlegen"])
    A{"Ab 1. Dezember 2021<br/>errichtet?"}
    Z1(["Buchst. a und b<br/>nicht anwendbar"])
    B{"Art der Anlage?"}
    C["Betriebsstrom und Prüfung"]
    D["Betriebsstrom und<br/>Grundgebühren"]
    G(["Betriebsstrom und<br/>Bereitstellungsentgelt"])
    E{"Vor dem<br/>30. Juni 2024?"}
    F{"Vor dem<br/>30. Juni 2024?"}
    Z2(["Zusätzlich Nutzungsentgelt<br/>und Urheberrechtsgebühren"])
    Z3(["Nur Betriebsstrom und<br/>Prüfungskosten"])
    Z4(["Zusätzlich weitere Kosten<br/>wie bei Buchst. a"])
    Z5(["Nur Betriebsstrom und<br/>Grundgebühren"])

    S0 --> A
    A -->|Ja| Z1
    A -->|"Nein: Bestandsanlage"| B
    B -->|"Gemeinschaftsantenne"| C
    B -->|"Breitband-Verteilanlage"| D
    B -->|"Glasfaser-Verteilanlage"| G
    C --> E
    D --> F
    E -->|Ja| Z2
    E -->|Nein| Z3
    F -->|Ja| Z4
    F -->|Nein| Z5

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#fff3cd,stroke:#c9a227
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style G fill:#d4edda,stroke:#2d8a4a
`;export{e as default};