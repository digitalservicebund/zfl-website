var e=`---
summary: "Die Prüfung, ob jemand zur beruflichen Pflegeausbildung zugelassen wird, und in welchem Umfang andere Ausbildungen auf Antrag auf die Ausbildungsdauer angerechnet werden."
nodes: {
  "start": {
    "details": "Zugang zur Ausbildung zur Pflegefachfrau oder zum Pflegefachmann. Es entscheidet die Behörde des Landes, in dem die Ausbildung stattfindet.",
    "refs": [{ "label": "§52 II", "href": "{{ELI}}#art-z52_abs-z2" }]
  },
  "msa": {
    "details": "Mittlerer Schulabschluss oder ein gleichwertig anerkannter Abschluss?",
    "refs": [{ "label": "§11 I Nr.1", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "hsa": {
    "details": "Hauptschulabschluss oder ein gleichwertig anerkannter Abschluss?",
    "refs": [{ "label": "§11 I Nr.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "zusatz": {
    "details": "Zusätzlich nachgewiesen: a) eine mindestens zweijährige Berufsausbildung, b) eine mindestens einjährige Assistenz- oder Helferausbildung in der Pflege nach den Eckpunkten, c) eine bis 31.12.2019 begonnene, mindestens einjährige Krankenpflegehilfe- oder Altenpflegehilfeausbildung oder d) eine Erlaubnis als Krankenpflegehelferin oder Krankenpflegehelfer?",
    "refs": [{ "label": "§11 I Nr.2", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "zehn": {
    "details": "Sonstige zehnjährige allgemeine Schulbildung abgeschlossen?",
    "refs": [{ "label": "§11 I Nr.3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "p24": {
    "details": "Ist die Person zuverlässig und gesundheitlich geeignet und hat sie ausreichende Deutschkenntnisse (§11 II in Verbindung mit §2)?",
    "refs": [
      { "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" },
      { "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }
    ]
  },
  "antrag": {
    "details": "Wird die Anrechnung einer anderen Ausbildung beantragt?",
    "refs": [{ "label": "§12", "href": "{{ELI}}#art-z12" }]
  },
  "helfer": {
    "details": "Handelt es sich um eine Assistenz- oder Helferausbildung, die die beschlossenen Eckpunkte erfüllt? Dann ist sie anzurechnen.",
    "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "drittel": {
    "details": "Anrechnung auf ein Drittel der Ausbildungsdauer.",
    "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "ermessen": {
    "details": "Andere Ausbildungen oder Ausbildungsteile können im Umfang ihrer Gleichwertigkeit angerechnet werden, höchstens auf zwei Drittel der Ausbildungsdauer. Das Erreichen des Ausbildungsziels darf nicht gefährdet werden.",
    "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }]
  }
}
---
flowchart TD
    start(["Zugang zur Pflegeausbildung"])
    msa{"Mittlerer<br/>Schulabschluss?"}
    hsa{"Hauptschulabschluss?"}
    zusatz{"Zusätzliche Ausbildung<br/>oder Erlaubnis?"}
    zehn{"Zehnjährige<br/>Schulbildung?"}
    p24{"Persönliche<br/>Voraussetzungen?"}
    kein(["Kein Zugang zur Ausbildung"])
    zugang["Zugang zur Ausbildung"]
    antrag{"Anrechnung beantragt?"}
    helfer{"Assistenz- oder<br/>Helferausbildung?"}
    drittel(["Anrechnung von<br/>einem Drittel"])
    ermessen(["Anrechnung bis zu<br/>zwei Dritteln möglich"])
    voll(["Ausbildung in voller Dauer"])

    start --> msa
    msa -->|Ja| p24
    msa -->|Nein| hsa
    hsa -->|Ja| zusatz
    hsa -->|Nein| zehn
    zusatz -->|Ja| p24
    zusatz -->|Nein| zehn
    zehn -->|Ja| p24
    zehn -->|Nein| kein
    p24 -->|Ja| zugang
    p24 -->|Nein| kein
    zugang --> antrag
    antrag -->|Ja| helfer
    antrag -->|Nein| voll
    helfer -->|Ja| drittel
    helfer -->|Nein| ermessen

    style zugang fill:#d4edda,stroke:#2d8a4a
    style kein fill:#f8d7da,stroke:#c0392b
    style drittel fill:#d4edda,stroke:#2d8a4a
    style ermessen fill:#fff3cd,stroke:#c9a227
    style voll fill:#d4edda,stroke:#2d8a4a
`;export{e as default};