var e=`---
summary: "Ob ein Anspruch auf Informationszugang nach dem IFG eröffnet ist: Anspruchsberechtigung, verpflichtete Stelle des Bundes, Vorliegen einer amtlichen Information und Vorrang spezieller Zugangsregelungen."
nodes: {
  "start": {
    "refs": [{ "label": "§1 Abs. 1 S. 1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "behoerde": {
    "refs": [{ "label": "§1 Abs. 1 S. 1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "organ": {
    "details": "Sonstiges Bundesorgan oder sonstige Bundeseinrichtung, soweit sie öffentlich-rechtliche Verwaltungsaufgaben wahrnimmt?",
    "refs": [{ "label": "§1 Abs. 1 S. 2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "privat": {
    "details": "Natürliche oder juristische Person des Privatrechts, derer sich eine Behörde zur Erfüllung öffentlich-rechtlicher Aufgaben bedient? Dann ist der Antrag an die Behörde zu richten, die sich der Person bedient.",
    "refs": [
      { "label": "§1 Abs. 1 S. 3", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§7 Abs. 1 S. 2", "href": "{{ELI}}#art-z7_abs-z1" }
    ]
  },
  "keinAdressat": {
    "details": "Kein Anspruch nach dem IFG, weil keine verpflichtete Stelle vorliegt."
  },
  "info": {
    "details": "Liegt eine amtlichen Zwecken dienende Aufzeichnung vor, gleich wie sie gespeichert ist?",
    "refs": [{ "label": "§2 Nr. 1 S. 1", "href": "{{ELI}}#art-z2" }]
  },
  "keineInfo": {
    "details": "Kein Anspruch nach dem IFG, weil keine amtliche Information vorliegt."
  },
  "entwurf": {
    "details": "Handelt es sich um einen Entwurf oder eine Notiz, die nicht Bestandteil eines Vorgangs werden soll?",
    "refs": [{ "label": "§2 Nr. 1 S. 2", "href": "{{ELI}}#art-z2" }]
  },
  "spezial": {
    "details": "Gibt es eine Zugangsregelung in einer anderen Rechtsvorschrift? § 29 VwVfG und § 25 SGB X gehen nicht vor.",
    "refs": [{ "label": "§1 Abs. 3", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "vorrang": {
    "refs": [{ "label": "§1 Abs. 3", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "eroeffnet": {
    "details": "Der Anspruch nach dem IFG ist eröffnet; weiter mit den Ausschlussgründen. Der Zugang erfolgt durch Auskunft, Akteneinsicht oder in sonstiger Weise; von der gewünschten Art darf nur aus wichtigem Grund abgewichen werden, insbesondere bei deutlich höherem Verwaltungsaufwand.",
    "refs": [
      { "label": "§3", "href": "{{ELI}}#art-z3" },
      { "label": "§4", "href": "{{ELI}}#art-z4" },
      { "label": "§5", "href": "{{ELI}}#art-z5" },
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§1 Abs. 2", "href": "{{ELI}}#art-z1_abs-z2" }
    ]
  }
}
---
flowchart TD
    start(["Jeder begehrt Zugang<br/>zu Informationen"])
    behoerde{"Behörde des Bundes?"}
    organ{"Sonstiges Bundesorgan<br/>oder -einrichtung?"}
    privat{"Private, derer sich eine<br/>Behörde bedient?"}
    keinAdressat(["Keine verpflichtete Stelle"])
    info{"Amtliche Information?"}
    keineInfo(["Keine amtliche Information"])
    entwurf{"Entwurf oder Notiz?"}
    spezial{"Spezielle<br/>Zugangsregelung?"}
    vorrang(["Andere Regelung geht vor"])
    eroeffnet(["Anspruch eröffnet"])

    start --> behoerde
    behoerde -->|Nein| organ
    organ -->|Nein| privat
    privat -->|Nein| keinAdressat
    privat -->|Ja| info
    behoerde -->|Ja| info
    organ -->|Ja| info
    info -->|Nein| keineInfo
    info -->|Ja| entwurf
    entwurf -->|Ja| keineInfo
    entwurf -->|Nein| spezial
    spezial -->|Ja| vorrang
    spezial -->|Nein| eroeffnet

    style keinAdressat fill:#f8d7da,stroke:#c0392b
    style keineInfo fill:#f8d7da,stroke:#c0392b
    style vorrang fill:#fff3cd,stroke:#c9a227
    style eroeffnet fill:#d4edda,stroke:#2d8a4a
`;export{e as default};