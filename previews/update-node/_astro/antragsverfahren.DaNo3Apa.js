var e=`---
summary: "Das Antragsverfahren für die Förderung einer politischen Stiftung nach dem StiftFinG: Antrag bei der zuständigen obersten Bundesbehörde, Feststellung der Förderfähigkeit durch das BMI mit Erkundigung beim Verfassungsschutz und Bewilligung oder Ablehnung."
nodes: {
  "antrag": {
    "details": "Antrag auf Fördermittel aus dem Bundeshaushalt.",
    "refs": [{ "label": "§3 I S.1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "bericht": {
    "details": "Öffentlicher Jahresbericht mit Angaben zu den Gremien und zu Spenden über 10.000 €. Die Wirtschaftsführung wird geprüft und das Ergebnis der Antragsstelle vorgelegt.",
    "refs": [
      { "label": "§6 II", "href": "{{ELI}}#art-z6_abs-z2" },
      { "label": "§6 I", "href": "{{ELI}}#art-z6_abs-z1" }
    ]
  },
  "eingang": {
    "details": "Die Aufgaben können gegebenenfalls auf eine Bundesoberbehörde übertragen werden.",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "bewilligung": {
    "details": "Bewilligung im Rahmen der Mittel des Haushaltsgesetzes; die Bundeshaushaltsordnung gilt.",
    "refs": [{ "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "ablehnung": {
    "details": "Der Antrag wird abgelehnt. Bei fehlender Gewähr (§ 2 IV) oder verfassungsfeindlicher Ausrichtung (§ 2 V) ist die Förderung für die Wahlperiode ausgeschlossen.",
    "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "pruefung": {
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "feststellung": {
    "details": "Sind die Anerkennung und die Voraussetzungen nach § 2 II-V festgestellt?",
    "refs": [{ "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "auskunft": {
    "details": "Auskunft über bekannte Tatsachen zur Stiftung oder zu Personen.",
    "refs": [{ "label": "§8 I S.2", "href": "{{ELI}}#art-z8_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph ST["Politische Stiftung"]
        antrag(["Antrag auf Fördermittel"])
        bericht(["Jahresbericht und<br/>Wirtschaftsprüfung"])
    end

    subgraph OBB["Oberste Bundesbehörde"]
        eingang["Antrag geht ein"]
        bewilligung["Bewilligung"]
        ablehnung(["Ablehnung"])
    end

    subgraph BMI["Bundesministerium des Innern"]
        pruefung["Prüfung von Anerkennung<br/>und Voraussetzungen"]
        feststellung{"Voraussetzungen<br/>festgestellt?"}
    end

    subgraph VS["Verfassungsschutzbehörden"]
        auskunft["Auskunft"]
    end

    antrag --> eingang
    eingang --> pruefung
    pruefung -.->|Erkundigung| auskunft
    auskunft -.-> feststellung
    pruefung --> feststellung
    feststellung -->|Ja| bewilligung
    feststellung -->|Nein| ablehnung
    bewilligung --> bericht

    style bewilligung fill:#d4edda,stroke:#2d8a4a
    style ablehnung fill:#f8d7da,stroke:#c0392b
`;export{e as default};