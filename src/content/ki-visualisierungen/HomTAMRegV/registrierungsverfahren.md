---
name: "Registrierungsverfahren"
visType: swimlane
summary: "Das Registrierungsverfahren für ein homöopathisches Tierarzneimittel zwischen Antragsteller und zuständiger Bundesoberbehörde: elektronische Antragstellung, Vollständigkeitsprüfung mit Mängelbenachrichtigung und Fristhemmung sowie Erteilung oder Ablehnung."
laws: ["HomTAMRegV"]
order: 0
articles:
  - "§1"
patterns: [application]
nodes:
  "start":
    details: "Antrag elektronisch in den vorgegebenen Formaten und Strukturen, mit den Unterlagen nach Art. 87 I VO (EU) 2019/6. Unterlagen auch auf Englisch, Kennzeichnung und Packungsbeilage auf Deutsch. Änderungen sind unverzüglich anzuzeigen."
    refs:
      - { label: "§1 I", at: "#art-z1_abs-z1" }
      - { label: "§1 II", at: "#art-z1_abs-z2" }
      - { label: "§1 III", at: "#art-z1_abs-z3" }
  "nachreichung":
    details: "Legt zusätzliche Informationen vor oder die gesetzte Frist läuft ab; damit endet die Hemmung."
    refs:
      - { label: "§1 IV S.3", at: "#art-z1_abs-z4" }
  "pruefung":
    details: "Sind die Unterlagen vollständig und ausreichend?"
    refs:
      - { label: "§1 IV S.1", at: "#art-z1_abs-z4" }
  "mangel":
    details: "Benachrichtigt unter Angabe von Gründen und gibt Gelegenheit, die Mängel in angemessener Frist auszuräumen. Die Frist nach Art. 87 IV VO (EU) 2019/6 ist ab Zugang gehemmt."
    refs:
      - { label: "§1 IV S.1-2", at: "#art-z1_abs-z4" }
      - { label: "§1 IV S.3", at: "#art-z1_abs-z4" }
  "versagung":
    details: "Liegt ein Versagungsgrund nach § 1 V vor, u. a. unvollständige Unterlagen, unzureichende Prüfung oder Qualität, Verdacht schädlicher Wirkungen oder eine bereits erteilte Zulassung?"
    refs:
      - { label: "§1 V", at: "#art-z1_abs-z5" }
  "ablehnung":
    refs:
      - { label: "§1 V", at: "#art-z1_abs-z5" }
  "erteilung":
    details: "Gegebenenfalls mit Auflagen, z. B. Warn- oder Lagerungshinweisen."
    refs:
      - { label: "§2 II", at: "#art-z2_abs-z2" }
---

```mermaid
swimlane-beta TD
    subgraph AS["Antragstellerin / Antragsteller"]
        start(["Elektronischer Antrag"])
        nachreichung["Nachreichung"]
    end

    subgraph BOB["Zuständige Bundesoberbehörde"]
        pruefung{"Unterlagen vollständig?"}
        mangel["Mängelbenachrichtigung"]
        versagung{"Versagungsgrund?"}
        ablehnung(["Antrag wird abgelehnt"])
        erteilung(["Registrierung wird erteilt"])
    end

    start --> pruefung
    pruefung -->|Nein| mangel
    mangel --> nachreichung
    nachreichung --> versagung
    pruefung -->|Ja| versagung
    versagung -->|Ja| ablehnung
    versagung -->|Nein| erteilung

    style ablehnung fill:#f8d7da,stroke:#c0392b
    style erteilung fill:#d4edda,stroke:#2d8a4a
    style mangel fill:#fff3cd,stroke:#c9a227
```
