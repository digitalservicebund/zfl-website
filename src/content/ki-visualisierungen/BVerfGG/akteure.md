---
name: "Akteure: Organisation und Richterwahl"
visType: actors
summary: "Die Gliederung des Bundesverfassungsgerichts in Plenum, Senate und Kammern sowie die an der Richterwahl beteiligten Organe: Bundestag mit Wahlausschuss, Bundesrat, Bundesministerium der Justiz und Bundespräsident."
laws: ["BVerfGG"]
order: 5
nodes:
  "Plenum":
    details:
      - text: "beschließt die Geschäftsordnung"
        refs:
          - { label: "§1 III", at: "#art-z1_abs-z3" }
      - text: "schlägt Richter vor, wenn die Wahl nicht zustande kommt"
        refs:
          - { label: "§7a II", at: "#art-z7a_abs-z2" }
      - text: "kann die Senatszuständigkeit bei Überlastung neu regeln"
        refs:
          - { label: "§14 IV", at: "#art-z14_abs-z4" }
      - text: "entscheidet über Abweichungen zwischen den Senaten"
        refs:
          - { label: "§16 I", at: "#art-z16_abs-z1" }
  "Praesidium":
    details:
      - text: "führen den Vorsitz in ihrem Senat"
        refs:
          - { label: "§15 I", at: "#art-z15_abs-z1" }
      - text: "von Bundestag und Bundesrat im Wechsel gewählt; der Vizepräsident aus dem anderen Senat"
        refs:
          - { label: "§9 I", at: "#art-z9_abs-z1" }
  "Senate":
    details:
      - text: "je acht Richter"
        refs:
          - { label: "§2 II", at: "#art-z2_abs-z2" }
      - text: "je drei aus den obersten Gerichtshöfen des Bundes"
        refs:
          - { label: "§2 III", at: "#art-z2_abs-z3" }
      - text: "Zuständigkeitsverteilung nach § 14 I, II"
        refs:
          - { label: "§14 I", at: "#art-z14_abs-z1" }
      - text: "beschlussfähig mit mindestens sechs Richtern"
        refs:
          - { label: "§15 II", at: "#art-z15_abs-z2" }
      - text: "berufen die Kammern"
        refs:
          - { label: "§15a I", at: "#art-z15a_abs-z1" }
  "Kammern":
    details:
      - text: "je drei Richter, für ein Geschäftsjahr berufen"
        refs:
          - { label: "§15a I", at: "#art-z15a_abs-z1" }
      - text: "können die Unzulässigkeit von Vorlagen feststellen"
        refs:
          - { label: "§81a", at: "#art-z81a" }
      - text: "können die Annahme von Verfassungsbeschwerden ablehnen"
        refs:
          - { label: "§93b", at: "#art-z93b" }
  "BT":
    details:
      - text: "wählt die Hälfte der Richter jedes Senats"
        refs:
          - { label: "§5 I", at: "#art-z5_abs-z1" }
      - text: "Wahl mit zwei Dritteln der abgegebenen Stimmen, mindestens der Mehrheit der Mitglieder, auf Vorschlag des Wahlausschusses"
        refs:
          - { label: "§6 I", at: "#art-z6_abs-z1" }
      - text: "wählt den Wahlausschuss"
        refs:
          - { label: "§6 II", at: "#art-z6_abs-z2" }
  "WA":
    details:
      - text: "zwölf Mitglieder des Bundestages"
        refs:
          - { label: "§6 II", at: "#art-z6_abs-z2" }
      - text: "zur Verschwiegenheit verpflichtet"
        refs:
          - { label: "§6 IV", at: "#art-z6_abs-z4" }
      - text: "Wahlvorschlag mit mindestens acht Stimmen"
        refs:
          - { label: "§6 V", at: "#art-z6_abs-z5" }
      - text: "das älteste Mitglied fordert das Plenum zu Vorschlägen auf"
        refs:
          - { label: "§7a I", at: "#art-z7a_abs-z1" }
  "BR":
    details:
      - text: "wählt die Hälfte der Richter jedes Senats"
        refs:
          - { label: "§5 I", at: "#art-z5_abs-z1" }
      - text: "Wahl mit zwei Dritteln seiner Stimmen"
        refs:
          - { label: "§7", at: "#art-z7" }
      - text: "sein Präsident fordert das Plenum zu Vorschlägen auf"
        refs:
          - { label: "§7a III", at: "#art-z7a_abs-z3" }
  "BMJ":
    details:
      - text: "Liste aller Bundesrichter, die die Voraussetzungen des § 3 I, II erfüllen"
        refs:
          - { label: "§8 I", at: "#art-z8_abs-z1" }
      - text: "Liste der vorgeschlagenen Personen"
        refs:
          - { label: "§8 II", at: "#art-z8_abs-z2" }
      - text: "leitet die Listen Bundestag und Bundesrat zu"
        refs:
          - { label: "§8 III", at: "#art-z8_abs-z3" }
  "Vorschlag":
    details:
      - text: "schlagen Personen für das Richteramt vor"
        refs:
          - { label: "§8 II", at: "#art-z8_abs-z2" }
  "BPraes":
    details:
      - text: "ernennt die Gewählten"
        refs:
          - { label: "§10", at: "#art-z10" }
      - text: "nimmt den Eid ab"
        refs:
          - { label: "§11 I", at: "#art-z11_abs-z1" }
      - text: "spricht die beantragte Entlassung aus"
        refs:
          - { label: "§12", at: "#art-z12" }
---

```mermaid
flowchart TD
    subgraph Gericht["Bundesverfassungsgericht"]
        Plenum["<b>Plenum</b><br/>Geschäftsordnung, Divergenzen"]
        Praesidium["<b>Präsident und Vizepräsident</b><br/>Vorsitz in den Senaten"]
        Senate["<b>Erster und Zweiter Senat</b><br/>je acht Richter"]
        Kammern["<b>Kammern</b><br/>je drei Richter"]
    end

    subgraph Wahlorgane["Wahlorgane"]
        BT["<b>Bundestag</b><br/>wählt die Hälfte der Richter"]
        WA["<b>Wahlausschuss</b><br/>Wahlvorschläge"]
        BR["<b>Bundesrat</b><br/>wählt die Hälfte der Richter"]
    end

    subgraph Weitere["Weitere Beteiligte"]
        BMJ["<b>Bundesministerium der Justiz<br/>und für Verbraucherschutz</b><br/>Vorschlagslisten"]
        Vorschlag["<b>Fraktionen des Bundestages,<br/>Bundesregierung, Landesregierungen</b><br/>Vorschlagsrecht"]
        BPraes["<b>Bundespräsident</b><br/>Ernennung"]
    end

    BT -->|wählt| WA
    WA -->|Wahlvorschlag| BT
    BT & BR -->|"wählen je zur Hälfte"| Senate
    BT & BR -->|"wählen im Wechsel"| Praesidium
    Vorschlag -->|Vorschläge| BMJ
    BMJ -->|"leitet Listen zu"| BT & BR
    WA -->|"fordert zu Vorschlägen auf"| Plenum
    BR -->|"fordert zu Vorschlägen auf"| Plenum
    BPraes -->|ernennt| Senate
    Senate -->|berufen| Kammern
    Plenum -->|"entscheidet bei Abweichung"| Senate

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class Plenum,Praesidium,Senate,Kammern behoerde
    class BT,BR,BMJ,Vorschlag,BPraes parlament
    class WA gremium
```
