var e=`---
summary: "Das Annahmeverfahren für zulässige Verfassungsbeschwerden: Vorprüfung durch die Dreierkammer, Stattgabe bei bereits geklärter Rechtsfrage und die Entscheidung des Senats über die Annahme."
nodes: {
  "ZUL": {
    "details": "Eine zulässige Verfassungsbeschwerde bedarf der Annahme zur Entscheidung.",
    "refs": [{ "label": "§93a I", "href": "{{ELI}}#art-z93a_abs-z1" }]
  },
  "V": {
    "details": "Kommt der Verfassungsbeschwerde grundsätzliche verfassungsrechtliche Bedeutung zu?",
    "refs": [{ "label": "§93a II a", "href": "{{ELI}}#art-z93a_abs-z2" }]
  },
  "DURCHS": {
    "details": "Ist die Annahme zur Durchsetzung der Grundrechte angezeigt, oder entsteht dem Beschwerdeführer durch die Versagung ein besonders schwerer Nachteil?",
    "refs": [{ "label": "§93a II b", "href": "{{ELI}}#art-z93a_abs-z2" }]
  },
  "KAB": {
    "details": "Lehnt die Kammer die Annahme ab? Das ist nur durch einstimmigen Beschluss möglich.",
    "refs": [
      { "label": "§93b S.1", "href": "{{ELI}}#art-z93b" },
      { "label": "§93d III", "href": "{{ELI}}#art-z93d_abs-z3" }
    ]
  },
  "NICHT": {
    "details": "Die Nichtannahme ist unanfechtbar und bedarf keiner Begründung.",
    "refs": [{ "label": "§93d I", "href": "{{ELI}}#art-z93d_abs-z1" }]
  },
  "SENAT": {
    "refs": [{ "label": "§93b S.2", "href": "{{ELI}}#art-z93b" }]
  },
  "GEKLAERT": {
    "details": "Hat das Bundesverfassungsgericht die maßgebliche Rechtsfrage bereits entschieden und ist die Beschwerde offensichtlich begründet?",
    "refs": [{ "label": "§93c I", "href": "{{ELI}}#art-z93c_abs-z1" }]
  },
  "NICHTIG": {
    "details": "Soll ein Gesetz für nichtig oder unvereinbar erklärt werden?",
    "refs": [{ "label": "§93c I S.3", "href": "{{ELI}}#art-z93c_abs-z1" }]
  },
  "KSTATT": {
    "details": "Gibt die Kammer der Beschwerde einstimmig statt?",
    "refs": [{ "label": "§93d III", "href": "{{ELI}}#art-z93d_abs-z3" }]
  },
  "STATTG": {
    "details": "Der stattgebende Kammerbeschluss steht einer Entscheidung des Senats gleich.",
    "refs": [{ "label": "§93c I S.2", "href": "{{ELI}}#art-z93c_abs-z1" }]
  },
  "SANN": {
    "details": "Haben mindestens 3 Richter die Annahme beschlossen?",
    "refs": [{ "label": "§93d III S.2", "href": "{{ELI}}#art-z93d_abs-z3" }]
  }
}
---
flowchart TD
    ZUL(["Zulässige<br/>Verfassungsbeschwerde"])
    V{"Grundsätzliche Bedeutung?"}
    DURCHS{"Durchsetzung der Grundrechte<br/>oder schwerer Nachteil?"}
    KAB{"Kammer lehnt<br/>einstimmig ab?"}
    NICHT(["Nichtannahme"])
    SENAT["Annahmeentscheidung<br/>des Senats"]
    GEKLAERT{"Rechtsfrage geklärt,<br/>offensichtlich begründet?"}
    NICHTIG{"Gesetz für nichtig<br/>zu erklären?"}
    KSTATT{"Kammer gibt<br/>einstimmig statt?"}
    STATTG(["Stattgabe durch Kammer"])
    SANN{"Mindestens 3 Richter<br/>für Annahme?"}
    ANG(["Angenommen:<br/>Entscheidung in der Sache"])

    ZUL --> V
    V -->|Ja| SENAT
    V -->|Nein| DURCHS
    DURCHS -->|Nein| KAB
    KAB -->|Einstimmig| NICHT
    KAB -->|Nicht einstimmig| SENAT
    DURCHS -->|Ja| GEKLAERT
    GEKLAERT -->|Nein| SENAT
    GEKLAERT -->|Ja| NICHTIG
    NICHTIG -->|Ja| SENAT
    NICHTIG -->|Nein| KSTATT
    KSTATT -->|Ja| STATTG
    KSTATT -->|Nein| SENAT
    SENAT --> SANN
    SANN -->|Ja| ANG
    SANN -->|Nein| NICHT

    style NICHT fill:#f8d7da,stroke:#c0392b
    style STATTG fill:#d4edda,stroke:#2d8a4a
    style ANG fill:#d4edda,stroke:#2d8a4a
`;export{e as default};