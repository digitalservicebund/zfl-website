var e=`---
summary: "Wann ein elektronischer Verwaltungsakt über das Postfach eines Nutzerkontos wirksam bekannt gegeben wird und wie die Zugangsfiktion funktioniert."
nodes: {
  "B": {
    "details": "Hat der Nutzer die elektronische Bekanntgabe über sein Postfach bei Inanspruchnahme der Leistung ausgeschlossen?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "C": {
    "details": "Eine Einwilligung liegt nicht vor; die Bekanntgabe über das Postfach ist ausgeschlossen."
  },
  "D": {
    "details": "Die Einwilligung gilt als erteilt. Die Behörde stellt den Verwaltungsakt authentifiziert zum Abruf im Postfach bereit.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "E": {
    "details": "Der Nutzer wird spätestens am Tag der Bereitstellung über die Abrufmöglichkeit benachrichtigt.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "F": {
    "details": "Der Verwaltungsakt gilt am vierten Tag nach der Bereitstellung als bekannt gegeben.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "G": {
    "details": "Bestehen Zweifel am Eintritt der Fiktionswirkung?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "H": {
    "details": "Die Behörde muss die Bereitstellung und deren Zeitpunkt nachweisen.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "I": {
    "details": "Die Bekanntgabe ist zum fingierten Zeitpunkt wirksam."
  },
  "J": {
    "details": "Erfolgt eine erneute Bekanntgabe desselben Verwaltungsaktes, nachdem der Nutzer bereits vor Eintritt der Fiktion abgerufen hatte?",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  },
  "K": {
    "details": "Für den Zugang bleibt der Tag des ersten Abrufs maßgeblich.",
    "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }]
  }
}
---
flowchart TD
    A(["Bekanntgabe eines elektronischen<br/>Verwaltungsakts"])
    B{"Bekanntgabe über<br/>Postfach ausgeschlossen?"}
    C(["Keine Bekanntgabe<br/>über das Postfach"])
    D["Bereitstellung im Postfach"]
    E["Benachrichtigung des Nutzers"]
    F["Zugangsfiktion am 4. Tag"]
    G{"Zweifel an der Fiktion?"}
    H(["Nachweis durch die Behörde"])
    I(["Bekanntgabe wirksam"])
    J{"Erneute Bekanntgabe<br/>nach früherem Abruf?"}
    K(["Erster Abruf maßgeblich"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D
    D --> E
    E --> F
    F --> G
    G -->|Ja| H
    G -->|Nein| I
    F --> J
    J -->|Ja| K
    J -->|Nein| I

    style C fill:#f8d7da,stroke:#c0392b
    style H fill:#fff3cd,stroke:#c9a227
    style I fill:#d4edda,stroke:#2d8a4a
    style K fill:#d4edda,stroke:#2d8a4a
`;export{e as default};