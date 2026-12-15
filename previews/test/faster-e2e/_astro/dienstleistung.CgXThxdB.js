var e=`---
summary: "Der Ablauf, wenn Pflegefachpersonen aus einem anderen EU- oder EWR-Staat oder der Schweiz vorübergehend und gelegentlich in Deutschland tätig werden: Meldung, Prüfung durch die zuständige Behörde und Zusammenarbeit mit dem Niederlassungsstaat."
nodes: {
  "start": {
    "details": "Staatsangehörige von EU, EWR oder Schweiz, die dort zur Berufsausübung berechtigt und rechtmäßig niedergelassen sind, wollen vorübergehend und gelegentlich in Deutschland tätig werden.",
    "refs": [{ "label": "§44 I S.1", "href": "{{ELI}}#art-z44_abs-z1" }]
  },
  "meldung": {
    "details": "Meldet die Tätigkeit vorher schriftlich, bei Dringlichkeit unverzüglich danach. Bei der Erstmeldung legt sie Nachweise vor: Staatsangehörigkeit, Berufsqualifikation, Niederlassung ohne Untersagung und ohne Vorstrafen sowie eine Erklärung zu den Deutschkenntnissen.",
    "refs": [
      { "label": "§46 I S.1", "href": "{{ELI}}#art-z46_abs-z1" },
      { "label": "§46 III", "href": "{{ELI}}#art-z46_abs-z3" },
      { "label": "§46 II", "href": "{{ELI}}#art-z46_abs-z2" }
    ]
  },
  "ausuebung": {
    "details": "Übt den Beruf ohne Erlaubnis aus, führt die Berufsbezeichnung und darf vorbehaltene Aufgaben übernehmen, mit den gleichen Rechten und Pflichten. Die Meldung ist jährlich zu erneuern, mit Europäischem Berufsausweis nach 18 Monaten.",
    "refs": [
      { "label": "§44 I S.2", "href": "{{ELI}}#art-z44_abs-z1" },
      { "label": "§45", "href": "{{ELI}}#art-z45_abs-z" },
      { "label": "§46 I S.2-3", "href": "{{ELI}}#art-z46_abs-z1" }
    ]
  },
  "eingang": {
    "details": "Nimmt die Meldung entgegen und fordert die Nachweise nach §46 II an.",
    "refs": [{ "label": "§52 III", "href": "{{ELI}}#art-z52_abs-z3" }]
  },
  "zweifel": {
    "details": "Bestehen berechtigte Zweifel? Dann fordert die Behörde Informationen bei der Behörde des Niederlassungsstaats an.",
    "refs": [{ "label": "§48 II", "href": "{{ELI}}#art-z48_abs-z2" }]
  },
  "berechtigt": {
    "details": "Ist die Tätigkeit vorübergehend und gelegentlich, und liegt kein Rücknahme- oder Widerrufsgrund vor?",
    "refs": [
      { "label": "§44 II", "href": "{{ELI}}#art-z44_abs-z2" },
      { "label": "§44 III", "href": "{{ELI}}#art-z44_abs-z3" }
    ]
  },
  "keine": {
    "details": "Keine Berechtigung zur Dienstleistungserbringung.",
    "refs": [{ "label": "§44", "href": "{{ELI}}#art-z44" }]
  },
  "unterricht": {
    "details": "Bei einem Verstoß gegen die Pflichten nach §45 unterrichtet sie unverzüglich die Behörde des Niederlassungsstaats.",
    "refs": [
      { "label": "§45", "href": "{{ELI}}#art-z45_abs-z" },
      { "label": "§48 I", "href": "{{ELI}}#art-z48_abs-z1" }
    ]
  },
  "auskunft": {
    "details": "Übermittelt Informationen zur Rechtmäßigkeit der Niederlassung und zu berufsbezogenen Sanktionen.",
    "refs": [{ "label": "§48 II", "href": "{{ELI}}#art-z48_abs-z2" }]
  },
  "erhalt": {
    "refs": [{ "label": "§48 I", "href": "{{ELI}}#art-z48_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph DL["Dienstleistungserbringende Person"]
        start(["Vorübergehende Tätigkeit<br/>in Deutschland geplant"])
        meldung["Meldung mit Nachweisen"]
        ausuebung["Berufsausübung<br/>ohne Erlaubnis"]
    end

    subgraph ZB["Zuständige Behörde (Land der Dienstleistung)"]
        eingang["Nimmt Meldung entgegen"]
        zweifel{"Berechtigte Zweifel?"}
        berechtigt{"Berechtigung besteht?"}
        keine(["Keine Berechtigung"])
        unterricht["Unterrichtung des<br/>Niederlassungsstaats"]
    end

    subgraph NS["Behörde des Niederlassungsstaats"]
        auskunft["Informationen übermitteln"]
        erhalt(["Unterrichtung über<br/>den Verstoß"])
    end

    start --> meldung
    meldung --> eingang
    eingang --> zweifel
    zweifel -->|Ja| auskunft
    zweifel -->|Nein| berechtigt
    auskunft --> berechtigt
    berechtigt -->|Ja| ausuebung
    berechtigt -->|Nein| keine
    ausuebung -.->|"bei Verstoß"| unterricht
    unterricht --> erhalt

    style keine fill:#f8d7da,stroke:#c0392b
    style ausuebung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};