var e=`---
summary: "Die Wege nach einer ganz oder teilweise ablehnenden Entscheidung über einen IFG-Antrag: Widerspruch und Verpflichtungsklage vor dem Verwaltungsgericht sowie parallel die Anrufung des Bundesbeauftragten für die Informationsfreiheit mit Kontrolle und Beanstandung."
nodes: {
  "anrufung": {
    "details": "Der Bundesbeauftragte wird angerufen. Die Aufgabe liegt beim Bundesbeauftragten für den Datenschutz.",
    "refs": [
      { "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" },
      { "label": "§12 Abs. 2", "href": "{{ELI}}#art-z12_abs-z2" }
    ]
  },
  "kontrolle": {
    "details": "Kontrolle der Einhaltung des IFG (§ 24 BDSG a.F.): Wird ein Verstoß festgestellt?",
    "refs": [{ "label": "§12 Abs. 3", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "beanstandung": {
    "details": "Beanstandung gegenüber der obersten Bundesbehörde mit Aufforderung zur Stellungnahme (§ 25 BDSG a.F.).",
    "refs": [{ "label": "§12 Abs. 3", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "verletzt": {
    "details": "Der Antragsteller sieht sein Recht auf Informationszugang als verletzt an."
  },
  "bescheid": {
    "details": "Die Behörde lehnt den Antrag ganz oder teilweise ab, binnen eines Monats und mit Angabe, ob und wann der Zugang später möglich ist.",
    "refs": [
      { "label": "§9 Abs. 1", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 Abs. 2", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  },
  "vorverfahren": {
    "details": "Widerspruch gegen die Ablehnung. Das Widerspruchsverfahren nach dem 8. Abschnitt der VwGO findet auch bei obersten Bundesbehörden statt. Ist der Widerspruch begründet?",
    "refs": [
      { "label": "§9 Abs. 4 S. 1", "href": "{{ELI}}#art-z9_abs-z4" },
      { "label": "§9 Abs. 4 S. 2", "href": "{{ELI}}#art-z9_abs-z4" }
    ]
  },
  "widerspruchsbescheid": {
    "details": "Die Ablehnung bleibt bestehen."
  },
  "urteil": {
    "details": "Auf die Verpflichtungsklage: Besteht ein Anspruch auf Informationszugang?",
    "refs": [{ "label": "§9 Abs. 4 S. 1", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "verpflichtung": {
    "details": "Die Behörde wird verpflichtet, den Zugang zu gewähren (oder neu zu bescheiden)."
  }
}
---
swimlane-beta TD
    subgraph BfI["Bundesbeauftragter für die Informationsfreiheit"]
        anrufung["Anrufung"]
        kontrolle{"Verstoß festgestellt?"}
        keine(["Keine Beanstandung"])
        beanstandung(["Beanstandung"])
    end

    subgraph AS["Antragsteller"]
        verletzt["Sieht Recht verletzt"]
        abhilfeEnd(["Erhält Informationszugang"])
    end

    subgraph BH["Behörde"]
        bescheid(["Ganz oder teilweise<br/>Ablehnung"])
        vorverfahren{"Widerspruch begründet?"}
        widerspruchsbescheid["Widerspruchsbescheid"]
    end

    subgraph VG["Verwaltungsgericht"]
        urteil{"Anspruch besteht?"}
        verpflichtung(["Verpflichtung der Behörde"])
        abweisung(["Klage wird abgewiesen"])
    end

    bescheid --> verletzt
    verletzt -->|Widerspruch| vorverfahren
    verletzt -.->|Anrufung| anrufung
    vorverfahren -->|"Ja: Abhilfe"| abhilfeEnd
    vorverfahren -->|Nein| widerspruchsbescheid
    widerspruchsbescheid -->|Verpflichtungsklage| urteil
    urteil -->|Ja| verpflichtung
    urteil -->|Nein| abweisung
    anrufung --> kontrolle
    kontrolle -->|Nein| keine
    kontrolle -->|Ja| beanstandung
    keine ~~~ beanstandung
    verpflichtung ~~~ abweisung

    style abhilfeEnd fill:#d4edda,stroke:#2d8a4a
    style verpflichtung fill:#d4edda,stroke:#2d8a4a
    style abweisung fill:#f8d7da,stroke:#c0392b
    style keine fill:#f5f5f5,stroke:#999
    style beanstandung fill:#fff3cd,stroke:#c9a227
`;export{e as default};