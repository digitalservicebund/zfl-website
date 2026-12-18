---
name: "Entlassung aus dem Soldatenverhältnis"
visType: flowchart
summary: "Die Entlassung von Berufssoldaten und Soldaten auf Zeit nach dem Soldatengesetz: Entlassung kraft Gesetzes, auf eigenen Antrag mit Mindestdienstzeit und Härtefallregel oder von Amts wegen, jeweils mit Zuständigkeit, Anhörung und Fristen bis zum Entlassungstag."
laws: ["SG"]
order: 0
articles:
  - "§46"
  - "§47"
  - "§55"
patterns: [application]
nodes:
  "kraft":
    details: "Entlassen kraft Gesetzes ist, wer die Eigenschaft als Deutscher verliert; das BMVg stellt den Tag der Beendigung fest. Ebenso bei Ernennung zum Beamten. Für Soldaten auf Zeit gilt dies entsprechend."
    refs:
      - { label: "§46 I", at: "__46.html" }
      - { label: "§46 IIIa", at: "__46.html" }
      - { label: "§55 I", at: "__55.html" }
  "mindest":
    details: "Hat der Berufssoldat die Mindestdienstzeit abgeleistet? Nach Studium oder Fachausbildung beträgt sie die dreifache Dauer, höchstens 10 Jahre; Berufsoffiziere mindestens 6 Dienstjahre."
    refs:
      - { label: "§46 III-V", at: "__46.html" }
      - { label: "§46 III", at: "__46.html" }
      - { label: "§46 V", at: "__46.html" }
  "haerte":
    details: "Würde das Verbleiben im Dienst eine besondere persönliche, häusliche, berufliche oder wirtschaftliche Härte bedeuten?"
    refs:
      - { label: "§46 VI", at: "__46.html" }
      - { label: "§55 III", at: "__55.html" }
  "keinAnspruch":
    details: "Kein Anspruch auf Entlassung: Das Dienstverhältnis besteht fort."
  "verlangen":
    details: "Das Entlassungsverlangen ist schriftlich beim Disziplinarvorgesetzten zu erklären."
    refs:
      - { label: "§46 VII S.1", at: "__46.html" }
      - { label: "§55 VI S.5", at: "__55.html" }
  "ruecknahme":
    details: "Wird das Verlangen binnen 2 Wochen nach Zugang zurückgenommen?"
    refs:
      - { label: "§46 VII S.2", at: "__46.html" }
  "zurueck":
    details: "Das Verlangen ist zurückgenommen; keine Entlassung."
  "grund":
    details:
      - text: "Entlassungsgründe von Amts wegen, u.a. Ernennungshindernis, Täuschung, Eidverweigerung, Anerkennung als Kriegsdienstverweigerer"
        refs:
          - { label: "§46 II, IIa", at: "__46.html" }
      - text: "bei Soldaten auf Zeit zusätzlich Dienstunfähigkeit"
        refs:
          - { label: "§55 II", at: "__55.html" }
      - text: "bei Soldaten auf Zeit mangelnde Eignung oder Dienstpflichtverletzung in den ersten 4 Dienstjahren"
        refs:
          - { label: "§55 IV, V", at: "__55.html" }
  "anhoerung":
    details: "Der Soldat wird angehört. Bei Täuschung oder Vorstrafe muss die Verfügung binnen 6 Monaten ab Kenntnis ergehen."
    refs:
      - { label: "§47 II", at: "__47.html" }
      - { label: "§47 III", at: "__47.html" }
  "verfuegung":
    details: "Die Entlassung verfügt die Stelle, die für die Ernennung zuständig wäre."
    refs:
      - { label: "§47 I", at: "__47.html" }
      - { label: "§55 VI S.1", at: "__55.html" }
  "zeitpunkt":
    details: "Auf Antrag gilt der beantragte Zeitpunkt; ein Aufschub ist höchstens 3 Monate möglich. Von Amts wegen gelten teils Mindestfristen für die Zustellung, z.B. 3 Monate bei Dienstunfähigkeit."
    refs:
      - { label: "§46 VII S.3", at: "__46.html" }
      - { label: "§47 IV", at: "__47.html" }
      - { label: "§55 VI S.3-4", at: "__55.html" }
  "ende":
    details: "Entlassung zum Entlassungstag: Das Dienstverhältnis endet."
---

```mermaid
flowchart TD
    start(["Entlassung eines Berufssoldaten<br/>oder Soldaten auf Zeit"])
    anlass{"Was führt zur<br/>Entlassung?"}
    kraft["Entlassung kraft Gesetzes"]

    status{"Berufssoldat?"}
    mindest{"Mindestdienstzeit<br/>abgeleistet?"}
    haerte{"Besondere Härte?"}
    keinAnspruch(["Kein Anspruch<br/>auf Entlassung"])
    verlangen["Schriftliches<br/>Entlassungsverlangen"]
    ruecknahme{"Binnen 2 Wochen<br/>zurückgenommen?"}
    zurueck(["Keine Entlassung"])

    grund["Entlassungsgrund<br/>von Amts wegen"]
    anhoerung["Anhörung des Soldaten"]

    verfuegung["Entlassungsverfügung"]
    zeitpunkt["Entlassungstag bestimmen"]
    ende(["Dienstverhältnis endet"])

    start --> anlass
    anlass -->|"kraft Gesetzes"| kraft
    kraft --> ende
    anlass -->|"auf eigenen Antrag"| status
    status -->|Ja| mindest
    status -->|"Nein: Soldat auf Zeit"| haerte
    mindest -->|Ja| verlangen
    mindest -->|Nein| haerte
    haerte -->|Ja| verlangen
    haerte -->|Nein| keinAnspruch
    verlangen --> ruecknahme
    ruecknahme -->|Ja| zurueck
    ruecknahme -->|Nein| verfuegung
    anlass -->|"von Amts wegen"| grund
    grund --> anhoerung
    anhoerung --> verfuegung
    verfuegung --> zeitpunkt
    zeitpunkt --> ende

    style ende fill:#d4edda,stroke:#2d8a4a
    style keinAnspruch fill:#f8d7da,stroke:#c0392b
    style zurueck fill:#fff3cd,stroke:#c9a227
```
