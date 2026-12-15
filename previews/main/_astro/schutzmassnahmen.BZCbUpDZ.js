var e=`---
summary: "Die Auswahl notwendiger Schutzmaßnahmen nach §28 IfSG (Beobachtung, Absonderung, Tätigkeitsverbot, Orts- oder Veranstaltungsbeschränkungen) sowie die Grenze, dass eine Heilbehandlung nicht angeordnet werden darf."
nodes: {
  "START": {
    "details": "Kranke, Krankheitsverdächtige, Ansteckungsverdächtige oder Ausscheider werden festgestellt, auch bei Verstorbenen.",
    "refs": [{ "label": "§28 I S.1", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "PRUEF": {
    "details": "Ist eine Maßnahme zur Verhinderung der Verbreitung übertragbarer Krankheiten erforderlich?",
    "refs": [{ "label": "§28 I S.1", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "ART": {
    "details": "Welche Maßnahme ist geeignet und erforderlich?"
  },
  "BEOB": {
    "details": "Beobachtung anordnen.",
    "refs": [{ "label": "§29", "href": "{{ELI}}#art-z29" }]
  },
  "ABS": {
    "details": "Absonderung anordnen.",
    "refs": [{ "label": "§30", "href": "{{ELI}}#art-z30" }]
  },
  "TV": {
    "details": "Bei Gefährdung Dritter durch die berufliche Tätigkeit: berufliches Tätigkeitsverbot anordnen.",
    "refs": [{ "label": "§31", "href": "{{ELI}}#art-z31" }]
  },
  "ORT": {
    "details": "Genügt eine Orts- oder Verhaltensbeschränkung: Verpflichtung, bestimmte Orte nicht oder nur unter Bedingungen zu betreten oder zu verlassen.",
    "refs": [{ "label": "§28 I S.1", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "VERA": {
    "details": "Sind Veranstaltungen oder Gemeinschaftseinrichtungen betroffen: Veranstaltungen beschränken oder verbieten, Einrichtungen nach § 33 schließen.",
    "refs": [
      { "label": "§33", "href": "{{ELI}}#art-z33" },
      { "label": "§28 I S.2", "href": "{{ELI}}#art-z28_abs-z1" }
    ]
  },
  "GRENZE": {
    "details": "Wird als Maßnahme eine Heilbehandlung angeordnet?",
    "refs": [{ "label": "§28 I S.3", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "UNZUL": {
    "details": "Unzulässig: Eine Heilbehandlung darf nicht angeordnet werden.",
    "refs": [{ "label": "§28 I S.3", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "ZUL": {
    "details": "Die Maßnahme ist zulässig, ggf. unter Einschränkung von Grundrechten.",
    "refs": [{ "label": "§28 I S.4", "href": "{{ELI}}#art-z28_abs-z1" }]
  }
}
---
flowchart TD
    START(["Kranke, Verdächtige oder<br/>Ausscheider festgestellt"])
    PRUEF{"Maßnahme erforderlich?"}
    KEINE(["Keine Schutzmaßnahme"])
    ART{"Welche Maßnahme?"}
    BEOB["Beobachtung"]
    ABS["Absonderung"]
    TV["Berufliches Tätigkeitsverbot"]
    ORT["Betretungs- oder<br/>Verlassensbeschränkung"]
    VERA["Veranstaltungen beschränken,<br/>Einrichtungen schließen"]
    GRENZE{"Heilbehandlung angeordnet?"}
    UNZUL(["Unzulässig"])
    ZUL(["Maßnahme zulässig"])

    START --> PRUEF
    PRUEF -->|Nein| KEINE
    PRUEF -->|Ja| ART
    ART -->|Beobachtung| BEOB
    ART -->|Absonderung| ABS
    ART -->|"Gefährdung im Beruf"| TV
    ART -->|"Ortsbeschränkung genügt"| ORT
    ART -->|"Veranstaltungen, Einrichtungen"| VERA
    BEOB --> GRENZE
    ABS --> GRENZE
    TV --> GRENZE
    ORT --> GRENZE
    VERA --> GRENZE
    GRENZE -->|Ja| UNZUL
    GRENZE -->|Nein| ZUL

    style KEINE fill:#d4edda,stroke:#2d8a4a
    style UNZUL fill:#f8d7da,stroke:#c0392b
    style ZUL fill:#d4edda,stroke:#2d8a4a
`;export{e as default};