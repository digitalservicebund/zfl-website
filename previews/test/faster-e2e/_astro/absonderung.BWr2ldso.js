var e=`---
summary: "Die Voraussetzungen und Ermessensspielräume der Behörde bei der Anordnung einer Absonderung nach §30 IfSG, einschließlich der Unterscheidung zwischen zwingender, ermessensabhängiger und zwangsweiser Absonderung."
nodes: {
  "F1": {
    "details": "Liegt eine Erkrankung oder ein Verdacht auf Lungenpest oder auf ein von Mensch zu Mensch übertragbares hämorrhagisches Fieber vor?",
    "refs": [{ "label": "§30 I S.1", "href": "{{ELI}}#art-z30_abs-z1" }]
  },
  "ZWING": {
    "details": "Die Behörde muss unverzüglich die Absonderung in einem Krankenhaus oder einer geeigneten Einrichtung anordnen (gebundene Entscheidung).",
    "refs": [{ "label": "§30 I S.1", "href": "{{ELI}}#art-z30_abs-z1" }]
  },
  "F2": {
    "details": "Handelt es sich um einen Ausscheider?",
    "refs": [{ "label": "§30 I S.2", "href": "{{ELI}}#art-z30_abs-z1" }]
  },
  "ERM": {
    "details": "Die Behörde kann die Absonderung in einem geeigneten Krankenhaus oder in sonst geeigneter Weise anordnen (Ermessen).",
    "refs": [{ "label": "§30 I S.2", "href": "{{ELI}}#art-z30_abs-z1" }]
  },
  "F3": {
    "details": "Befolgt der Ausscheider andere Schutzmaßnahmen nicht, kann oder würde er sie nicht befolgen und gefährdet er dadurch seine Umgebung?",
    "refs": [{ "label": "§30 I S.2", "href": "{{ELI}}#art-z30_abs-z1" }]
  },
  "F4": {
    "details": "Kommt der Betroffene der Anordnung nicht nach, oder ist anzunehmen, dass er ihr nicht ausreichend Folge leisten wird?",
    "refs": [{ "label": "§30 II S.1", "href": "{{ELI}}#art-z30_abs-z2" }]
  },
  "ZWANG": {
    "details": "Zwangsweise Unterbringung in einem abgeschlossenen Krankenhaus oder Krankenhausteil oder einer geeigneten abgeschlossenen Einrichtung.",
    "refs": [{ "label": "§30 II", "href": "{{ELI}}#art-z30_abs-z2" }]
  },
  "FREIW": {
    "details": "Absonderung in offener Form; der Betroffene hat die Anordnungen zu befolgen und die Maßnahmen zu dulden.",
    "refs": [{ "label": "§30 III S.1", "href": "{{ELI}}#art-z30_abs-z3" }]
  },
  "ENDE": {
    "details": "Die Absonderung dauert bis zum Wegfall der Voraussetzungen."
  }
}
---
flowchart TD
    START(["Kranker, Verdächtiger oder<br/>Ausscheider festgestellt"])
    F1{"Lungenpest oder<br/>hämorrhagisches Fieber?"}
    ZWING["Absonderung zwingend"]
    F2{"Ausscheider?"}
    ERM["Absonderung nach Ermessen"]
    F3{"Gefährdet Umgebung?"}
    KEINE(["Keine Absonderung"])
    F4{"Anordnung nicht befolgt?"}
    ZWANG["Zwangsweise Unterbringung"]
    FREIW["Absonderung in offener Form"]
    ENDE(["Absonderung bis Wegfall<br/>der Voraussetzungen"])

    START --> F1
    F1 -->|Ja| ZWING
    F1 -->|Nein| F2
    F2 -->|Nein| ERM
    F2 -->|Ja| F3
    F3 -->|Nein| KEINE
    F3 -->|Ja| ERM
    ZWING --> F4
    ERM --> F4
    F4 -->|Ja| ZWANG
    F4 -->|Nein| FREIW
    ZWANG --> ENDE
    FREIW --> ENDE

    style KEINE fill:#d4edda,stroke:#2d8a4a
    style ZWANG fill:#f8d7da,stroke:#c0392b
    style FREIW fill:#fff3cd,stroke:#c9a227
    style ENDE fill:#d4edda,stroke:#2d8a4a
`;export{e as default};