var e=`---
summary: "Wann die zuständige Behörde nach dem LFGB die Öffentlichkeit unter Nennung von Erzeugnis und Unternehmen informieren muss, soll oder darf: Pflichtinformation bei Grenzwert- und erheblichen Verstößen, Ermessensfälle, Anhörung des Unternehmens sowie Berichtigung und Löschfrist."
nodes: {
  "start": {
    "details": "Die zuständige Behörde erhält Erkenntnisse über ein Lebensmittel, Futtermittel oder sonstiges Erzeugnis. Bei nicht im Inland hergestellten und erkennbar nicht im Inland vertriebenen Erzeugnissen (z.B. nach Meldung eines anderen Mitgliedstaats) ist das BVL zuständig.",
    "refs": [
      { "label": "§40 I", "href": "{{ELI}}#art-z40_abs-z1" },
      { "label": "§40 V", "href": "{{ELI}}#art-z40_abs-z5" }
    ]
  },
  "pflicht": {
    "details": "Besteht ein durch Tatsachen hinreichend begründeter Verdacht, dass Grenzwerte, Höchstgehalte oder -mengen überschritten sind (Nr. 1), ein nicht zugelassener oder verbotener Stoff vorliegt (Nr. 2) oder ein sonstiger nicht unerheblicher oder wiederholter Verstoß (Gesundheit, Täuschung, Hygiene) mit Bußgeld ab 350 € oder Abgabe an die Staatsanwaltschaft (Nr. 3)? Bei Proben sind mindestens zwei Untersuchungen nötig; Verstöße gegen bauliche Anforderungen oder Aufzeichnungspflichten ohne Gefahr für Lebensmittel zählen nicht. Dann besteht die Pflicht zur unverzüglichen Information.",
    "refs": [
      { "label": "§40 Ia S.1", "href": "{{ELI}}#art-z40_abs-z1a" },
      { "label": "§40 Ia S.1-2", "href": "{{ELI}}#art-z40_abs-z1a" }
    ]
  },
  "ermittlung": {
    "details": "Läuft ein strafrechtliches Ermittlungsverfahren?",
    "refs": [{ "label": "§40 Ia S.4", "href": "{{ELI}}#art-z40_abs-z1a" }]
  },
  "benehmen": {
    "details": "Herausgabe nur im Benehmen mit der Staatsanwaltschaft und wenn der Untersuchungszweck nicht gefährdet wird.",
    "refs": [{ "label": "§40 Ia S.4", "href": "{{ELI}}#art-z40_abs-z1a" }]
  },
  "sollFall": {
    "details": "Liegt ein Fall nach Art. 10 VO (EG) Nr. 178/2002 oder ein Verdacht nach Abs. 1 S. 2 Nr. 1-2 (Gesundheitsrisiko) vor? Dann soll die Behörde informieren.",
    "refs": [{ "label": "§40 I S.1-2", "href": "{{ELI}}#art-z40_abs-z1" }]
  },
  "kannFall": {
    "details": "Liegt ein Fall nach Abs. 1 S. 2 Nr. 3-5 vor, z.B. ekelerregende Erzeugnisse, Täuschung oder Nachteile für Mitbewerber?",
    "refs": [{ "label": "§40 I S.2", "href": "{{ELI}}#art-z40_abs-z1" }]
  },
  "abwaegung": {
    "details": "Überwiegt das öffentliche Interesse die Belange der Betroffenen? Dann ist die Information zulässig.",
    "refs": [{ "label": "§40 I S.3", "href": "{{ELI}}#art-z40_abs-z1" }]
  },
  "keineInfo": {
    "details": "Keine Information der Öffentlichkeit nach § 40.",
    "refs": [{ "label": "§40 I", "href": "{{ELI}}#art-z40_abs-z1" }]
  },
  "subsidiaer": {
    "details": "Informiert der Unternehmer selbst wirksam und rechtzeitig?",
    "refs": [{ "label": "§40 II S.1", "href": "{{ELI}}#art-z40_abs-z2" }]
  },
  "hinweis": {
    "details": "Die Behörde kann auf die Information oder den Rückruf des Unternehmers hinweisen, ohne Anhörung.",
    "refs": [
      { "label": "§40 II S.2", "href": "{{ELI}}#art-z40_abs-z2" },
      { "label": "§40 III S.2", "href": "{{ELI}}#art-z40_abs-z3" }
    ]
  },
  "anhoerung": {
    "details": "Anhörung des Herstellers oder Inverkehrbringers, sofern der Zweck der Information nicht gefährdet wird.",
    "refs": [{ "label": "§40 III S.1", "href": "{{ELI}}#art-z40_abs-z3" }]
  },
  "information": {
    "details": "Information der Öffentlichkeit unter Nennung des Erzeugnisses und des Unternehmens, bei Hygieneverstößen auch des Unternehmers und des Betriebs. Ist die Information falsch, wird sie unverzüglich richtiggestellt, auf Antrag des Betroffenen oder bei erheblichen Gemeinwohlbelangen; nach Mangelbeseitigung wird darauf hingewiesen.",
    "refs": [
      { "label": "§40 I S.1", "href": "{{ELI}}#art-z40_abs-z1" },
      { "label": "§40 Ia S.1", "href": "{{ELI}}#art-z40_abs-z1a" },
      { "label": "§40 Ia S.3", "href": "{{ELI}}#art-z40_abs-z1a" },
      { "label": "§40 IV", "href": "{{ELI}}#art-z40_abs-z4" }
    ]
  },
  "loeschung": {
    "details": "Wurde die Information nach Abs. 1a veröffentlicht?",
    "refs": [{ "label": "§40 IVa", "href": "{{ELI}}#art-z40_abs-z4a" }]
  },
  "entfernen": {
    "details": "Entfernung samt Zusätzen nach Abs. 4 sechs Monate nach der Veröffentlichung.",
    "refs": [{ "label": "§40 IVa", "href": "{{ELI}}#art-z40_abs-z4a" }]
  },
  "keineFrist": {
    "details": "Die Löschfrist nach § 40 IVa gilt nicht.",
    "refs": [{ "label": "§40 IVa", "href": "{{ELI}}#art-z40_abs-z4a" }]
  }
}
---
flowchart TD
    start(["Erkenntnisse über<br/>ein Erzeugnis"])
    pflicht{"Verdacht eines<br/>Pflichtfalls?"}
    ermittlung{"Ermittlungsverfahren?"}
    benehmen["Benehmen mit der<br/>Staatsanwaltschaft"]
    sollFall{"Gesundheitsrisiko?"}
    kannFall{"Sonstiger Ermessensfall?"}
    abwaegung{"Öffentliches Interesse<br/>überwiegt?"}
    keineInfo(["Keine Information"])
    subsidiaer{"Unternehmer informiert<br/>selbst?"}
    hinweis(["Hinweis auf<br/>Unternehmerinformation"])
    anhoerung["Anhörung des<br/>Unternehmens"]
    information["Information der<br/>Öffentlichkeit"]
    loeschung{"Pflichtinformation<br/>veröffentlicht?"}
    entfernen(["Entfernung nach<br/>6 Monaten"])
    keineFrist(["Keine Löschfrist"])

    start --> pflicht
    pflicht -->|"Ja: Pflicht"| ermittlung
    pflicht -->|Nein| sollFall
    ermittlung -->|Ja| benehmen
    ermittlung -->|Nein| anhoerung
    benehmen --> anhoerung
    sollFall -->|"Ja: soll informieren"| subsidiaer
    sollFall -->|Nein| kannFall
    kannFall -->|Ja| abwaegung
    kannFall -->|Nein| keineInfo
    abwaegung -->|"Ja: zulässig"| subsidiaer
    abwaegung -->|Nein| keineInfo
    subsidiaer -->|Ja| hinweis
    subsidiaer -->|Nein| anhoerung
    anhoerung --> information
    information --> loeschung
    loeschung -->|Ja| entfernen
    loeschung -->|Nein| keineFrist

    style keineInfo fill:#f8d7da,stroke:#c0392b
    style hinweis fill:#fff3cd,stroke:#c9a227
    style entfernen fill:#d4edda,stroke:#2d8a4a
    style keineFrist fill:#fff3cd,stroke:#c9a227
`;export{e as default};