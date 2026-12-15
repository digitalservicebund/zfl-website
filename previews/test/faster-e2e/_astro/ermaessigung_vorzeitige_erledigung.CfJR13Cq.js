var e=`---
summary: "Unter welchen Voraussetzungen nach KV Nr. 1211 GKG sich die Verfahrensgebühr von 3,0 auf 1,0 ermäßigt, wenn das Verfahren im ersten Rechtszug durch Klagerücknahme, Anerkenntnis, Vergleich oder Erledigungserklärung vorzeitig beendet wird."
nodes: {
  "START": {
    "details": "Das Verfahren ist im ersten Rechtszug vor dem Amts- oder Landgericht anhängig; die Verfahrensgebühr 3,0 ist entstanden.",
    "refs": [{ "label": "KV Nr. 1210", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "BEENDIGUNG": {
    "details": "Wird das gesamte Verfahren durch einen der Ermäßigungstatbestände beendet?",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "TATBESTAND1": {
    "details": "Klagerücknahme vor dem Schluss der mündlichen Verhandlung oder den gleichgestellten Zeitpunkten nach §128 II, §495a, §331 III ZPO oder im europäischen Bagatellverfahren, wenn keine Kostenentscheidung nach §269 III S.3 ZPO ergeht.",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "TATBESTAND2": {
    "details": "Anerkenntnisurteil, Verzichtsurteil oder Urteil ohne Tatbestand und Entscheidungsgründe (§313a II ZPO).",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "TATBESTAND3": {
    "details": "Gerichtlicher Vergleich oder Beschluss nach §26 III KapMuG.",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "TATBESTAND4": {
    "details": "Erledigungserklärungen nach §91a ZPO ohne Kostenentscheidung.",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "KEINE_ERMAESSIGUNG": {
    "details": "Die Gebühr bleibt bei 3,0.",
    "refs": [{ "label": "KV Nr. 1210", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "VORAUSGEGANGEN": {
    "details": "Ist bereits ein anderes Urteil (außer nach Nr. 2), eine Entscheidung über eine Sicherungsanordnung oder ein Musterentscheid nach dem KapMuG vorausgegangen?",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "ERMAESSIGT": {
    "details": "Die Gebühr nach Nr. 1210 ermäßigt sich auf 1,0.",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "MEHRFACH": {
    "details": "Sind mehrere Tatbestände gleichzeitig erfüllt, ermäßigt sich die Gebühr trotzdem nur einmal.",
    "refs": [{ "label": "KV Nr. 1211", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  }
}
---
flowchart TD
    START(["Verfahrensgebühr 3,0<br/>im ersten Rechtszug"])
    BEENDIGUNG{"Wie wird das Verfahren<br/>beendet?"}
    TATBESTAND1["Ermäßigungstatbestand<br/>Nr. 1 erfüllt"]
    TATBESTAND2["Ermäßigungstatbestand<br/>Nr. 2 erfüllt"]
    TATBESTAND3["Ermäßigungstatbestand<br/>Nr. 3 erfüllt"]
    TATBESTAND4["Ermäßigungstatbestand<br/>Nr. 4 erfüllt"]
    KEINE_ERMAESSIGUNG(["Gebühr bleibt bei 3,0"])
    VORAUSGEGANGEN{"Andere Entscheidung<br/>vorausgegangen?"}
    ERMAESSIGT["Ermäßigung auf 1,0"]
    MEHRFACH(["Nur einmalige Ermäßigung"])

    START --> BEENDIGUNG
    BEENDIGUNG -->|"Klagerücknahme"| TATBESTAND1
    BEENDIGUNG -->|"Anerkenntnis, Verzicht"| TATBESTAND2
    BEENDIGUNG -->|"Vergleich"| TATBESTAND3
    BEENDIGUNG -->|"Erledigungserklärung"| TATBESTAND4
    BEENDIGUNG -->|"Keiner erfüllt"| KEINE_ERMAESSIGUNG
    TATBESTAND1 --> VORAUSGEGANGEN
    TATBESTAND2 --> VORAUSGEGANGEN
    TATBESTAND3 --> VORAUSGEGANGEN
    TATBESTAND4 --> VORAUSGEGANGEN
    VORAUSGEGANGEN -->|Ja| KEINE_ERMAESSIGUNG
    VORAUSGEGANGEN -->|Nein| ERMAESSIGT
    ERMAESSIGT --> MEHRFACH

    style ERMAESSIGT fill:#d4edda,stroke:#2d8a4a
    style MEHRFACH fill:#fff3cd,stroke:#c9a227
    style KEINE_ERMAESSIGUNG fill:#f8d7da,stroke:#c0392b
`;export{e as default};