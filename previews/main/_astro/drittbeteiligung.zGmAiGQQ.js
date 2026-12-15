var e=`---
summary: "Das Verfahren nach §8 IFG, wenn ein Antrag auf Informationszugang Belange Dritter berührt: Anhörung des Dritten binnen eines Monats, schriftliche Entscheidung auch gegenüber dem Dritten und Zugang erst nach Bestandskraft oder zwei Wochen nach Anordnung der sofortigen Vollziehung."
nodes: {
  "antrag": {
    "details": "Der Antrag auf Informationszugang berührt Belange eines Dritten. Bei Daten nach § 5 Abs. 1, 2 oder § 6 ist er zu begründen.",
    "refs": [
      { "label": "§2 Nr. 2", "href": "{{ELI}}#art-z2" },
      { "label": "§7 Abs. 1 S. 3", "href": "{{ELI}}#art-z7_abs-z1" }
    ]
  },
  "ablehnung": {
    "details": "Gegen die Ablehnung: Widerspruch und Verpflichtungsklage.",
    "refs": [{ "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" }]
  },
  "zugang": {
    "refs": [{ "label": "§8 Abs. 2 S. 2", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "anhaltspunkte": {
    "details": "Gibt es Anhaltspunkte, dass der Dritte ein schutzwürdiges Interesse am Ausschluss des Zugangs haben kann?",
    "refs": [{ "label": "§8 Abs. 1", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "ohne": {
    "refs": [{ "label": "§7 Abs. 1", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "anhoerung": {
    "details": "Die Behörde gibt dem Dritten schriftlich Gelegenheit zur Stellungnahme innerhalb eines Monats.",
    "refs": [{ "label": "§8 Abs. 1", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "entscheidung": {
    "details": "Die Entscheidung ergeht schriftlich und wird auch dem Dritten bekannt gegeben. Wird der Zugang gewährt?",
    "refs": [{ "label": "§8 Abs. 2 S. 1", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "vollziehung": {
    "details": "Ist die sofortige Vollziehung angeordnet? Dann erfolgt der Zugang zwei Wochen nach Bekanntgabe der Anordnung an den Dritten.",
    "refs": [{ "label": "§8 Abs. 2 S. 2", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "stellungnahme": {
    "details": "Der Dritte kann binnen eines Monats Stellung nehmen oder in die Offenlegung einwilligen.",
    "refs": [
      { "label": "§8 Abs. 1", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§6 S. 2", "href": "{{ELI}}#art-z6" }
    ]
  },
  "angefochten": {
    "details": "Erhebt der Dritte Widerspruch oder Klage gegen die Entscheidung (§ 8 Abs. 2 S. 3 in Verbindung mit § 9 Abs. 4)?",
    "refs": [
      { "label": "§8 Abs. 2 S. 3", "href": "{{ELI}}#art-z8_abs-z2" },
      { "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" }
    ]
  },
  "bestandskraft": {
    "details": "Der Zugang erfolgt erst, wenn die Entscheidung dem Dritten gegenüber bestandskräftig ist.",
    "refs": [{ "label": "§8 Abs. 2 S. 2", "href": "{{ELI}}#art-z8_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller"]
        antrag(["Antrag berührt<br/>Belange eines Dritten"])
        ablehnung(["Antrag abgelehnt"])
        zugang(["Informationszugang"])
    end

    subgraph BH["Behörde"]
        anhaltspunkte{"Schutzwürdiges Interesse<br/>des Dritten möglich?"}
        ohne(["Entscheidung ohne<br/>Beteiligung des Dritten"])
        anhoerung["Anhörung des Dritten"]
        entscheidung{"Zugang gewährt?"}
        vollziehung{"Sofortige Vollziehung<br/>angeordnet?"}
    end

    subgraph DR["Dritter"]
        stellungnahme["Stellungnahme<br/>oder Einwilligung"]
        angefochten{"Widerspruch oder Klage?"}
        bestandskraft(["Zugang erst nach<br/>Bestandskraft"])
    end

    antrag --> anhaltspunkte
    anhaltspunkte -->|Nein| ohne
    anhaltspunkte -->|Ja| anhoerung
    anhoerung --> stellungnahme
    stellungnahme -->|"Stellungnahme<br/>oder Fristablauf"| entscheidung
    entscheidung -->|Nein| ablehnung
    entscheidung -->|Ja| vollziehung
    vollziehung -->|"Ja: nach 2 Wochen"| zugang
    vollziehung -->|Nein| angefochten
    angefochten -->|"Nein:<br/>Bestandskraft"| zugang
    angefochten -->|Ja| bestandskraft
    ohne ~~~ anhoerung

    style zugang fill:#d4edda,stroke:#2d8a4a
    style ablehnung fill:#f8d7da,stroke:#c0392b
    style ohne fill:#fff3cd,stroke:#c9a227
    style bestandskraft fill:#fff3cd,stroke:#c9a227
`;export{e as default};