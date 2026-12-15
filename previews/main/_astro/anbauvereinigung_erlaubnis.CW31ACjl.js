var e=`---
summary: "Das Erlaubnisverfahren für Anbauvereinigungen nach dem KCanG, von der Antragstellung über die Prüfung zwingender und ermessensabhängiger Versagungsgründe bis zur befristeten Erteilung, einem möglichen Widerruf oder der Verlängerung der Erlaubnis."
nodes: {
  "Start": {
    "details": "Die Anbauvereinigung beantragt die Erlaubnis für den gemeinschaftlichen Eigenanbau.",
    "refs": [
      { "label": "§11 Abs.1", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§11 Abs.2", "href": "{{ELI}}#art-z11_abs-z2" }
    ]
  },
  "F1": {
    "details": "Enthält der Antrag alle Angaben und Nachweise nach § 11 Abs. 4 (Führungszeugnis, Standort, Mengen, Präventions- und Schutzkonzept etc.)?",
    "refs": [{ "label": "§11 Abs.4", "href": "{{ELI}}#art-z11_abs-z4" }]
  },
  "UNVOLLST": {
    "details": "Die 3-Monats-Entscheidungsfrist beginnt erst mit Vollständigkeit des Antrags.",
    "refs": [{ "label": "§11 Abs.5", "href": "{{ELI}}#art-z11_abs-z5" }]
  },
  "F2": {
    "details": "Ist ein zwingender Versagungsgrund nach § 12 Abs. 1 einschlägig: fehlende Zuverlässigkeit oder Geschäftsfähigkeit, kein Präventionsbeauftragter, kein Gesundheits- oder Jugendschutzkonzept, Satzungsmängel, Standort weniger als 200 m von Schule, Kita oder Spielplatz, in einer Wohnung oder in einem militärischen Bereich?",
    "refs": [{ "label": "§12 Abs.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "VERSAGT": {
    "refs": [{ "label": "§12 Abs.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "F3": {
    "details": "Ist ein Ermessens-Versagungsgrund nach § 12 Abs. 3 einschlägig: baulicher Verbund oder räumliche Nähe zu Anbauflächen anderer Anbauvereinigungen, konkrete Verstoßwahrscheinlichkeit? Die Behörde übt ihr Ermessen zulasten oder zugunsten der Vereinigung aus.",
    "refs": [{ "label": "§12 Abs.3", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "VERSAGT2": {
    "refs": [{ "label": "§12 Abs.3", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "ERTEILT": {
    "details": "Die Erlaubnis wird erteilt, befristet auf 7 Jahre. Inhalt: Standortbindung, jährliche Anbau- und Weitergabemenge, ggf. Bedingungen und Auflagen.",
    "refs": [
      { "label": "§11 Abs.3", "href": "{{ELI}}#art-z11_abs-z3" },
      { "label": "§14 S.1", "href": "{{ELI}}#art-z14_abs-z" },
      { "label": "§13", "href": "{{ELI}}#art-z13" }
    ]
  },
  "BETRIEB": {
    "details": "Ist während der Laufzeit ein Widerrufsgrund nach § 15 Abs. 1 erfüllt: nicht genehmigter Standort, wiederholte Mengenüberschreitung, wiederholt zu hoher THC-Gehalt bei Weitergabe an Heranwachsende, 2 Jahre ungenutzt, wiederholte Verletzung der Mitwirkungspflichten?",
    "refs": [{ "label": "§15 Abs.1", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "WIDERRUF": {
    "details": "Die Erlaubnis kann ganz oder teilweise widerrufen werden (nach VwVfG).",
    "refs": [{ "label": "§15", "href": "{{ELI}}#art-z15" }]
  },
  "VERLAENGERUNG": {
    "details": "Ist der Verlängerungsantrag frühestens nach 5 Jahren gestellt, und sind die Voraussetzungen der §§ 11 bis 13 weiter erfüllt?",
    "refs": [
      { "label": "§14 S.2", "href": "{{ELI}}#art-z14_abs-z" },
      { "label": "§§11-13", "href": "{{ELI}}#art-z11" }
    ]
  },
  "ABLAUF": {
    "refs": [{ "label": "§14 S.1", "href": "{{ELI}}#art-z14_abs-z" }]
  }
}
---
flowchart TD
    Start(["Antrag auf Erlaubnis"])
    F1{"Antrag vollständig?"}
    UNVOLLST["Antrag unvollständig"]
    F2{"Zwingender<br/>Versagungsgrund?"}
    VERSAGT(["Erlaubnis ist zu versagen"])
    F3{"Versagung im Ermessen?"}
    VERSAGT2(["Erlaubnis kann<br/>versagt werden"])
    ERTEILT["Erteilung für 7 Jahre"]
    BETRIEB{"Widerrufsgrund?"}
    WIDERRUF(["Widerruf möglich"])
    VERLAENGERUNG{"Verlängerungsantrag?"}
    ABLAUF(["Erlöschen mit Fristablauf"])

    Start --> F1
    F1 -->|Nein| UNVOLLST
    UNVOLLST --> F1
    F1 -->|Ja| F2
    F2 -->|Ja| VERSAGT
    F2 -->|Nein| F3
    F3 -->|"Ja, Ermessen zulasten"| VERSAGT2
    F3 -->|"Nein oder Ermessen<br/>zugunsten"| ERTEILT
    ERTEILT --> BETRIEB
    BETRIEB -->|Ja| WIDERRUF
    BETRIEB -->|"Nein, Ablauf naht"| VERLAENGERUNG
    VERLAENGERUNG -->|Ja| ERTEILT
    VERLAENGERUNG -->|Nein| ABLAUF

    style ERTEILT fill:#d4edda,stroke:#2d8a4a
    style VERSAGT fill:#f8d7da,stroke:#c0392b
    style VERSAGT2 fill:#f8d7da,stroke:#c0392b
    style WIDERRUF fill:#f8d7da,stroke:#c0392b
    style ABLAUF fill:#f8d7da,stroke:#c0392b
    style UNVOLLST fill:#fff3cd,stroke:#c9a227
`;export{e as default};