var e=`---
summary: "Die Berechnung des Solidaritätszuschlags aus der zuvor ermittelten Bemessungsgrundlage mit dem Steuersatz von 3,75 v.H. oder 7,5 v.H., je nachdem welcher Nummer des §3 Abs. 1 SolZG die Grundlage zugeordnet ist."
nodes: {
  "A": {
    "details": "Die Bemessungsgrundlage nach § 3 wurde ermittelt.",
    "refs": [{ "label": "§3", "href": "{{ELI}}#art-z3" }]
  },
  "B": {
    "details": "Welcher Nummer des § 3 Abs. 1 ist die Bemessungsgrundlage zuzuordnen? Nr. 1, 2 oder 5 betreffen Einkommen- und Körperschaftsteuer-Veranlagung sowie den Lohnsteuer-Jahresausgleich; Nr. 3, 4, 6 oder 7 betreffen Vorauszahlungen, Lohnsteuerabzug, Kapitalertragsteuer und Steuerabzug nach § 50a EStG.",
    "refs": [{ "label": "§4", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "C": {
    "details": "Der Solidaritätszuschlag beträgt 3,75 v.H. der Bemessungsgrundlage.",
    "refs": [{ "label": "§4 Nr. 1", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "D": {
    "details": "Der Solidaritätszuschlag beträgt 7,5 v.H. der Bemessungsgrundlage.",
    "refs": [{ "label": "§4 Nr. 2", "href": "{{ELI}}#art-z4_abs-z" }]
  },
  "E": {
    "details": "Bruchteile eines Pfennigs bleiben außer Ansatz.",
    "refs": [{ "label": "§4 S. 2", "href": "{{ELI}}#art-z4_abs-z" }]
  }
}
---
flowchart TD
    A(["Bemessungsgrundlage<br/>ermittelt"])
    B{"Welche Fallgruppe?"}
    C["3,75 v.H."]
    D["7,5 v.H."]
    E["Pfennigbruchteile<br/>außer Ansatz"]
    Z(["Festzusetzender<br/>Solidaritätszuschlag"])

    A --> B
    B -->|"Nr. 1, 2 oder 5"| C
    B -->|"Nr. 3, 4, 6 oder 7"| D
    C --> E
    D --> E
    E --> Z

    style Z fill:#d4edda,stroke:#2d8a4a
`;export{e as default};