var e=`---
summary: "Die zutreffende Steuerart nach dem Rennwett- und Lotteriegesetz je nach Art des Spiels oder der Wette (Rennwette, Sportwette, Lotterie, virtuelles Automatenspiel, Online-Poker), einschließlich der Prüfung des erforderlichen Inlandsbezugs."
nodes: {
  "START": {
    "details": "Rennwette bei öffentlichen Pferderennen oder Leistungsprüfungen für Pferde, Sportwette, öffentliche Lotterie oder Ausspielung, virtuelles Automatenspiel oder Online-Poker?"
  },
  "RENN_HALTER": {
    "details": "Wette aus Anlass öffentlicher Pferderennen oder Leistungsprüfungen für Pferde: Wird sie vom Totalisatorbetreiber oder von einer anderen Person (Buchmacher) gehalten?",
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "TOTSTEUER": {
    "details": "Die Rennwettsteuer wird als Totalisatorsteuer erhoben.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "BMSTEUER": {
    "details": "Die Rennwettsteuer wird als Buchmachersteuer erhoben.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "SPORT_ORT": {
    "details": "Wette aus Anlass eines Sportereignisses, die keine Rennwette ist: Hat der Veranstalter Wohnsitz oder Sitz im Inland, oder wird die wettende Handlung im Inland vorgenommen?",
    "refs": [{ "label": "§16", "href": "{{ELI}}#art-z16_abs-z" }]
  },
  "SPORTSTEUER": {
    "refs": [{ "label": "§16", "href": "{{ELI}}#art-z16_abs-z" }]
  },
  "LOTTERIE_ORT": {
    "details": "Öffentliche Lotterie oder Ausspielung, auch Zweitlotterie: Hat der Veranstalter Wohnsitz oder Sitz im Inland, oder wird die Spielerhandlung im Inland vorgenommen?",
    "refs": [{ "label": "§26 I", "href": "{{ELI}}#art-z26_abs-z1" }]
  },
  "LOTTERIESTEUER": {
    "details": "Lotteriesteuer, vorbehaltlich einer Befreiung nach § 28.",
    "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "AUTOMAT_ORTS": {
    "details": "Im Internet angebotene Nachbildung eines terrestrischen Automatenspiels: Ist sie nur über ortsgebundene Eingabegeräte spielbar?",
    "refs": [{ "label": "§36", "href": "{{ELI}}#art-z36_abs-z" }]
  },
  "KEINE3": {
    "details": "Keine Virtuelle Automatensteuer. Ist das Spiel nur über ortsgebundene Eingabegeräte spielbar, gilt es als terrestrisches Spiel.",
    "refs": [{ "label": "§36", "href": "{{ELI}}#art-z36_abs-z" }]
  },
  "AUTOMAT_ORT": {
    "details": "Hat der Veranstalter Wohnsitz oder Sitz im Inland, oder wird die Spielerhandlung im Inland vorgenommen?",
    "refs": [{ "label": "§36", "href": "{{ELI}}#art-z36_abs-z" }]
  },
  "AUTOMATSTEUER": {
    "refs": [{ "label": "§36", "href": "{{ELI}}#art-z36_abs-z" }]
  },
  "POKER_ORT": {
    "details": "Pokerspiel ohne Bankhalter an einem virtuellen Tisch: Hat der Veranstalter Wohnsitz oder Sitz im Inland, oder wird die Spielerhandlung im Inland vorgenommen?",
    "refs": [{ "label": "§46", "href": "{{ELI}}#art-z46_abs-z" }]
  },
  "POKERSTEUER": {
    "refs": [{ "label": "§46", "href": "{{ELI}}#art-z46_abs-z" }]
  }
}
---
flowchart TD
    S0(["Spiel oder Wette wird angeboten"])
    START{"Art des Spiels<br/>oder der Wette?"}
    RENN_HALTER{"Wer hält die Wette?"}
    TOTSTEUER(["Totalisatorsteuer"])
    BMSTEUER(["Buchmachersteuer"])
    SPORT_ORT{"Inlandsbezug?"}
    SPORTSTEUER(["Sportwettensteuer"])
    KEINE1(["Keine Steuer nach diesem Gesetz"])
    LOTTERIE_ORT{"Inlandsbezug?"}
    LOTTERIESTEUER(["Lotteriesteuer"])
    KEINE2(["Keine Steuer nach diesem Gesetz"])
    AUTOMAT_ORTS{"Nur ortsgebundene<br/>Eingabegeräte?"}
    KEINE3(["Keine Virtuelle<br/>Automatensteuer"])
    AUTOMAT_ORT{"Inlandsbezug?"}
    AUTOMATSTEUER(["Virtuelle Automatensteuer"])
    POKER_ORT{"Inlandsbezug?"}
    POKERSTEUER(["Online-Pokersteuer"])
    KEINE4(["Keine Online-Pokersteuer"])

    S0 --> START
    START -->|"Rennwette"| RENN_HALTER
    RENN_HALTER -->|Totalisatorbetreiber| TOTSTEUER
    RENN_HALTER -->|"Buchmacher"| BMSTEUER
    START -->|"Sportwette"| SPORT_ORT
    SPORT_ORT -->|Ja| SPORTSTEUER
    SPORT_ORT -->|Nein| KEINE1
    START -->|"Lotterie, Ausspielung"| LOTTERIE_ORT
    LOTTERIE_ORT -->|Ja| LOTTERIESTEUER
    LOTTERIE_ORT -->|Nein| KEINE2
    START -->|"Virtuelles Automatenspiel"| AUTOMAT_ORTS
    AUTOMAT_ORTS -->|Ja| KEINE3
    AUTOMAT_ORTS -->|Nein| AUTOMAT_ORT
    AUTOMAT_ORT -->|Ja| AUTOMATSTEUER
    AUTOMAT_ORT -->|Nein| KEINE3
    START -->|"Online-Poker"| POKER_ORT
    POKER_ORT -->|Ja| POKERSTEUER
    POKER_ORT -->|Nein| KEINE4

    style TOTSTEUER fill:#d4edda,stroke:#2d8a4a
    style BMSTEUER fill:#d4edda,stroke:#2d8a4a
    style SPORTSTEUER fill:#d4edda,stroke:#2d8a4a
    style LOTTERIESTEUER fill:#d4edda,stroke:#2d8a4a
    style AUTOMATSTEUER fill:#d4edda,stroke:#2d8a4a
    style POKERSTEUER fill:#d4edda,stroke:#2d8a4a
    style KEINE1 fill:#f8d7da,stroke:#c0392b
    style KEINE2 fill:#f8d7da,stroke:#c0392b
    style KEINE3 fill:#f8d7da,stroke:#c0392b
    style KEINE4 fill:#f8d7da,stroke:#c0392b
`;export{e as default};