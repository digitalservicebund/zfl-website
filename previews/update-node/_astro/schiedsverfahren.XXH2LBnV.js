var e=`---
summary: "Das kostenfreie Verfahren vor der Schiedsstelle beim Deutschen Patent- und Markenamt: Antrag, Zustellung an den anderen Beteiligten, Einigungsvorschlag mit einmonatiger Widerspruchsfrist und die Folgen einer erfolglosen Beendigung für eine spätere Klage."
nodes: {
  "start": {
    "details": "Streitfall zwischen Arbeitgeber und Arbeitnehmer auf Grund dieses Gesetzes.",
    "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "antrag": {
    "details": "Schriftlich, mit kurzer Darstellung des Sachverhalts sowie Name und Anschrift des anderen Beteiligten. Gegebenenfalls zugleich Antrag auf erweiterte Besetzung.",
    "refs": [
      { "label": "§31 I", "href": "{{ELI}}#art-z31_abs-z1" },
      { "label": "§32", "href": "{{ELI}}#art-z32_abs-z" }
    ]
  },
  "zustellung": {
    "details": "Der Vorsitzende stellt den Antrag zu, mit einer Frist zur schriftlichen Äußerung.",
    "refs": [{ "label": "§31 II", "href": "{{ELI}}#art-z31_abs-z2" }]
  },
  "erfolglos1": {
    "details": "Der Vorsitzende teilt die erfolglose Beendigung mit; die Klage ist dann zulässig.",
    "refs": [
      { "label": "§35 I Nr. 1, 2", "href": "{{ELI}}#art-z35_abs-z1" },
      { "label": "§35 II", "href": "{{ELI}}#art-z35_abs-z2" },
      { "label": "§37 I", "href": "{{ELI}}#art-z37_abs-z1" }
    ]
  },
  "verfahren": {
    "details": "Die Schiedsstelle versucht eine gütliche Einigung und bestimmt das Verfahren im Übrigen selbst. Gebühren oder Auslagen werden nicht erhoben.",
    "refs": [
      { "label": "§28", "href": "{{ELI}}#art-z28_abs-z" },
      { "label": "§33 II", "href": "{{ELI}}#art-z33_abs-z2" },
      { "label": "§36", "href": "{{ELI}}#art-z36_abs-z" }
    ]
  },
  "vorschlag": {
    "details": "Begründet und mit Stimmenmehrheit beschlossen; von allen Mitgliedern unterschrieben und mit Hinweis auf den Widerspruch den Beteiligten zugestellt.",
    "refs": [
      { "label": "§34 I", "href": "{{ELI}}#art-z34_abs-z1" },
      { "label": "§34 II", "href": "{{ELI}}#art-z34_abs-z2" }
    ]
  },
  "widerspruch": {
    "details": "Geht binnen 1 Monat nach Zustellung ein schriftlicher Widerspruch eines Beteiligten ein? Dann ist das Verfahren erfolglos beendet. Bei unabwendbarem Zufall ist Wiedereinsetzung möglich.",
    "refs": [
      { "label": "§34 III", "href": "{{ELI}}#art-z34_abs-z3" },
      { "label": "§35 I Nr. 3", "href": "{{ELI}}#art-z35_abs-z1" },
      { "label": "§34 IV", "href": "{{ELI}}#art-z34_abs-z4" }
    ]
  },
  "angenommen": {
    "details": "Der Einigungsvorschlag gilt als angenommen, eine entsprechende Vereinbarung ist zustande gekommen.",
    "refs": [{ "label": "§34 III", "href": "{{ELI}}#art-z34_abs-z3" }]
  },
  "einlassung": {
    "details": "Äußert sich der andere Beteiligte fristgerecht und lässt er sich auf das Verfahren ein? Einen Antrag auf erweiterte Besetzung kann er binnen 2 Wochen stellen.",
    "refs": [
      { "label": "§35 I Nr. 1, 2", "href": "{{ELI}}#art-z35_abs-z1" },
      { "label": "§32", "href": "{{ELI}}#art-z32_abs-z" }
    ]
  },
  "klage": {
    "details": "Nach Mitteilung der erfolglosen Beendigung ist die Klage zulässig. Ausschließlich zuständig sind die Gerichte für Patentstreitsachen.",
    "refs": [
      { "label": "§35 II", "href": "{{ELI}}#art-z35_abs-z2" },
      { "label": "§37 I", "href": "{{ELI}}#art-z37_abs-z1" },
      { "label": "§39 I", "href": "{{ELI}}#art-z39_abs-z1" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller (Arbeitgeber oder Arbeitnehmer)"]
        start(["Streitfall auf Grund<br/>des Gesetzes"])
        antrag["Schriftlicher Antrag"]
    end

    subgraph SST["Schiedsstelle beim DPMA"]
        zustellung["Zustellung des Antrags"]
        erfolglos1(["Erfolglos beendet"])
        verfahren["Versuch einer<br/>gütlichen Einigung"]
        vorschlag["Einigungsvorschlag"]
        widerspruch{"Widerspruch binnen<br/>1 Monat?"}
        angenommen(["Vorschlag gilt<br/>als angenommen"])
    end

    subgraph AB["Anderer Beteiligter"]
        einlassung{"Lässt sich auf<br/>das Verfahren ein?"}
    end

    subgraph GER["Gericht"]
        klage(["Klage zulässig"])
    end

    start --> antrag
    antrag --> zustellung
    zustellung --> einlassung
    einlassung -->|Nein| erfolglos1
    einlassung -->|Ja| verfahren
    verfahren --> vorschlag
    vorschlag --> widerspruch
    widerspruch -->|Nein| angenommen
    widerspruch -->|"Ja: erfolglos beendet"| klage

    style angenommen fill:#d4edda,stroke:#2d8a4a
    style erfolglos1 fill:#f8d7da,stroke:#c0392b
    style klage fill:#fff3cd,stroke:#c9a227
`;export{e as default};