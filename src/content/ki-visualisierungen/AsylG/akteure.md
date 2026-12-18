---
name: "Akteure im Asylverfahren"
visType: actors
summary: "Die Akteure im Asylverfahren nach dem AsylG mit dem Bundesamt für Migration und Flüchtlinge im Zentrum: wo der Asylantrag gestellt wird, wer weiterleitet, registriert, unterbringt, entscheidet und die Entscheidung umsetzt, und wie Bund, Länder, Gerichte und der Ausländer dabei zusammenwirken."
laws: ["AsylG"]
order: 5
nodes:
  "BAMF":
    details:
      - text: "Asylbehörde: nimmt Asylanträge entgegen, prüft und entscheidet"
        refs:
          - { label: "§5 I", at: "#art-z5_abs-z1" }
      - text: "Außenstellen bei den Aufnahmeeinrichtungen"
        refs:
          - { label: "§5 III", at: "#art-z5_abs-z3" }
      - text: "entscheidet über Abschiebungsverbote"
        refs:
          - { label: "§23", at: "#art-z23" }
      - text: "gewährt unentgeltliche Rechtsauskunft"
        refs:
          - { label: "§12b I", at: "#art-z12b_abs-z1" }
  "BMI":
    details:
      - text: "bestellt den Präsidenten des Bundesamtes"
        refs:
          - { label: "§5 II", at: "#art-z5_abs-z2" }
      - text: "kann das Absehen von der Einreiseverweigerung anordnen"
        refs:
          - { label: "§18 IV", at: "#art-z18_abs-z4" }
      - text: "bestimmt die zentrale Verteilungsstelle"
        refs:
          - { label: "§46 II", at: "#art-z46_abs-z2" }
  "BKA":
    details:
      - text: "Amtshilfe für das Bundesamt bei der Identitätsfeststellung"
        refs:
          - { label: "§16 III", at: "#art-z16_abs-z3" }
      - text: "speichert die erkennungsdienstlichen Daten getrennt"
        refs:
          - { label: "§16 IV", at: "#art-z16_abs-z4" }
  "GB":
    details:
      - text: "nimmt Asylanträge an der Grenze entgegen"
        refs:
          - { label: "§13 II", at: "#art-z13_abs-z2" }
      - text: "leitet an die Aufnahmeeinrichtung weiter"
        refs:
          - { label: "§18 I", at: "#art-z18_abs-z1" }
      - text: "verweigert die Einreise in den Fällen des § 18 II"
        refs:
          - { label: "§18 II", at: "#art-z18_abs-z2" }
      - text: "erkennungsdienstliche Behandlung"
        refs:
          - { label: "§18 V", at: "#art-z18_abs-z5" }
  "Pol":
    details:
      - text: "nehmen Asylanträge nach unerlaubter Einreise entgegen und leiten an die Aufnahmeeinrichtung weiter"
        refs:
          - { label: "§19 I", at: "#art-z19_abs-z1" }
      - text: "erkennungsdienstliche Behandlung"
        refs:
          - { label: "§19 II", at: "#art-z19_abs-z2" }
  "Land":
    details:
      - text: "schaffen und unterhalten Aufnahmeeinrichtungen"
        refs:
          - { label: "§44 I", at: "#art-z44_abs-z1" }
      - text: "Aufnahmequote"
        refs:
          - { label: "§45 I", at: "#art-z45_abs-z1" }
      - text: "Abstimmung mit dem Bundesamt zu dessen Außenstellen"
        refs:
          - { label: "§5 III, IV", at: "#art-z5_abs-z3" }
      - text: "Landesregierungen bilden besondere Spruchkörper"
        refs:
          - { label: "§83 II", at: "#art-z83_abs-z2" }
  "AE":
    details:
      - text: "registriert den Asylantrag"
        refs:
          - { label: "§13a", at: "#art-z13a" }
      - text: "nimmt auf oder leitet weiter"
        refs:
          - { label: "§22 I", at: "#art-z22_abs-z1" }
      - text: "Identitätssicherung"
        refs:
          - { label: "§16 II", at: "#art-z16_abs-z2" }
      - text: "Mitteilung und Unterlagen an das Bundesamt (auch nach § 21 III)"
        refs:
          - { label: "§20 II", at: "#art-z20_abs-z2" }
  "ABH":
    details:
      - text: "nimmt Asylanträge entgegen und leitet an die Aufnahmeeinrichtung weiter"
        refs:
          - { label: "§19 I", at: "#art-z19_abs-z1" }
      - text: "an die Entscheidung über § 60 V, VII AufenthG gebunden"
        refs:
          - { label: "§42", at: "#art-z42" }
      - text: "nach Abschluss zuständig für die Aufenthaltsbeendigung"
        refs:
          - { label: "§39", at: "#art-z39" }
      - text: "wird vom Bundesamt unterrichtet (auch nach § 40)"
        refs:
          - { label: "§31 IV", at: "#art-z31_abs-z4" }
      - text: "teilt dem Bundesamt Anschrift und Ausschreibung mit"
        refs:
          - { label: "§54", at: "#art-z54" }
  "VG":
    details:
      - text: "entscheidet über Klagen gegen Entscheidungen nach dem AsylG"
        refs:
          - { label: "§74 I", at: "#art-z74_abs-z1" }
      - text: "Streitigkeiten in besonderen Spruchkörpern"
        refs:
          - { label: "§83 I", at: "#art-z83_abs-z1" }
      - text: "teilt der Ausländerbehörde das Ergebnis mit"
        refs:
          - { label: "§83a", at: "#art-z83a" }
  "Ausl":
    details:
      - text: "allgemeine Mitwirkungspflichten"
        refs:
          - { label: "§15 I", at: "#art-z15_abs-z1" }
      - text: "reicht den Antrag persönlich bei der Außenstelle ein"
        refs:
          - { label: "§14 I", at: "#art-z14_abs-z1" }
      - text: "muss der Weiterleitung folgen"
        refs:
          - { label: "§20 I", at: "#art-z20_abs-z1" }
      - text: "meldet sich bei der Aufnahmeeinrichtung"
        refs:
          - { label: "§22 I", at: "#art-z22_abs-z1" }
      - text: "wird vom Bundesamt angehört und erhält die Entscheidung (auch § 31 I)"
        refs:
          - { label: "§25", at: "#art-z25" }
  "Traeger":
    details:
      - text: "behördenunabhängige Beratung, vom Bund gefördert"
        refs:
          - { label: "§12a I", at: "#art-z12a_abs-z1" }
      - text: "übermittelt dem Bundesamt Daten zu besonderen Bedürfnissen"
        refs:
          - { label: "§12a III", at: "#art-z12a_abs-z3" }
