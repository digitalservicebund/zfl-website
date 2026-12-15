var e=`---
summary: "Das Verfahren zur Erteilung, zum Fortbestand und zum Erlöschen einer luftverkehrsrechtlichen Betriebsgenehmigung nach dem LuftVG, einschließlich Versagungsgründen, Widerruf und Rücknahme."
nodes: {
  "A": {
    "details": "Ein Luftfahrtunternehmen will Fluggäste, Post oder Fracht gewerblich befördern.",
    "refs": [{ "label": "§20 I", "href": "{{ELI}}#art-z20_abs-z1" }]
  },
  "B": {
    "details": "Unterliegt das Unternehmen dem Luftverkehrsrecht der EU?",
    "refs": [{ "label": "§20 I S.1", "href": "{{ELI}}#art-z20_abs-z1" }]
  },
  "B2": {
    "details": "Es gilt ein Sonderregime, z.B. die Betriebsgenehmigung für Drittstaaten-Unternehmen.",
    "refs": [{ "label": "§21a", "href": "{{ELI}}#art-z21a" }]
  },
  "C": {
    "details": "Erforderlich ist eine Betriebsgenehmigung nach Art. 3 Abs. 1 VO (EG) 1008/2008.",
    "refs": [{ "label": "§20 I S.1", "href": "{{ELI}}#art-z20_abs-z1" }]
  },
  "D": {
    "details": "Rechtfertigen Tatsachen die Annahme, dass die öffentliche Sicherheit oder Ordnung gefährdet wird (z.B. Unzuverlässigkeit)?",
    "refs": [{ "label": "§20 II S.2", "href": "{{ELI}}#art-z20_abs-z2" }]
  },
  "Z1": {
    "details": "Die Genehmigung ist zu versagen.",
    "refs": [
      { "label": "§20 II S.2", "href": "{{ELI}}#art-z20_abs-z2" },
      { "label": "§20 II S.3", "href": "{{ELI}}#art-z20_abs-z2" }
    ]
  },
  "E": {
    "details": "Sind ausreichende finanzielle Mittel oder Sicherheiten für den sicheren Betrieb nachgewiesen?",
    "refs": [{ "label": "§20 II S.3", "href": "{{ELI}}#art-z20_abs-z2" }]
  },
  "F": {
    "details": "Sind die Luftfahrzeuge nicht in der deutschen Luftfahrzeugrolle (bzw. einem gleichgestellten Register) eingetragen oder nicht im Alleineigentum des Antragstellers?",
    "refs": [{ "label": "§20 II S.4", "href": "{{ELI}}#art-z20_abs-z2" }]
  },
  "G": {
    "details": "Die Genehmigung kann versagt werden (Ermessen).",
    "refs": [{ "label": "§20 II S.4", "href": "{{ELI}}#art-z20_abs-z2" }]
  },
  "H": {
    "details": "Die Betriebsgenehmigung wird erteilt, gegebenenfalls mit Nebenbestimmungen.",
    "refs": [{ "label": "§20 II S.1", "href": "{{ELI}}#art-z20_abs-z2" }]
  },
  "J": {
    "details": "Sind die Erteilungsvoraussetzungen nachträglich nicht nur vorübergehend entfallen?",
    "refs": [{ "label": "§20 III S.1", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "Z2": {
    "details": "Die Genehmigung ist zwingend zu widerrufen.",
    "refs": [{ "label": "§20 III S.1", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "K": {
    "details": "Hätten die Voraussetzungen für die Erteilung von Anfang an nicht vorgelegen?",
    "refs": [{ "label": "§20 III S.3", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "Z3": {
    "details": "Die Genehmigung ist zwingend zurückzunehmen.",
    "refs": [{ "label": "§20 III S.3", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "L": {
    "details": "Werden erteilte Auflagen nicht eingehalten?",
    "refs": [{ "label": "§20 III S.2", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "M": {
    "details": "Widerruf möglich (Ermessen), oder Ruhen der Genehmigung auf Zeit, wenn dies zur Sicherheit ausreicht.",
    "refs": [{ "label": "§20 III S.2, 4", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "N": {
    "details": "Wurde von der Genehmigung länger als sechs Monate kein Gebrauch gemacht?",
    "refs": [{ "label": "§20 III S.5", "href": "{{ELI}}#art-z20_abs-z3" }]
  },
  "Z4": {
    "details": "Die Genehmigung erlischt kraft Gesetzes.",
    "refs": [{ "label": "§20 III S.5", "href": "{{ELI}}#art-z20_abs-z3" }]
  }
}
---
flowchart TD
    A(["Gewerbliche Luftbeförderung geplant"])
    B{"EU-Luftverkehrsrecht<br/>anwendbar?"}
    B2(["Sonderregime"])
    C["Betriebsgenehmigung erforderlich"]
    D{"Gefahr für Sicherheit<br/>oder Ordnung?"}
    Z1(["Versagung"])
    E{"Finanzielle Mittel<br/>nachgewiesen?"}
    F{"Luftfahrzeuge nicht<br/>eingetragen oder<br/>nicht im Eigentum?"}
    G["Versagung möglich"]
    H["Erteilung der Genehmigung"]
    I["Genehmigung besteht fort"]
    J{"Voraussetzungen<br/>entfallen?"}
    Z2(["Widerruf"])
    K{"Voraussetzungen von<br/>Anfang an fehlend?"}
    Z3(["Rücknahme"])
    L{"Auflagen verletzt?"}
    M(["Widerruf oder Ruhen möglich"])
    N{"Über 6 Monate<br/>nicht genutzt?"}
    Z4(["Erlöschen"])

    A --> B
    B -->|Nein| B2
    B -->|Ja| C
    C --> D
    D -->|Ja| Z1
    D -->|Nein| E
    E -->|Nein| Z1
    E -->|Ja| F
    F -->|Ja| G
    F -->|Nein| H
    G --> H
    H --> I
    I --> J
    J -->|Ja| Z2
    J -->|Nein| K
    K -->|Ja| Z3
    K -->|Nein| L
    L -->|Ja| M
    L -->|Nein| N
    N -->|Ja| Z4
    N -->|Nein| I

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f8d7da,stroke:#c0392b
    style H fill:#d4edda,stroke:#2d8a4a
    style G fill:#fff3cd,stroke:#c9a227
    style M fill:#fff3cd,stroke:#c9a227
`;export{e as default};