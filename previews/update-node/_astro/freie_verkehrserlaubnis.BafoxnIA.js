var e=`---
summary: "Unter welchen Voraussetzungen der Hafenärztliche Dienst einem Schiff nach §18 IGV-DG die Freie Verkehrserlaubnis (free pratique) erteilt: Seegesundheitserklärung vor der Ankunft, vorläufige Erlaubnis per Funk, Untersuchung und Gesundheitsmaßnahmen bei Anzeichen einer Gefahr."
nodes: {
  "SGE": {
    "details": "Die Schiffsführung stellt den Gesundheitszustand an Bord fest, füllt die Seegesundheitserklärung aus (ggf. vom Schiffsarzt gegengezeichnet) und übermittelt sie dem Hafenärztlichen Dienst mindestens 24 Stunden vor Ankunft, bei kürzerer Reise spätestens beim Auslaufen. Die oberste Landesgesundheitsbehörde kann allgemein anordnen, dass keine oder nur für bestimmte Schiffe eine Seegesundheitserklärung abzugeben ist.",
    "refs": [
      { "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" },
      { "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }
    ]
  },
  "F0": {
    "details": "Ist nach den Informationen vor der Ankunft keine Einschleppung oder Verbreitung einer Krankheit zu erwarten?",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  },
  "Vorl": {
    "details": "Der Hafenärztliche Dienst soll eine widerrufliche vorläufige Freie Verkehrserlaubnis per Funk oder über andere Kommunikationsmittel erteilen.",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  },
  "F1": {
    "details": "Wurde die erforderliche gültige Schiffshygienebescheinigung vorgelegt?",
    "refs": [{ "label": "§18 I Nr. 2", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "Hyg": {
    "details": "Der Hafenärztliche Dienst überprüft die Schiffshygiene und stellt eine Bescheinigung aus.",
    "refs": [
      { "label": "§19 IV", "href": "{{ELI}}#art-z19_abs-z4" },
      { "label": "§19 V", "href": "{{ELI}}#art-z19_abs-z5" }
    ]
  },
  "F2": {
    "details": "Wurde die erforderliche Seegesundheitserklärung abgegeben und wurden alle Fragen zur Gesundheit verneint?",
    "refs": [{ "label": "§18 I Nr. 1", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "Unters": {
    "details": "Ist mindestens eine Frage bejaht, untersucht der Hafenärztliche Dienst das Schiff bei der Ankunft. Bis zur Erlaubnis ist es für den öffentlichen Verkehr gesperrt.",
    "refs": [
      { "label": "§18 III", "href": "{{ELI}}#art-z18_abs-z3" },
      { "label": "§18 V S.1", "href": "{{ELI}}#art-z18_abs-z5" }
    ]
  },
  "F3": {
    "details": "Bestehen keine Anzeichen für eine Gefahr für die öffentliche Gesundheit an Bord?",
    "refs": [{ "label": "§18 I Nr. 3", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "F4": {
    "details": "Wurde an Bord eine Infektions- oder Verseuchungsquelle festgestellt?",
    "refs": [{ "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" }]
  },
  "Mass": {
    "details": "Der Hafenärztliche Dienst kann die Erlaubnis davon abhängig machen, dass die notwendigen Gesundheitsmaßnahmen zufriedenstellend durchgeführt wurden; bis dahin ist das Schiff gesperrt.",
    "refs": [
      { "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" },
      { "label": "§18 V S.1", "href": "{{ELI}}#art-z18_abs-z5" }
    ]
  },
  "Erteilung": {
    "details": "Der Hafenärztliche Dienst erteilt die Freie Verkehrserlaubnis und stellt über die endgültige Erlaubnis eine Bescheinigung aus. Gebühren und Auslagen trägt die Eigentümerin oder der Eigentümer des Schiffes (Anlage 2).",
    "refs": [
      { "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" },
      { "label": "§18 V S.2", "href": "{{ELI}}#art-z18_abs-z5" },
      { "label": "§18 VI", "href": "{{ELI}}#art-z18_abs-z6" }
    ]
  }
}
---
flowchart TD
    start(["Seeschiff vor Ankunft im<br/>ersten inländischen Hafen"])
    SGE["Seegesundheitserklärung<br/>übermitteln"]
    F0{"Keine Einschleppung<br/>zu erwarten?"}
    Vorl["Vorläufige Erlaubnis<br/>per Funk"]
    Ankunft["Ankunft im Hafen"]
    F1{"Hygienebescheinigung<br/>vorgelegt?"}
    Hyg["Prüfung der Schiffshygiene"]
    F2{"Alle Gesundheitsfragen<br/>verneint?"}
    Unters["Untersuchung des Schiffes"]
    F3{"Keine Anzeichen<br/>einer Gefahr?"}
    F4{"Infektionsquelle<br/>an Bord?"}
    Mass["Gesundheitsmaßnahmen"]
    Erteilung(["Freie Verkehrserlaubnis"])

    start --> SGE
    SGE --> F0
    F0 -->|Ja| Vorl
    F0 -->|Nein| Ankunft
    Vorl --> Ankunft
    Ankunft --> F1
    F1 -->|Nein| Hyg
    F1 -->|Ja| F2
    Hyg --> F2
    F2 -->|Nein| Unters
    F2 -->|Ja| F3
    F3 -->|Nein| F4
    Unters --> F4
    F4 -->|Ja| Mass
    F3 -->|Ja| Erteilung
    F4 -->|Nein| Erteilung
    Mass -->|"nach Durchführung"| Erteilung

    style Vorl fill:#fff3cd,stroke:#c9a227
    style Mass fill:#fff3cd,stroke:#c9a227
    style Erteilung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};