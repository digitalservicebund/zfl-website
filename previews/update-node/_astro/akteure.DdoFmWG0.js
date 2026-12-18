var e=`---
summary: "Die Akteure des Arbeitnehmererfindungsrechts: Arbeitnehmer und Arbeitgeber mit ihren wechselseitigen Pflichten, die Schiedsstelle beim Deutschen Patent- und Markenamt als zentrale Streitschlichtungsstelle sowie die Stellen, die sie besetzen, Richtlinien erlassen oder über Klagen entscheiden."
nodes: {
  "SST": {
    "details": [
      { "text": "beim Deutschen Patent- und Markenamt errichtet", "refs": [{ "label": "§29 I", "href": "{{ELI}}#art-z29_abs-z1" }] },
      { "text": "versucht in Streitfällen eine gütliche Einigung", "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }] },
      { "text": "macht einen begründeten Einigungsvorschlag", "refs": [{ "label": "§34 II", "href": "{{ELI}}#art-z34_abs-z2" }] },
      { "text": "an Weisungen nicht gebunden", "refs": [{ "label": "§30 VI", "href": "{{ELI}}#art-z30_abs-z6" }] }
    ]
  },
  "AN": {
    "details": [
      { "text": "meldet Diensterfindungen", "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }] },
      { "text": "teilt freie Erfindungen mit", "refs": [{ "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }] },
      { "text": "Anspruch auf angemessene Vergütung", "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }] },
      { "text": "Geheimhaltung bis zum Freiwerden", "refs": [{ "label": "§24 II", "href": "{{ELI}}#art-z24_abs-z2" }] },
      { "text": "kann die Schiedsstelle anrufen", "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }] }
    ]
  },
  "AG": {
    "details": [
      { "text": "Inanspruchnahme oder Freigabe", "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }] },
      { "text": "Pflicht zur Schutzrechtsanmeldung", "refs": [{ "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }] },
      { "text": "setzt die Vergütung fest", "refs": [{ "label": "§12 III", "href": "{{ELI}}#art-z12_abs-z3" }] },
      { "text": "Geheimhaltung gemeldeter Erfindungen", "refs": [{ "label": "§24 I", "href": "{{ELI}}#art-z24_abs-z1" }] },
      { "text": "kann die Schiedsstelle anrufen", "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }] }
    ]
  },
  "InsV": {
    "details": [
      { "text": "zahlt bei Verwertung die Vergütung aus der Masse", "refs": [{ "label": "§27 Nr. 2", "href": "{{ELI}}#art-z27_abs-z" }] },
      { "text": "bietet die Erfindung sonst dem Arbeitnehmer an", "refs": [{ "label": "§27 Nr. 3", "href": "{{ELI}}#art-z27_abs-z" }] }
    ]
  },
  "Spitz": {
    "details": [
      { "text": "vor Erlass der Vergütungsrichtlinien angehört", "refs": [{ "label": "§11", "href": "{{ELI}}#art-z11_abs-z" }] },
      { "text": "reichen Vorschlagslisten für Beisitzer ein", "refs": [{ "label": "§30 IV", "href": "{{ELI}}#art-z30_abs-z4" }] }
    ]
  },
  "BMJV": {
    "details": [
      { "text": "beruft den Vorsitzenden für vier Jahre", "refs": [{ "label": "§30 II", "href": "{{ELI}}#art-z30_abs-z2" }] },
      { "text": "erlässt Durchführungsbestimmungen im Einvernehmen mit dem BMAS", "refs": [{ "label": "§45", "href": "{{ELI}}#art-z45_abs-z" }] }
    ]
  },
  "BMAS": {
    "details": [
      { "text": "erlässt Vergütungsrichtlinien nach Anhörung der Spitzenorganisationen", "refs": [{ "label": "§11", "href": "{{ELI}}#art-z11_abs-z" }] }
    ]
  },
  "PDPMA": {
    "details": [
      { "text": "beruft Beisitzer für den Streitfall", "refs": [{ "label": "§30 III", "href": "{{ELI}}#art-z30_abs-z3" }] },
      { "text": "bestellt Beisitzer aus Vorschlagslisten", "refs": [{ "label": "§30 IV", "href": "{{ELI}}#art-z30_abs-z4" }] },
      { "text": "Dienstaufsicht über den Vorsitzenden", "refs": [{ "label": "§30 VI", "href": "{{ELI}}#art-z30_abs-z6" }] }
    ]
  },
  "Gericht": {
    "details": [
      { "text": "ausschließlich zuständig für Erfindungsstreitigkeiten", "refs": [{ "label": "§39 I", "href": "{{ELI}}#art-z39_abs-z1" }] },
      { "text": "Klage grundsätzlich erst nach dem Schiedsverfahren", "refs": [{ "label": "§37 I", "href": "{{ELI}}#art-z37_abs-z1" }] }
    ]
  }
}
---
flowchart TD
    SST["<b>Schiedsstelle</b><br/>gütliche Einigung"]

    subgraph Parteien["Arbeitsverhältnis"]
        AN["<b>Arbeitnehmer</b>"]
        AG["<b>Arbeitgeber</b>"]
        InsV["<b>Insolvenzverwalter</b>"]
    end

    subgraph Bund["Richtlinien und Besetzung der Schiedsstelle"]
        Spitz["<b>Spitzenorganisationen der<br/>Arbeitgeber und Arbeitnehmer,<br/>Gewerkschaften</b>"]
        BMJV["<b>Bundesministerium der Justiz<br/>und für Verbraucherschutz</b>"]
        BMAS["<b>Bundesministerium für<br/>Arbeit und Soziales</b><br/>Vergütungsrichtlinien"]
        PDPMA["<b>Präsident des Deutschen<br/>Patent- und Markenamts</b>"]
    end

    subgraph Justiz["Gerichtsbarkeit"]
        Gericht["<b>Für Patentstreitsachen<br/>zuständige Gerichte</b>"]
    end

    AN -->|"Meldung, Mitteilung"| AG
    AG -->|"Inanspruchnahme, Vergütung"| AN
    AN & AG -->|"rufen an"| SST
    BMJV -->|"beruft Vorsitzenden"| SST
    PDPMA -->|"beruft Beisitzer"| SST
    Spitz -->|"Vorschlagslisten"| PDPMA
    BMAS -->|"hört an"| Spitz
    BMAS -->|"Einvernehmen"| BMJV
    AN & AG -->|"Klage"| Gericht
    InsV -->|"Angebot, Vergütung"| AN

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class SST zentral
    class PDPMA,Gericht behoerde
    class AN,AG,Spitz,InsV privat
    class BMJV,BMAS parlament
`;export{e as default};