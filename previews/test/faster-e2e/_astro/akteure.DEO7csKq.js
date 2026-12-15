var e=`---
summary: "Die Akteure des Lieferkettensorgfaltspflichtengesetzes: das verpflichtete Unternehmen mit seinen Zulieferern, das Bundesamt für Wirtschaft und Ausfuhrkontrolle als Kontrollbehörde samt Aufsicht, betroffene Personen, Gewerkschaften und Nichtregierungsorganisationen sowie öffentliche Auftraggeber."
nodes: {
  "UN": {
    "details": [
      { "text": "ab 1.000 Arbeitnehmern im Inland", "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "Sorgfaltspflichten in der Lieferkette", "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }] },
      { "text": "Grundsatzerklärung der Unternehmensleitung", "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }] },
      { "text": "jährlicher Bericht, beim BAFA einzureichen", "refs": [{ "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" }, { "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }] }
    ]
  },
  "BAFA": {
    "details": [
      { "text": "zuständig für Kontrolle und Durchsetzung", "refs": [{ "label": "§19 I", "href": "{{ELI}}#art-z19_abs-z1" }] },
      { "text": "prüft die Berichte", "refs": [{ "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }] },
      { "text": "Kontrolle und Anordnungen gegenüber dem Unternehmen", "refs": [{ "label": "§15", "href": "{{ELI}}#art-z15" }] },
      { "text": "veröffentlicht Handreichungen", "refs": [{ "label": "§20", "href": "{{ELI}}#art-z20" }] },
      { "text": "Bußgeldbehörde", "refs": [{ "label": "§24 V", "href": "{{ELI}}#art-z24_abs-z5" }] }
    ]
  },
  "BMWi": {
    "details": [
      { "text": "Rechts- und Fachaufsicht über das BAFA", "refs": [{ "label": "§19 I S.2", "href": "{{ELI}}#art-z19_abs-z1" }] },
      { "text": "übt die Aufsicht im Einvernehmen mit dem BMAS aus", "refs": [{ "label": "§19 I S.3", "href": "{{ELI}}#art-z19_abs-z1" }] }
    ]
  },
  "BMAS": {
    "details": [
      { "text": "Verordnungsermächtigungen (auch nach § 9 IV und § 13 III)", "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }] }
    ]
  },
  "AA": {
    "details": [
      { "text": "Zustimmung zu Handreichungen des BAFA bei außenpolitischen Belangen", "refs": [{ "label": "§20 S.2", "href": "{{ELI}}#art-z20" }] }
    ]
  },
  "OA": {
    "details": [
      { "text": "nach §§ 99, 100 GWB; schließen Unternehmen von Vergabeverfahren aus", "refs": [{ "label": "§22 I", "href": "{{ELI}}#art-z22_abs-z1" }] }
    ]
  },
  "MRB": {
    "details": [
      { "text": "vom Unternehmen benannt, etwa ein Menschenrechtsbeauftragter; die Geschäftsleitung informiert sich jährlich über ihre Arbeit", "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }] }
    ]
  },
  "UZ": {
    "details": [
      { "text": "Vertragspartner mit notwendigen Zulieferungen", "refs": [{ "label": "§2 VII", "href": "{{ELI}}#art-z2_abs-z7" }] },
      { "text": "Präventionsmaßnahmen des Unternehmens, Abhilfe nach § 7", "refs": [{ "label": "§6 IV", "href": "{{ELI}}#art-z6_abs-z4" }] }
    ]
  },
  "MZ": {
    "details": [
      { "text": "sonstige Unternehmen mit notwendigen Zulieferungen", "refs": [{ "label": "§2 VIII", "href": "{{ELI}}#art-z2_abs-z8" }] },
      { "text": "Maßnahmen des Unternehmens bei substantiierter Kenntnis", "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }] }
    ]
  },
  "BP": {
    "details": [
      { "text": "Hinweise und Beschwerden im Beschwerdeverfahren des Unternehmens", "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }] },
      { "text": "Antrag auf behördliches Tätigwerden beim BAFA", "refs": [{ "label": "§14 I Nr.2", "href": "{{ELI}}#art-z14_abs-z1" }] }
    ]
  },
  "NGO": {
    "details": [
      { "text": "mit dauerhafter eigener Präsenz", "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }] },
      { "text": "von Betroffenen zur Prozessführung ermächtigt", "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }] }
    ]
  }
}
---
flowchart TD
    UN["<b>Unternehmen</b><br/>Sorgfaltspflichten"]

    subgraph Staat["Staatliche Stellen"]
        BAFA["<b>Bundesamt für Wirtschaft<br/>und Ausfuhrkontrolle</b><br/>Kontrolle und Durchsetzung"]
        BMWi["<b>Bundesministerium für<br/>Wirtschaft und Energie</b>"]
        BMAS["<b>Bundesministerium für<br/>Arbeit und Soziales</b>"]
        AA["<b>Auswärtiges Amt</b>"]
        OA["<b>Öffentliche Auftraggeber</b>"]
    end

    subgraph Lieferkette["Geschäftsbereich und Lieferkette"]
        MRB["<b>Für das Risikomanagement<br/>zuständige Person</b>"]
        UZ["<b>Unmittelbare Zulieferer</b>"]
        MZ["<b>Mittelbare Zulieferer</b>"]
    end

    subgraph Zivil["Betroffene und Zivilgesellschaft"]
        BP["<b>Betroffene und<br/>hinweisgebende Personen</b>"]
        NGO["<b>Inländische Gewerkschaften<br/>und NGOs</b>"]
    end

    BMWi -->|"Rechts- und Fachaufsicht"| BAFA
    BMWi <-->|"im Einvernehmen"| BMAS
    AA -->|"Zustimmung"| BAFA
    BAFA -->|"Kontrolle, Anordnungen"| UN
    UN -->|"benennt"| MRB
    UN -->|"Prävention, Abhilfe"| UZ
    UN -->|"anlassbezogene Maßnahmen"| MZ
    BP -->|"Hinweis, Beschwerde"| UN
    BP -->|"Antrag"| BAFA
    BP -->|"ermächtigt"| NGO
    OA -->|"Ausschluss"| UN

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class UN zentral
    class BAFA,OA behoerde
    class BMWi,BMAS,AA parlament
    class MRB,UZ,MZ,BP,NGO privat
`;export{e as default};