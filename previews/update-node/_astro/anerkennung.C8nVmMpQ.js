var e=`---
summary: "Die Anerkennung einer im Ausland abgeschlossenen Pflegeausbildung nach dem PflBG: automatische Anerkennung von Nachweisen aus EU, EWR und Schweiz, Gleichwertigkeitsprüfung und Ausgleichsmaßnahmen bei wesentlichen Unterschieden bis zur Erteilung der Erlaubnis."
nodes: {
  "start": {
    "details": "Antrag auf Erlaubnis zum Führen der Berufsbezeichnung mit einer im Ausland abgeschlossenen Ausbildung. Die Gleichwertigkeit wird zuerst geprüft.",
    "refs": [{ "label": "§43 S.1", "href": "{{ELI}}#art-z43_abs-z" }]
  },
  "herkunft": {
    "details": "Stammt der Ausbildungsnachweis aus einem Mitgliedstaat der EU, einem Vertragsstaat des EWR oder der Schweiz?",
    "refs": [{ "label": "§41 I", "href": "{{ELI}}#art-z41_abs-z1" }]
  },
  "anhang": {
    "details": "Erfüllt die Ausbildung die Mindestanforderungen nach Art. 31 RL 2005/36/EG und ist der Nachweis nach Anhang V Nr. 5.2.2 nach dem Stichtag ausgestellt? Dann wird er automatisch anerkannt.",
    "refs": [{ "label": "§41 I", "href": "{{ELI}}#art-z41_abs-z1" }]
  },
  "sonder": {
    "details": "Liegt ein Sonderfall erworbener Rechte vor, z.B. ältere Nachweise mit 3 Jahren Berufspraxis in den letzten 5 Jahren? Dann ist die Erlaubnis zu erteilen, wenn §2 Nr.2-4 erfüllt ist. Liegt kein Sonderfall vor oder ist nur die Berufspraxis zu kurz, wird auf wesentliche Unterschiede geprüft.",
    "refs": [
      { "label": "§42 I-IV", "href": "{{ELI}}#art-z42" },
      { "label": "§42 V", "href": "{{ELI}}#art-z42_abs-z5" }
    ]
  },
  "dritt": {
    "details": "Handelt es sich um einen Drittstaatsnachweis, der in der EU, im EWR oder in der Schweiz anerkannt wurde?",
    "refs": [{ "label": "§41 II", "href": "{{ELI}}#art-z41_abs-z2" }]
  },
  "verzicht": {
    "refs": [{ "label": "§40 IIIa", "href": "{{ELI}}#art-z40_abs-z3a" }]
  },
  "gwDritt": {
    "details": "Ist der Ausbildungsstand gleichwertig? Wesentliche Unterschiede sind abweichende Themen- oder Praxisbereiche oder im Herkunftsstaat fehlende reglementierte Tätigkeiten, die nicht durch Berufspraxis oder formell anerkanntes lebenslanges Lernen ausgeglichen werden; Mustergutachten der Gutachtenstelle für Gesundheitsberufe sind zu berücksichtigen. Ist die Gleichwertigkeit nicht gegeben oder nur mit unangemessenem Aufwand feststellbar, ist ein gleichwertiger Kenntnisstand nachzuweisen.",
    "refs": [
      { "label": "§40 II", "href": "{{ELI}}#art-z40_abs-z2" },
      { "label": "§40 II S.2-3", "href": "{{ELI}}#art-z40_abs-z2" },
      { "label": "§40 III S.4", "href": "{{ELI}}#art-z40_abs-z3" },
      { "label": "§40 III S.1", "href": "{{ELI}}#art-z40_abs-z3" }
    ]
  },
  "gwEU": {
    "details": "Wurden wesentliche Unterschiede festgestellt? Maßstab ist §40 II.",
    "refs": [
      { "label": "§41 II", "href": "{{ELI}}#art-z41_abs-z2" },
      { "label": "§40 II", "href": "{{ELI}}#art-z40_abs-z2" }
    ]
  },
  "niveau": {
    "details": "Entspricht der Nachweis nur dem Qualifikationsniveau nach Art. 11 a RL 2005/36/EG?",
    "refs": [{ "label": "§41 III", "href": "{{ELI}}#art-z41_abs-z3" }]
  },
  "kenntnis": {
    "details": "Nachweis eines gleichwertigen Kenntnisstands nach Wahl: Kenntnisprüfung über den Inhalt der staatlichen Abschlussprüfung oder Anpassungslehrgang von höchstens 3 Jahren mit Prüfung.",
    "refs": [{ "label": "§40 III S.2-3", "href": "{{ELI}}#art-z40_abs-z3" }]
  },
  "wahlEU": {
    "details": "Ausgleichsmaßnahme nach Wahl: Anpassungslehrgang von höchstens 3 Jahren oder Eignungsprüfung, jeweils zu den wesentlichen Unterschieden.",
    "refs": [{ "label": "§41 II S.2-3", "href": "{{ELI}}#art-z41_abs-z2" }]
  },
  "eignung": {
    "details": "Als Ausgleichsmaßnahme ist eine Eignungsprüfung abzulegen.",
    "refs": [{ "label": "§41 III", "href": "{{ELI}}#art-z41_abs-z3" }]
  },
  "nr1": {
    "details": "Die Voraussetzung nach §2 Nr.1 ist erfüllt. Auf Antrag ergeht ein gesonderter Bescheid über die Feststellung der Berufsqualifikation.",
    "refs": [
      { "label": "§40 I", "href": "{{ELI}}#art-z40_abs-z1" },
      { "label": "§41 I", "href": "{{ELI}}#art-z41_abs-z1" },
      { "label": "§43 S.2", "href": "{{ELI}}#art-z43_abs-z" }
    ]
  },
  "pruef": {
    "details": "Sind die Voraussetzungen nach §2 Nr.2-4 erfüllt?",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "erteilt": {
    "details": "Die Erlaubnis zum Führen der Berufsbezeichnung wird erteilt.",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "versagt": {
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  }
}
---
flowchart TD
    start(["Antrag mit ausländischem<br/>Abschluss"])
    herkunft{"Nachweis aus EU,<br/>EWR oder Schweiz?"}
    anhang{"Automatische<br/>Anerkennung?"}
    sonder{"Erworbene Rechte?"}
    dritt{"In EU, EWR oder<br/>Schweiz anerkannt?"}
    verzicht{"Verzicht auf<br/>Gleichwertigkeitsprüfung?"}
    gwDritt{"Gleichwertig?"}
    gwEU{"Wesentliche<br/>Unterschiede?"}
    niveau{"Nur unterstes<br/>Qualifikationsniveau?"}
    kenntnis["Kenntnisprüfung oder<br/>Anpassungslehrgang"]
    wahlEU["Anpassungslehrgang<br/>oder Eignungsprüfung"]
    eignung["Eignungsprüfung"]
    nr1["Ausbildung anerkannt"]
    pruef{"Übrige Voraussetzungen<br/>erfüllt?"}
    erteilt(["Erlaubnis erteilt"])
    versagt(["Erlaubnis nicht erteilt"])

    start --> herkunft
    herkunft -->|Ja| anhang
    herkunft -->|Nein| dritt
    anhang -->|Ja| nr1
    anhang -->|Nein| sonder
    sonder -->|Ja| pruef
    sonder -->|"Nein oder Praxis<br/>zu kurz"| gwEU
    dritt -->|Ja| gwEU
    dritt -->|Nein| verzicht
    verzicht -->|Ja| kenntnis
    verzicht -->|Nein| gwDritt
    gwDritt -->|Ja| nr1
    gwDritt -->|"Nein oder nicht<br/>feststellbar"| kenntnis
    gwEU -->|Nein| nr1
    gwEU -->|Ja| niveau
    niveau -->|Nein| wahlEU
    niveau -->|Ja| eignung
    kenntnis -->|erfolgreich| nr1
    wahlEU -->|erfolgreich| nr1
    eignung -->|erfolgreich| nr1
    nr1 --> pruef
    pruef -->|Ja| erteilt
    pruef -->|Nein| versagt

    style erteilt fill:#d4edda,stroke:#2d8a4a
    style versagt fill:#f8d7da,stroke:#c0392b
    style kenntnis fill:#fff3cd,stroke:#c9a227
    style wahlEU fill:#fff3cd,stroke:#c9a227
    style eignung fill:#fff3cd,stroke:#c9a227
`;export{e as default};