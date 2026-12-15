var e=`---
summary: "Die Behörden und Stellen, die das PflBG bei Berufszulassung, Anerkennung ausländischer Abschlüsse und grenzüberschreitender Berufsausübung einbindet, ihre Zuständigkeiten und wie sie sich gegenseitig unterrichten."
nodes: {
  "ZB": {
    "details": [
      { "text": "entscheiden über die Erlaubnis", "refs": [{ "label": "§52 I", "href": "{{ELI}}#art-z52_abs-z1" }] },
      { "text": "entscheiden über die partielle Berufsausübung", "refs": [{ "label": "§52 Ia", "href": "{{ELI}}#art-z52_abs-z1a" }] },
      { "text": "nehmen Meldungen von Dienstleistenden entgegen", "refs": [{ "label": "§52 III", "href": "{{ELI}}#art-z52_abs-z3" }] },
      { "text": "versenden Warnmitteilungen über IMI", "refs": [{ "label": "§51 II", "href": "{{ELI}}#art-z51_abs-z2" }] }
    ]
  },
  "Laender": {
    "details": [
      { "text": "bestimmen die zuständigen Behörden", "refs": [{ "label": "§49", "href": "{{ELI}}#art-z49" }] },
      { "text": "können die Anerkennung auf ein anderes Land oder eine gemeinsame Einrichtung übertragen", "refs": [{ "label": "§40 V", "href": "{{ELI}}#art-z40_abs-z5" }] },
      { "text": "teilen den Bundesministerien die zuständigen Stellen mit", "refs": [{ "label": "§50 III", "href": "{{ELI}}#art-z50_abs-z3" }] }
    ]
  },
  "BM": {
    "details": [
      { "text": "benennen gemeinsam die zuständigen Stellen nach RL 2005/36/EG gegenüber der Kommission und unterrichten die anderen Staaten darüber", "refs": [{ "label": "§50 III", "href": "{{ELI}}#art-z50_abs-z3" }] },
      { "text": "erhalten Statistiken der Behörden und leiten sie an die Kommission weiter", "refs": [{ "label": "§50 IV", "href": "{{ELI}}#art-z50_abs-z4" }] }
    ]
  },
  "KOM": {
    "details": [
      { "text": "erhält die Benennung der zuständigen Stellen", "refs": [{ "label": "§50 III", "href": "{{ELI}}#art-z50_abs-z3" }] },
      { "text": "erhält Statistiken für den Bericht nach Art. 60 RL 2005/36/EG", "refs": [{ "label": "§50 IV", "href": "{{ELI}}#art-z50_abs-z4" }] }
    ]
  },
  "MS": {
    "details": [
      { "text": "bescheinigen Nachweise und Berufserfahrung", "refs": [{ "label": "§42 I", "href": "{{ELI}}#art-z42_abs-z1" }] },
      { "text": "erteilen Auskünfte zur Niederlassung", "refs": [{ "label": "§48 II", "href": "{{ELI}}#art-z48_abs-z2" }] },
      { "text": "erhalten Warnmitteilungen", "refs": [{ "label": "§51 I", "href": "{{ELI}}#art-z51_abs-z1" }] },
      { "text": "gegenseitige Unterrichtung und Auskünfte mit den zuständigen Behörden der Länder", "refs": [{ "label": "§50 I, II", "href": "{{ELI}}#art-z50_abs-z1" }, { "label": "§48 I", "href": "{{ELI}}#art-z48_abs-z1" }, { "label": "§51 II", "href": "{{ELI}}#art-z51_abs-z2" }] }
    ]
  },
  "PP": {
    "details": [
      { "text": "beantragen die Erlaubnis", "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }] },
      { "text": "melden Dienstleistungen in Deutschland", "refs": [{ "label": "§46 I", "href": "{{ELI}}#art-z46_abs-z1" }] },
      { "text": "erhalten auf Antrag eine Bescheinigung für Dienstleistungen im Ausland", "refs": [{ "label": "§47", "href": "{{ELI}}#art-z47" }] },
      { "text": "die zuständigen Behörden erteilen die Erlaubnis, nehmen sie zurück oder widerrufen sie", "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }, { "label": "§52 I", "href": "{{ELI}}#art-z52_abs-z1" }] }
    ]
  }
}
---
flowchart TD
    ZB["<b>Zuständige Behörden<br/>der Länder</b><br/>Berufszulassung"]

    subgraph DE["Länder und Bund"]
        Laender["<b>Länder</b><br/>bestimmen die Behörden"]
        BM["<b>Bundesministerium für Familie,<br/>Senioren, Frauen und Jugend<br/>und Bundesministerium<br/>für Gesundheit</b><br/>Benennung, Statistik"]
    end

    subgraph EU["EU-Ebene und andere Staaten"]
        KOM["<b>Europäische Kommission</b>"]
        MS["<b>Zuständige Behörden der<br/>anderen EU-/EWR-Staaten<br/>und der Schweiz</b><br/>Nachweise und Auskünfte"]
    end

    subgraph Personen["Pflegefachpersonen"]
        PP["<b>Antragstellende und<br/>dienstleistungserbringende<br/>Personen</b>"]
    end

    Laender -->|bestimmen| ZB
    Laender -->|"teilen Stellen mit"| BM
    BM -->|"Benennung, Statistiken"| KOM
    BM -->|unterrichten| MS
    ZB <-->|"Unterrichtung, Auskünfte"| MS
    ZB -->|"Erlaubnis"| PP

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class ZB zentral
    class MS,KOM behoerde
    class PP privat
    class Laender,BM parlament
`;export{e as default};