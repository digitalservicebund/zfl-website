var e=`---
summary: "Das Verfahren zur Feststellung der Verfassungswidrigkeit einer Partei oder ihres Ausschlusses von staatlicher Finanzierung: Antragsberechtigung, Anhörung und die jeweiligen Rechtsfolgen."
nodes: {
  "START": {
    "details": "Antrag auf Feststellung, dass eine Partei verfassungswidrig (Art. 21 II GG) oder von staatlicher Finanzierung ausgeschlossen (Art. 21 III GG) ist."
  },
  "BER": {
    "details": "Antragsberechtigt sind Bundestag, Bundesrat und Bundesregierung, eine Landesregierung nur gegen eine Partei, deren Organisation auf ihr Land beschränkt ist.",
    "refs": [
      { "label": "§43 I", "href": "{{ELI}}#art-z43_abs-z1" },
      { "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }
    ]
  },
  "ZIEL": {
    "details": "Feststellung der Verfassungswidrigkeit nach Art. 21 II GG oder Ausschluss von der staatlichen Finanzierung nach Art. 21 III GG?"
  },
  "ANH": {
    "details": "Das Bundesverfassungsgericht gibt dem Vertretungsberechtigten (§ 44) Gelegenheit zur Äußerung binnen einer bestimmten Frist.",
    "refs": [
      { "label": "§44", "href": "{{ELI}}#art-z44" },
      { "label": "§45", "href": "{{ELI}}#art-z45" }
    ]
  },
  "BESCHL": {
    "details": "Beschließt das Gericht, den Antrag als unzulässig oder als nicht hinreichend begründet zurückzuweisen, oder die Verhandlung durchzuführen?",
    "refs": [{ "label": "§45", "href": "{{ELI}}#art-z45" }]
  },
  "FEST": {
    "details": "Das Gericht stellt die Verfassungswidrigkeit fest, ggf. beschränkt auf einen selbständigen Teil der Partei.",
    "refs": [
      { "label": "§46 I", "href": "{{ELI}}#art-z46_abs-z1" },
      { "label": "§46 II", "href": "{{ELI}}#art-z46_abs-z2" }
    ]
  },
  "FOLGE": {
    "details": "Die Partei oder der Parteiteil wird aufgelöst; eine Ersatzorganisation ist verboten; ggf. wird das Vermögen eingezogen.",
    "refs": [{ "label": "§46 III", "href": "{{ELI}}#art-z46_abs-z3" }]
  },
  "BEGR46A": {
    "details": "Ist der Antrag begründet? § 45 ist nicht anwendbar.",
    "refs": [{ "label": "§46a I S.4", "href": "{{ELI}}#art-z46a_abs-z1" }]
  },
  "AUSSCHL": {
    "details": "Die Partei wird für 6 Jahre von der staatlichen Finanzierung ausgeschlossen; der Ausschluss erstreckt sich auf Ersatzparteien.",
    "refs": [{ "label": "§46a I", "href": "{{ELI}}#art-z46a_abs-z1" }]
  },
  "VERL": {
    "details": "Wurde ein Verlängerungsantrag spätestens 6 Monate vor Ablauf der Frist gestellt?",
    "refs": [{ "label": "§46a II", "href": "{{ELI}}#art-z46a_abs-z2" }]
  },
  "FORT": {
    "details": "Die Partei bleibt bis zur Entscheidung über den Verlängerungsantrag ausgeschlossen; die Entscheidung kann ohne mündliche Verhandlung ergehen.",
    "refs": [{ "label": "§46a II", "href": "{{ELI}}#art-z46a_abs-z2" }]
  }
}
---
flowchart TD
    START(["Antrag gegen eine Partei"])
    BER{"Antragsberechtigt?"}
    U1(["Unzulässig:<br/>keine Antragsberechtigung"])
    ZIEL{"Antragsziel?"}
    ANH["Gelegenheit zur Äußerung"]
    BESCHL{"Zurückweisung oder<br/>Verhandlung?"}
    U2(["Antrag zurückgewiesen"])
    BEGR21{"Antrag begründet?"}
    ABW(["Antrag abgewiesen"])
    FEST["Feststellung der<br/>Verfassungswidrigkeit"]
    FOLGE(["Auflösung der Partei"])
    BEGR46A{"Antrag begründet?"}
    AUSSCHL["Finanzierungsausschluss<br/>für 6 Jahre"]
    VERL{"Verlängerung rechtzeitig<br/>beantragt?"}
    FORT(["Ausschluss bis zur<br/>Entscheidung"])
    ENDE(["Ausschluss endet<br/>nach 6 Jahren"])

    START --> BER
    BER -->|Nein| U1
    BER -->|Ja| ZIEL
    ZIEL -->|Verfassungswidrigkeit| ANH
    ANH --> BESCHL
    BESCHL -->|Zurückweisung| U2
    BESCHL -->|Verhandlung| BEGR21
    BEGR21 -->|Nein| ABW
    BEGR21 -->|Ja| FEST
    FEST --> FOLGE
    ZIEL -->|Finanzierungsausschluss| BEGR46A
    BEGR46A -->|Nein| ABW
    BEGR46A -->|Ja| AUSSCHL
    AUSSCHL --> VERL
    VERL -->|Ja| FORT
    VERL -->|Nein| ENDE

    style U1 fill:#f8d7da,stroke:#c0392b
    style U2 fill:#f8d7da,stroke:#c0392b
    style ABW fill:#f8d7da,stroke:#c0392b
    style FOLGE fill:#d4edda,stroke:#2d8a4a
    style AUSSCHL fill:#fff3cd,stroke:#c9a227
    style FORT fill:#fff3cd,stroke:#c9a227
    style ENDE fill:#d4edda,stroke:#2d8a4a
`;export{e as default};