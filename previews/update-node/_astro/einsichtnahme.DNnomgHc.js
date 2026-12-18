var e=`---
summary: "Die verschiedenen Zugriffswege auf das Unternehmensregister nach § 13 URV, je danach ob eine vorherige Registrierung erforderlich ist und ob es sich um unmittelbar zugängliche Daten, Originaldaten der Register oder dauerhaft hinterlegte Unterlagen handelt."
nodes: {
  "START": {
    "details": "Ein Nutzer möchte auf das Unternehmensregister zugreifen.",
    "refs": [{ "label": "§13 I S.1", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "Q1": {
    "details": "Geht es um den Zugriff auf unmittelbar zugänglich gemachte Daten (§ 8b III S.1 HGB) oder auf Bekanntmachungen (§ 8b II Nr. 11, 12 HGB)?"
  },
  "FREI": {
    "details": "Für diesen Zugriff ist keine vorherige Registrierung erforderlich.",
    "refs": [{ "label": "§13 I S.2", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "SUCHE": {
    "details": "Die Suche ist nach allen eingestellten Daten sowie über die Indexdaten möglich.",
    "refs": [{ "label": "§14", "href": "{{ELI}}#art-z14_abs-z" }]
  },
  "KOPIE": {
    "details": "Ausdruck oder elektronische Kopie möglich, gekennzeichnet mit „Auszug aus dem Unternehmensregister“ und dem Erstellungsdatum.",
    "refs": [{ "label": "§13 III", "href": "{{ELI}}#art-z13_abs-z3" }]
  },
  "Q2": {
    "details": "Geht es um den Zugriff auf die Originaldaten der Register- oder Insolvenzeintragungen über die Suchergebnisse (§ 8b II Nr. 1 bis 3, 11, 12 HGB)?",
    "refs": [{ "label": "§13 II S.1", "href": "{{ELI}}#art-z13_abs-z2" }]
  },
  "ORIG": {
    "details": "Der Zugang wird über die Landesjustizverwaltungen eröffnet; einheitliche Darstellung mit Hinweis auf den Originalbestand der Register.",
    "refs": [{ "label": "§13 II S.2-3", "href": "{{ELI}}#art-z13_abs-z2" }]
  },
  "Q3": {
    "details": "Wird lediglich die Übermittlung einer Kopie dauerhaft hinterlegter Unterlagen beantragt?",
    "refs": [{ "label": "§13 IV S.1", "href": "{{ELI}}#art-z13_abs-z4" }]
  },
  "REG": {
    "details": "Eine vorherige Registrierung ist erforderlich.",
    "refs": [{ "label": "§13 IV S.1", "href": "{{ELI}}#art-z13_abs-z4" }]
  },
  "UEBERM": {
    "details": "Elektronische Übermittlung, gekennzeichnet mit „Auszug aus dem Unternehmensregister“ und dem Hinterlegungsdatum.",
    "refs": [{ "label": "§13 IV S.2-3", "href": "{{ELI}}#art-z13_abs-z4" }]
  },
  "SONST": {
    "details": "Kein gesonderter Zugriffsweg nach dieser Verordnung."
  }
}
---
flowchart TD
    START(["Zugriff auf das<br/>Unternehmensregister"])
    Q1{"Unmittelbar zugängliche<br/>Daten?"}
    FREI["Keine Registrierung nötig"]
    SUCHE["Suche"]
    KOPIE(["Ausdruck oder Kopie"])
    Q2{"Originaldaten?"}
    ORIG(["Zugang über<br/>Landesjustizverwaltungen"])
    Q3{"Kopie hinterlegter<br/>Unterlagen?"}
    REG["Registrierung erforderlich"]
    UEBERM(["Elektronische Übermittlung"])
    SONST(["Kein gesonderter Zugriffsweg"])

    START --> Q1
    Q1 -->|Ja| FREI
    FREI --> SUCHE
    SUCHE --> KOPIE
    Q1 -->|Nein| Q2
    Q2 -->|Ja| ORIG
    Q2 -->|Nein| Q3
    Q3 -->|Ja| REG
    REG --> UEBERM
    Q3 -->|Nein| SONST

    style KOPIE fill:#d4edda,stroke:#2d8a4a
    style ORIG fill:#d4edda,stroke:#2d8a4a
    style UEBERM fill:#d4edda,stroke:#2d8a4a
    style SONST fill:#f8d7da,stroke:#c0392b
`;export{e as default};