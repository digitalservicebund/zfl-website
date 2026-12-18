var e=`---
summary: "Der Ablauf einer Massenentlassungsanzeige nach dem KSchG: Unterrichtung und Beratung mit dem Betriebsrat, Anzeige bei der Agentur für Arbeit und die anschließende Sperrfrist bis zur Wirksamkeit der Entlassungen."
nodes: {
  "start": {
    "details": "Der Arbeitgeber beabsichtigt Entlassungen, die wegen Überschreitens der Schwellenwerte anzeigepflichtig sind.",
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "unterrichtung": {
    "details": "Rechtzeitige schriftliche Unterrichtung des Betriebsrats über die Gründe, Zahl und Berufsgruppen der zu Entlassenden, den Zeitraum sowie die Auswahl- und Abfindungskriterien.",
    "refs": [{ "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }]
  },
  "beratung": {
    "details": "Beratung über Möglichkeiten, Entlassungen zu vermeiden oder einzuschränken und ihre Folgen zu mildern.",
    "refs": [{ "label": "§17 II S.2", "href": "{{ELI}}#art-z17_abs-z2" }]
  },
  "anzeigeMit": {
    "details": "Anzeige an die Agentur für Arbeit samt Stellungnahme des Betriebsrats.",
    "refs": [{ "label": "§17 III S.2", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "anzeigeOhne": {
    "details": "Der Arbeitgeber macht glaubhaft, dass er den Betriebsrat mindestens 2 Wochen vor der Anzeige unterrichtet hat, und legt den Stand der Beratungen dar.",
    "refs": [{ "label": "§17 III S.3", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "abschriftAnzeige": {
    "details": "Der Betriebsrat erhält eine Abschrift der Anzeige.",
    "refs": [{ "label": "§17 III S.6", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "wirksam": {
    "details": "Bei Zustimmung der Agentur für Arbeit ggf. vorzeitig, sonst nach Ablauf der Sperrfrist.",
    "refs": [
      { "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" },
      { "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }
    ]
  },
  "frist90": {
    "details": "Werden die Entlassungen innerhalb von 90 Tagen nach dem Zeitpunkt durchgeführt, zu dem sie zulässig sind?",
    "refs": [{ "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" }]
  },
  "erneut": {
    "refs": [{ "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" }]
  },
  "stellungnahme": {
    "details": "Hat der Betriebsrat eine schriftliche Stellungnahme abgegeben?",
    "refs": [{ "label": "§17 III S.2", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "weitereStellungnahme": {
    "details": "Der Betriebsrat kann gegenüber der Agentur für Arbeit eine weitere Stellungnahme abgeben und leitet dem Arbeitgeber eine Abschrift zu.",
    "refs": [{ "label": "§17 III S.7", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "abschriftMitteilung": {
    "details": "Die Agentur für Arbeit erhält eine Abschrift der Mitteilung an den Betriebsrat, mindestens mit den Angaben nach Nr. 1 bis 5.",
    "refs": [{ "label": "§17 III S.1", "href": "{{ELI}}#art-z17_abs-z3" }]
  },
  "eingang": {
    "details": "Mit Eingang der Anzeige beginnt die Sperrfrist.",
    "refs": [{ "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "zustimmung": {
    "details": "Stimmt die Agentur für Arbeit vor Ablauf der Sperrfrist zu? Dann werden die Entlassungen vorzeitig wirksam, ggf. rückwirkend bis zum Tag der Antragstellung.",
    "refs": [{ "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "verlaengerung": {
    "details": "Verlängert die Agentur für Arbeit die Sperrfrist im Einzelfall?",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph AG["Arbeitgeber"]
        start(["Anzeigepflichtige Entlassung<br/>beabsichtigt"])
        unterrichtung["Unterrichtung des Betriebsrats"]
        beratung["Beratung"]
        anzeigeMit["Anzeige mit Stellungnahme"]
        anzeigeOhne["Anzeige mit Glaubhaftmachung"]
        abschriftAnzeige["Abschrift an Betriebsrat"]
        wirksam["Entlassungen werden wirksam"]
        frist90{"Binnen 90 Tagen<br/>durchgeführt?"}
        erledigt(["Entlassungen durchgeführt"])
        erneut(["Erneute Anzeige erforderlich"])
    end

    subgraph BR["Betriebsrat"]
        beratungsergebnis["Beratungsergebnis"]
        stellungnahme{"Schriftliche Stellungnahme?"}
        weitereStellungnahme["Weitere Stellungnahme"]
    end

    subgraph AfA["Agentur für Arbeit"]
        abschriftMitteilung(["Abschrift der Mitteilung"])
        eingang["Eingang der Anzeige"]
        zustimmung{"Zustimmung vor<br/>Fristablauf?"}
        verlaengerung{"Verlängerung im<br/>Einzelfall?"}
    end

    start --> unterrichtung
    unterrichtung -.-> abschriftMitteilung
    unterrichtung --> beratung
    beratung --> beratungsergebnis
    beratungsergebnis --> stellungnahme
    stellungnahme -->|Ja| anzeigeMit
    stellungnahme -->|Nein| anzeigeOhne
    anzeigeMit --> eingang
    anzeigeOhne --> eingang
    anzeigeMit --> abschriftAnzeige
    anzeigeOhne --> abschriftAnzeige
    abschriftAnzeige -.->|optional| weitereStellungnahme
    weitereStellungnahme -.-> zustimmung
    eingang --> zustimmung
    zustimmung -->|"Ja: vorzeitig"| wirksam
    zustimmung -->|Nein| verlaengerung
    verlaengerung -->|"Nein: nach 1 Monat"| wirksam
    verlaengerung -->|"Ja: nach bis zu 2 Monaten"| wirksam
    wirksam --> frist90
    frist90 -->|Ja| erledigt
    frist90 -->|Nein| erneut
`;export{e as default};