var e=`---
summary: "Wann ein Diensteanbieter nach §7 DDG für rechtswidrige Nutzerhandlungen von der Haftung freigestellt ist und unter welchen Voraussetzungen ein Rechtsinhaber stattdessen einen Sperrungsanspruch nach §8 DDG gegen den Anbieter durchsetzen kann."
nodes: {
  "S": {
    "details": "Ein Nutzer begeht über einen digitalen Dienst eine rechtswidrige Handlung, z.B. eine Verletzung geistigen Eigentums."
  },
  "Q1": {
    "details": "Ist der Diensteanbieter nach Art. 4-6 VO (EU) 2022/2065 von der Haftung freigestellt (Mere-Conduit- oder Hosting-Privileg)?",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "Z1": {
    "details": "Kein Haftungsprivileg nach dem DDG; die allgemeinen Haftungsvorschriften gelten uneingeschränkt."
  },
  "Q2": {
    "details": "Arbeitet der Diensteanbieter absichtlich mit dem Nutzer zusammen, um die rechtswidrige Handlung zu begehen?",
    "refs": [{ "label": "§7 III S.2", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "Z2": {
    "details": "Das Haftungsprivileg entfällt: Schadensersatz-, Beseitigungs- und Unterlassungsansprüche sowie Kostenerstattung sind möglich.",
    "refs": [{ "label": "§7 III S.2", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "T1": {
    "details": "Kein Schadensersatz-, Beseitigungs- oder Unterlassungsanspruch gegen den Diensteanbieter und keine Kostenerstattung, auch bei unentgeltlichem oder öffentlichem Dienst. Gerichtliche oder behördliche Anordnungen zur Entfernung oder Sperrung von Informationen nach den allgemeinen Gesetzen bleiben unberührt.",
    "refs": [
      { "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" },
      { "label": "§7 IV", "href": "{{ELI}}#art-z7_abs-z4" },
      { "label": "§8 IV S.2", "href": "{{ELI}}#art-z8_abs-z4" }
    ]
  },
  "Q3": {
    "details": "Geht es um eine Verletzung des Rechts am geistigen Eigentum durch Übermittlung von Informationen oder Vermittlung des Netzzugangs (z.B. WLAN-Access-Dienst)?",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z3": {
    "details": "Kein Sperrungsanspruch nach §8.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Q4": {
    "details": "Besteht für den Rechtsinhaber keine andere Möglichkeit, der Rechtsverletzung abzuhelfen?",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Z4": {
    "details": "Der Sperrungsanspruch ist subsidiär und damit ausgeschlossen.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "Q5": {
    "details": "Ist die verlangte Sperrung dem Diensteanbieter zumutbar und verhältnismäßig?",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "Z5": {
    "details": "Kein Anspruch auf die verlangte Sperrung.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "Z6": {
    "details": "Anspruch auf Sperrung der Nutzung der Information, um die Wiederholung der Rechtsverletzung zu verhindern. Kostenerstattung nur bei bewusster Kollusion.",
    "refs": [
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§8 III", "href": "{{ELI}}#art-z8_abs-z3" }
    ]
  }
}
---
flowchart TD
    S(["Rechtswidrige Nutzerhandlung"])
    Q1{"Haftungsprivileg<br/>nach DSA?"}
    Z1(["Allgemeine Haftung"])
    Q2{"Arbeitet absichtlich mit<br/>Nutzer zusammen?"}
    Z2(["Haftungsprivileg entfällt"])
    T1["Keine Ansprüche gegen<br/>den Diensteanbieter"]
    Q3{"Verletzung geistigen<br/>Eigentums?"}
    Z3(["Kein Sperrungsanspruch"])
    Q4{"Keine andere<br/>Abhilfemöglichkeit?"}
    Z4(["Sperrungsanspruch<br/>ausgeschlossen"])
    Q5{"Sperrung zumutbar und<br/>verhältnismäßig?"}
    Z5(["Kein Anspruch auf<br/>die verlangte Sperrung"])
    Z6(["Anspruch auf Sperrung"])

    S --> Q1
    Q1 -->|Nein| Z1
    Q1 -->|Ja| Q2
    Q2 -->|Ja| Z2
    Q2 -->|Nein| T1
    T1 --> Q3
    Q3 -->|Nein| Z3
    Q3 -->|Ja| Q4
    Q4 -->|Nein| Z4
    Q4 -->|Ja| Q5
    Q5 -->|Nein| Z5
    Q5 -->|Ja| Z6

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f8d7da,stroke:#c0392b
    style Z5 fill:#f8d7da,stroke:#c0392b
    style Z6 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};