var e=`---
summary: "Die Verteilung der Heiz- und Warmwasserkosten nach §§6 bis 9 HeizkostenV, einschließlich der Aufteilung bei baulich verbundenen Anlagen, der Vorerfassung bei unterschiedlicher Ausstattung und der Kostenanteile nach erfasstem Verbrauch."
nodes: {
  "S": {
    "details": "Gesamtkosten der Versorgung mit Wärme und/oder Warmwasser."
  },
  "Q1": {
    "details": "Sind die zentrale Wärme- und Warmwasseranlage baulich verbunden?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "C9": {
    "details": "Die einheitlich entstandenen Kosten werden nach den Anteilen am Brennstoff- bzw. Energieverbrauch (Heizkessel) oder am Wärmeverbrauch (Wärmepumpe, gewerbliche Wärmelieferung) aufgeteilt.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "C9Q": {
    "details": "Der Wärmeanteil des Warmwassers (Q) wird gemessen oder berechnet: Q = 2,5 × V × (tw − 10), hilfsweise Q = 32 × A_Wohn.",
    "refs": [{ "label": "§9 II/III", "href": "{{ELI}}#art-z9" }]
  },
  "R1": {
    "details": "Wird der Wärmeverbrauch mit unterschiedlichen Ausstattungen erfasst, so dass eine Vorerfassung nötig ist?",
    "refs": [{ "label": "§5 VII", "href": "{{ELI}}#art-z5_abs-z7" }]
  },
  "R2": {
    "details": "Wird der Warmwasserverbrauch mit unterschiedlichen Ausstattungen erfasst, so dass eine Vorerfassung nötig ist?",
    "refs": [{ "label": "§5 VII", "href": "{{ELI}}#art-z5_abs-z7" }]
  },
  "VGW": {
    "details": "Mindestens 50 % nach dem Verbrauchsanteil der Nutzergruppen, der Rest nach Fläche oder umbautem Raum je Gruppe.",
    "refs": [{ "label": "§6 II Nr.1", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "VGWW": {
    "details": "Mindestens 50 % nach dem Verbrauchsanteil der Nutzergruppen, der Rest nach Fläche je Gruppe.",
    "refs": [{ "label": "§6 II Nr.2", "href": "{{ELI}}#art-z6_abs-z2" }]
  },
  "G1": {
    "details": "Liegt ein Sonderfall der Gebäude- oder Leitungsdämmung vor?",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "F70": {
    "details": "Altbau vor der Wärmeschutzverordnung 1994, mit Öl oder Gas versorgt, Leitungen gedämmt: zwingend 70 % nach erfasstem Wärmeverbrauch.",
    "refs": [{ "label": "§7 I S.2", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "FSCH": {
    "details": "Sind die Leitungen überwiegend ungedämmt, wird der Wärmeverbrauch nach den anerkannten Regeln der Technik geschätzt; er gilt als erfasster Verbrauch.",
    "refs": [{ "label": "§7 I S.3/4", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "FWAHL": {
    "details": "Regelfall: Der Eigentümer wählt frei zwischen 50 und 70 % nach erfasstem Wärmeverbrauch.",
    "refs": [{ "label": "§7 I S.1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "REST_W": {
    "details": "Der Rest wird nach Wohn- oder Nutzfläche oder umbautem Raum verteilt.",
    "refs": [{ "label": "§7 I S.5", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "FWW": {
    "details": "Der Eigentümer wählt frei zwischen 50 und 70 % nach erfasstem Warmwasserverbrauch.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "REST_WW": {
    "details": "Der Rest wird nach Wohn- oder Nutzfläche verteilt.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "IND": {
    "details": "Individuelle Verteilung auf jeden Nutzer.",
    "refs": [{ "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }]
  },
  "END": {
    "details": "Abrechnung und Verbrauchsinformation an den Nutzer.",
    "refs": [
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§6a", "href": "{{ELI}}#art-z6a" }
    ]
  }
}
---
flowchart TD
    S(["Gesamtkosten Wärme<br/>und Warmwasser"])
    Q1{"Anlagen baulich<br/>verbunden?"}
    C9["Einheitliche Kosten aufteilen"]
    C9Q["Warmwasseranteil ermitteln"]
    KW["Kostenblock: Wärme"]
    KWW["Kostenblock: Warmwasser"]
    R1{"Unterschiedliche<br/>Ausstattung?"}
    R2{"Unterschiedliche<br/>Ausstattung?"}
    VGW["Vorerfassung"]
    VGWW["Vorerfassung"]
    G1{"Sonderfall Dämmung?"}
    F70["70 % nach Verbrauch"]
    FSCH["Verbrauch schätzen"]
    FWAHL["50 bis 70 % nach Verbrauch"]
    REST_W["Rest nach Fläche"]
    FWW["50 bis 70 % nach Verbrauch"]
    REST_WW["Rest nach Fläche"]
    IND["Verteilung auf Nutzer"]
    END(["Abrechnung und<br/>Verbrauchsinformation"])

    S --> Q1
    Q1 -->|Ja| C9
    C9 --> C9Q
    C9Q --> KW
    C9Q --> KWW
    Q1 -->|"Nein, getrennte Anlagen"| KW
    Q1 -->|"Nein, getrennte Anlagen"| KWW
    KW --> R1
    KWW --> R2
    R1 -->|Ja| VGW
    R2 -->|Ja| VGWW
    R1 -->|Nein| G1
    G1 -->|"Altbau, Öl/Gas, gedämmt"| F70
    G1 -->|"Leitungen ungedämmt"| FSCH
    G1 -->|"Regelfall"| FWAHL
    F70 --> REST_W
    FSCH --> REST_W
    FWAHL --> REST_W
    R2 -->|Nein| FWW
    FWW --> REST_WW
    VGW --> IND
    VGWW --> IND
    REST_W --> IND
    REST_WW --> IND
    IND --> END

    classDef preStep fill:#cfe2f3,stroke:#2b6ea3
    classDef waerme fill:#ffe5cc,stroke:#cc7a00
    classDef wasser fill:#d9f2f0,stroke:#1a8f87
    classDef final fill:#d4edda,stroke:#2d8a4a

    class S,Q1,C9,C9Q,KW,KWW preStep
    class R1,G1,F70,FSCH,FWAHL,REST_W,VGW waerme
    class R2,FWW,REST_WW,VGWW wasser
    class IND,END final
`;export{e as default};