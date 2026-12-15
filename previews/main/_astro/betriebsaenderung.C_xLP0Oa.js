var e=`---
summary: "Die Beteiligung des Betriebsrats bei Betriebsänderungen: Unterrichtung und Beratung, Verhandlungen über Interessenausgleich und Sozialplan, Vermittlung und Einigungsstelle sowie der Nachteilsausgleich für Arbeitnehmer, wenn der Unternehmer keinen Interessenausgleich versucht oder davon abweicht."
nodes: {
  "nachteilsausgleich": {
    "details": "Die Arbeitnehmer können auf Abfindung klagen, wenn sie entlassen werden; andere wirtschaftliche Nachteile sind bis zu 12 Monate auszugleichen.",
    "refs": [
      { "label": "§113 I", "href": "{{ELI}}#art-z113_abs-z1" },
      { "label": "§113 II", "href": "{{ELI}}#art-z113_abs-z2" },
      { "label": "§113 III", "href": "{{ELI}}#art-z113_abs-z3" }
    ]
  },
  "start": {
    "details": "Geplante Betriebsänderung (Nr. 1 bis 5), die wesentliche Nachteile zur Folge haben kann, in einem Unternehmen mit in der Regel mehr als 20 wahlberechtigten Arbeitnehmern.",
    "refs": [{ "label": "§111 S.1, S.3", "href": "{{ELI}}#art-z111" }]
  },
  "ohneVersuch": {
    "details": "Führt der Unternehmer die Betriebsänderung durch, ohne einen Interessenausgleich versucht zu haben?",
    "refs": [{ "label": "§113 III", "href": "{{ELI}}#art-z113_abs-z3" }]
  },
  "unterrichtung": {
    "details": "Der Unternehmer unterrichtet den Betriebsrat rechtzeitig und umfassend und berät die geplante Betriebsänderung mit ihm.",
    "refs": [{ "label": "§111 S.1", "href": "{{ELI}}#art-z111" }]
  },
  "beratung": {
    "details": "Beratung der geplanten Betriebsänderung. In Unternehmen mit mehr als 300 Arbeitnehmern kann der Betriebsrat ggf. einen Berater hinzuziehen.",
    "refs": [{ "label": "§111 S.2", "href": "{{ELI}}#art-z111" }]
  },
  "einigung": {
    "details": "Einigen sich Unternehmer und Betriebsrat über Interessenausgleich und Sozialplan, ggf. nach Vermittlung durch den Vorstand der Bundesagentur für Arbeit?",
    "refs": [
      { "label": "§112 I", "href": "{{ELI}}#art-z112_abs-z1" },
      { "label": "§112 II S.1", "href": "{{ELI}}#art-z112_abs-z2" }
    ]
  },
  "vereinbart": {
    "details": [
      { "text": "Interessenausgleich bzw. Sozialplan werden schriftlich niedergelegt und unterschrieben", "refs": [{ "label": "§112 I S.1-2", "href": "{{ELI}}#art-z112_abs-z1" }, { "label": "§112 III S.3", "href": "{{ELI}}#art-z112_abs-z3" }] },
      { "text": "Der Sozialplan wirkt wie eine Betriebsvereinbarung", "refs": [{ "label": "§112 I S.3", "href": "{{ELI}}#art-z112_abs-z1" }] },
      { "text": "Weicht der Unternehmer ohne zwingenden Grund ab: Nachteilsausgleich", "refs": [{ "label": "§113 I", "href": "{{ELI}}#art-z113_abs-z1" }, { "label": "§113 II", "href": "{{ELI}}#art-z113_abs-z2" }] }
    ]
  },
  "keinSpruch": {
    "details": "Kein Spruch der Einigungsstelle: Der Sozialplan ist nicht erzwingbar.",
    "refs": [{ "label": "§112a", "href": "{{ELI}}#art-z112a" }]
  },
  "anrufung": {
    "details": "Unternehmer oder Betriebsrat rufen die Einigungsstelle an. Auf Ersuchen des Vorsitzenden nimmt die Bundesagentur für Arbeit an der Verhandlung teil.",
    "refs": [
      { "label": "§112 II S.2", "href": "{{ELI}}#art-z112_abs-z2" },
      { "label": "§112 II S.3", "href": "{{ELI}}#art-z112_abs-z2" }
    ]
  },
  "esEinigung": {
    "details": "Einigen sich die Parteien vor der Einigungsstelle?",
    "refs": [{ "label": "§112 III", "href": "{{ELI}}#art-z112_abs-z3" }]
  },
  "erzwingbar": {
    "details": "Ist der Sozialplan erzwingbar? Nicht bei reinem Personalabbau unter den Schwellenwerten und nicht in den ersten 4 Jahren nach Gründung des Unternehmens.",
    "refs": [
      { "label": "§112a", "href": "{{ELI}}#art-z112a" },
      { "label": "§112a I", "href": "{{ELI}}#art-z112a_abs-z1" },
      { "label": "§112a II", "href": "{{ELI}}#art-z112a_abs-z2" }
    ]
  },
  "spruch": {
    "details": "Die Einigungsstelle entscheidet über den Sozialplan; ihr Spruch ersetzt die Einigung. Sie berücksichtigt die sozialen Belange und die wirtschaftliche Vertretbarkeit.",
    "refs": [
      { "label": "§112 IV", "href": "{{ELI}}#art-z112_abs-z4" },
      { "label": "§112 V", "href": "{{ELI}}#art-z112_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AN["Arbeitnehmer"]
        nachteilsausgleich(["Nachteilsausgleich"])
    end

    subgraph U["Unternehmer"]
        start(["Geplante Betriebsänderung"])
        ohneVersuch{"Ohne Versuch eines<br/>Interessenausgleichs?"}
        unterrichtung["Unterrichtung und Beratung"]
    end

    subgraph BR["Betriebsrat"]
        beratung["Beratung"]
        einigung{"Einigung?"}
        vereinbart(["Interessenausgleich bzw.<br/>Sozialplan vereinbart"])
        keinSpruch(["Sozialplan nicht erzwingbar"])
    end

    subgraph ESt["Einigungsstelle"]
        anrufung["Anrufung"]
        esEinigung{"Einigung vor der<br/>Einigungsstelle?"}
        erzwingbar{"Sozialplan erzwingbar?"}
        spruch(["Spruch über den Sozialplan"])
    end

    start --> ohneVersuch
    ohneVersuch -->|Ja| nachteilsausgleich
    ohneVersuch -->|Nein| unterrichtung
    unterrichtung --> beratung
    beratung --> einigung
    einigung -->|Ja| vereinbart
    einigung -->|Nein| anrufung
    anrufung --> esEinigung
    esEinigung -->|Ja| vereinbart
    esEinigung -->|Nein| erzwingbar
    erzwingbar -->|Ja| spruch
    erzwingbar -->|Nein| keinSpruch

    vereinbart ~~~ erzwingbar
    keinSpruch ~~~ spruch

    style vereinbart fill:#d4edda,stroke:#2d8a4a
    style spruch fill:#d4edda,stroke:#2d8a4a
    style keinSpruch fill:#fff3cd,stroke:#c9a227
    style nachteilsausgleich fill:#f8d7da,stroke:#c0392b
`;export{e as default};