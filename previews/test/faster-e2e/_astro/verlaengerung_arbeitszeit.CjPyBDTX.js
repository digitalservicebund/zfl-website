var e=`---
summary: "Die Voraussetzungen für die bevorzugte Berücksichtigung eines teilzeitbeschäftigten Arbeitnehmers bei der Verlängerung seiner Arbeitszeit nach § 9 TzBfG, etwa ein freier Arbeitsplatz, gleiche Eignung und entgegenstehende betriebliche Gründe."
nodes: {
  "A": {
    "details": "Der teilzeitbeschäftigte Arbeitnehmer zeigt dem Arbeitgeber in Textform den Wunsch nach Verlängerung seiner Arbeitszeit an.",
    "refs": [{ "label": "§9", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "Q1": {
    "details": "Gibt es einen entsprechenden freien, zu besetzenden Arbeitsplatz, d. h. hat der Arbeitgeber eine Organisationsentscheidung zur Schaffung oder Neubesetzung getroffen?",
    "refs": [{ "label": "§9 S.2", "href": "{{ELI}}#art-z9_abs-n2" }]
  },
  "N1": {
    "refs": [{ "label": "§9 Nr.1", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "Q2": {
    "details": "Ist der Arbeitnehmer mindestens gleich geeignet wie ein anderer vom Arbeitgeber bevorzugter Bewerber?",
    "refs": [{ "label": "§9 Nr.2", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "N2": {
    "refs": [{ "label": "§9 Nr.2", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "Q3": {
    "details": "Stehen Arbeitszeitwünsche anderer teilzeitbeschäftigter Arbeitnehmer entgegen?",
    "refs": [{ "label": "§9 Nr.3", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "N3": {
    "refs": [{ "label": "§9 Nr.3", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "Q4": {
    "details": "Stehen dringende betriebliche Gründe entgegen?",
    "refs": [{ "label": "§9 Nr.4", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "N4": {
    "refs": [{ "label": "§9 Nr.4", "href": "{{ELI}}#art-z9_abs-n1" }]
  },
  "Z1": {
    "details": "Der Arbeitgeber muss den Arbeitnehmer bei der Besetzung des Arbeitsplatzes bevorzugt berücksichtigen.",
    "refs": [{ "label": "§9", "href": "{{ELI}}#art-z9_abs-n1" }]
  }
}
---
flowchart TD
    A(["Wunsch nach längerer<br/>Arbeitszeit angezeigt"])
    Q1{"Freier Arbeitsplatz?"}
    N1(["Keine bevorzugte<br/>Berücksichtigung"])
    Q2{"Mindestens gleich<br/>geeignet?"}
    N2(["Keine bevorzugte<br/>Berücksichtigung"])
    Q3{"Wünsche anderer<br/>Teilzeitkräfte entgegen?"}
    N3(["Keine bevorzugte<br/>Berücksichtigung"])
    Q4{"Dringende betriebliche<br/>Gründe entgegen?"}
    N4(["Keine bevorzugte<br/>Berücksichtigung"])
    Z1(["Bevorzugte Berücksichtigung"])

    A --> Q1
    Q1 -->|Nein| N1
    Q1 -->|Ja| Q2
    Q2 -->|Nein| N2
    Q2 -->|Ja| Q3
    Q3 -->|Ja| N3
    Q3 -->|Nein| Q4
    Q4 -->|Ja| N4
    Q4 -->|Nein| Z1

    style N1 fill:#f8d7da,stroke:#c0392b
    style N2 fill:#f8d7da,stroke:#c0392b
    style N3 fill:#f8d7da,stroke:#c0392b
    style N4 fill:#f8d7da,stroke:#c0392b
    style Z1 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};