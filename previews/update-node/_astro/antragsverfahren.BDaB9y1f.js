var e=`---
summary: "Der Weg eines Antrags auf Informationszugang nach dem IFG zwischen Antragsteller und Behörde: zuständige Behörde, Prüfung der Ausschluss- und Ablehnungsgründe, vollständige oder teilweise Stattgabe binnen eines Monats sowie Ablehnung mit Rechtsbehelf."
nodes: {
  "start": {
    "details": "Jeder kann Zugang zu amtlichen Informationen beantragen. Die gewünschte Zugangsart bindet die Behörde, außer aus wichtigem Grund.",
    "refs": [
      { "label": "§1 Abs. 1", "href": "{{ELI}}#art-z1_abs-z1" },
      { "label": "§1 Abs. 2", "href": "{{ELI}}#art-z1_abs-z2" }
    ]
  },
  "erhalt": {
    "details": "Der Zugang ist unverzüglich, binnen eines Monats zu gewähren, durch Auskunft oder Akteneinsicht. Gebühren fallen an, außer für einfache Auskünfte.",
    "refs": [
      { "label": "§7 Abs. 5", "href": "{{ELI}}#art-z7_abs-z5" },
      { "label": "§7 Abs. 3", "href": "{{ELI}}#art-z7_abs-z3" },
      { "label": "§7 Abs. 4", "href": "{{ELI}}#art-z7_abs-z4" },
      { "label": "§10 Abs. 1", "href": "{{ELI}}#art-z10_abs-z1" }
    ]
  },
  "teilErhalt": {
    "refs": [{ "label": "§7 Abs. 2", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "rechtsbehelf": {
    "details": "Widerspruch und Verpflichtungsklage; außerdem Anrufung des Bundesbeauftragten für die Informationsfreiheit.",
    "refs": [
      { "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" },
      { "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" }
    ]
  },
  "zustaendig": {
    "details": "Zuständig ist die Behörde, die über die Information verfügen darf; bei Einschaltung Privater die Behörde, die sich ihrer bedient.",
    "refs": [
      { "label": "§7 Abs. 1 S. 1", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§7 Abs. 1 S. 2", "href": "{{ELI}}#art-z7_abs-z1" }
    ]
  },
  "dritte": {
    "details": "Betrifft der Antrag Daten Dritter nach § 5 Abs. 1, 2 oder § 6?",
    "refs": [
      { "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 Abs. 2", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§6", "href": "{{ELI}}#art-z6" }
    ]
  },
  "begruendung": {
    "details": "Der Antrag ist zu begründen; der Dritte wird beteiligt.",
    "refs": [
      { "label": "§7 Abs. 1 S. 3", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§8 Abs. 1", "href": "{{ELI}}#art-z8_abs-z1" }
    ]
  },
  "ausschluss": {
    "details": "Liegt ein Ausschlussgrund nach §§ 3 bis 6 vor, oder ist die Information schon vorhanden bzw. allgemein zugänglich?",
    "refs": [
      { "label": "§3", "href": "{{ELI}}#art-z3" },
      { "label": "§4", "href": "{{ELI}}#art-z4" },
      { "label": "§5", "href": "{{ELI}}#art-z5" },
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§9 Abs. 3", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  },
  "teilweise": {
    "details": "Stattgabe, soweit dies ohne Preisgabe geheimhaltungsbedürftiger Informationen und ohne unverhältnismäßigen Aufwand möglich ist, auch durch Schwärzung mit Einverständnis.",
    "refs": [{ "label": "§7 Abs. 2", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "ablehnung": {
    "details": "Ablehnung binnen eines Monats, mit Angabe, ob und wann der Zugang später möglich ist.",
    "refs": [
      { "label": "§9 Abs. 1", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 Abs. 2", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller"]
        start(["Antrag auf Informationszugang"])
        erhalt(["Auskunft oder Akteneinsicht"])
        teilErhalt(["Zugang zum freigebbaren Teil"])
        rechtsbehelf(["Rechtsbehelfe und Anrufung<br/>des Bundesbeauftragten"])
    end

    subgraph BH["Behörde"]
        zustaendig["Zuständige Behörde"]
        dritte{"Daten Dritter betroffen?"}
        begruendung["Begründung und<br/>Beteiligung des Dritten"]
        ausschluss{"Ausschlussgrund oder<br/>schon zugänglich?"}
        teilweise["Teilweise Stattgabe"]
        ablehnung["Ablehnung"]
    end

    start --> zustaendig
    zustaendig --> dritte
    dritte -->|Ja| begruendung
    dritte -->|Nein| ausschluss
    begruendung --> ausschluss
    ausschluss -->|Nein| erhalt
    ausschluss -->|"Ja, für<br/>einen Teil"| teilweise
    ausschluss -->|"Ja, insgesamt"| ablehnung
    teilweise --> teilErhalt
    teilweise -->|"im Übrigen"| ablehnung
    ablehnung --> rechtsbehelf
    teilErhalt ~~~ rechtsbehelf

    style erhalt fill:#d4edda,stroke:#2d8a4a
    style teilErhalt fill:#fff3cd,stroke:#c9a227
    style rechtsbehelf fill:#f8d7da,stroke:#c0392b
`;export{e as default};