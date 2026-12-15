var e=`---
summary: "Wer nach einer Kündigung des Kleingartenpachtvertrags nach §9 I Nr.2 bis 6 was tut: Der Pächter erhält eine Entschädigung vom Verpächter oder vom Bedarfsträger; bei Dauerkleingärten stellt die Gemeinde Ersatzland bereit, wofür der Bedarfsträger ihr einen Ausgleich leistet."
nodes: {
  "start": {
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "grund": {
    "details": "Wurde nach § 9 I Nr. 2 bis 6 gekündigt? Bei Kündigung nach Nr. 5 oder 6 und einem Dauerkleingarten wird zusätzlich Ersatzland bereitgestellt.",
    "refs": [{ "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "keine": {
    "details": "Kein Entschädigungsanspruch nach § 11."
  },
  "zahltVP": {
    "details": "Bei Kündigung nach § 9 I Nr. 2 bis 4 ist der Verpächter zur Entschädigung verpflichtet.",
    "refs": [{ "label": "§11 II S.1", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "anspruch": {
    "details": "Anspruch auf angemessene Entschädigung für Anpflanzungen und Anlagen.",
    "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "faellig": {
    "details": "Der Anspruch wird fällig, sobald das Pachtverhältnis beendet und der Kleingarten geräumt ist.",
    "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "ersatzland": {
    "details": "Bei Dauerkleingärten stellt die Gemeinde geeignetes Ersatzland bereit oder beschafft es, es sei denn, sie ist dazu außerstande. Das Ersatzland soll bei Räumung zur Verfügung stehen.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }
    ]
  },
  "ausgleich": {
    "details": "Der Bedarfsträger leistet an die Gemeinde einen Ausgleichsbetrag in Höhe des Wertunterschieds zwischen Kleingartenfläche und Ersatzland.",
    "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "zahltBT": {
    "details": "Bei Kündigung nach § 9 I Nr. 5 oder 6 ist derjenige, der die Fläche in Anspruch nimmt, zur Entschädigung verpflichtet.",
    "refs": [{ "label": "§11 II S.2", "href": "{{ELI}}#art-z11_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph VP["Verpächter"]
        start(["Kündigung des Pachtvertrags"])
        grund{"Kündigungsgrund mit<br/>Entschädigung?"}
        keine(["Keine Entschädigung"])
        zahltVP(["Entschädigungspflicht"])
    end

    subgraph PA["Pächter"]
        anspruch["Anspruch auf Entschädigung"]
        faellig["Fälligkeit nach Räumung"]
    end

    subgraph GE["Gemeinde"]
        ersatzland["Ersatzland bereitstellen"]
    end

    subgraph BT["Bedarfsträger (nimmt die Fläche in Anspruch)"]
        ausgleich(["Ausgleichsbetrag zahlen"])
        zahltBT(["Entschädigungspflicht"])
    end

    start --> grund
    grund -->|Nein| keine
    grund -->|Ja| anspruch
    grund -->|"Nr.5/6 bei<br/>Dauerkleingarten"| ersatzland
    ersatzland --> ausgleich
    anspruch --> faellig
    faellig -->|"Nr.2-4"| zahltVP
    faellig -->|"Nr.5 oder 6"| zahltBT
    keine ~~~ anspruch

    style keine fill:#f8d7da,stroke:#c0392b
    style zahltVP fill:#d4edda,stroke:#2d8a4a
    style zahltBT fill:#d4edda,stroke:#2d8a4a
    style ausgleich fill:#d4edda,stroke:#2d8a4a
`;export{e as default};