var e=`---
summary: "Die Teilnahmevoraussetzungen von Kindern und Jugendlichen an öffentlichen Filmveranstaltungen nach §11 JuSchG in Abhängigkeit von Altersfreigabe, Alter und erforderlicher Begleitung."
nodes: {
  "Q1": {
    "details": "Ist der Film für diese Altersstufe freigegeben und gekennzeichnet, oder ist er als Info- oder Lehrprogramm gekennzeichnet?",
    "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Q2": {
    "details": "Ist das Kind mindestens 6 Jahre alt, der Film „ab 12 Jahren“ freigegeben und wird das Kind von einer personensorgeberechtigten oder erziehungsbeauftragten Person begleitet?",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "Q3": {
    "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "B": {
    "details": "Die Teilnahme ist nur in Begleitung einer personensorgeberechtigten oder erziehungsbeauftragten Person gestattet; für Kinder unter 6 Jahren immer.",
    "refs": [{ "label": "§11 III Nr.1", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Q4": {
    "refs": [{ "label": "§11 III Nr.2", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Q5": {
    "refs": [{ "label": "§11 III Nr.3", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Q6": {
    "refs": [{ "label": "§11 III Nr.4", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "Q7": {
    "details": "Wird die Person von einer personensorgeberechtigten oder erziehungsbeauftragten Person begleitet?"
  }
}
---
flowchart TD
    A(["Teilnahme an öffentlicher<br/>Filmveranstaltung"])
    Q1{"Film für Altersstufe<br/>freigegeben?"}
    Q2{"Ab 6, Film ab 12<br/>und begleitet?"}
    Z1(["Teilnahme nicht gestattet"])
    Q3{"Altersgruppe?"}
    B["Begleitung erforderlich"]
    Q4{"Ende nach 20 Uhr?"}
    Q5{"Ende nach 22 Uhr?"}
    Q6{"Ende nach 24 Uhr?"}
    Z2(["Teilnahme ohne Begleitung<br/>gestattet"])
    Q7{"Begleitung vorhanden?"}

    A --> Q1
    Q1 -->|Nein| Q2
    Q2 -->|Nein| Z1
    Q2 -->|Ja| Q3
    Q1 -->|Ja| Q3
    Q3 -->|"Kind unter 6 Jahren"| B
    Q3 -->|"Kind ab 6 Jahren"| Q4
    Q3 -->|"Jugendliche/r unter 16"| Q5
    Q3 -->|"Jugendliche/r ab 16"| Q6
    Q4 -->|Ja| B
    Q4 -->|Nein| Z2
    Q5 -->|Ja| B
    Q5 -->|Nein| Z2
    Q6 -->|Ja| B
    Q6 -->|Nein| Z2
    B --> Q7
    Q7 -->|Ja| Z2
    Q7 -->|Nein| Z1

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style B fill:#fff3cd,stroke:#c9a227
`;export{e as default};