var e=`---
summary: "Die verstärkte Bejagung zur Seuchenbekämpfung nach dem TierGesG: Verpflichtung des Jagdausübungsberechtigten durch Rechtsverordnung oder Verfügung, Prüfung der Wirksamkeit durch die Behörde, Anordnung der Bejagung durch andere Personen und Ersatz für den Jagdausübungsberechtigten."
nodes: {
  "vo": {
    "details": "Die Rechtsverordnung regelt die verstärkte Bejagung: Art und Umfang sowie Darlegung und Nachweis. Die Landesregierungen erlassen sie, soweit das Bundesministerium keinen Gebrauch macht.",
    "refs": [
      { "label": "§6 I Nr.28", "href": "{{ELI}}#art-z6_abs-z1" },
      { "label": "§6 VI S.1", "href": "{{ELI}}#art-z6_abs-z6" },
      { "label": "§38 IX", "href": "{{ELI}}#art-z38_abs-z9" }
    ]
  },
  "start": {
    "refs": [{ "label": "§6 VI S.1", "href": "{{ELI}}#art-z6_abs-z6" }]
  },
  "anordnung": {
    "details": "Verpflichtung des Jagdausübungsberechtigten nach der Verordnung oder, soweit sie keine Regelung trifft, per Verfügung. Die Anfechtung hat keine aufschiebende Wirkung.",
    "refs": [
      { "label": "§38 XI", "href": "{{ELI}}#art-z38_abs-z11" },
      { "label": "§37 S.1 Nr.9", "href": "{{ELI}}#art-z37_abs-z" }
    ]
  },
  "pruefung": {
    "details": "Ist eine unverzügliche und wirksame Bekämpfung sichergestellt?",
    "refs": [{ "label": "§6 VI S.2", "href": "{{ELI}}#art-z6_abs-z6" }]
  },
  "dritte": {
    "details": "Die Behörde ordnet die Bejagung durch andere Personen an. Die Anfechtung hat keine aufschiebende Wirkung.",
    "refs": [
      { "label": "§6 VI S.2", "href": "{{ELI}}#art-z6_abs-z6" },
      { "label": "§37 S.2 Nr.2", "href": "{{ELI}}#art-z37_abs-z" }
    ]
  },
  "bejagungDritte": {
    "details": "Bejagung durch andere Personen als den Jagdausübungsberechtigten. Das erlegte Wild ist dem Jagdausübungsberechtigten auf Verlangen zu überlassen.",
    "refs": [
      { "label": "§6 VI S.2", "href": "{{ELI}}#art-z6_abs-z6" },
      { "label": "§6 VI S.3", "href": "{{ELI}}#art-z6_abs-z6" }
    ]
  },
  "bejagung": {
    "details": "Der Jagdausübungsberechtigte führt die verstärkte Bejagung durch und legt die beabsichtigten und ergriffenen Maßnahmen dar bzw. weist sie nach.",
    "refs": [{ "label": "§6 VI S.1 Nr.1-2", "href": "{{ELI}}#art-z6_abs-z6" }]
  },
  "ersatz": {
    "details": "Angemessener Ersatz für erhöhten Aufwand oder Schaden nach Landesrecht (Inanspruchnahme als Nichtstörer). Die Kostenträger bestimmen die Länder.",
    "refs": [
      { "label": "§6 IX S.1", "href": "{{ELI}}#art-z6_abs-z9" },
      { "label": "§6 IX S.2", "href": "{{ELI}}#art-z6_abs-z9" },
      { "label": "§6 V S.3", "href": "{{ELI}}#art-z6_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph VG["Verordnungsgeber"]
        vo["Rechtsverordnung zur<br/>verstärkten Bejagung"]
    end

    subgraph BEH["Zuständige Behörde"]
        start(["Seuchenkranke oder<br/>infizierte Tiere im Gebiet"])
        anordnung["Verpflichtung zur Bejagung"]
        pruefung{"Bekämpfung<br/>sichergestellt?"}
        dritte["Bejagung durch andere<br/>Personen anordnen"]
    end

    subgraph AND["Andere Personen"]
        bejagungDritte["Bejagung"]
    end

    subgraph JAB["Jagdausübungsberechtigter"]
        bejagung["Verstärkte Bejagung"]
        ersatz(["Angemessener Ersatz"])
    end

    start --> vo
    vo --> anordnung
    anordnung --> bejagung
    bejagung --> pruefung
    pruefung -->|Ja| ersatz
    pruefung -->|Nein| dritte
    dritte --> bejagungDritte
    bejagungDritte -->|"überlässt Wild"| ersatz

    style ersatz fill:#d4edda,stroke:#2d8a4a
`;export{e as default};