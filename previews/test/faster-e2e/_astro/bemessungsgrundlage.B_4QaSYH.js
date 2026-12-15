var e=`---
summary: "Die maßgebliche Bemessungsgrundlage für den Solidaritätszuschlag je nach Besteuerungsverfahren (Veranlagung, Vorauszahlung, Lohnsteuer, Kapitalertragsteuer oder Steuerabzug), einschließlich der Sonderregelungen des §3 Abs. 2 SolZG."
nodes: {
  "A": {
    "details": "Welches Besteuerungsverfahren liegt vor?",
    "refs": [{ "label": "§3 Abs. 1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "B": {
    "details": "Liegt eine Veranlagung zur Einkommensteuer vor?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "B1": {
    "details": "Bemessungsgrundlage ist die festgesetzte Einkommensteuer für die Veranlagungszeiträume 1991 und 1992.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "C": {
    "details": "Liegt eine Veranlagung zur Körperschaftsteuer vor?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "C1": {
    "details": "Bemessungsgrundlage ist die festgesetzte positive Körperschaftsteuer für die Veranlagungszeiträume 1991 und 1992.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 2", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "D": {
    "details": "Sind Vorauszahlungen zur Einkommen- oder Körperschaftsteuer zu leisten?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 3", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "D1": {
    "details": "Bemessungsgrundlage sind die Vorauszahlungen für die Kalenderjahre 1991 und 1992, die vom 1.7.1991 bis 30.6.1992 zu leisten sind.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 3", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "E": {
    "details": "Ist Lohnsteuer zu erheben?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 4", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "E1": {
    "details": "Bemessungsgrundlage ist die Lohnsteuer für einen Lohnzahlungszeitraum, der zwischen dem 30.6.1991 und dem 1.7.1992 endet.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 4 Buchst. a", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "E2": {
    "details": "Bemessungsgrundlage ist die Lohnsteuer auf sonstige Bezüge, die zwischen dem 30.6.1991 und dem 1.7.1992 zufließen.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 4 Buchst. b", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "F": {
    "details": "Ist ein Lohnsteuer-Jahresausgleich durchzuführen?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 5", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "F1": {
    "details": "Bemessungsgrundlage ist die Jahreslohnsteuer für die Ausgleichsjahre 1991 und 1992.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 5", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "G": {
    "details": "Ist Kapitalertragsteuer zu erheben (außer in den Fällen des § 44d EStG)?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 6", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "G1": {
    "details": "Bemessungsgrundlage ist die Kapitalertragsteuer, die vom 1.7.1991 bis 30.6.1992 zu erheben ist.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 6", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "H": {
    "details": "Ist ein Steuerabzug nach § 50a EStG bei beschränkt Steuerpflichtigen zu erheben?",
    "refs": [{ "label": "§3 Abs. 1 Nr. 7", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "H1": {
    "details": "Bemessungsgrundlage ist der Steuerabzugsbetrag, der vom 1.7.1991 bis 30.6.1992 zu erheben ist.",
    "refs": [{ "label": "§3 Abs. 1 Nr. 7", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "Z0": {
    "details": "Kein Fall des § 3 Abs. 1; in diesem Verfahren gibt es keine Bemessungsgrundlage für den Solidaritätszuschlag."
  },
  "K": {
    "details": "Greift eine der Sonderregelungen des Absatzes 2?",
    "refs": [{ "label": "§3 Abs. 2", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "K1": {
    "details": "§ 51a Abs. 2 EStG bleibt unangewendet.",
    "refs": [{ "label": "§3 Abs. 2 S. 1", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "K2": {
    "details": "Eine Steuerermäßigung nach §§ 21, 26 Berlinförderungsgesetz mindert die Bemessungsgrundlage nicht.",
    "refs": [{ "label": "§3 Abs. 2 S. 2", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "Z2": {
    "details": "Die Bemessungsgrundlage steht unverändert fest."
  }
}
---
flowchart TD
    A(["Besteuerungsverfahren<br/>bestimmen"])
    B{"Veranlagung zur<br/>Einkommensteuer?"}
    B1["Festgesetzte<br/>Einkommensteuer"]
    C{"Veranlagung zur<br/>Körperschaftsteuer?"}
    C1["Festgesetzte<br/>Körperschaftsteuer"]
    D{"Vorauszahlungen?"}
    D1["Vorauszahlungen"]
    E{"Lohnsteuer?"}
    E1["Lohnsteuer auf<br/>laufenden Arbeitslohn"]
    E2["Lohnsteuer auf<br/>sonstige Bezüge"]
    F{"Lohnsteuer-Jahresausgleich?"}
    F1["Jahreslohnsteuer"]
    G{"Kapitalertragsteuer?"}
    G1["Kapitalertragsteuer"]
    H{"Steuerabzug bei beschränkt<br/>Steuerpflichtigen?"}
    H1["Steuerabzugsbetrag"]
    Z0(["Keine Bemessungsgrundlage"])
    K{"Sonderregelung?"}
    K1["Sonderregel nach Satz 1"]
    K2["Ermäßigung mindert<br/>Grundlage nicht"]
    Z2(["Bemessungsgrundlage<br/>steht fest"])

    A --> B
    B -->|Ja| B1
    B -->|Nein| C
    C -->|Ja| C1
    C -->|Nein| D
    D -->|Ja| D1
    D -->|Nein| E
    E -->|"Ja, laufender Arbeitslohn"| E1
    E -->|"Ja, sonstige Bezüge"| E2
    E -->|Nein| F
    F -->|Ja| F1
    F -->|Nein| G
    G -->|Ja| G1
    G -->|Nein| H
    H -->|Ja| H1
    H -->|Nein| Z0

    B1 --> K
    C1 --> K
    D1 --> K
    E1 --> K
    E2 --> K
    F1 --> K
    G1 --> K
    H1 --> K
    K -->|"Satz 1"| K1
    K -->|Berlinförderung| K2
    K -->|Nein| Z2
    K1 --> Z2
    K2 --> Z2

    style Z0 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};