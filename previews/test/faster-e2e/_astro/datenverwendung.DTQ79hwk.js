var e=`---
summary: "Wie die speichernde Behörde die erhobenen Daten im automatisierten Verfahren vorhält, an andere Aufsichtsbehörden übermittelt, Fehlermitteilungen erhält und dem Erlaubnisinhaber auf Antrag Auskunft erteilt."
nodes: {
  "speichern": {
    "details": "Die Behörde speichert die Daten nach § 3 sowie u.a. Erlaubnisinhalt, Kontrollergebnis und Auflagenerfüllung im automatisierten Abrufverfahren.",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "erforderlich": {
    "details": "Sind die Daten für die Aufgaben der ersuchenden Behörde erforderlich?",
    "refs": [{ "label": "§4 II S.1", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "uebermittlung": {
    "details": "Die Behörde übermittelt die gespeicherten Daten, gegebenenfalls durch Abruf. Sie prüft Abrufe nur bei Anlass und gewährleistet Stichproben.",
    "refs": [
      { "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" },
      { "label": "§4 III S.2, 3", "href": "{{ELI}}#art-z4_abs-z3" }
    ]
  },
  "mitteilungErhalten": {
    "details": "Die speichernde Behörde erhält eine Mitteilung über unvollständige, fehlerhafte oder nicht schlüssige Daten.",
    "refs": [{ "label": "§4 IV", "href": "{{ELI}}#art-z4_abs-z4" }]
  },
  "auskunft": {
    "details": "Die erteilende Behörde erteilt Auskunft über die Daten nach § 4 I.",
    "refs": [{ "label": "§4 V", "href": "{{ELI}}#art-z4_abs-z5" }]
  },
  "ersuchen": {
    "details": "Eine andere Aufsichtsbehörde nach § 16 I Nr. 4 TierSchG ersucht um die Daten zur Wahrnehmung ihrer Aufgaben.",
    "refs": [{ "label": "§4 II S.1", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "empfang": {
    "details": "Die ersuchende Behörde erhält die Daten und trägt die Verantwortung für die Zulässigkeit des einzelnen Abrufs.",
    "refs": [{ "label": "§4 III S.1", "href": "{{ELI}}#art-z4_abs-z3" }]
  },
  "fehler": {
    "details": "Sind die gespeicherten Daten unvollständig, fehlerhaft oder nicht schlüssig? Dann teilt die Behörde dies der speichernden Behörde mit.",
    "refs": [{ "label": "§4 IV", "href": "{{ELI}}#art-z4_abs-z4" }]
  },
  "antrag": {
    "details": "Der Erlaubnisinhaber beantragt Auskunft über die ihn betreffenden Daten.",
    "refs": [{ "label": "§4 V", "href": "{{ELI}}#art-z4_abs-z5" }]
  }
}
---
swimlane-beta TD
    subgraph SB["Erteilende oder kontrollierende Behörde (speichernd)"]
        speichern(["Daten speichern"])
        erforderlich{"Für Aufgaben<br/>erforderlich?"}
        uebermittlung["Daten übermitteln"]
        mitteilungErhalten(["Fehlermitteilung<br/>erhalten"])
        auskunft(["Auskunft erteilen"])
    end

    subgraph AB["Andere Aufsichtsbehörde (§16 I Nr.4 TierSchG)"]
        ersuchen["Um Daten ersuchen"]
        keineDaten(["Keine Übermittlung"])
        empfang["Daten erhalten"]
        fehler{"Daten fehlerhaft?"}
        keineMitteilung(["Keine Mitteilung"])
    end

    subgraph EI["Erlaubnisinhaber"]
        antrag(["Auskunft beantragen"])
    end

    speichern --> ersuchen
    ersuchen --> erforderlich
    erforderlich -->|Ja| uebermittlung
    erforderlich -->|Nein| keineDaten
    uebermittlung --> empfang
    empfang --> fehler
    fehler -->|"Ja: Mitteilung"| mitteilungErhalten
    fehler -->|Nein| keineMitteilung
    antrag --> auskunft
    keineDaten ~~~ empfang
    keineMitteilung ~~~ antrag
    mitteilungErhalten ~~~ auskunft

    style auskunft fill:#d4edda,stroke:#2d8a4a
    style keineDaten fill:#fff3cd,stroke:#c9a227
    style mitteilungErhalten fill:#fff3cd,stroke:#c9a227
    style keineMitteilung fill:#fff3cd,stroke:#c9a227
`;export{e as default};