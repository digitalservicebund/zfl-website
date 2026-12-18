var e=`---
summary: "Das Verfahren der Belehrung, Erklärung und ärztlichen Bescheinigung vor Aufnahme einer Tätigkeit im Lebensmittelbereich nach §§42 und 43 IfSG sowie die Folgen, wenn während der Tätigkeit Hinderungsgründe auftreten."
nodes: {
  "START": {
    "details": "Eine Person soll erstmals gewerbsmäßig eine Tätigkeit nach § 42 I aufnehmen (Umgang mit Lebensmitteln oder Gemeinschaftsverpflegung).",
    "refs": [{ "label": "§42 I", "href": "{{ELI}}#art-z42_abs-z1" }]
  },
  "BEL": {
    "details": "Belehrung durch das Gesundheitsamt oder einen beauftragten Arzt über die Verbote nach § 42 I und die Pflichten.",
    "refs": [{ "label": "§43 I S.1 Nr.1", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "ERKL": {
    "details": "Erklärung in Textform, dass keine Tatsachen für ein Tätigkeitsverbot bekannt sind.",
    "refs": [{ "label": "§43 I S.1 Nr.2", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "F1": {
    "details": "Liegen Anhaltspunkte für Hinderungsgründe nach § 42 I vor?",
    "refs": [{ "label": "§43 I S.2", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "ZEUGNIS": {
    "details": "Liegt ein ärztliches Zeugnis vor, dass Hinderungsgründe nicht oder nicht mehr bestehen?",
    "refs": [{ "label": "§43 I S.2", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "VERBOT1": {
    "details": "Die Bescheinigung darf nicht ausgestellt werden; die Tätigkeit darf nicht aufgenommen werden."
  },
  "BESCH": {
    "details": "Das Gesundheitsamt stellt die Bescheinigung aus; sie darf nicht älter als 3 Monate sein.",
    "refs": [{ "label": "§43 I S.1", "href": "{{ELI}}#art-z43_abs-z1" }]
  },
  "LAUF": {
    "details": "Treten während der Tätigkeit Hinderungsgründe nach § 42 I auf?",
    "refs": [{ "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }]
  },
  "WEITER": {
    "details": "Die Tätigkeit wird fortgesetzt; die Belehrung ist alle 2 Jahre zu wiederholen.",
    "refs": [{ "label": "§43 IV", "href": "{{ELI}}#art-z43_abs-z4" }]
  },
  "MITT": {
    "details": "Unverzügliche Mitteilung an den Arbeitgeber oder Dienstherrn.",
    "refs": [{ "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }]
  },
  "MASSN": {
    "details": "Der Arbeitgeber leitet unverzüglich die zur Verhinderung der Weiterverbreitung erforderlichen Maßnahmen ein.",
    "refs": [{ "label": "§43 III", "href": "{{ELI}}#art-z43_abs-z3" }]
  },
  "F2": {
    "details": "Lässt das Gesundheitsamt eine Ausnahme zu, weil der Schutz vor Übertragung durch andere Maßnahmen gewährleistet ist?",
    "refs": [{ "label": "§42 IV", "href": "{{ELI}}#art-z42_abs-z4" }]
  },
  "AUSNAHME": {
    "details": "Die Tätigkeit darf unter Auflagen fortgesetzt werden."
  },
  "SPERRE": {
    "details": "Tätigkeits- und Beschäftigungsverbot nach § 42 I.",
    "refs": [{ "label": "§42 I", "href": "{{ELI}}#art-z42_abs-z1" }]
  }
}
---
flowchart TD
    START(["Erstmalige Tätigkeit<br/>mit Lebensmitteln"])
    BEL["Belehrung"]
    ERKL["Erklärung"]
    F1{"Anhaltspunkte für<br/>Hinderungsgründe?"}
    ZEUGNIS{"Ärztliches Zeugnis?"}
    VERBOT1(["Keine Tätigkeitsaufnahme"])
    BESCH["Bescheinigung"]
    TAETIG["Tätigkeitsaufnahme zulässig"]
    LAUF{"Später Hinderungsgründe?"}
    WEITER(["Fortsetzung der Tätigkeit"])
    MITT["Mitteilung an Arbeitgeber"]
    MASSN["Maßnahmen des Arbeitgebers"]
    F2{"Ausnahme zugelassen?"}
    AUSNAHME(["Fortsetzung unter Auflagen"])
    SPERRE(["Tätigkeits- und<br/>Beschäftigungsverbot"])

    START --> BEL
    BEL --> ERKL
    ERKL --> F1
    F1 -->|Ja| ZEUGNIS
    ZEUGNIS -->|Nein| VERBOT1
    ZEUGNIS -->|Ja| BESCH
    F1 -->|Nein| BESCH
    BESCH --> TAETIG
    TAETIG --> LAUF
    LAUF -->|Nein| WEITER
    LAUF -->|Ja| MITT
    MITT --> MASSN
    MASSN --> F2
    F2 -->|Ja| AUSNAHME
    F2 -->|Nein| SPERRE

    style VERBOT1 fill:#f8d7da,stroke:#c0392b
    style SPERRE fill:#f8d7da,stroke:#c0392b
    style AUSNAHME fill:#fff3cd,stroke:#c9a227
    style TAETIG fill:#d4edda,stroke:#2d8a4a
    style WEITER fill:#d4edda,stroke:#2d8a4a
`;export{e as default};