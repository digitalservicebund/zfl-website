var e=`---
summary: "Wie ein Betreiber kritischer Anlagen zur kritischen Einrichtung von besonderer Bedeutung für Europa wird (§9 KRITIS-Dachgesetz), welche Informationen dann an die Europäische Kommission gehen und wie eine Beratungsmission nach §10 abläuft."
nodes: {
  "start": {
    "details": "Gibt bei der Registrierung an, in oder für welche EU-Mitgliedstaaten er welche wesentlichen Dienste erbringt.",
    "refs": [{ "label": "§8 I Nr. 6", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "gilt": {
    "details": "Ab Eingang der Mitteilung gelten die Pflichten nach §§ 12, 13 auch in seiner Eigenschaft als kritische Einrichtung von besonderer Bedeutung für Europa.",
    "refs": [{ "label": "§9 III S.2", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "mitwirkung": {
    "details": "Unterstützt das BMI mit Informationen und gewährt der Beratungsmission Zugang zu Informationen, Systemen, Anlagen und Geschäftsräumen.",
    "refs": [
      { "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }
    ]
  },
  "beruecksichtigt": {
    "details": "Berücksichtigt die Stellungnahme, die die Kommission auf Grundlage des Berichts der Beratungsmission abgibt, bei der Umsetzung der §§ 12, 13 und 18.",
    "refs": [{ "label": "§10 V", "href": "{{ELI}}#art-z10_abs-z5" }]
  },
  "weiter1": {
    "details": "Leitet die Angaben (§ 8 I Nr. 5) unverzüglich an die zuständige Behörde weiter.",
    "refs": [{ "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "weiter2": {
    "details": "Leitet die Mitteilung der Kommission unverzüglich an den Betreiber und die zuständige Behörde weiter.",
    "refs": [{ "label": "§9 III S.1", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "meldung": {
    "details": "Teilt diese Informationen unverzüglich der Europäischen Kommission mit.",
    "refs": [{ "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "info": {
    "details": "Übermittelt im Benehmen mit dem zuständigen Fachministerium Teile der Risikoanalyse, die Liste der Maßnahmen und der Aufsichtsmaßnahmen, ohne Angaben, die wesentlichen nationalen Sicherheitsinteressen zuwiderlaufen.",
    "refs": [{ "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "mission": {
    "details": "Optional: Das BMI beantragt mit dem Fachministerium eine Beratungsmission bei der Kommission oder stimmt einem Vorschlag der Kommission bzw. dem Antrag eines Mitgliedstaats zu.",
    "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "einstufung": {
    "details": "Erbringt der Betreiber den Dienst für oder in mindestens 6 Mitgliedstaaten und liegt eine Mitteilung der Kommission über das BBK vor?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "antrag": {
    "details": "Antrag der Kommission oder eines betroffenen Mitgliedstaats auf Informationen.",
    "refs": [{ "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph BT["Betreiber kritischer Anlagen"]
        start(["Angaben zu EU-Diensten<br/>bei der Registrierung"])
        gilt(["Pflichten gelten ab<br/>Eingang der Mitteilung"])
        mitwirkung["Unterstützung der<br/>Beratungsmission"]
        beruecksichtigt(["Stellungnahme<br/>berücksichtigen"])
    end

    subgraph BBK["BBK"]
        weiter1["Angaben weiterleiten"]
        weiter2["Mitteilung weiterleiten"]
    end

    subgraph BMI["Bundesministerium des Innern (BMI)"]
        meldung["Mitteilung an die Kommission"]
        info(["Informationen übermitteln"])
        mission(["Beratungsmission beantragen<br/>oder zustimmen"])
    end

    subgraph EU["Europäische Kommission und Mitgliedstaaten"]
        einstufung{"Besondere Bedeutung<br/>für Europa?"}
        keine(["Keine Einrichtung von<br/>besonderer Bedeutung"])
        antrag(["Antrag auf Informationen"])
    end

    start --> weiter1
    weiter1 --> meldung
    meldung --> einstufung
    einstufung -->|Nein| keine
    einstufung -->|Ja| weiter2
    weiter2 --> gilt
    antrag -.-> info
    mission --> mitwirkung
    mitwirkung --> beruecksichtigt
    keine ~~~ weiter2
    gilt ~~~ antrag
    info ~~~ mission

    style keine fill:#f5f5f5,stroke:#999
    style info fill:#d4edda,stroke:#2d8a4a
    style beruecksichtigt fill:#d4edda,stroke:#2d8a4a
`;export{e as default};