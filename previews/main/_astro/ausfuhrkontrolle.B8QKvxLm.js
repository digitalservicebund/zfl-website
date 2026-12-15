var e=`---
summary: "Die Kontrolle bei der Ausfuhr eines Gebrauchtfahrzeugs aus der Union: automatische Prüfung und risikobasierte Kontrolle durch die Zollbehörden, Aussetzung und Entscheidung der zuständigen Behörde sowie Überlassung oder Ablehnung und Vermerk im Fahrzeugregister."
nodes: {
  "start": {
    "details": "Ein Gebrauchtfahrzeug soll ab dem 1.9.2031 aus der Union ausgeführt werden.",
    "refs": [{ "label": "Art. 39 Abs. 1", "href": "{{ELI}}#039.001" }]
  },
  "angaben": {
    "details": "Ausfuhranmeldung mit FIN, Mitgliedstaat der letzten Zulassung und der Erklärung, dass kein Altfahrzeug vorliegt und das Fahrzeug verkehrssicher ist (oder Bescheinigung nach Anhang II).",
    "refs": [
      { "label": "Art. 39 Abs. 3", "href": "{{ELI}}#039.003" },
      { "label": "Art. 39 Abs. 4", "href": "{{ELI}}#039.004" }
    ]
  },
  "auto": {
    "details": "Automatische Prüfung: Stimmen die Angaben mit den Registern überein?",
    "refs": [
      { "label": "Art. 40 Abs. 1", "href": "{{ELI}}#040.001" },
      { "label": "Art. 40 Abs. 2", "href": "{{ELI}}#040.002" }
    ]
  },
  "keine1": {
    "details": "Keine Überlassung; die Person wird unterrichtet.",
    "refs": [{ "label": "Art. 40 Abs. 2", "href": "{{ELI}}#040.002" }]
  },
  "risiko": {
    "details": "Risikobasierte Kontrolle: Gibt es Grund zur Annahme, dass die Anforderungen nicht erfüllt sind?",
    "refs": [
      { "label": "Art. 41 Abs. 1", "href": "{{ELI}}#041.001" },
      { "label": "Art. 42 Abs. 1", "href": "{{ELI}}#042.001" }
    ]
  },
  "aussetzen": {
    "details": "Aussetzung der Überlassung und Unterrichtung der zuständigen Behörde. Gegebenenfalls werden zusätzliche Informationen angefordert.",
    "refs": [
      { "label": "Art. 42 Abs. 1", "href": "{{ELI}}#042.001" },
      { "label": "Art. 42 Abs. 2", "href": "{{ELI}}#042.002" }
    ]
  },
  "keine2": {
    "details": "Die zuständige Behörde bittet um Nichtüberlassung; das Fahrzeug wird nicht zur Ausfuhr überlassen.",
    "refs": [
      { "label": "Art. 44 Abs. 1", "href": "{{ELI}}#044.001" },
      { "label": "Art. 44 Abs. 2", "href": "{{ELI}}#044.002" }
    ]
  },
  "ueberlassen": {
    "details": "Überlassung zur Ausfuhr und automatische Meldung des Abgangs aus der Union.",
    "refs": [{ "label": "Art. 43 Abs. 3", "href": "{{ELI}}#043.003" }]
  },
  "frist": {
    "details": "Bittet die zuständige Behörde die Zollbehörden binnen vier Arbeitstagen nach Beginn der Aussetzung, die Aussetzung aufrechtzuerhalten?",
    "refs": [{ "label": "Art. 43 Abs. 1 lit. a", "href": "{{ELI}}#043.001" }]
  },
  "pruefung": {
    "details": "Gelangt die zuständige Behörde zu dem Schluss, dass die Anforderungen des Kapitels nicht erfüllt sind?",
    "refs": [{ "label": "Art. 44 Abs. 1", "href": "{{ELI}}#044.001" }]
  },
  "freigabe": {
    "details": "Bittet die Behörde nicht fristgerecht um Aufrechterhaltung der Aussetzung (lit. a) oder stimmt sie der Überlassung zu (lit. b), ist die Voraussetzung für die Überlassung erfüllt, sofern alle übrigen Anforderungen und Förmlichkeiten erfüllt sind.",
    "refs": [{ "label": "Art. 43 Abs. 1", "href": "{{ELI}}#043.001" }]
  },
  "vermerk": {
    "details": "Vermerk im nationalen Fahrzeugregister, dass das Fahrzeug in ein Drittland ausgeführt wurde.",
    "refs": [{ "label": "Art. 43 Abs. 3", "href": "{{ELI}}#043.003" }]
  }
}
---
swimlane-beta TD
    subgraph Person["An der Ausfuhr beteiligte Person"]
        start(["Ausfuhr eines Gebrauchtfahrzeugs"])
        angaben["Ausfuhranmeldung"]
    end

    subgraph Zoll["Zollbehörden"]
        auto{"Angaben stimmen mit<br/>Registern überein?"}
        keine1(["Keine Überlassung"])
        risiko{"Grund zur Annahme,<br/>dass Anforderungen<br/>nicht erfüllt sind?"}
        aussetzen["Aussetzung der Überlassung"]
        keine2(["Keine Überlassung"])
        ueberlassen["Überlassung zur Ausfuhr"]
    end

    subgraph ZB["Zuständige Behörde (Art. 38)"]
        frist{"Aufrechterhaltung<br/>binnen 4 Arbeitstagen<br/>erbeten?"}
        pruefung{"Anforderungen<br/>nicht erfüllt?"}
        freigabe["Voraussetzung für<br/>Überlassung erfüllt"]
    end

    subgraph FZB["Fahrzeugzulassungsbehörde"]
        vermerk(["Vermerk im Fahrzeugregister"])
    end

    start --> angaben
    angaben --> auto
    auto -->|Nein| keine1
    auto -->|Ja| risiko
    risiko -->|Nein| ueberlassen
    risiko -->|Ja| aussetzen
    aussetzen --> frist
    frist -->|Nein| freigabe
    frist -->|Ja| pruefung
    pruefung -->|Ja| keine2
    pruefung -->|"Nein: Zustimmung"| freigabe
    freigabe --> ueberlassen
    ueberlassen --> vermerk

    keine1 ~~~ risiko

    style vermerk fill:#d4edda,stroke:#2d8a4a
    style keine1 fill:#f8d7da,stroke:#c0392b
    style keine2 fill:#f8d7da,stroke:#c0392b
`;export{e as default};