var e=`---
summary: "Das Schlichtungsverfahren nach dem LuftVG für Zahlungsansprüche von Fluggästen gegen Luftfahrtunternehmen, von der Zuständigkeitsprüfung über die Wahl der privaten oder behördlichen Schlichtungsstelle bis zum Schlichtungsergebnis."
nodes: {
  "A": {
    "details": "Ein Fluggast (Verbraucher) will einen Zahlungsanspruch aus einer Luftbeförderung gegen ein Luftfahrtunternehmen klären.",
    "refs": [{ "label": "§57b I", "href": "{{ELI}}#art-z57b_abs-z1" }]
  },
  "B": {
    "details": "Betrifft der Anspruch Nichtbeförderung, Verspätung, Herabstufung oder Annullierung, Gepäckschäden, mitgeführte Sachen oder Pflichtverletzungen gegenüber mobilitätseingeschränkten Fluggästen, und liegt er bei bis zu 5 000 Euro? Ansprüche über 5 000 Euro sind schlichtungsfähig, wenn die Verfahrensordnung es vorsieht.",
    "refs": [{ "label": "§57b I S.1", "href": "{{ELI}}#art-z57b_abs-z1" }]
  },
  "Z1": {
    "details": "Keine Schlichtung nach § 57 oder § 57a möglich, nur der Klageweg."
  },
  "C": {
    "details": "Liegt ein Ausschlussgrund vor, u.a. keine deutsche Gerichtszuständigkeit, bereits rechtshängig, im Verbandsklageregister angemeldet, bereits bei einer zuständigen Schlichtungsstelle anhängig, missbräuchlich, Anspruch nicht zuerst gegenüber dem Unternehmen geltend gemacht, oder Anspruch bis 10 Euro?",
    "refs": [{ "label": "§57b II", "href": "{{ELI}}#art-z57b_abs-z2" }]
  },
  "D": {
    "details": "Nimmt das Luftfahrtunternehmen an einer anerkannten privatrechtlich organisierten Schlichtungsstelle teil?",
    "refs": [{ "label": "§57 III", "href": "{{ELI}}#art-z57_abs-z3" }]
  },
  "E": {
    "details": "Der Fluggast ruft die privatrechtlich organisierte Schlichtungsstelle an.",
    "refs": [{ "label": "§57", "href": "{{ELI}}#art-z57" }]
  },
  "F": {
    "details": "Der Fluggast ruft die behördliche Schlichtungsstelle beim Bundesamt für Justiz an.",
    "refs": [{ "label": "§57a I", "href": "{{ELI}}#art-z57a_abs-z1" }]
  },
  "G": {
    "details": "Betrifft die Streitigkeit eine ungeklärte grundsätzliche Rechtsfrage?",
    "refs": [{ "label": "§57b III", "href": "{{ELI}}#art-z57b_abs-z3" }]
  },
  "H": {
    "details": "Die Schlichtungsstelle kann die Schlichtung ablehnen.",
    "refs": [{ "label": "§57b III", "href": "{{ELI}}#art-z57b_abs-z3" }]
  },
  "J": {
    "details": "Wird der Anspruch während des Verfahrens gerichtlich rechtshängig gemacht?",
    "refs": [{ "label": "§57b II S.2", "href": "{{ELI}}#art-z57b_abs-z2" }]
  },
  "Z2": {
    "refs": [{ "label": "§57b II S.2", "href": "{{ELI}}#art-z57b_abs-z2" }]
  },
  "Z3": {
    "details": "Das Schlichtungsergebnis liegt vor; das Recht, Klage zu erheben, bleibt daneben unberührt.",
    "refs": [{ "label": "§57b IV", "href": "{{ELI}}#art-z57b_abs-z4" }]
  }
}
---
flowchart TD
    A(["Zahlungsanspruch eines<br/>Fluggastes"])
    B{"Schlichtungsfähiger<br/>Anspruch bis 5 000 €?"}
    Z1(["Keine Schlichtung,<br/>nur Klageweg"])
    C{"Ausschlussgrund?"}
    D{"Teilnahme an privater<br/>Schlichtungsstelle?"}
    E["Private Schlichtungsstelle"]
    F["Behördliche Schlichtungsstelle"]
    G{"Grundsätzliche<br/>Rechtsfrage?"}
    H["Ablehnung möglich"]
    I["Durchführung der Schlichtung"]
    J{"Anspruch rechtshängig<br/>geworden?"}
    Z2(["Schlichtung unzulässig"])
    Z3(["Schlichtungsergebnis"])

    A --> B
    B -->|"Über 5 000 €, zugelassen"| C
    B -->|"Nein, sonst"| Z1
    B -->|Ja| C
    C -->|Ja| Z1
    C -->|Nein| D
    D -->|Ja| E
    D -->|Nein| F
    E --> G
    F --> G
    G -->|Ja| H
    G -->|Nein| I
    H --> J
    I --> J
    J -->|Ja| Z2
    J -->|Nein| Z3

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
`;export{e as default};