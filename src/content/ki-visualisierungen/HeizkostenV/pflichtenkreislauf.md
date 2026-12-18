---
name: "Pflichten des Gebäudeeigentümers"
visType: flowchart
summary: "Der jährlich wiederkehrende Pflichtenkreislauf der Heizkostenverordnung von der Installation der Erfassungsausstattung über Verbrauchserfassung und unterjährige Verbrauchsinformation bis zur Abrechnung, sowie die Verknüpfung mit dem Kürzungsrecht bei Pflichtverstößen."
laws: ["HeizkostenV"]
order: 3
articles:
  - "§4"
  - "§5"
  - "§6"
  - "§6a"
patterns: [duties]
nodes:
  "Ausstattung":
    details: "Die Ausstattung zur Verbrauchserfassung wird installiert und gewartet. Der Nutzer kann die Erfüllung dieser Pflicht verlangen."
    refs:
      - { label: "§4", at: "#art-z4" }
      - { label: "§5", at: "#art-z5" }
      - { label: "§4 IV", at: "#art-z4_abs-z4" }
  "Erfassung":
    details: "Der Verbrauch wird laufend erfasst. Die Daten dürfen nur zweckgebunden erhoben und verarbeitet werden."
    refs:
      - { label: "§4 I", at: "#art-z4_abs-z1" }
      - { label: "§6b", at: "#art-z6b_abs-z" }
  "Zwischeninfo":
    details: "Die unterjährige Verbrauchsinformation folgt bis zum Ende des Abrechnungszeitraums für jeden weiteren Monat bzw. jedes weitere Quartal."
    refs:
      - { label: "§6a I", at: "#art-z6a_abs-z1" }
  "Ablesung":
    refs:
      - { label: "§6 I", at: "#art-z6_abs-z1" }
  "Kostenverteilung":
    details: "Die Kosten werden nach §§ 6 bis 9 verteilt."
  "Abrechnungserstellung":
    details: "Die Abrechnung wird einschließlich der Pflichtangaben erstellt."
    refs:
      - { label: "§6a III", at: "#art-z6a_abs-z3" }
  "Mitteilung":
    details: "Die Abrechnung wird dem Nutzer mitgeteilt. Pflichtverletzungen entlang des Kreislaufs lösen das Kürzungsrecht des Nutzers aus (15 % bzw. 3 %, ggf. kumulativ)."
    refs:
      - { label: "§6", at: "#art-z6" }
      - { label: "§6a", at: "#art-z6a" }
      - { label: "§12", at: "#art-z12" }
---

```mermaid
flowchart TD
    Start(["Start"])
    Ausstattung["Ausstattung installieren<br/>und warten"]
    Erfassung["Verbrauch laufend erfassen"]
    Zwischeninfo["Unterjährige<br/>Verbrauchsinformation"]
    Zeitraum{"Ende des<br/>Abrechnungszeitraums?"}
    Ablesung["Ablesung und<br/>Verbrauchsermittlung"]
    Kostenverteilung["Kostenverteilung"]
    Abrechnungserstellung["Abrechnung erstellen"]
    Mitteilung["Abrechnung mitteilen"]

    Start --> Ausstattung
    Ausstattung -->|"Ausstattung betriebsbereit"| Erfassung
    Erfassung --> Zwischeninfo
    Zwischeninfo --> Zeitraum
    Zeitraum -->|"Nein: Monat / Quartal"| Zwischeninfo
    Zeitraum -->|Ja| Ablesung
    Ablesung --> Kostenverteilung
    Kostenverteilung --> Abrechnungserstellung
    Abrechnungserstellung --> Mitteilung
    Mitteilung -->|"neuer Abrechnungszeitraum"| Erfassung
```
