var e=`---
summary: "Die Schutzpflichten des Arbeitgebers nach dem AGG und der Ablauf einer Beschwerde wegen Benachteiligung im Beschäftigungsverhältnis: Prüfung und Mitteilung des Ergebnisses, Maßnahmen gegen benachteiligende Beschäftigte oder Dritte sowie das Leistungsverweigerungsrecht bei Belästigung."
nodes: {
  "start": {
    "details": "Fühlt sich im Zusammenhang mit dem Beschäftigungsverhältnis vom Arbeitgeber, von Vorgesetzten, anderen Beschäftigten oder Dritten wegen eines in § 1 genannten Grundes benachteiligt.",
    "refs": [
      { "label": "§1", "href": "{{ELI}}#art-z1_abs-z" },
      { "label": "§13 I S.1", "href": "{{ELI}}#art-z13_abs-z1" }
    ]
  },
  "beschwerde": {
    "details": "Beschwerde bei den zuständigen Stellen des Betriebs, des Unternehmens oder der Dienststelle. Die Rechte der Arbeitnehmervertretungen bleiben unberührt.",
    "refs": [
      { "label": "§13 I S.1", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" }
    ]
  },
  "lvr": {
    "details": "Ergreift der Arbeitgeber gegen eine Belästigung oder sexuelle Belästigung am Arbeitsplatz keine oder offensichtlich ungeeignete Maßnahmen zu ihrer Unterbindung?",
    "refs": [{ "label": "§14 S.1", "href": "{{ELI}}#art-z14_abs-z" }]
  },
  "einstellen": {
    "details": "Die betroffenen Beschäftigten sind berechtigt, ihre Tätigkeit ohne Verlust des Arbeitsentgelts einzustellen, soweit dies zu ihrem Schutz erforderlich ist.",
    "refs": [{ "label": "§14 S.1", "href": "{{ELI}}#art-z14_abs-z" }]
  },
  "keinLvr": {
    "details": "Kein Leistungsverweigerungsrecht nach § 14; § 273 BGB bleibt unberührt.",
    "refs": [
      { "label": "§14", "href": "{{ELI}}#art-z14_abs-z" },
      { "label": "§14 S.2", "href": "{{ELI}}#art-z14_abs-z" }
    ]
  },
  "praevention": {
    "details": [
      { "text": "Erforderliche Maßnahmen zum Schutz vor Benachteiligungen, auch vorbeugende", "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }] },
      { "text": "Hinweis auf die Unzulässigkeit von Benachteiligungen, insbesondere in der Aus- und Fortbildung; eine geeignete Schulung gilt als Erfüllung", "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }] },
      { "text": "Bekanntmachung des AGG, des § 61b ArbGG und der Beschwerdestellen", "refs": [{ "label": "§12 V", "href": "{{ELI}}#art-z12_abs-z5" }] }
    ]
  },
  "pruefung": {
    "details": "Die Beschwerde ist zu prüfen und das Ergebnis der oder dem Beschäftigten mitzuteilen.",
    "refs": [{ "label": "§13 I S.2", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "verstoss": {
    "details": "Verstoßen Beschäftigte gegen das Benachteiligungsverbot des § 7 Abs. 1?",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§12 III", "href": "{{ELI}}#art-z12_abs-z3" }
    ]
  },
  "massnahmen": {
    "details": "Im Einzelfall geeignete, erforderliche und angemessene Maßnahmen zur Unterbindung der Benachteiligung wie Abmahnung, Umsetzung, Versetzung oder Kündigung.",
    "refs": [{ "label": "§12 III", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "dritte": {
    "details": "Werden Beschäftigte bei der Ausübung ihrer Tätigkeit durch Dritte nach § 7 Abs. 1 benachteiligt?",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§12 IV", "href": "{{ELI}}#art-z12_abs-z4" }
    ]
  },
  "schutz": {
    "details": "Im Einzelfall geeignete, erforderliche und angemessene Maßnahmen zum Schutz der Beschäftigten.",
    "refs": [{ "label": "§12 IV", "href": "{{ELI}}#art-z12_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph BS["Beschäftigte/r"]
        start(["Fühlt sich benachteiligt"])
        beschwerde["Beschwerde"]
        lvr{"Keine oder ungeeignete<br/>Maßnahmen gegen<br/>Belästigung?"}
        einstellen(["Leistungsverweigerungsrecht"])
        keinLvr(["Kein Leistungsverweigerungsrecht"])
    end

    subgraph AG["Arbeitgeber / zuständige Stelle"]
        praevention(["Schutzmaßnahmen und Information"])
        pruefung["Prüfung und Mitteilung<br/>des Ergebnisses"]
        verstoss{"Benachteiligung durch<br/>Beschäftigte?"}
        massnahmen["Maßnahmen gegen<br/>Beschäftigte"]
        dritte{"Benachteiligung durch<br/>Dritte?"}
        schutz["Maßnahmen zum Schutz<br/>der Beschäftigten"]
    end

    praevention -.->|"Information"| beschwerde
    start --> beschwerde
    beschwerde --> pruefung
    pruefung --> verstoss
    verstoss -->|Ja| massnahmen
    verstoss -->|Nein| dritte
    massnahmen --> dritte
    dritte -->|Ja| schutz
    dritte -->|Nein| lvr
    schutz --> lvr
    lvr -->|Ja| einstellen
    lvr -->|Nein| keinLvr

    style einstellen fill:#d4edda,stroke:#2d8a4a
    style keinLvr fill:#f8d7da,stroke:#c0392b
    style massnahmen fill:#fff3cd,stroke:#c9a227
    style schutz fill:#fff3cd,stroke:#c9a227
`;export{e as default};