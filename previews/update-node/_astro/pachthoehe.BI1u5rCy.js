var e=`---
summary: "Die Ermittlung der zulässigen Höchstpacht für Kleingärten nach §5 BKleingG auf Grundlage ortsüblicher Pachtbeträge sowie das Verfahren zur Anpassung einer vereinbarten Pacht, die von dieser Höchstpacht abweicht."
nodes: {
  "Q1": {
    "details": "Liegen in der Gemeinde ortsübliche Pachtbeträge im erwerbsmäßigen Obst- und Gemüseanbau vor? Auf Antrag einer Vertragspartei erstattet der Gutachterausschuss nach § 192 BauGB ein Gutachten über die ortsübliche Pacht; fehlen anonymisierbare Daten, ist ergänzend die Pacht einer vergleichbaren Gemeinde heranzuziehen.",
    "refs": [
      { "label": "§5 I S.3", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }
    ]
  },
  "B0": {
    "details": "Bemessungsgrundlage ist die in der Gemeinde durchschnittlich gezahlte Pacht.",
    "refs": [{ "label": "§5 I S.4", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "B2": {
    "details": "Bemessungsgrundlage ist die entsprechende Pacht in einer vergleichbaren Gemeinde.",
    "refs": [{ "label": "§5 I S.3", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "B1": {
    "details": "Die Höchstpacht ist der vierfache Betrag der ortsüblichen Pacht, bezogen auf die Gesamtfläche der Kleingartenanlage; gemeinschaftliche Flächen werden anteilig berücksichtigt.",
    "refs": [{ "label": "§5 I S.1-2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "Q2": {
    "details": "Entspricht die vereinbarte Pacht der Höchstpacht?"
  },
  "Q3": {
    "details": "Sind seit Vertragsschluss oder der letzten Anpassung mindestens 3 Jahre vergangen?",
    "refs": [{ "label": "§5 III S.3", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Z2": {
    "details": "Eine Anpassung ist erst nach Ablauf der 3-Jahres-Frist möglich."
  },
  "C1": {
    "details": "Eine Vertragspartei erklärt die Anpassung in Textform.",
    "refs": [{ "label": "§5 III S.1", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Q4": {
    "details": "Handelt es sich um eine Pachterhöhung durch den Verpächter?"
  },
  "Z3": {
    "details": "Die Pacht wird ab dem 1. Tag des folgenden Zahlungszeitraums herab- oder heraufgesetzt.",
    "refs": [{ "label": "§5 III S.2", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Q5": {
    "details": "Kündigt der Pächter spätestens am 15. Werktag des Zahlungszeitraums zum Ablauf des nächsten Monats?",
    "refs": [{ "label": "§5 III S.4", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "Z4": {
    "details": "Das Pachtverhältnis endet mit Ablauf des nächsten Kalendermonats; die Erhöhung tritt nicht ein.",
    "refs": [{ "label": "§5 III S.4-5", "href": "{{ELI}}#art-z5_abs-z3" }]
  }
}
---
flowchart TD
    A(["Höchstpacht ermitteln,<br/>Pacht anpassen"])
    Q1{"Ortsübliche Pacht<br/>in der Gemeinde?"}
    B0["Durchschnittspacht<br/>der Gemeinde"]
    B2["Pacht einer<br/>vergleichbaren Gemeinde"]
    B1["Höchstpacht: 4-fache<br/>ortsübliche Pacht"]
    Q2{"Pacht entspricht<br/>Höchstpacht?"}
    Z1(["Keine Anpassung erforderlich"])
    Q3{"Mind. 3 Jahre vergangen?"}
    Z2(["Anpassung erst später"])
    C1["Anpassung in Textform<br/>erklären"]
    Q4{"Pachterhöhung durch<br/>Verpächter?"}
    Z3(["Pacht angepasst"])
    Q5{"Kündigt der Pächter?"}
    Z4(["Pachtverhältnis endet"])

    A --> Q1
    Q1 -->|Ja| B0
    Q1 -->|Nein| B2
    B0 --> B1
    B2 --> B1
    B1 --> Q2
    Q2 -->|Ja| Z1
    Q2 -->|Nein| Q3
    Q3 -->|Nein| Z2
    Q3 -->|Ja| C1
    C1 --> Q4
    Q4 -->|Nein| Z3
    Q4 -->|Ja| Q5
    Q5 -->|Nein| Z3
    Q5 -->|Ja| Z4

    style Z1 fill:#f5f5f5,stroke:#999
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#f8d7da,stroke:#c0392b
`;export{e as default};