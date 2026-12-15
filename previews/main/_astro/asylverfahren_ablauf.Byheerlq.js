var e=`---
summary: "Der Ablauf des Asylverfahrens von der Antragstellung über Weiterleitung, Registrierung, persönliche Antragseinreichung und Anhörung bis zur Entscheidung des Bundesamtes über Schutzstatus oder Ablehnung mit Abschiebungsandrohung."
nodes: {
  "antragGB": {
    "details": "Asylantrag bei der Grenzbehörde mit erkennungsdienstlicher Behandlung. In den Fällen des § 18 Abs. 2 wird die Einreise verweigert.",
    "refs": [
      { "label": "§18 Abs. 5", "href": "{{ELI}}#art-z18_abs-z5" },
      { "label": "§18 Abs. 2", "href": "{{ELI}}#art-z18_abs-z2" }
    ]
  },
  "antragAB": {
    "details": "Asylantrag bei der Ausländerbehörde, der Bundespolizei oder der Polizei eines Landes, mit erkennungsdienstlicher Behandlung.",
    "refs": [{ "label": "§19 Abs. 2", "href": "{{ELI}}#art-z19_abs-z2" }]
  },
  "weiter": {
    "details": "Weiterleitung an die zuständige oder nächstgelegene Aufnahmeeinrichtung. Der Ausländer muss der Weiterleitung unverzüglich folgen, sonst gilt der Asylantrag nach fünf Tagen als nicht gestellt.",
    "refs": [
      { "label": "§18 Abs. 1", "href": "{{ELI}}#art-z18_abs-z1" },
      { "label": "§19 Abs. 1", "href": "{{ELI}}#art-z19_abs-z1" },
      { "label": "§20 Abs. 1", "href": "{{ELI}}#art-z20_abs-z1" }
    ]
  },
  "reg": {
    "details": "Registrierung des Asylantrags durch die zuerst kontaktierte Aufnahmeeinrichtung.",
    "refs": [{ "label": "§13a", "href": "{{ELI}}#art-z13a" }]
  },
  "aufnahme": {
    "details": "Aufnahme oder Weiterleitung an die zuständige Aufnahmeeinrichtung.",
    "refs": [{ "label": "§22 Abs. 1", "href": "{{ELI}}#art-z22_abs-z1" }]
  },
  "info": {
    "details": "Unterrichtung der zugeordneten Außenstelle des Bundesamtes und Zuleitung der Unterlagen.",
    "refs": [
      { "label": "§20 Abs. 2", "href": "{{ELI}}#art-z20_abs-z2" },
      { "label": "§21 Abs. 3", "href": "{{ELI}}#art-z21_abs-z3" }
    ]
  },
  "grenze": {
    "details": "Meldet sich der Ausländer an der Grenze ohne die erforderlichen Einreisepapiere?",
    "refs": [{ "label": "§13 Abs. 2", "href": "{{ELI}}#art-z13_abs-z2" }]
  },
  "ort": {
    "details": "Stellt der Ausländer den Asylantrag bei der Ausländerbehörde oder der Polizei?",
    "refs": [{ "label": "§13 Abs. 2", "href": "{{ELI}}#art-z13_abs-z2" }]
  },
  "meldung": {
    "details": "Persönliche Meldung in einer Aufnahmeeinrichtung.",
    "refs": [{ "label": "§22 Abs. 1", "href": "{{ELI}}#art-z22_abs-z1" }]
  },
  "einreichung": {
    "details": "Persönliche Einreichung des Asylantrags bei der Außenstelle des Bundesamtes.",
    "refs": [{ "label": "§14 Abs. 1", "href": "{{ELI}}#art-z14_abs-z1" }]
  },
  "ident": {
    "details": "Sicherung der Identität durch erkennungsdienstliche Maßnahmen.",
    "refs": [{ "label": "§16 Abs. 1", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "anhoerung": {
    "details": "Anhörung möglichst bald nach der Antragseinreichung. Späteres Vorbringen kann unberücksichtigt bleiben.",
    "refs": [
      { "label": "§25 Abs. 3", "href": "{{ELI}}#art-z25_abs-z3" },
      { "label": "§25 Abs. 2", "href": "{{ELI}}#art-z25_abs-z2" }
    ]
  },
  "entscheidung": {
    "details": "Entscheidung über den Asylantrag und unverzügliche Zustellung; die Ausländerbehörde wird unterrichtet.",
    "refs": [
      { "label": "§31 Abs. 1", "href": "{{ELI}}#art-z31_abs-z1" },
      { "label": "§31 Abs. 4", "href": "{{ELI}}#art-z31_abs-z4" }
    ]
  },
  "status": {
    "details": "Wird die Asylberechtigung, die Flüchtlingseigenschaft oder subsidiärer Schutz zuerkannt?",
    "refs": [{ "label": "§31 Abs. 2", "href": "{{ELI}}#art-z31_abs-z2" }]
  },
  "schutz": {
    "details": "Anerkennung als Asylberechtigter bzw. Zuerkennung internationalen Schutzes."
  },
  "ablehnung": {
    "details": "Ablehnung des Asylantrags. Liegen die Voraussetzungen des § 34 Abs. 1 vor, ergeht eine schriftliche Abschiebungsandrohung mit einer Ausreisefrist von einer Woche bzw. 30 Tagen.",
    "refs": [
      { "label": "§34 Abs. 1", "href": "{{ELI}}#art-z34_abs-z1" },
      { "label": "§38 Abs. 1", "href": "{{ELI}}#art-z38_abs-z1" },
      { "label": "§38 Abs. 2", "href": "{{ELI}}#art-z38_abs-z2" }
    ]
  }
}
---
swimlane-beta TD
    subgraph BEH["Grenzbehörde, Ausländerbehörde, Polizei"]
        antragGB["Asylantrag an der Grenze"]
        antragAB["Asylantrag bei Behörde"]
        weiter["Weiterleitung an Aufnahmeeinrichtung"]
    end

    subgraph AE["Aufnahmeeinrichtung"]
        reg["Registrierung des Asylantrags"]
        aufnahme["Aufnahme oder Weiterleitung"]
        info["Unterrichtung der Außenstelle"]
    end

    subgraph AUS["Ausländer"]
        start(["Ausländer möchte Asyl beantragen"])
        grenze{"An der Grenze ohne Papiere?"}
        ort{"Antrag bei Behörde<br/>oder Polizei?"}
        meldung["Meldung in Aufnahmeeinrichtung"]
        einreichung["Einreichung des Asylantrags"]
    end

    subgraph BA["Bundesamt für Migration und Flüchtlinge"]
        ident["Identitätssicherung"]
        anhoerung["Anhörung"]
        entscheidung["Entscheidung über den Asylantrag"]
        status{"Schutz zuerkannt?"}
        schutz(["Internationaler Schutz"])
        ablehnung(["Ablehnung"])
    end

    start --> grenze
    grenze -->|Ja| antragGB
    grenze -->|Nein| ort
    ort -->|Ja| antragAB
    ort -->|Nein| meldung
    antragGB --> weiter
    antragAB --> weiter
    weiter --> reg
    meldung --> reg
    reg --> aufnahme
    aufnahme --> info
    info --> einreichung
    einreichung --> ident
    ident --> anhoerung
    anhoerung --> entscheidung
    entscheidung --> status
    status -->|Ja| schutz
    status -->|Nein| ablehnung

    schutz ~~~ ablehnung

    style schutz fill:#d4edda,stroke:#2d8a4a
    style ablehnung fill:#f8d7da,stroke:#c0392b
`;export{e as default};