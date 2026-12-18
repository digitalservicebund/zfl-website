var e=`---
summary: "Der Ablauf der Steueranmeldung und -entrichtung für Renn- und Buchmacherwetten zwischen Steuerschuldner und Finanzamt sowie die möglichen Folgeschritte einer unangekündigten Nachschau bis zur Außenprüfung und Nachentrichtung der Steuer."
nodes: {
  "info": {
    "details": "Beteiligte Dritte informieren den Steuerschuldner unverzüglich über besteuerungserhebliche Tatsachen, insbesondere über geleistete Wetteinsätze.",
    "refs": [{ "label": "§56", "href": "{{ELI}}#art-z56" }]
  },
  "entstehung": {
    "details": "Die Steuer entsteht mit der Leistung des Wetteinsatzes. Der Steuerschuldner führt Aufzeichnungen zur Ermittlung der Steuer.",
    "refs": [
      { "label": "§12", "href": "{{ELI}}#art-z12" },
      { "label": "§14", "href": "{{ELI}}#art-z14" }
    ]
  },
  "anmeldung": {
    "details": [
      { "text": "Anmeldungszeitraum für die Totalisatorsteuer ist jeder Kalendermonat mit mindestens einem Rennen", "refs": [{ "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }] },
      { "text": "Anmeldungszeitraum für die Buchmachersteuer ist jeder Kalendermonat", "refs": [{ "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" }] },
      { "text": "bis zum 15. Tag nach Ablauf des Anmeldungszeitraums, eigenhändig unterschrieben nach amtlichem Vordruck oder per Datenfernübertragung, Steuer selbst berechnet", "refs": [{ "label": "§13 III S.1-2", "href": "{{ELI}}#art-z13_abs-z3" }] },
      { "text": "mit Rennprogramm bzw. Aufstellung je Wettannahmestelle", "refs": [{ "label": "§13 IV", "href": "{{ELI}}#art-z13_abs-z4" }] }
    ]
  },
  "entrichtung": {
    "details": "Die Steuer ist am 15. Tag nach Ablauf des Anmeldungszeitraums zu entrichten.",
    "refs": [{ "label": "§13 III S.3", "href": "{{ELI}}#art-z13_abs-z3" }]
  },
  "vorlage": {
    "details": "Von der Nachschau betroffene Personen, auch Angestellte und Beauftragte, legen auf Ersuchen Aufzeichnungen, Bücher, Geschäftspapiere und andere Unterlagen vor und erteilen Auskünfte.",
    "refs": [{ "label": "§58 II", "href": "{{ELI}}#art-z58_abs-z2" }]
  },
  "faellig": {
    "details": "Nachzuentrichtende oder zu erstattende Beträge sind einen Monat nach Bekanntgabe der Festsetzung fällig.",
    "refs": [{ "label": "§59 S.2", "href": "{{ELI}}#art-z59" }]
  },
  "eingang": {
    "details": "Örtlich zuständig ist das Finanzamt am Wohnsitz oder Sitz des Steuerschuldners.",
    "refs": [{ "label": "§15", "href": "{{ELI}}#art-z15" }]
  },
  "nachschau": {
    "details": "Betreten Amtsträger unangekündigt Grundstücke und Geschäftsräume während der Geschäfts- und Arbeitszeiten?",
    "refs": [{ "label": "§58 I", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "anlass": {
    "details": "Geben die Feststellungen der Nachschau Anlass zu einer Außenprüfung? Die Feststellungen dürfen auch für andere Steuern ausgewertet werden.",
    "refs": [
      { "label": "§58 III S.1", "href": "{{ELI}}#art-z58_abs-z3" },
      { "label": "§58 IV", "href": "{{ELI}}#art-z58_abs-z4" }
    ]
  },
  "aussen": {
    "details": "Übergang zur Außenprüfung nach § 193 AO ohne vorherige Prüfungsanordnung, mit schriftlichem Hinweis.",
    "refs": [{ "label": "§58 III", "href": "{{ELI}}#art-z58_abs-z3" }]
  },
  "nachentr": {
    "details": "Ergeben sich Steuerbeträge, die nachzuentrichten oder zu erstatten sind?",
    "refs": [{ "label": "§59", "href": "{{ELI}}#art-z59" }]
  },
  "festsetzung": {
    "details": "Festsetzung zusammen mit der Steuer für den letzten Kalendermonat des Prüfungszeitraums.",
    "refs": [{ "label": "§59 S.1", "href": "{{ELI}}#art-z59" }]
  }
}
---
swimlane-beta TD
    subgraph DR["Beteiligte Dritte"]
        info(["Steuerschuldner informieren"])
    end

    subgraph ST["Steuerschuldner (Totalisatorbetreiber / Buchmacher)"]
        entstehung(["Steuer entsteht"])
        anmeldung["Steueranmeldung"]
        entrichtung["Steuer entrichten"]
        vorlage["Unterlagen vorlegen,<br/>Auskünfte erteilen"]
        faellig(["Nachzahlung oder<br/>Erstattung fällig"])
    end

    subgraph FA["Zuständiges Finanzamt"]
        eingang["Anmeldung und Zahlung<br/>gehen ein"]
        nachschau{"Unangekündigte<br/>Nachschau?"}
        keineNachschau(["Keine Nachschau"])
        anlass{"Anlass zur<br/>Außenprüfung?"}
        keinePruefung(["Keine Außenprüfung"])
        aussen["Übergang zur<br/>Außenprüfung"]
        nachentr{"Nachzahlung oder<br/>Erstattung?"}
        keineAenderung(["Keine Änderung"])
        festsetzung["Festsetzung"]
    end

    info -.-> anmeldung
    entstehung --> anmeldung
    anmeldung --> entrichtung
    entrichtung --> eingang
    eingang --> nachschau
    nachschau -->|Nein| keineNachschau
    nachschau -->|Ja| vorlage
    vorlage --> anlass
    anlass -->|Nein| keinePruefung
    anlass -->|Ja| aussen
    aussen --> nachentr
    nachentr -->|Nein| keineAenderung
    nachentr -->|Ja| festsetzung
    festsetzung --> faellig
    keineAenderung ~~~ festsetzung
    keinePruefung ~~~ aussen

    style keineNachschau fill:#d4edda,stroke:#2d8a4a
    style keinePruefung fill:#d4edda,stroke:#2d8a4a
    style keineAenderung fill:#d4edda,stroke:#2d8a4a
    style aussen fill:#fff3cd,stroke:#c9a227
    style faellig fill:#fff3cd,stroke:#c9a227
`;export{e as default};