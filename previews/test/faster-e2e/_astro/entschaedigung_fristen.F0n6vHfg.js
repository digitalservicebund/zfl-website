var e=`---
summary: "Die Prüfung von Schadensersatz- und Entschädigungsansprüchen nach einem Verstoß gegen das AGG-Benachteiligungsverbot, einschließlich der Deckelung der Entschädigung und der zweimonatigen Frist zur Geltendmachung."
nodes: {
  "A": {
    "details": "Verstoß gegen das Benachteiligungsverbot im Beschäftigungsverhältnis.",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "B": {
    "details": "Hat der Arbeitgeber die Pflichtverletzung zu vertreten?",
    "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "Z0": {
    "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "C": {
    "details": "Der Arbeitgeber ist verpflichtet, den durch den Verstoß entstandenen materiellen Schaden zu ersetzen.",
    "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "D": {
    "details": "Liegt zusätzlich ein Schaden vor, der nicht Vermögensschaden ist?",
    "refs": [{ "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "F": {
    "details": "Wäre der oder die Beschäftigte auch bei benachteiligungsfreier Auswahl nicht eingestellt worden?",
    "refs": [{ "label": "§15 II S.2", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "G": {
    "details": "Die Entschädigung darf drei Monatsgehälter nicht übersteigen.",
    "refs": [{ "label": "§15 II S.2", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "H": {
    "details": "Angemessene Entschädigung in Geld ohne Deckelung.",
    "refs": [{ "label": "§15 II S.1", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "I": {
    "details": "Beruht der Verstoß auf der Anwendung einer kollektivrechtlichen Vereinbarung?",
    "refs": [{ "label": "§15 III", "href": "{{ELI}}#art-z15_abs-z3" }]
  },
  "J": {
    "details": "Handelte der Arbeitgeber vorsätzlich oder grob fahrlässig? Nur dann ist er bei kollektivrechtlichen Vereinbarungen zur Entschädigung verpflichtet.",
    "refs": [{ "label": "§15 III", "href": "{{ELI}}#art-z15_abs-z3" }]
  },
  "Z1": {
    "refs": [{ "label": "§15 III", "href": "{{ELI}}#art-z15_abs-z3" }]
  },
  "K": {
    "details": "Der Anspruch ist innerhalb von zwei Monaten schriftlich geltend zu machen.",
    "refs": [{ "label": "§15 IV S.1", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "L": {
    "details": "Geht es um eine Bewerbung oder einen beruflichen Aufstieg oder um eine sonstige Benachteiligung? Danach richtet sich der Fristbeginn.",
    "refs": [{ "label": "§15 IV S.2", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "M": {
    "details": "Bei Bewerbung oder beruflichem Aufstieg beginnt die Frist mit dem Zugang der Ablehnung.",
    "refs": [{ "label": "§15 IV S.2", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "N": {
    "details": "In den sonstigen Fällen beginnt die Frist, sobald die oder der Beschäftigte von der Benachteiligung Kenntnis erlangt.",
    "refs": [{ "label": "§15 IV S.2", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "O": {
    "details": "Wurde der Anspruch innerhalb der Zwei-Monats-Frist schriftlich geltend gemacht?",
    "refs": [{ "label": "§15 IV S.1", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "Z2": {
    "details": "Der Anspruch ist ausgeschlossen, sofern ein Tarifvertrag nichts anderes regelt.",
    "refs": [{ "label": "§15 IV S.1", "href": "{{ELI}}#art-z15_abs-z4" }]
  },
  "Z3": {
    "details": "Der Anspruch besteht. Ein Verstoß begründet aber keinen Anspruch auf Begründung eines Beschäftigungsverhältnisses oder einen beruflichen Aufstieg.",
    "refs": [{ "label": "§15 VI", "href": "{{ELI}}#art-z15_abs-z6" }]
  }
}
---
flowchart TD
    A(["Verstoß gegen das<br/>Benachteiligungsverbot"])
    B{"Pflichtverletzung<br/>zu vertreten?"}
    Z0(["Kein Schadensersatzanspruch"])
    C["Ersatz des materiellen Schadens"]
    D{"Immaterieller Schaden?"}
    E["Weiter zur Frist"]
    F{"Auch ohne Benachteiligung<br/>nicht eingestellt?"}
    G["Entschädigung bis<br/>3 Monatsgehälter"]
    H["Angemessene Entschädigung"]
    I{"Kollektivrechtliche<br/>Vereinbarung?"}
    J{"Vorsatz oder grobe<br/>Fahrlässigkeit?"}
    Z1(["Keine Entschädigungspflicht"])
    K["Schriftlich geltend machen<br/>binnen 2 Monaten"]
    L{"Welche Benachteiligung?"}
    M["Fristbeginn: Zugang<br/>der Ablehnung"]
    N["Fristbeginn: Kenntnis von<br/>der Benachteiligung"]
    O{"Frist gewahrt?"}
    Z2(["Anspruch ausgeschlossen"])
    Z3(["Anspruch besteht"])

    A --> B
    B -->|Nein| Z0
    B -->|Ja| C
    C --> D
    D -->|Nein| E
    D -->|Ja| F
    F -->|Ja| G
    F -->|Nein| H
    G --> E
    H --> E
    E --> I
    I -->|Ja| J
    J -->|Nein| Z1
    J -->|Ja| K
    I -->|Nein| K
    K --> L
    L -->|"Bewerbung/Aufstieg"| M
    L -->|"Sonstige Benachteiligung"| N
    M --> O
    N --> O
    O -->|Nein| Z2
    O -->|Ja| Z3

    style Z0 fill:#f8d7da,stroke:#c0392b
    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};