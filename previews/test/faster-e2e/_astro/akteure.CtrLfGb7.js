var e=`---
summary: "Die Stellen, die nach der URV am Unternehmensregister beteiligt sind – registerführende Stelle, Landesjustizverwaltungen, Betreiber des Bundesanzeigers, Veröffentlichungs- und Offenlegungspflichtige, BaFin, Bundesministerium der Justiz, BSI, Betreiber der Steuerberaterplattform und Nutzer – sowie ihre Übermittlungs-, Aufsichts- und Mitwirkungsbeziehungen."
nodes: {
  "RS": {
    "details": [
      { "text": "erstellt ein Sicherheitskonzept", "refs": [{ "label": "§2 III", "href": "{{ELI}}#art-z2_abs-z3" }] },
      { "text": "prüft übermittelte Daten, macht sie zugänglich, berichtigt und löscht sie", "refs": [{ "label": "§12", "href": "{{ELI}}#art-z12" }] },
      { "text": "kann entgeltliche Auskunftsdienstleistungen anbieten", "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }] }
    ]
  },
  "BMJ": {
    "details": [
      { "text": "Kontroll- und Aufsichtsbehörde über das Unternehmensregister", "refs": [{ "label": "§16 II S.3", "href": "{{ELI}}#art-z16_abs-z2" }] }
    ]
  },
  "BaFin": {
    "details": [
      { "text": "überwacht die Mindestqualitätsnormen für kapitalmarktrechtliche Daten", "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }] },
      { "text": "übermittelt Daten nach § 8b II Nr. 13 HGB", "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }] },
      { "text": "wirkt gegenüber dem Bundesministerium auf die Pflichterfüllung hin", "refs": [{ "label": "§16 II S.3", "href": "{{ELI}}#art-z16_abs-z2" }] }
    ]
  },
  "BSI": {
    "details": [
      { "text": "Einvernehmen zum Sicherheitskonzept der registerführenden Stelle", "refs": [{ "label": "§2 III", "href": "{{ELI}}#art-z2_abs-z3" }] }
    ]
  },
  "LJV": {
    "details": [
      { "text": "übermitteln Indexdaten (§§ 6 bis 8)", "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }] },
      { "text": "aktualisieren unverzüglich bzw. täglich", "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }] },
      { "text": "eröffnen Nutzern den Zugang zu den Originaldaten", "refs": [{ "label": "§13 II S.2", "href": "{{ELI}}#art-z13_abs-z2" }] }
    ]
  },
  "BAZ": {
    "details": [
      { "text": "übermittelt veröffentlichte Daten bis Ablauf des folgenden Arbeitstages", "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10" }] }
    ]
  },
  "VOP": {
    "details": [
      { "text": "übermitteln Daten nach Registrierung", "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }] },
      { "text": "übermitteln Rechnungslegungsunterlagen", "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }] },
      { "text": "können Berichtigung verlangen", "refs": [{ "label": "§12 I S.4", "href": "{{ELI}}#art-z12_abs-z1" }] }
    ]
  },
  "Nutzer": {
    "details": [
      { "text": "Einsichtnahme und Suche im Unternehmensregister", "refs": [{ "label": "§13", "href": "{{ELI}}#art-z13" }, { "label": "§14", "href": "{{ELI}}#art-z14_abs-z" }] },
      { "text": "Einsichtnahme ohne Registrierung", "refs": [{ "label": "§13 I S.2", "href": "{{ELI}}#art-z13_abs-z1" }] },
      { "text": "Kopien als Auszug aus dem Unternehmensregister", "refs": [{ "label": "§13 III", "href": "{{ELI}}#art-z13_abs-z3" }] }
    ]
  },
  "StB": {
    "details": [
      { "text": "dort identifizierte Nutzer brauchen keine erneute Identifikation", "refs": [{ "label": "§3a IV S.2", "href": "{{ELI}}#art-z3a_abs-z4" }] },
      { "text": "die registerführende Stelle verlangt von ihm die Identifizierungsdaten", "refs": [{ "label": "§3a IV S.3", "href": "{{ELI}}#art-z3a_abs-z4" }] }
    ]
  }
}
---
flowchart TD
    RS["<b>Registerführende Stelle</b><br/>Unternehmensregister"]

    subgraph Bund["Bund"]
        BMJ["<b>Bundesministerium der Justiz<br/>und für Verbraucherschutz</b><br/>Kontrolle und Aufsicht"]
        BaFin["<b>Bundesanstalt für<br/>Finanzdienstleistungsaufsicht</b><br/>kapitalmarktrechtliche Daten"]
        BSI["<b>Bundesamt für Sicherheit in<br/>der Informationstechnik</b>"]
    end

    subgraph Laender["Länder"]
        LJV["<b>Landesjustizverwaltungen</b><br/>Indexdaten"]
    end

    subgraph Uebermittelnde["Übermittelnde"]
        BAZ["<b>Betreiber des<br/>Bundesanzeigers</b>"]
        VOP["<b>Veröffentlichungs- und<br/>Offenlegungspflichtige oder<br/>beauftragte Dritte</b>"]
    end

    subgraph Weitere["Nutzer und Schnittstellen"]
        Nutzer["<b>Nutzer</b>"]
        StB["<b>Betreiber der<br/>Steuerberaterplattform</b>"]
    end

    LJV -->|"übermitteln Indexdaten"| RS
    BAZ -->|"übermittelt Daten"| RS
    VOP -->|"übermitteln Daten"| RS
    BaFin -->|"überwacht, übermittelt Daten"| RS
    BaFin -->|"wirkt auf Erfüllung hin"| BMJ
    BMJ -->|"Kontrolle und Aufsicht"| RS
    BSI -->|"Einvernehmen"| RS
    RS -->|"Identifizierungsdaten"| StB
    RS -->|"Einsichtnahme, Suche"| Nutzer
    LJV -->|"Zugang zu Originaldaten"| Nutzer

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class RS zentral
    class BaFin,BSI,LJV behoerde
    class BAZ,VOP,Nutzer,StB privat
    class BMJ parlament
`;export{e as default};