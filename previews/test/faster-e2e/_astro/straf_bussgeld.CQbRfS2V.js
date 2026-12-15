var e=`---
summary: "Wie ein Verstoß gegen das KCanG als Ordnungswidrigkeit oder Straftat eingeordnet wird und welche Bußgeld- bzw. Strafrahmen, einschließlich besonders schwerer und qualifizierter Fälle sowie möglicher Strafmilderung, greifen."
nodes: {
  "Q1": {
    "details": "Ist der Verstoß im Bußgeldkatalog des § 36 Abs. 1 (z.B. Besitz von 25-30 g bzw. 50-60 g über den Grenzmengen, Werbeverbot, Meldepflichten) oder im Straftatenkatalog des § 34 Abs. 1 erfasst?",
    "refs": [
      { "label": "§36 Abs.1", "href": "{{ELI}}#art-z36_abs-z1" },
      { "label": "§34 Abs.1", "href": "{{ELI}}#art-z34_abs-z1" }
    ]
  },
  "OWI": {
    "refs": [{ "label": "§36 Abs.1", "href": "{{ELI}}#art-z36_abs-z1" }]
  },
  "BUSSGELD": {
    "details": "Liegt ein Verstoß nach Nr. 1-6, 8-10, 12, 13, 13a, 15, 16, 18, 20-24, 28, 29 oder 31 vor?"
  },
  "BG30": {
    "refs": [{ "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" }]
  },
  "BG10": {
    "refs": [{ "label": "§36 Abs.2", "href": "{{ELI}}#art-z36_abs-z2" }]
  },
  "Q2": {
    "details": "Ist die Schuld gering, besteht kein öffentliches Interesse an der Verfolgung, und betrifft die Tat nur den Eigenkonsum in geringer Menge (§ 34 Abs. 1, 2 oder 5)?",
    "refs": [
      { "label": "§34 Abs.1, 2 o. 5", "href": "{{ELI}}#art-z34" },
      { "label": "§35a Abs.1", "href": "{{ELI}}#art-z35a_abs-z1" }
    ]
  },
  "ABSEHEN": {
    "details": "Die Staatsanwaltschaft kann von der Verfolgung absehen.",
    "refs": [{ "label": "§35a Abs.1", "href": "{{ELI}}#art-z35a_abs-z1" }]
  },
  "Q3": {
    "details": "Ist ein Regelbeispiel eines besonders schweren Falls erfüllt: gewerbsmäßig, Gesundheitsgefährdung mehrerer Personen, Abgabe oder Verabreichung an ein Kind oder einen Jugendlichen durch eine Person über 21 Jahre, nicht geringe Menge?",
    "refs": [{ "label": "§34 Abs.3", "href": "{{ELI}}#art-z34_abs-z3" }]
  },
  "STRAF1": {
    "details": "Freiheitsstrafe bis 3 Jahre oder Geldstrafe; bei Fahrlässigkeit (Nr. 3-13, 15, 16) bis 1 Jahr oder Geldstrafe.",
    "refs": [
      { "label": "§34 Abs.1", "href": "{{ELI}}#art-z34_abs-z1" },
      { "label": "§34 Abs.5", "href": "{{ELI}}#art-z34_abs-z5" }
    ]
  },
  "Q4": {
    "details": "Ist ein Qualifikationstatbestand nach § 34 Abs. 4 erfüllt: gewerbsmäßige Abgabe an Kinder, Bestimmen einer Person unter 18 Jahren, bandenmäßig mit nicht geringer Menge, mit Schusswaffe?",
    "refs": [{ "label": "§34 Abs.4", "href": "{{ELI}}#art-z34_abs-z4" }]
  },
  "STRAF2": {
    "refs": [{ "label": "§34 Abs.3", "href": "{{ELI}}#art-z34_abs-z3" }]
  },
  "STRAF3": {
    "details": "Freiheitsstrafe nicht unter 2 Jahren; in minder schweren Fällen 3 Monate bis 5 Jahre.",
    "refs": [{ "label": "§34 Abs.4", "href": "{{ELI}}#art-z34_abs-z4" }]
  },
  "Q5": {
    "details": "Offenbart der Täter freiwillig sein Wissen zur Aufklärung zusammenhängender Taten oder verhindert er rechtzeitig eine geplante Tat nach § 34 Abs. 3 oder 4?",
    "refs": [
      { "label": "§34 Abs.3/4", "href": "{{ELI}}#art-z34" },
      { "label": "§35", "href": "{{ELI}}#art-z35_abs-z" }
    ]
  },
  "MILDERUNG": {
    "details": "Das Gericht kann die Strafe mildern (§ 49 Abs. 1 StGB) oder, bei Freiheitsstrafe bis 3 Jahre, von Strafe absehen.",
    "refs": [{ "label": "§35", "href": "{{ELI}}#art-z35_abs-z" }]
  }
}
---
flowchart TD
    Start(["Verstoß gegen das KCanG<br/>festgestellt"])
    Q1{"Bußgeld- oder<br/>Straftatenkatalog?"}
    OWI["Ordnungswidrigkeit"]
    BUSSGELD{"Höherer Bußgeldrahmen?"}
    BG30(["Bußgeld bis 30.000 €"])
    BG10(["Bußgeld bis 10.000 €"])
    Q2{"Eigenkonsum, geringe<br/>Schuld?"}
    ABSEHEN(["Absehen von der<br/>Verfolgung möglich"])
    Q3{"Besonders schwerer Fall?"}
    STRAF1["Freiheitsstrafe bis 3 Jahre<br/>oder Geldstrafe"]
    Q4{"Qualifikationstatbestand?"}
    STRAF2["Freiheitsstrafe von<br/>3 Monaten bis 5 Jahren"]
    STRAF3["Freiheitsstrafe nicht<br/>unter 2 Jahren"]
    Q5{"Aufklärungs- oder<br/>Verhinderungshilfe?"}
    MILDERUNG(["Strafmilderung möglich"])
    ENDSTRAF(["Strafmaß wie festgestellt"])

    Start --> Q1
    Q1 -->|"Nur Bußgeldkatalog"| OWI
    OWI --> BUSSGELD
    BUSSGELD -->|Ja| BG30
    BUSSGELD -->|Nein| BG10
    Q1 -->|Straftatenkatalog| Q2
    Q2 -->|Ja| ABSEHEN
    Q2 -->|Nein| Q3
    Q3 -->|Nein| STRAF1
    Q3 -->|Ja| Q4
    Q4 -->|Nein| STRAF2
    Q4 -->|Ja| STRAF3
    STRAF1 --> Q5
    STRAF2 --> Q5
    STRAF3 --> Q5
    Q5 -->|Ja| MILDERUNG
    Q5 -->|Nein| ENDSTRAF

    style BG30 fill:#fff3cd,stroke:#c9a227
    style BG10 fill:#fff3cd,stroke:#c9a227
    style ABSEHEN fill:#d4edda,stroke:#2d8a4a
    style MILDERUNG fill:#d4edda,stroke:#2d8a4a
    style STRAF1 fill:#f8d7da,stroke:#c0392b
    style STRAF2 fill:#f8d7da,stroke:#c0392b
    style STRAF3 fill:#f8d7da,stroke:#c0392b
    style ENDSTRAF fill:#f8d7da,stroke:#c0392b
`;export{e as default};