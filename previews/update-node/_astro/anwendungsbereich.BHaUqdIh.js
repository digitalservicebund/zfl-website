var e=`---
summary: "Welche Fahrzeugklassen ab wann unter die Verordnung fallen, welche Ausnahmen bestehen und für welche schweren Fahrzeugklassen nur ein Teil der Pflichten gilt."
nodes: {
  "AUSN": {
    "details": "Fällt das Fahrzeug unter eine Ausnahme, etwa Kleinserie, Fahrzeuge der Streitkräfte oder Rettungsdienste, Fahrzeuge von historischem oder kulturellem Interesse oder Wohnanhänger?",
    "refs": [{ "label": "Art. 2 Abs. 2", "href": "{{ELI}}#002.002" }]
  },
  "D1": {
    "details": "Für Fahrzeuge der Klassen M1 und N1 (Standard) gilt die Verordnung ab Inkrafttreten.",
    "refs": [{ "label": "Art. 2 Abs. 1 Buchst. a", "href": "{{ELI}}#002.001" }]
  },
  "D2": {
    "details": "Für Fahrzeuge der Klassen M1 und N1 mit besonderer Zweckbestimmung gilt die Verordnung ab 1.9.2029.",
    "refs": [{ "label": "Art. 2 Abs. 1 Buchst. b", "href": "{{ELI}}#002.001" }]
  },
  "D3": {
    "details": "Für Fahrzeuge der Klassen M2, M3, N2, N3 und O (Standard) gilt die Verordnung ab 1.9.2031.",
    "refs": [{ "label": "Art. 2 Abs. 1 Buchst. c", "href": "{{ELI}}#002.001" }]
  },
  "D4": {
    "details": "Für Fahrzeuge der Klassen M2, M3, N2, N3 und O mit besonderer Zweckbestimmung gilt die Verordnung ab 1.9.2031.",
    "refs": [{ "label": "Art. 2 Abs. 1 Buchst. d", "href": "{{ELI}}#002.001" }]
  },
  "D5": {
    "details": "Für Fahrzeuge der Klasse L gilt die Verordnung ab 1.9.2031.",
    "refs": [{ "label": "Art. 2 Abs. 1 Buchst. e", "href": "{{ELI}}#002.001" }]
  },
  "TEIL": {
    "details": "Art. 4 (Recyclingfähigkeit), Art. 5 (Stoffanforderungen) und Art. 6 (Mindestrezyklatanteil) gelten für die Klassen M2, M3, N2, N3 und O nicht.",
    "refs": [{ "label": "Art. 2 Abs. 3", "href": "{{ELI}}#002.003" }]
  }
}
---
flowchart TD
    START(["Fahrzeug oder Altfahrzeug"])
    AUSN{"Ausnahme einschlägig?"}
    RAUS(["Verordnung gilt nicht"])
    KLASSE{"Fahrzeugklasse?"}
    D1["Gilt ab Inkrafttreten"]
    D2["Gilt ab 1.9.2029"]
    D3["Gilt ab 1.9.2031"]
    D4["Gilt ab 1.9.2031"]
    D5["Gilt ab 1.9.2031"]
    VOLL(["Verordnung gilt vollständig"])
    TEIL(["Verordnung gilt teilweise"])

    START --> AUSN
    AUSN -->|Ja| RAUS
    AUSN -->|Nein| KLASSE
    KLASSE -->|"M1/N1, Standard"| D1
    KLASSE -->|"M1/N1, Sonderzweck"| D2
    KLASSE -->|"M2/M3/N2/N3/O,<br/>Standard"| D3
    KLASSE -->|"M2/M3/N2/N3/O,<br/>Sonderzweck"| D4
    KLASSE -->|"Klasse L"| D5
    D1 --> VOLL
    D2 --> VOLL
    D5 --> VOLL
    D3 --> TEIL
    D4 --> TEIL

    style RAUS fill:#f8d7da,stroke:#c0392b
    style VOLL fill:#d4edda,stroke:#2d8a4a
    style TEIL fill:#fff3cd,stroke:#c9a227
`;export{e as default};