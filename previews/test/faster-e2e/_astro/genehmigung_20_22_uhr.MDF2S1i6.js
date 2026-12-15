var e=`---
summary: "Das behördliche Genehmigungsverfahren für die Beschäftigung einer schwangeren oder stillenden Frau zwischen 20 und 22 Uhr: Voraussetzungen, Antrag mit Gefährdungsbeurteilung, Beschäftigung schon während des Verfahrens, vorläufige Untersagung und Genehmigungsfiktion nach sechs Wochen."
nodes: {
  "bereit": {
    "details": "Die Frau erklärt sich ausdrücklich bereit; die Erklärung ist jederzeit widerruflich. Nach ärztlichem Zeugnis spricht nichts gegen die Beschäftigung bis 22 Uhr.",
    "refs": [{ "label": "§28 I S.1 Nr.1, 2, S.3", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "nicht": {
    "refs": [{ "label": "§5 I S.1", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "start": {
    "details": "Der Arbeitgeber will die Frau zwischen 20 und 22 Uhr beschäftigen; das ist grundsätzlich verboten. Zwischen 22 und 6 Uhr ist eine Beschäftigung nur per Ausnahmebewilligung möglich.",
    "refs": [
      { "label": "§5 I S.1", "href": "{{ELI}}#art-z5_abs-z1" },
      { "label": "§29 III S.2 Nr.1", "href": "{{ELI}}#art-z29_abs-z3" }
    ]
  },
  "voraus": {
    "details": "Liegen Bereitschaft und Zeugnis vor und ist eine unverantwortbare Gefährdung, insbesondere durch Alleinarbeit, ausgeschlossen?",
    "refs": [{ "label": "§28 I S.1", "href": "{{ELI}}#art-z28_abs-z1" }]
  },
  "antrag": {
    "details": "Der Arbeitgeber beantragt die Genehmigung mit der Dokumentation der Gefährdungsbeurteilung. Ab dann ist die Beschäftigung zulässig, solange die Behörde den Antrag nicht ablehnt oder die Beschäftigung vorläufig untersagt.",
    "refs": [
      { "label": "§28 I S.2", "href": "{{ELI}}#art-z28_abs-z1" },
      { "label": "§28 II S.1", "href": "{{ELI}}#art-z28_abs-z2" }
    ]
  },
  "untersagt": {
    "refs": [{ "label": "§28 II S.3", "href": "{{ELI}}#art-z28_abs-z2" }]
  },
  "abgelehnt": {
    "refs": [{ "label": "§28 II S.1", "href": "{{ELI}}#art-z28_abs-z2" }]
  },
  "eingang": {
    "details": "Fehlen Unterlagen, teilt die Behörde das dem Arbeitgeber unverzüglich mit.",
    "refs": [{ "label": "§28 II S.2", "href": "{{ELI}}#art-z28_abs-z2" }]
  },
  "untersagen": {
    "details": "Ist eine vorläufige Untersagung zum Schutz der Gesundheit der Frau oder ihres Kindes erforderlich?",
    "refs": [{ "label": "§28 II S.3", "href": "{{ELI}}#art-z28_abs-z2" }]
  },
  "ablehnung": {
    "details": "Lehnt die Behörde den Antrag binnen 6 Wochen nach Eingang des vollständigen Antrags ab?",
    "refs": [{ "label": "§28 III S.1", "href": "{{ELI}}#art-z28_abs-z3" }]
  },
  "fiktion": {
    "details": "Die Genehmigung gilt als erteilt (§ 42a VwVfG); auf Verlangen wird das bescheinigt.",
    "refs": [{ "label": "§28 III", "href": "{{ELI}}#art-z28_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph FR["Schwangere oder stillende Frau"]
        bereit["Bereitschaft und<br/>ärztliches Zeugnis"]
        nicht(["Keine Beschäftigung<br/>nach 20 Uhr"])
    end

    subgraph AG["Arbeitgeber"]
        start(["Beschäftigung zwischen<br/>20 und 22 Uhr geplant"])
        voraus{"Voraussetzungen erfüllt?"}
        antrag["Antrag auf Genehmigung"]
        untersagt(["Vorläufig untersagt"])
        abgelehnt(["Antrag abgelehnt"])
    end

    subgraph BH["Aufsichtsbehörde"]
        eingang["Antrag geht ein"]
        untersagen{"Vorläufige Untersagung<br/>erforderlich?"}
        ablehnung{"Ablehnung binnen 6 Wochen?"}
        fiktion(["Genehmigung gilt<br/>als erteilt"])
    end

    start --> bereit
    bereit --> voraus
    voraus -->|Nein| nicht
    voraus -->|Ja| antrag
    antrag --> eingang
    eingang --> untersagen
    untersagen -->|Ja| untersagt
    untersagen -->|Nein| ablehnung
    ablehnung -->|Ja| abgelehnt
    ablehnung -->|Nein| fiktion

    untersagt ~~~ ablehnung
    abgelehnt ~~~ fiktion

    style nicht fill:#f8d7da,stroke:#c0392b
    style untersagt fill:#f8d7da,stroke:#c0392b
    style abgelehnt fill:#f8d7da,stroke:#c0392b
    style fiktion fill:#d4edda,stroke:#2d8a4a
`;export{e as default};