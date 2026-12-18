var e=`---
summary: "Wann Halten und Parken nach § 12 StVO zulässig sind, mit der Unterscheidung von Halteverbots- und Parkverbotssituationen sowie Sonderregeln für schwere Fahrzeuge und länger abgestellte Anhänger."
nodes: {
  "A": {
    "refs": [{ "label": "§12", "href": "{{ELI}}#art-z12" }]
  },
  "B": {
    "details": "Verlässt man das Fahrzeug oder hält man länger als 3 Minuten? Dann wird geparkt, sonst gehalten.",
    "refs": [{ "label": "§12 Abs. 2", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "C": {
    "details": "Liegt eine Halteverbots-Situation vor: enge oder unübersichtliche Stelle, scharfe Kurve, Ein- oder Ausfädelungsstreifen, Bahnübergang, Feuerwehrzufahrt?",
    "refs": [{ "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "Z2": {
    "details": "Halten zulässig; der rechte Seitenstreifen bzw. Fahrbahnrand ist zu nutzen.",
    "refs": [{ "label": "§12 Abs. 4", "href": "{{ELI}}#art-z12_abs-z4" }]
  },
  "D": {
    "details": "Liegt eine Halteverbots-Situation nach Abs. 1 vor?",
    "refs": [{ "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "E": {
    "details": "Liegt eine zusätzliche Parkverbots-Situation vor: Kreuzungsnähe (5 bzw. 8 m), Parkflächenmarkierung, Grundstückszufahrt, Schachtdeckel, Bordsteinabsenkung?",
    "refs": [{ "label": "§12 Abs. 3", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "F": {
    "details": "Kfz über 7,5 t oder Anhänger über 2 t in einem Wohn-, Erholungs-, Kur- oder Klinikgebiet zwischen 22 und 6 Uhr oder an Sonn- und Feiertagen?",
    "refs": [{ "label": "§12 Abs. 3a", "href": "{{ELI}}#art-z12_abs-z3a" }]
  },
  "G": {
    "details": "Ist ein Kfz-Anhänger ohne Zugfahrzeug länger als zwei Wochen abgestellt?",
    "refs": [{ "label": "§12 Abs. 3b", "href": "{{ELI}}#art-z12_abs-z3b" }]
  },
  "Z4": {
    "details": "Parken zulässig; platzsparend und auf dem rechten Seitenstreifen bzw. der rechten Fahrbahnseite.",
    "refs": [{ "label": "§12 Abs. 6", "href": "{{ELI}}#art-z12_abs-z6" }]
  }
}
---
flowchart TD
    A(["Fahrzeug soll angehalten werden"])
    B{"Länger als 3 Minuten oder<br/>Fahrzeug verlassen?"}
    C{"Halteverbots-Situation?"}
    Z1(["Halten unzulässig"])
    Z2(["Halten zulässig"])
    D{"Halteverbots-Situation?"}
    Z3(["Parken unzulässig"])
    E{"Parkverbots-Situation?"}
    F{"Schweres Fahrzeug nachts oder<br/>sonntags im Wohngebiet?"}
    G{"Anhänger länger als<br/>2 Wochen abgestellt?"}
    Z4(["Parken zulässig"])

    A --> B
    B -->|"Nein: Halten"| C
    C -->|Ja| Z1
    C -->|Nein| Z2
    B -->|"Ja: Parken"| D
    D -->|Ja| Z3
    D -->|Nein| E
    E -->|Ja| Z3
    E -->|Nein| F
    F -->|Ja| Z3
    F -->|Nein| G
    G -->|Ja| Z3
    G -->|Nein| Z4

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};