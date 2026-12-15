var e=`---
summary: "Ob eine Verwaltungsleistung in den Anwendungsbereich des OZG fällt, einschließlich der Rückausnahme für Gerichts- und Justizverwaltung."
nodes: {
  "B": {
    "details": "Handelt es sich um eine Stelle des Bundes (einschließlich bundesunmittelbarer Körperschaften, Anstalten und Stiftungen) oder eines Landes (einschließlich Gemeinden, Gemeindeverbänden und sonstiger der Landesaufsicht unterstehender juristischer Personen)?",
    "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "D": {
    "details": "Handelt es sich um eine Tätigkeit der Gerichtsverwaltung oder einer Behörde der Justizverwaltung (einschließlich deren Aufsichtskörperschaften)?",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "F": {
    "details": "Unterliegt diese Tätigkeit der Nachprüfung durch die Verwaltungsgerichtsbarkeit oder durch die in verwaltungsrechtlichen Anwalts-, Patentanwalts- und Notarsachen zuständigen Gerichte?",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  }
}
---
flowchart TD
    A(["Verwaltungsleistung einer<br/>öffentlichen Stelle"])
    B{"Stelle von Bund<br/>oder Land?"}
    C(["OZG gilt nicht"])
    D{"Gerichts- oder<br/>Justizverwaltung?"}
    E(["OZG gilt"])
    F{"Verwaltungsgerichtlich<br/>nachprüfbar?"}

    A --> B
    B -->|Nein| C
    B -->|Ja| D
    D -->|Nein| E
    D -->|Ja| F
    F -->|Ja| E
    F -->|Nein| C

    style C fill:#f8d7da,stroke:#c0392b
    style E fill:#d4edda,stroke:#2d8a4a
`;export{e as default};