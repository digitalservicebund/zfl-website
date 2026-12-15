var e=`---
summary: "Die Registrierung einer kritischen Anlage beim Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK) nach §8 KRITIS-Dachgesetz: Registrierung durch den Betreiber oder ersatzweise durch das BBK, Weitergabe der Daten an BSI und zuständige Behörde und die daran anknüpfenden Fristen."
nodes: {
  "start": {
    "details": "Zum Beispiel ein Krankenhaus. Nach einer Feststellung im Einzelfall fordert das BBK zur Registrierung auf.",
    "refs": [{ "label": "§5 V S.2", "href": "{{ELI}}#art-z5_abs-z5" }]
  },
  "registrierung": {
    "details": "Spätestens 3 Monate danach über die gemeinsame Möglichkeit von BSI und BBK, u. a. mit Name, Kontaktdaten, Sektor, kritischer Dienstleistung, Versorgungsgrad, EU-Mitgliedstaaten, Kontaktstelle und kritischen Komponenten.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "pflichten": {
    "details": "Änderungen sind zu melden (Versorgungsgrad jährlich, sonst binnen 2 Wochen). Die Pflichten nach § 12 gelten nach 9 Monaten, nach §§ 13, 18 und 20 nach 10 Monaten.",
    "refs": [
      { "label": "§8 VI", "href": "{{ELI}}#art-z8_abs-z6" },
      { "label": "§8 VII", "href": "{{ELI}}#art-z8_abs-z7" }
    ]
  },
  "frist": {
    "details": "Ist die Registrierung fristgerecht erfolgt? Ein Verstoß ist eine Ordnungswidrigkeit.",
    "refs": [
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§24 I Nr. 1", "href": "{{ELI}}#art-z24_abs-z1" }
    ]
  },
  "auskunft": {
    "details": "Bei Tatsachen, die eine Verletzung der Registrierungspflicht annehmen lassen, auch auf Vorschlag von BSI oder zuständiger Behörde.",
    "refs": [
      { "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" },
      { "label": "§8 IV", "href": "{{ELI}}#art-z8_abs-z4" }
    ]
  },
  "selbst": {
    "details": "Nach Anhörung des Betreibers registriert das BBK die Anlage selbst.",
    "refs": [{ "label": "§8 III S.1", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "abschluss": {
    "details": "Mitteilung über den Abschluss der Registrierung und die zuständige Behörde an den Betreiber; soll binnen 4 Wochen erfolgen.",
    "refs": [{ "label": "§8 V S.1, 2", "href": "{{ELI}}#art-z8_abs-z5" }]
  },
  "weitergabe": {
    "details": "Registrierungsdaten unverzüglich an BSI und zuständige Behörde; Angaben zu kritischen Komponenten nur an das BSI.",
    "refs": [{ "label": "§8 V S.3, 4", "href": "{{ELI}}#art-z8_abs-z5" }]
  },
  "bsiEinvernehmen": {
    "details": "Einvernehmen zur Registrierung durch das BBK.",
    "refs": [{ "label": "§8 III S.2", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "zbEinvernehmen": {
    "details": "Einvernehmen (Bundesbehörde) bzw. Benehmen (Landesbehörde) zur Registrierung durch das BBK.",
    "refs": [{ "label": "§8 III S.2", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "zbDaten": {
    "details": "Im Gesundheitswesen ist zuständige Behörde die vom Land bestimmte Behörde.",
    "refs": [{ "label": "§3 VI", "href": "{{ELI}}#art-z3_abs-z6" }]
  }
}
---
swimlane-beta TD
    subgraph BT["Betreiber kritischer Anlagen"]
        start(["Anlage gilt als<br/>kritische Anlage"])
        registrierung["Registrierung"]
        pflichten(["Registriert: Folgepflichten"])
    end

    subgraph BBK["BBK"]
        frist{"Fristgerecht registriert?"}
        auskunft["Unterlagen und Auskünfte<br/>verlangen"]
        selbst["Registrierung durch das BBK"]
        abschluss["Mitteilung über Abschluss"]
        weitergabe["Weitergabe der Daten"]
    end

    subgraph BSI["BSI"]
        bsiEinvernehmen["Einvernehmen"]
        bsiDaten(["Daten liegen vor"])
    end

    subgraph ZB["Zuständige Behörde"]
        zbEinvernehmen["Einvernehmen bzw. Benehmen"]
        zbDaten(["Daten liegen vor"])
    end

    start --> registrierung
    registrierung --> frist
    frist -->|Ja| abschluss
    frist -->|Nein| auskunft
    auskunft --> selbst
    selbst --> bsiEinvernehmen
    selbst --> zbEinvernehmen
    bsiEinvernehmen --> abschluss
    zbEinvernehmen --> abschluss
    abschluss --> pflichten
    abschluss --> weitergabe
    weitergabe --> bsiDaten
    weitergabe --> zbDaten

    style pflichten fill:#d4edda,stroke:#2d8a4a
    style bsiDaten fill:#d4edda,stroke:#2d8a4a
    style zbDaten fill:#d4edda,stroke:#2d8a4a
`;export{e as default};