var e=`---
summary: "Wie der Anwendungsbereich des Digitale-Dienste-Gesetzes nach §1 DDG bestimmt wird, insbesondere die Abgrenzung zu Rundfunk, zu EU-Sondervorschriften und zu medienrechtlichen Bestimmungen der Länder."
nodes: {
  "A": {
    "details": "Es wird ein digitaler Dienst im Sinne der Richtlinie (EU) 2015/1535 angeboten.",
    "refs": [{ "label": "§1 IV Nr.1", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "Q1": {
    "details": "Handelt es sich um Rundfunk im Sinne der medienrechtlichen Bestimmungen der Länder?",
    "refs": [{ "label": "§1 I S.3", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Z1": {
    "details": "Das DDG ist nicht anwendbar; maßgeblich ist das Landesmedienrecht.",
    "refs": [{ "label": "§1 I S.3", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Q2": {
    "details": "Betrifft die Frage Online-Vermittlungsdienste (VO 2019/1150), die kurzfristige Vermietung (VO 2024/1028), Geoblocking (VO 2018/302) oder das Diskriminierungsverbot nach §22c II?",
    "refs": [{ "label": "§1 I S.2 Nr.1-4", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Z2": {
    "details": "Es gelten nur die jeweiligen Durchführungsvorschriften des DDG, unabhängig von der allgemeinen Diensteanbieter-Eigenschaft.",
    "refs": [{ "label": "§1 I S.2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Q3": {
    "details": "Geht es um inhalts- oder vielfaltsbezogene Anforderungen an den digitalen Dienst?",
    "refs": [{ "label": "§1 II S.1", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "Z3": {
    "details": "Maßgeblich sind die medienrechtlichen Bestimmungen der Länder, soweit DDG oder EU-Recht nichts anderes bestimmen.",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "Q4": {
    "details": "Ist der Anbieter Diensteanbieter im Sinne des §1 IV Nr.5, also Anbieter digitaler Dienste?",
    "refs": [{ "label": "§1 IV Nr.5", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "Z5": {
    "details": "Die allgemeinen Vorschriften des DDG (Teile 2-5) sind auf den Diensteanbieter anwendbar.",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  }
}
---
flowchart TD
    A(["Digitaler Dienst wird angeboten"])
    Q1{"Rundfunk?"}
    Z1(["DDG nicht anwendbar"])
    Q2{"Sonderbereich betroffen?"}
    Z2(["Nur Durchführungsvorschriften<br/>des DDG"])
    Q3{"Inhalts- oder<br/>vielfaltsbezogene Vorgabe?"}
    Z3(["Landesmedienrecht maßgeblich"])
    Q4{"Diensteanbieter?"}
    Z4(["DDG grundsätzlich nicht anwendbar"])
    Z5(["Allgemeine Vorschriften<br/>des DDG anwendbar"])

    A --> Q1
    Q1 -->|Ja| Z1
    Q1 -->|Nein| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3
    Q3 -->|Ja| Z3
    Q3 -->|Nein| Q4
    Q4 -->|Nein| Z4
    Q4 -->|Ja| Z5

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#f8d7da,stroke:#c0392b
    style Z5 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};