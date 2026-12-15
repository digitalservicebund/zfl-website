var e=`---
summary: "Die Akteure der Finanzierung politischer Stiftungen nach dem StiftFinG: Stiftungen und nahestehende Parteien, die fördernden und feststellenden Bundesbehörden, der Verfassungsschutz und die Wirtschaftsprüfer sowie ihre Beziehungen zueinander."
nodes: {
  "Stiftung": {
    "details": [
      { "text": "von der nahestehenden Partei unabhängig", "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }] },
      { "text": "beantragt Förderung", "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }] },
      { "text": "legt das Prüfergebnis der Antragsstelle vor", "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }] },
      { "text": "veröffentlicht Spenden über 10.000 € im Jahresbericht", "refs": [{ "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" }] }
    ]
  },
  "BMF": {
    "details": [
      { "text": "Einvernehmen zu besonderen Verwaltungsvorschriften der obersten Bundesbehörden", "refs": [{ "label": "§3 VII", "href": "{{ELI}}#art-z3_abs-z7" }] }
    ]
  },
  "OBB": {
    "details": [
      { "text": "zuständig für Anträge, Beendigung, Aufhebung und Minderung; fördern auf Antrag", "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }] },
      { "text": "Aufhebungen im Einvernehmen mit dem BMI", "refs": [{ "label": "§7 I S.3", "href": "{{ELI}}#art-z7_abs-z1" }] },
      { "text": "können Verwaltungsvorschriften erlassen", "refs": [{ "label": "§3 VII", "href": "{{ELI}}#art-z3_abs-z7" }] }
    ]
  },
  "BOB": {
    "details": [
      { "text": "nehmen von den obersten Bundesbehörden übertragene Aufgaben wahr", "refs": [{ "label": "§7 I S.2", "href": "{{ELI}}#art-z7_abs-z1" }] }
    ]
  },
  "BMI": {
    "details": [
      { "text": "stellt Anerkennung und Förderfähigkeit fest", "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }] },
      { "text": "stellt die Beendigungsgründe nach § 4 I Nr. 1 und 2 fest", "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }] },
      { "text": "Datenübermittlung mit den obersten Bundesbehörden", "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }] },
      { "text": "erkundigt sich bei den Verfassungsschutzbehörden", "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }] }
    ]
  },
  "VS": {
    "details": [
      { "text": "geben Auskunft über relevante Tatsachen", "refs": [{ "label": "§8 I S.2", "href": "{{ELI}}#art-z8_abs-z1" }] },
      { "text": "BfV stuft als Verdachtsfall oder gesichert extremistisch ein", "refs": [{ "label": "§2 V", "href": "{{ELI}}#art-z2_abs-z5" }] }
    ]
  },
  "Partei": {
    "details": [
      { "text": "kann nur eine Stiftung anerkennen", "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "mindestens 3 Wahlperioden in Fraktionsstärke im Bundestag", "refs": [{ "label": "§2 II", "href": "{{ELI}}#art-z2_abs-z2" }] },
      { "text": "nicht von der Parteienfinanzierung ausgeschlossen", "refs": [{ "label": "§2 III", "href": "{{ELI}}#art-z2_abs-z3" }] }
    ]
  },
  "WP": {
    "details": [
      { "text": "prüft im Auftrag der Stiftung deren Wirtschaftsführung", "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }] }
    ]
  }
}
---
flowchart TD
    Stiftung["<b>Politische Stiftung</b>"]

    subgraph Behoerden["Behörden"]
        BMF["<b>Bundesministerium<br/>der Finanzen</b>"]
        OBB["<b>Oberste Bundesbehörden</b><br/>Förderung"]
        BOB["<b>Nachgeordnete<br/>Bundesoberbehörden</b>"]
        BMI["<b>Bundesministerium des<br/>Innern und für Heimat</b><br/>Feststellungen"]
        VS["<b>Verfassungsschutzbehörden<br/>des Bundes und der Länder</b>"]
    end

    subgraph Weitere["Partei und Prüfer"]
        Partei["<b>Nahestehende Partei</b>"]
        WP["<b>Unabhängige<br/>Wirtschaftsprüfungsgesellschaft</b>"]
    end

    BMF -->|"Einvernehmen"| OBB
    OBB -->|"überträgt Aufgaben"| BOB
    OBB <-->|"Datenübermittlung"| BMI
    BMI -->|"Erkundigung"| VS
    OBB -->|"fördert auf Antrag, beendet"| Stiftung
    BMI -->|"Feststellungen"| Stiftung
    VS -->|"Einstufung"| Stiftung
    Partei -->|"erkennt an"| Stiftung
    Stiftung -->|"lässt prüfen"| WP

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class Stiftung zentral
    class BOB,VS behoerde
    class Partei,WP privat
    class BMF,OBB,BMI parlament
`;export{e as default};