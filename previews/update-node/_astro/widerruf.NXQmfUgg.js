var e=`---
summary: "Wann eine erteilte Genehmigung zum Tragen der Uniform nach § 7 UnifV zwingend widerrufen werden muss und wann sie nach Ermessen widerrufen werden kann."
nodes: {
  "B": {
    "details": "Ist zu befürchten, dass durch das Auftreten der früheren Soldatin oder des früheren Soldaten in Uniform das Ansehen der Bundeswehr in der Öffentlichkeit beeinträchtigt oder die Trageberechtigung missbraucht wird?",
    "refs": [{ "label": "§7 S.2", "href": "{{ELI}}#art-z7" }]
  },
  "C": {
    "details": "Die Genehmigung ist zu widerrufen (gebundene Entscheidung).",
    "refs": [{ "label": "§7 S.2", "href": "{{ELI}}#art-z7" }]
  },
  "D": {
    "details": "Die Genehmigung kann jederzeit widerrufen werden (Ermessen).",
    "refs": [{ "label": "§7 S.1", "href": "{{ELI}}#art-z7" }]
  }
}
---
flowchart TD
    A(["Genehmigung zum Tragen<br/>der Uniform liegt vor"])
    B{"Ansehensschaden oder<br/>Missbrauch zu befürchten?"}
    C(["Widerruf zwingend"])
    D(["Widerruf nach Ermessen"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D

    style C fill:#f8d7da,stroke:#c0392b
    style D fill:#fff3cd,stroke:#c9a227
`;export{e as default};