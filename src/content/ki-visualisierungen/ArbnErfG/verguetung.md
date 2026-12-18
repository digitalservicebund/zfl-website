---
name: "Vergütungsfestsetzung"
visType: swimlane
summary: "Wie Art und Höhe der Erfindervergütung nach Inanspruchnahme geregelt werden: durch Vereinbarung oder, wenn diese nicht zustande kommt, durch Festsetzung des Arbeitgebers, der der Arbeitnehmer binnen zwei Monaten widersprechen kann."
laws: ["ArbnErfG"]
order: 1
articles:
  - "§12"
patterns: [calculation]
nodes:
  "start":
    details: "Der Arbeitnehmer hat Anspruch auf angemessene Vergütung."
    refs:
      - { label: "§9 I", at: "#art-z9_abs-z1" }
  "vereinbarung":
    details: "Werden Art und Höhe der Vergütung in angemessener Frist durch Vereinbarung festgestellt? Bei mehreren Erfindern für jeden gesondert."
    refs:
      - { label: "§12 I", at: "#art-z12_abs-z1" }
      - { label: "§12 II", at: "#art-z12_abs-z2" }
  "festgestellt":
    refs:
      - { label: "§12 I", at: "#art-z12_abs-z1" }
  "festsetzung":
    details: "Durch begründete Erklärung in Textform und Zahlung entsprechend der Festsetzung, spätestens 3 Monate nach Erteilung des Schutzrechts."
    refs:
      - { label: "§12 III", at: "#art-z12_abs-z3" }
  "neu":
    details: "Die Festsetzung ist für alle Beteiligten nicht verbindlich; der Arbeitgeber darf die Vergütung für alle neu festsetzen."
    refs:
      - { label: "§12 V", at: "#art-z12_abs-z5" }
  "widerspruch":
    details: "Widerspricht der Arbeitnehmer der Festsetzung binnen 2 Monaten in Textform?"
    refs:
      - { label: "§12 IV S.1", at: "#art-z12_abs-z4" }
  "verbindlich":
    details: "Die Festsetzung wird für beide Teile verbindlich. Sie ist unwirksam, soweit sie in erheblichem Maße unbillig ist."
    refs:
      - { label: "§12 IV S.2", at: "#art-z12_abs-z4" }
      - { label: "§23 I", at: "#art-z23_abs-z1" }
  "anteil":
    details: "Macht ein Miterfinder mit dem Widerspruch geltend, sein Anteil sei unrichtig festgesetzt?"
    refs:
      - { label: "§12 V S.1", at: "#art-z12_abs-z5" }
  "streit":
    details: "Die Festsetzung ist nicht verbindlich; es liegt ein Streitfall vor, die Schiedsstelle kann angerufen werden."
    refs:
      - { label: "§28", at: "#art-z28_abs-z" }
---

```mermaid
swimlane-beta TD
    subgraph AG["Arbeitgeber"]
        start(["Diensterfindung in<br/>Anspruch genommen"])
        vereinbarung{"Vereinbarung über<br/>die Vergütung?"}
        festgestellt(["Vergütung durch<br/>Vereinbarung festgestellt"])
        festsetzung["Festsetzung der Vergütung"]
        neu(["Neufestsetzung für<br/>alle Beteiligten"])
    end

    subgraph AN["Arbeitnehmer"]
        widerspruch{"Widerspruch binnen<br/>2 Monaten?"}
        verbindlich(["Festsetzung verbindlich"])
        anteil{"Anteil eines Miterfinders<br/>bestritten?"}
        streit(["Festsetzung nicht<br/>verbindlich"])
    end

    start --> vereinbarung
    vereinbarung -->|Ja| festgestellt
    vereinbarung -->|Nein| festsetzung
    festsetzung --> widerspruch
    widerspruch -->|Nein| verbindlich
    widerspruch -->|Ja| anteil
    anteil -->|Ja| neu
    anteil -->|Nein| streit
    festgestellt ~~~ festsetzung
    verbindlich ~~~ anteil

    style festgestellt fill:#d4edda,stroke:#2d8a4a
    style verbindlich fill:#d4edda,stroke:#2d8a4a
    style neu fill:#fff3cd,stroke:#c9a227
    style streit fill:#fff3cd,stroke:#c9a227
```
