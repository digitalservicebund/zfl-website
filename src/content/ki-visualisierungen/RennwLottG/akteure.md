---
name: "Akteure und Zuständigkeiten"
visType: actors
summary: "Die Akteure des Rennwett- und Lotteriegesetzes: die Landesbehörden für Erlaubnis, Zuweisung und Glücksspielaufsicht, das zuständige Finanzamt sowie Totalisatorbetreiber, Buchmacher, Veranstalter und weitere Beteiligte, mit ihren Pflichten und dem Informationsaustausch zwischen Finanz- und Landesbehörden."
laws: ["RennwLottG"]
order: 6
nodes:
  "FA":
    details:
      - text: "nimmt die Steueranmeldungen entgegen"
        refs:
          - { label: "§13 III", at: "#art-z13_abs-z3" }
      - text: "örtliche Zuständigkeit nach dem Sitz des Steuerschuldners"
        refs:
          - { label: "§15", at: "#art-z15" }
      - text: "unangekündigte Nachschau bei den Steuerschuldnern, gegebenenfalls Außenprüfung"
        refs:
          - { label: "§58", at: "#art-z58" }
  "LB":
    details:
      - text: "erteilt die Erlaubnis für Totalisatoren"
        refs:
          - { label: "§1 I", at: "#art-z1_abs-z1" }
      - text: "erteilt die Erlaubnis für Buchmacher"
        refs:
          - { label: "§2 I", at: "#art-z2_abs-z1" }
      - text: "setzt die Anteile der Rennvereine an der Zuweisung fest"
        refs:
          - { label: "§7 I S.3", at: "#art-z7_abs-z1" }
      - text: "Informationsaustausch mit dem Finanzamt"
        refs:
          - { label: "§61", at: "#art-z61" }
  "GSA":
    details:
      - text: "teilt dem Finanzamt steuerlich relevante Kenntnisse mit"
        refs:
          - { label: "§62", at: "#art-z62" }
  "RV":
    details:
      - text: "schuldet die Totalisatorsteuer"
        refs:
          - { label: "§11 I", at: "#art-z11_abs-z1" }
      - text: "gibt die Steueranmeldung beim Finanzamt ab"
        refs:
          - { label: "§13 III", at: "#art-z13_abs-z3" }
      - text: "erhält eine Zuweisung aus dem Steueraufkommen, höchstens in Höhe der Nettokosten"
        refs:
          - { label: "§7 I", at: "#art-z7_abs-z1" }
      - text: "verwendet sie für Leistungsprüfungen für Pferde"
        refs:
          - { label: "§7 I S.2", at: "#art-z7_abs-z1" }
  "BM":
    details:
      - text: "Erlaubnis für Örtlichkeit und Personen"
        refs:
          - { label: "§2 II", at: "#art-z2_abs-z2" }
      - text: "schuldet die Buchmachersteuer"
        refs:
          - { label: "§11 II", at: "#art-z11_abs-z2" }
      - text: "gibt die Steueranmeldung beim Finanzamt ab"
        refs:
          - { label: "§13 III", at: "#art-z13_abs-z3" }
      - text: "teilt die Steuerbeträge für inländische Rennen monatlich mit"
        refs:
          - { label: "§7 III S.2", at: "#art-z7_abs-z3" }
  "VA":
    details:
      - text: "schuldet die jeweilige Steuer"
        refs:
          - { label: "§19", at: "#art-z19" }
          - { label: "§30", at: "#art-z30" }
          - { label: "§39", at: "#art-z39" }
          - { label: "§49", at: "#art-z49" }
      - text: "gibt die Steueranmeldung beim Finanzamt ab"
        refs:
          - { label: "§21 II", at: "#art-z21_abs-z2" }
          - { label: "§32 II", at: "#art-z32_abs-z2" }
          - { label: "§41 II", at: "#art-z41_abs-z2" }
          - { label: "§51 II", at: "#art-z51_abs-z2" }
      - text: "führt Aufzeichnungen"
        refs:
          - { label: "§23", at: "#art-z23" }
          - { label: "§33", at: "#art-z33" }
          - { label: "§43", at: "#art-z43" }
          - { label: "§53", at: "#art-z53" }
      - text: "benennt einen steuerlichen Beauftragten und übermittelt ihm die Aufzeichnungen"
        refs:
          - { label: "§22 I", at: "#art-z22_abs-z1" }
          - { label: "§23 I", at: "#art-z23_abs-z1" }
  "StB":
    details:
      - text: "erfüllt die Anmeldepflichten als eigene und gibt die Steueranmeldung beim Finanzamt ab"
        refs:
          - { label: "§22 III", at: "#art-z22_abs-z3" }
      - text: "schuldet die Steuer als Gesamtschuldner"
        refs:
          - { label: "§22 IV", at: "#art-z22_abs-z4" }
  "DR":
    details:
      - text: "informieren den Steuerschuldner unverzüglich"
        refs:
          - { label: "§56", at: "#art-z56" }
      - text: "ohne inländische Erlaubnis Gesamtschuldner der Lotteriesteuer"
        refs:
          - { label: "§30 II", at: "#art-z30_abs-z2" }
---

```mermaid
flowchart TD
    FA["<b>Zuständiges Finanzamt</b><br/>Steueranmeldung und Nachschau"]

    subgraph Laender["Landesbehörden"]
        LB["<b>Nach Landesrecht<br/>zuständige Behörde</b><br/>Erlaubnis und Zuweisung"]
        GSA["<b>Glücksspielaufsichtsbehörde</b>"]
    end

    subgraph Steuerschuldner["Steuerschuldner"]
        RV["<b>Rennverein</b><br/>betreibt den Totalisator"]
        BM["<b>Buchmacher</b>"]
        VA["<b>Veranstalter von Sportwetten,<br/>Lotterien, virtuellem Automaten-<br/>spiel und Online-Poker</b>"]
    end

    subgraph Weitere["Weitere Beteiligte"]
        StB["<b>Steuerlicher Beauftragter</b>"]
        DR["<b>Beteiligte Dritte</b>"]
    end

    Steuerschuldner -->|"Steueranmeldung"| FA
    FA -->|"Nachschau"| Steuerschuldner
    LB -->|"Erlaubnis, Zuweisung"| RV
    LB -->|"Erlaubnis"| BM
    LB & GSA <-->|"Informationsaustausch"| FA
    VA -->|"benennt"| StB
    StB -->|"Steueranmeldung"| FA
    DR -->|"Information"| Steuerschuldner

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class FA zentral
    class LB,GSA behoerde
    class RV,BM,VA,StB,DR privat
```
