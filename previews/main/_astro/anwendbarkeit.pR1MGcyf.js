var e=`---
summary: "Die Prüfung, ob eine Anlage, z.B. ein Krankenhaus im Sektor Gesundheitswesen, nach dem KRITIS-Dachgesetz als kritische Anlage gilt und welche Pflichten ihren Betreiber dann treffen: Sektor, kritische Dienstleistung, Schwellenwert oder Feststellung im Einzelfall, Sektorausnahmen und Ausnahmebescheid."
nodes: {
  "START": {
    "details": "Person oder Organisation mit bestimmendem Einfluss auf eine Anlage, z. B. ein Krankenhaus. Software und IT-Dienste ohne Bezug zu physischen Prozessen fallen nur unter das BSI-Gesetz.",
    "refs": [
      { "label": "§2 Nr. 1, 2", "href": "{{ELI}}#art-z2_abs-z" },
      { "label": "§2 Nr. 2", "href": "{{ELI}}#art-z2_abs-z" }
    ]
  },
  "F1": {
    "details": "Gehört die Anlage zu einem der zehn Sektoren, z. B. Gesundheitswesen?",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "NEIN": {
    "details": "Kein Betreiber kritischer Anlagen: Das KRITIS-Dachgesetz gilt nicht."
  },
  "F2": {
    "details": "Dient die Anlage einer kritischen Dienstleistung aus der Rechtsverordnung des BMI?",
    "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "F3": {
    "details": "Sind Anlagenkategorie und Schwellenwert zum Versorgungsgrad nach der Rechtsverordnung erreicht? Regelwert sind 500 000 von der Anlage zu versorgende Einwohner; manche Kategorien gelten unabhängig vom Schwellenwert.",
    "refs": [
      { "label": "§5 I S.1 Nr. 1, 2, 4", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 II S.2", "href": "{{ELI}}#art-z5_abs-z2" },
      { "label": "§5 I S.1 Nr. 4", "href": "{{ELI}}#art-z5_abs-z1" }
    ]
  },
  "F4": {
    "details": "Stellt das BMI im Einzelfall fest, dass die Anlage trotzdem nicht erheblich ist?",
    "refs": [{ "label": "§5 III S.2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "F5": {
    "details": "Hat das BMI oder das Land die Erheblichkeit im Einzelfall festgestellt? Die zuständigen Behörden machen Vorschläge; das BMI stellt im Einvernehmen mit dem Bundesressort bzw. im Benehmen mit dem Landesministerium fest. Das BBK teilt die Feststellung dem Betreiber mit.",
    "refs": [
      { "label": "§5 III S.1", "href": "{{ELI}}#art-z5_abs-z3" },
      { "label": "§5 VII", "href": "{{ELI}}#art-z5_abs-z7" },
      { "label": "§5 IV", "href": "{{ELI}}#art-z5_abs-z4" },
      { "label": "§5 V", "href": "{{ELI}}#art-z5_abs-z5" }
    ]
  },
  "KRIT": {
    "refs": [{ "label": "§2 Nr. 3", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "F6": {
    "details": "Hat das BMI einen Ausnahmebescheid erteilt (nationale Sicherheit, Verteidigung, Strafverfolgung)? Der Bescheid kann einfach oder erweitert sein.",
    "refs": [{ "label": "§22 I", "href": "{{ELI}}#art-z22_abs-z1" }]
  },
  "BEFREIT": {
    "details": "Insgesamt von den Pflichten befreit.",
    "refs": [{ "label": "§22 III", "href": "{{ELI}}#art-z22_abs-z3" }]
  },
  "TEIL": {
    "details": "Für diese Tätigkeiten von den Pflichten nach §§ 12, 13 und 18 befreit.",
    "refs": [{ "label": "§22 II", "href": "{{ELI}}#art-z22_abs-z2" }]
  },
  "F7": {
    "details": "Gehört die Anlage zum Sektor Finanzwesen (DORA), IT und TK, Sozialversicherung oder Siedlungsabfall?",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "EINGESCHR": {
    "details": "Unter anderem §§ 9, 10, 12-16, 18 und 20 gelten nicht (§ 12 gilt für Sozialversicherung und Siedlungsabfall); die Registrierung nach § 8 bleibt.",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "PFLICHT": {
    "details": "Registrierung binnen 3 Monaten; Risikoanalyse ab 9 Monaten, Resilienzmaßnahmen, Meldewesen und Geschäftsleitungspflichten ab 10 Monaten nach Registrierung.",
    "refs": [
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§8 VII", "href": "{{ELI}}#art-z8_abs-z7" }
    ]
  }
}
---
flowchart TD
    START(["Bestimmender Einfluss<br/>auf eine Anlage"])
    F1{"Einer der zehn Sektoren?"}
    NEIN(["Kein Betreiber<br/>kritischer Anlagen"])
    F2{"Kritische Dienstleistung?"}
    F3{"Schwellenwert erreicht?"}
    F4{"Im Einzelfall nicht<br/>erheblich?"}
    F5{"Erheblichkeit im Einzelfall<br/>festgestellt?"}
    KRIT["Kritische Anlage"]
    F6{"Ausnahmebescheid?"}
    BEFREIT(["Von allen Pflichten befreit"])
    TEIL["Teilweise befreit"]
    F7{"Sektorausnahme?"}
    EINGESCHR(["Eingeschränkte Pflichten"])
    PFLICHT(["Betreiber mit allen Pflichten"])

    START --> F1
    F1 -->|Nein| NEIN
    F1 -->|Ja| F2
    F2 -->|Nein| NEIN
    F2 -->|Ja| F3
    F3 -->|Ja| F4
    F3 -->|Nein| F5
    F4 -->|Ja| NEIN
    F4 -->|Nein| KRIT
    F5 -->|Ja| KRIT
    F5 -->|Nein| NEIN
    KRIT --> F6
    F6 -->|"Ja: erweitert"| BEFREIT
    F6 -->|"Ja: einfach"| TEIL
    F6 -->|Nein| F7
    TEIL --> F7
    F7 -->|Ja| EINGESCHR
    F7 -->|"Nein, z.B.<br/>Gesundheitswesen"| PFLICHT

    style NEIN fill:#f8d7da,stroke:#c0392b
    style BEFREIT fill:#f8d7da,stroke:#c0392b
    style TEIL fill:#fff3cd,stroke:#c9a227
    style EINGESCHR fill:#fff3cd,stroke:#c9a227
    style PFLICHT fill:#d4edda,stroke:#2d8a4a
`;export{e as default};