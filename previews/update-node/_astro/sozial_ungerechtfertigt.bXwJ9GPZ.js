var e=`---
summary: "Die schrittweise Prüfung nach dem KSchG, ob eine betriebs-, personen- oder verhaltensbedingte Kündigung sozial gerechtfertigt ist, einschließlich Weiterbeschäftigungsmöglichkeit, Betriebsratswiderspruch, Namensliste und Sozialauswahl."
nodes: {
  "Start": {
    "details": "Prüfung, ob die Kündigung sozial ungerechtfertigt ist.",
    "refs": [{ "label": "§1 II, III", "href": "{{ELI}}#art-z1" }]
  },
  "G1": {
    "details": "Liegt ein personen-, verhaltens- oder betriebsbedingter Kündigungsgrund vor? Die Beweislast trägt der Arbeitgeber.",
    "refs": [{ "label": "§1 II S.1, S.4", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "R1": {
    "details": "Verstößt die Kündigung gegen eine Auswahlrichtlinie nach § 95 BetrVG bzw. eine entsprechende Richtlinie im öffentlichen Dienst?",
    "refs": [{ "label": "§1 II S.2 Nr.1a/2a", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "W1": {
    "details": "Ist eine Weiterbeschäftigung an einem anderen Arbeitsplatz möglich, ggf. nach zumutbarer Umschulung oder Fortbildung oder zu geänderten Arbeitsbedingungen mit Zustimmung des Arbeitnehmers?",
    "refs": [{ "label": "§1 II S.2/3", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "BRW": {
    "details": "Hat der Betriebsrat bzw. die Personalvertretung form- und fristgerecht widersprochen (§ 102 II BetrVG)?"
  },
  "ArtGrund": {
    "details": "Ist der Kündigungsgrund betriebsbedingt oder personen- bzw. verhaltensbedingt?"
  },
  "SG1": {
    "details": "Sozial gerechtfertigt, vorbehaltlich der Form- und Fristvorschriften."
  },
  "NL": {
    "details": "Sind die zu kündigenden Arbeitnehmer in einem Interessenausgleich bei einer Betriebsänderung (§ 111 BetrVG) namentlich bezeichnet? Das gilt nur, solange sich die Sachlage seither nicht wesentlich geändert hat.",
    "refs": [{ "label": "§1 V", "href": "{{ELI}}#art-z1_abs-z5" }]
  },
  "VB": {
    "details": "Es wird vermutet, dass dringende betriebliche Erfordernisse vorliegen.",
    "refs": [{ "label": "§1 V S.1", "href": "{{ELI}}#art-z1_abs-z5" }]
  },
  "SA": {
    "details": "Wurden die Kriterien der Sozialauswahl (Dauer der Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten, Schwerbehinderung) hinreichend berücksichtigt? Die Beweislast trägt der Arbeitnehmer.",
    "refs": [{ "label": "§1 III S.1, S.3", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "SAG": {
    "details": "Die Sozialauswahl kann nur auf grobe Fehlerhaftigkeit überprüft werden.",
    "refs": [{ "label": "§1 V S.2", "href": "{{ELI}}#art-z1_abs-z5" }]
  },
  "AUSN": {
    "details": "Ausnahme: Liegt die Weiterbeschäftigung im berechtigten betrieblichen Interesse (Kenntnisse, Fähigkeiten, Personalstruktur)?",
    "refs": [{ "label": "§1 III S.2", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "GEW": {
    "details": "Ist die Gewichtung der sozialen Gesichtspunkte durch Tarifvertrag, Betriebsvereinbarung oder Richtlinie festgelegt?",
    "refs": [{ "label": "§1 IV", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "SG3": {
    "details": "Sozial gerechtfertigt; die gerichtliche Kontrolle ist auf grobe Fehlerhaftigkeit beschränkt.",
    "refs": [{ "label": "§1 IV", "href": "{{ELI}}#art-z1_abs-z4" }]
  }
}
---
flowchart TD
    Start(["Kündigung sozial<br/>ungerechtfertigt?"])
    G1{"Kündigungsgrund?"}
    SU1(["Sozial ungerechtfertigt,<br/>Kündigung unwirksam"])
    R1{"Verstoß gegen<br/>Auswahlrichtlinie?"}
    SU2(["Sozial ungerechtfertigt,<br/>Kündigung unwirksam"])
    W1{"Weiterbeschäftigung<br/>möglich?"}
    BRW{"Widerspruch des<br/>Betriebsrats?"}
    SU3(["Sozial ungerechtfertigt,<br/>Kündigung unwirksam"])
    ArtGrund{"Art des Grundes?"}
    SG1(["Sozial gerechtfertigt"])
    NL{"Namensliste?"}
    VB["Vermutung dringender<br/>Erfordernisse"]
    SA{"Sozialauswahl<br/>ausreichend?"}
    SAG{"Prüfung nur auf<br/>grobe Fehler"}
    SU4(["Sozial ungerechtfertigt,<br/>Kündigung unwirksam"])
    SG2(["Sozial gerechtfertigt"])
    AUSN{"Berechtigtes betriebliches<br/>Interesse?"}
    GEW{"Gewichtung festgelegt?"}
    SG3(["Sozial gerechtfertigt"])

    Start --> G1
    G1 -->|Nein| SU1
    G1 -->|Ja| R1
    R1 -->|Ja| SU2
    R1 -->|Nein| W1
    W1 -->|Nein| ArtGrund
    W1 -->|Ja| BRW
    BRW -->|Ja| SU3
    BRW -->|Nein| ArtGrund
    ArtGrund -->|"personen-/ verhaltensbedingt"| SG1
    ArtGrund -->|betriebsbedingt| NL
    NL -->|"Ja, Sachlage unverändert"| VB
    NL -->|"Nein oder Sachlage geändert"| SA
    VB --> SAG
    SAG -->|grob fehlerhaft| SU4
    SAG -->|"nicht grob fehlerhaft"| SG2
    SA -->|Nein| AUSN
    AUSN -->|Ja| SG2
    AUSN -->|Nein| SU4
    SA -->|Ja| GEW
    GEW -->|Ja| SG3
    GEW -->|Nein| SG2

    style SU1 fill:#f8d7da,stroke:#c0392b
    style SU2 fill:#f8d7da,stroke:#c0392b
    style SU3 fill:#f8d7da,stroke:#c0392b
    style SU4 fill:#f8d7da,stroke:#c0392b
    style SG1 fill:#d4edda,stroke:#2d8a4a
    style SG2 fill:#d4edda,stroke:#2d8a4a
    style SG3 fill:#d4edda,stroke:#2d8a4a
    style VB fill:#fff3cd,stroke:#c9a227
`;export{e as default};