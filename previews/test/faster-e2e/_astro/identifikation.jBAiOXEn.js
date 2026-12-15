var e=`---
summary: "Der Ablauf der elektronischen Identifikation von Nutzern bei der Registrierung nach § 3a URV, einschließlich der Übernahme von Daten aus der Steuerberaterplattform, alternativer Identifizierungsmethoden und der jeweiligen Speicher- und Löschfristen."
nodes: {
  "START": {
    "details": "Registrierung zur Datenübermittlung für ein im Handels- oder Genossenschaftsregister eingetragenes Unternehmen.",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Q1": {
    "details": "Ist eine Schnittstelle zur Steuerberaterplattform eingerichtet und ist der Nutzer dort bereits identifiziert?",
    "refs": [{ "label": "§3a IV S.1-2", "href": "{{ELI}}#art-z3a_abs-z4" }]
  },
  "UEB": {
    "details": "Der Betreiber der Steuerberaterplattform übermittelt die Identifizierungsdaten und die SAFE-Visitenkarte über die Schnittstelle.",
    "refs": [{ "label": "§3a IV S.3-4", "href": "{{ELI}}#art-z3a_abs-z4" }]
  },
  "Q2": {
    "details": "Bestehen ernstliche Zweifel an der Richtigkeit oder Vollständigkeit der übermittelten Daten?",
    "refs": [{ "label": "§3a IV S.6", "href": "{{ELI}}#art-z3a_abs-z4" }]
  },
  "VERLASS": {
    "details": "Die registerführende Stelle darf sich auf die Richtigkeit und Vollständigkeit der übermittelten Daten verlassen.",
    "refs": [{ "label": "§3a IV S.6", "href": "{{ELI}}#art-z3a_abs-z4" }]
  },
  "NACHW": {
    "details": "Die registerführende Stelle verlangt vom Plattform-Betreiber die erforderlichen Nachweise über die erfolgte Identifizierung.",
    "refs": [{ "label": "§3a IV S.6", "href": "{{ELI}}#art-z3a_abs-z4" }]
  },
  "SPEICH": {
    "details": "Prozessnachweis und Name werden im Nutzerkonto gespeichert, ebenso die Identifizierungsdaten (Titel, Geburtsdatum, Anschrift, Dokumentenart, Zeitstempel).",
    "refs": [{ "label": "§3a II S.1-2", "href": "{{ELI}}#art-z3a_abs-z2" }]
  },
  "METHODE": {
    "details": "Elektronische Identifikation anhand 1. eID-Ausweis, eID-Karte oder Aufenthaltstitel, 2. EU-Identifizierungsmittel mit Sicherheitsniveau „hoch“ oder 3. von der registerführenden Stelle bereitgestellte Methode.",
    "refs": [{ "label": "§3a I", "href": "{{ELI}}#art-z3a_abs-z1" }]
  },
  "SOFORT": {
    "details": "Prozessnachweis, Name und die übrigen erhobenen Daten werden sofort gelöscht.",
    "refs": [{ "label": "§3a II S.5", "href": "{{ELI}}#art-z3a_abs-z2" }]
  },
  "Q3A": {
    "details": "Bestehen ernstliche Zweifel an der Rechts- oder Geschäftsfähigkeit oder an der Berechtigung zur Datenübermittlung?",
    "refs": [{ "label": "§3a III", "href": "{{ELI}}#art-z3a_abs-z3" }]
  },
  "NACHWEIS2": {
    "details": "Die registerführende Stelle verlangt die Übermittlung geeigneter Nachweise oder eine erneute Identifikation.",
    "refs": [{ "label": "§3a III", "href": "{{ELI}}#art-z3a_abs-z3" }]
  },
  "LOESCH1": {
    "details": "Die Identifizierungsdaten werden 8 Jahre nach der letzten Datenübermittlung gelöscht.",
    "refs": [{ "label": "§3a II S.2", "href": "{{ELI}}#art-z3a_abs-z2" }]
  },
  "LOESCH2": {
    "details": "Löschung 8 Jahre nach Abschluss des Identifikationsvorgangs; weitere erhobene Daten werden nach 3 Monaten gelöscht.",
    "refs": [{ "label": "§3a II S.3-4", "href": "{{ELI}}#art-z3a_abs-z2" }]
  }
}
---
flowchart TD
    START(["Registrierung zur<br/>Datenübermittlung"])
    Q1{"Bereits auf Steuerberater-<br/>plattform identifiziert?"}
    UEB["Übermittlung der<br/>Identifizierungsdaten"]
    Q2{"Ernstliche Zweifel<br/>an den Daten?"}
    VERLASS["Verlass auf die Daten"]
    NACHW["Nachweise verlangen"]
    SPEICH["Speicherung der Daten"]
    METHODE["Elektronische Identifikation"]
    ERFOLG{"Identifikation erfolgreich?"}
    SOFORT(["Sofortige Löschung"])
    Q3A{"Zweifel an Fähigkeit<br/>oder Berechtigung?"}
    NACHWEIS2["Nachweise oder erneute<br/>Identifikation verlangen"]
    Q3{"Datenübermittlung<br/>erfolgt?"}
    LOESCH1(["Löschung 8 Jahre nach<br/>letzter Übermittlung"])
    LOESCH2(["Löschung 8 Jahre<br/>nach Identifikation"])

    START --> Q1
    Q1 -->|Ja| UEB
    UEB --> Q2
    Q2 -->|Nein| VERLASS
    Q2 -->|Ja| NACHW
    VERLASS --> SPEICH
    NACHW --> SPEICH
    Q1 -->|Nein| METHODE
    METHODE --> ERFOLG
    ERFOLG -->|Ja| SPEICH
    ERFOLG -->|Nein| SOFORT
    SPEICH --> Q3A
    Q3A -->|Ja| NACHWEIS2
    Q3A -->|Nein| Q3
    NACHWEIS2 --> Q3
    Q3 -->|Ja| LOESCH1
    Q3 -->|Nein| LOESCH2

    style LOESCH1 fill:#d4edda,stroke:#2d8a4a
    style LOESCH2 fill:#d4edda,stroke:#2d8a4a
    style SOFORT fill:#f8d7da,stroke:#c0392b
`;export{e as default};