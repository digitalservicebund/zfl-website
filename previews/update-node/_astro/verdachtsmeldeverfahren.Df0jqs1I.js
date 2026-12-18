var e=`---
summary: "Das Verdachtsmeldeverfahren nach §43 GwG mit Verpflichtetem, Zentralstelle für Finanztransaktionsuntersuchungen (FIU) und Staatsanwaltschaft: Meldung, Analyse und Weiterleitung sowie das Durchführungsverbot für gemeldete Transaktionen nach §46 GwG."
nodes: {
  "start": {
    "details": "Tatsachen deuten auf Geldwäsche, Terrorismusfinanzierung oder eine fehlende Offenlegung nach § 11 VI S.3 hin.",
    "refs": [{ "label": "§43 I", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "berater": {
    "details": "Ist der Verpflichtete Rechtsanwalt oder Steuerberater (§ 2 I Nr. 10 und 12) und stammt die Information aus Rechtsberatung oder Prozessvertretung? Die Ausnahme gilt nur, wenn kein Missbrauch bekannt ist.",
    "refs": [{ "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }]
  },
  "transaktion": {
    "details": "Betrifft der Sachverhalt eine noch nicht durchgeführte Transaktion?",
    "refs": [{ "label": "§46 I", "href": "{{ELI}}#art-z46_abs-z1" }]
  },
  "aufschub": {
    "details": "Ist ein Aufschub der Transaktion unmöglich oder würde er die Verfolgung einer mutmaßlichen Straftat behindern?",
    "refs": [{ "label": "§46 II", "href": "{{ELI}}#art-z46_abs-z2" }]
  },
  "sofort": {
    "details": "Die Transaktion darf sofort durchgeführt werden; die Meldung ist unverzüglich nachzuholen.",
    "refs": [{ "label": "§46 II", "href": "{{ELI}}#art-z46_abs-z2" }]
  },
  "meldung": {
    "details": "Unverzügliche elektronische Meldung an die FIU. Vertragspartner und Dritte dürfen darüber nicht informiert werden.",
    "refs": [
      { "label": "§43 I", "href": "{{ELI}}#art-z43_abs-z1" },
      { "label": "§45 I", "href": "{{ELI}}#art-z45_abs-z1" },
      { "label": "§47 I", "href": "{{ELI}}#art-z47_abs-z1" }
    ]
  },
  "frist": {
    "details": "Liegt die Zustimmung von FIU oder Staatsanwaltschaft vor, oder ist der 3. Werktag nach Abgang der Meldung verstrichen (Samstag ist kein Werktag), ohne dass FIU oder Staatsanwaltschaft die Durchführung untersagt haben?",
    "refs": [
      { "label": "§46 I", "href": "{{ELI}}#art-z46_abs-z1" },
      { "label": "§40 I", "href": "{{ELI}}#art-z40_abs-z1" }
    ]
  },
  "eingang": {
    "details": "Bestätigt unverzüglich den Eingang der Meldung.",
    "refs": [{ "label": "§41 I", "href": "{{ELI}}#art-z41_abs-z1" }]
  },
  "analyse": {
    "refs": [{ "label": "§30 II", "href": "{{ELI}}#art-z30_abs-z2" }]
  },
  "befund": {
    "details": "Wurde ein Zusammenhang mit Geldwäsche, Terrorismusfinanzierung oder einer sonstigen Straftat festgestellt?",
    "refs": [{ "label": "§32 II", "href": "{{ELI}}#art-z32_abs-z2" }]
  },
  "weiterleitung": {
    "details": "Übermittelt das Analyseergebnis und sachdienliche Informationen unverzüglich an die Strafverfolgungsbehörden.",
    "refs": [{ "label": "§32 II", "href": "{{ELI}}#art-z32_abs-z2" }]
  },
  "staEntscheidung": {
    "details": "Stimmt die Staatsanwaltschaft der Durchführung zu oder untersagt sie sie?",
    "refs": [{ "label": "§46 I", "href": "{{ELI}}#art-z46_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph VP["Verpflichteter"]
        start(["Verdachtsmomente liegen vor"])
        berater{"Ausnahme Rechtsberatung?"}
        keineMeldung(["Keine Meldepflicht"])
        transaktion{"Transaktion noch offen?"}
        aufschub{"Aufschub unmöglich?"}
        sofort["Sofortige Durchführung"]
        meldung["Meldung an die FIU"]
        frist{"Durchführung freigegeben?"}
        durchfuehren(["Durchführung erlaubt"])
        untersagt(["Durchführung verboten"])
    end

    subgraph FIU["Zentralstelle für Finanztransaktionsuntersuchungen (FIU)"]
        eingang["Eingangsbestätigung"]
        analyse["Risikoorientierte Analyse"]
        befund{"Bezug zu einer Straftat?"}
        weiterleitung["Übermittlung an<br/>Strafverfolgungsbehörden"]
        keineWeiterleitung(["Keine Übermittlung"])
    end

    subgraph StA["Staatsanwaltschaft"]
        staEntscheidung{"Zustimmung oder<br/>Untersagung?"}
    end

    start --> berater
    berater -->|"Ja"| keineMeldung
    berater -->|"Nein"| transaktion
    transaktion -->|Nein| meldung
    transaktion -->|Ja| aufschub
    aufschub -->|Ja| sofort
    aufschub -->|Nein| meldung
    sofort --> meldung
    meldung --> eingang
    meldung -->|"Transaktion angehalten"| frist
    eingang --> analyse
    analyse --> befund
    befund -->|Ja| weiterleitung
    befund -->|Nein| keineWeiterleitung
    weiterleitung --> staEntscheidung
    staEntscheidung -.->|"Zustimmung/ Untersagung"| frist
    frist -->|Ja| durchfuehren
    frist -->|"Nein: untersagt"| untersagt
    keineMeldung ~~~ transaktion
    keineWeiterleitung ~~~ weiterleitung

    style keineMeldung fill:#d4edda,stroke:#2d8a4a
    style durchfuehren fill:#d4edda,stroke:#2d8a4a
    style untersagt fill:#f8d7da,stroke:#c0392b
    style sofort fill:#fff3cd,stroke:#c9a227
    style weiterleitung fill:#fff3cd,stroke:#c9a227
`;export{e as default};