---

```mermaid
flowchart TD
    BAMF["<b>Bundesamt für Migration<br/>und Flüchtlinge</b><br/>Asylbehörde"]

    subgraph Bund["Bund"]
        BMI["<b>Bundesministerium<br/>des Innern</b>"]
        BKA["<b>Bundeskriminalamt</b><br/>Identitätsfeststellung"]
    end

    subgraph Polizei["Grenzbehörde und Polizei"]
        GB["<b>Grenzbehörde</b>"]
        Pol["<b>Bundespolizei und<br/>Polizei eines Landes</b>"]
    end

    subgraph Laender["Länder"]
        Land["<b>Länder</b>"]
        AE["<b>Aufnahmeeinrichtung</b><br/>Registrierung und Aufnahme"]
        ABH["<b>Ausländerbehörde</b><br/>Aufenthaltsbeendigung"]
        VG["<b>Verwaltungsgericht</b>"]
    end

    subgraph Beteiligte["Antragsteller und Beratung"]
        Ausl["<b>Ausländer, der einen<br/>Asylantrag stellt</b>"]
        Traeger["<b>Träger der<br/>Asylverfahrensberatung</b>"]
    end

    BMI -->|"bestellt Präsidenten"| BAMF
    BAMF <-->|"Abstimmung"| Land
    Land -->|"schaffen, unterhalten"| AE
    GB -->|"Weiterleitung"| AE
    Pol & ABH -->|"Weiterleitung"| AE
    Ausl -->|"meldet sich"| AE
    AE -->|"Mitteilung, Unterlagen"| BAMF
    BKA -->|"Amtshilfe"| BAMF
    BAMF -->|"Anhörung, Entscheidung"| Ausl
    Traeger -->|"Daten"| BAMF
    BAMF -->|"Unterrichtung"| ABH
    ABH -->|"Anschrift, Ausschreibung"| BAMF
    Ausl -->|"Klage"| VG
    VG -->|"Mitteilung des Ergebnisses"| ABH

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class BAMF zentral
    class BKA,GB,Pol,AE,ABH,VG behoerde
    class Ausl,Traeger privat
    class BMI,Land parlament
```
