var e=`---
summary: "Was mit einem bei der Pfandverwertung entstandenen Überschuss geschieht: Nach Ablauf von drei Jahren darf der Pfandleiher ihn mit Mindererlösen aus früheren Vereinbarungen mit demselben Verpfänder verrechnen und muss den Rest fristgerecht an die zuständige Behörde abführen, andernfalls droht eine Ordnungswidrigkeit."
nodes: {
  "A": {
    "details": "Das Pfand wird verwertet, und es besteht eine Vereinbarung nach §5 I Nr.2.",
    "refs": [{ "label": "§5 I Nr.2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "B": {
    "details": "Überschuss ist der Teil des Erlöses, der dem Pfandleiher nicht zu seiner Befriedigung gebührt.",
    "refs": [{ "label": "§5 I Nr.2", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "E": {
    "details": "3 Jahre nach Ablauf des Verwertungsjahres ist der Überschuss, soweit er nicht an den Verpfänder ausgezahlt ist, abzuführen oder nach §11 II zu verrechnen; damit verfällt er.",
    "refs": [
      { "label": "§5 I Nr.2", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }
    ]
  },
  "C": {
    "details": "Stehen dem Überschuss Mindererlöse aus früheren Vereinbarungen nach §5 mit demselben Verpfänder gegenüber?",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "D": {
    "details": "Der Pfandleiher darf sich aus dem Überschuss auch wegen des Mindererlöses befriedigen; nur der Rest ist abzuführen.",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "F": {
    "details": "Verlängert die Behörde die Monatsfrist auf Antrag des Pfandleihers aus wichtigem Grund?",
    "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "H": {
    "details": "Reguläre Frist: 1 Monat nach Ablauf der 3-Jahres-Frist.",
    "refs": [{ "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "I": {
    "details": "Führt der Pfandleiher den Überschuss innerhalb der Frist an die zuständige Behörde ab?"
  },
  "J": {
    "details": "Der Überschuss verfällt dem Fiskus des Landes, in dem die Verpfändung erfolgt ist.",
    "refs": [{ "label": "§11 I S.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "K": {
    "refs": [{ "label": "§12a Nr.6", "href": "{{ELI}}#art-z12a" }]
  }
}
---
flowchart TD
    A(["Pfand wird verwertet"])
    B["Überschuss aus dem Erlös"]
    E["Verfall nach 3 Jahren"]
    C{"Mindererlöse beim<br/>selben Verpfänder?"}
    D["Verrechnung mit Mindererlös"]
    F{"Frist verlängert?"}
    G["Verlängerte Frist gilt"]
    H["Frist: 1 Monat"]
    I{"Fristgerecht an Behörde<br/>abgeführt?"}
    J(["Verfall an den Landesfiskus"])
    K(["Ordnungswidrigkeit"])

    A --> B
    B --> E
    E --> C
    C -->|Ja| D
    C -->|Nein| F
    D --> F
    F -->|Ja| G
    F -->|Nein| H
    G --> I
    H --> I
    I -->|Ja| J
    I -->|Nein| K

    style J fill:#d4edda,stroke:#2d8a4a
    style K fill:#f8d7da,stroke:#c0392b
    style D fill:#fff3cd,stroke:#c9a227
`;export{e as default};