var e=`---
summary: "Die Prüfung des Anwendungsbereichs der Heizkostenverordnung nach §§1 und 2 sowie der Ausnahmetatbestände nach §11, die eine verbrauchsabhängige Kostenerfassung entbehrlich machen."
nodes: {
  "A": {
    "details": "Hat das Gebäude eine zentrale Heizungs- und/oder Warmwasseranlage, oder wird es mit Wärme bzw. Warmwasser beliefert?",
    "refs": [{ "label": "§1", "href": "{{ELI}}#art-z1" }]
  },
  "B": {
    "details": "Hat das Gebäude nur 2 Wohnungen, von denen eine der Vermieter selbst bewohnt?",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "Z2": {
    "details": "Vertragliche Regelungen gehen vor; kein Vorrang der Verordnung.",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "C": {
    "details": "Ist ein Ausnahmetatbestand nach § 11 einschlägig?",
    "refs": [{ "label": "§11", "href": "{{ELI}}#art-z11" }]
  },
  "D1": {
    "details": "Liegt der Heizwärmebedarf unter 15 kWh/(m²·a)?",
    "refs": [{ "label": "§11 I Nr.1a", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D2": {
    "details": "Ist die Erfassung nur mit unverhältnismäßig hohen Kosten möglich (Amortisation über 10 Jahre)?",
    "refs": [{ "label": "§11 I Nr.1b", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D3": {
    "details": "Ist das Gebäude vor dem 1.7.1981 bezugsfertig geworden und kann der Nutzer den Verbrauch nicht beeinflussen?",
    "refs": [{ "label": "§11 I Nr.1c", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D4": {
    "details": "Handelt es sich um ein Alten- oder Pflegeheim, ein Studenten- oder Lehrlingsheim oder eine ähnliche Sonderwohnform?",
    "refs": [{ "label": "§11 I Nr.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D5": {
    "details": "Wird das Gebäude überwiegend durch Wärmerückgewinnung oder eine Solaranlage versorgt?",
    "refs": [{ "label": "§11 I Nr.3a", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D6": {
    "details": "Wird das Gebäude überwiegend durch Kraft-Wärme-Kopplung oder Abwärme versorgt und wird der Wärmeverbrauch nicht erfasst?",
    "refs": [{ "label": "§11 I Nr.3b", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "D7": {
    "details": "Hat die Landesbehörde im Einzelfall wegen unbilliger Härte eine Befreiung erteilt?",
    "refs": [{ "label": "§11 I Nr.5", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "Z3": {
    "details": "Keine Pflicht zur Verbrauchserfassung und zur verbrauchsabhängigen Kostenverteilung."
  },
  "E": {
    "details": "Die Heizkostenverordnung gilt vollständig: Verbrauchserfassung (§ 4, § 5) und verbrauchsabhängige Kostenverteilung (§§ 6 bis 9).",
    "refs": [
      { "label": "§4", "href": "{{ELI}}#art-z4" },
      { "label": "§5", "href": "{{ELI}}#art-z5" }
    ]
  }
}
---
flowchart TD
    A(["Zentrale Anlage oder<br/>Wärmelieferung?"])
    Z1(["HeizkostenV nicht anwendbar"])
    B{"Nur 2 Wohnungen, eine<br/>vom Vermieter bewohnt?"}
    Z2(["Vertragliche Regelungen<br/>gehen vor"])
    C["Ausnahmetatbestand prüfen"]
    D1{"Heizwärmebedarf<br/>unter 15 kWh?"}
    D2{"Unverhältnismäßige<br/>Kosten?"}
    D3{"Altbau ohne<br/>Einflussmöglichkeit?"}
    D4{"Heim oder<br/>Sonderwohnform?"}
    D5{"Wärmerückgewinnung<br/>oder Solaranlage?"}
    D6{"Kraft-Wärme-Kopplung<br/>oder Abwärme?"}
    D7{"Befreiung im<br/>Einzelfall?"}
    Z3(["Keine Erfassungs- und<br/>Verteilungspflicht"])
    E(["HeizkostenV gilt vollständig"])

    A -->|Nein| Z1
    A -->|Ja| B
    B -->|Ja| Z2
    B -->|Nein| C
    C --> D1
    C --> D2
    C --> D3
    C --> D4
    C --> D5
    C --> D6
    C --> D7
    D1 -->|Ja| Z3
    D2 -->|Ja| Z3
    D3 -->|Ja| Z3
    D4 -->|Ja| Z3
    D5 -->|Ja| Z3
    D6 -->|Ja| Z3
    D7 -->|Ja| Z3
    D1 -->|Nein| E
    D2 -->|Nein| E
    D3 -->|Nein| E
    D4 -->|Nein| E
    D5 -->|Nein| E
    D6 -->|Nein| E
    D7 -->|Nein| E

    style Z1 fill:#f5f5f5,stroke:#999
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#f5f5f5,stroke:#999
    style E fill:#d4edda,stroke:#2d8a4a
`;export{e as default};