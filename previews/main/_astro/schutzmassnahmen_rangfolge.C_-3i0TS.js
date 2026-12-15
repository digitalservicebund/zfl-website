var e=`---
summary: "Die mutterschutzrechtliche Gefährdungsbeurteilung des Arbeitgebers und die zwingende Rangfolge der Schutzmaßnahmen: Umgestaltung der Arbeitsbedingungen, Wechsel an einen anderen geeigneten Arbeitsplatz und als letztes Mittel das betriebliche Beschäftigungsverbot."
nodes: {
  "start": {
    "details": "Der Arbeitgeber beurteilt im Rahmen von § 5 ArbSchG jede Tätigkeit.",
    "refs": [{ "label": "§10 I S.1", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "regel": {
    "details": "Ist die Tätigkeit laut einer veröffentlichten Regel des Ausschusses für Mutterschutz für schwangere oder stillende Frauen unzulässig? Dann entfällt die Beurteilung, die Tätigkeit ist unzulässig.",
    "refs": [{ "label": "§10 I S.3", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "beurteilung": {
    "details": "Gefährdungen nach Art, Ausmaß und Dauer beurteilen und ermitteln, ob voraussichtlich keine Schutzmaßnahmen, eine Umgestaltung der Arbeitsbedingungen oder keine Fortführung der Tätigkeit am Arbeitsplatz nötig ist.",
    "refs": [{ "label": "§10 I S.1 Nr.1, 2", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "doku": {
    "details": "Das Ergebnis wird dokumentiert, und alle Beschäftigten werden informiert.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "mitteilung": {
    "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "festlegen": {
    "details": "Der Arbeitgeber legt unverzüglich die erforderlichen Schutzmaßnahmen fest und bietet ein Gespräch über weitere Anpassungen an. Er lässt nur Tätigkeiten ausüben, für die die Schutzmaßnahmen getroffen sind, und informiert die Frau.",
    "refs": [
      { "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" },
      { "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }
    ]
  },
  "gefaehrdung": {
    "details": "Wurde eine unverantwortbare Gefährdung nach § 9 II, § 11 oder § 12 festgestellt? Beispiele unzulässiger Tätigkeiten: Gefahrstoffe, Biostoffe, physikalische Einwirkungen, Akkord- und Fließarbeit (§ 11 für Schwangere, § 12 für Stillende).",
    "refs": [
      { "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§11", "href": "{{ELI}}#art-z11" },
      { "label": "§12", "href": "{{ELI}}#art-z12" },
      { "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }
    ]
  },
  "stufe1": {
    "details": "Stufe 1: Der Arbeitgeber gestaltet die Arbeitsbedingungen durch Schutzmaßnahmen um. Die Aufsichtsbehörde kann Schutzmaßnahmen anordnen und Tätigkeiten verbieten.",
    "refs": [
      { "label": "§13 I Nr.1", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§29 III S.2 Nr.5, 7", "href": "{{ELI}}#art-z29_abs-z3" }
    ]
  },
  "ausgeschlossen": {
    "details": "Ist die Gefährdung dadurch ausgeschlossen und ist die Umgestaltung ohne nachweislich unverhältnismäßigen Aufwand zumutbar?",
    "refs": [{ "label": "§13 I Nr.2", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "stufe2": {
    "details": "Stufe 2: Ist ein anderer geeigneter Arbeitsplatz verfügbar und für die Frau zumutbar?",
    "refs": [{ "label": "§13 I Nr.2", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "fortfuehrung": {
    "details": "Die Fortführung der Tätigkeit wird ermöglicht; die Maßnahmen werden auf Wirksamkeit geprüft und angepasst.",
    "refs": [
      { "label": "§9 I S.3", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 I S.2", "href": "{{ELI}}#art-z9_abs-z1" }
    ]
  },
  "wechsel": {
    "refs": [{ "label": "§13 I Nr.2", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "verbot": {
    "details": "Stufe 3: Die Frau darf nicht weiter beschäftigt werden. Sie erhält Mutterschutzlohn und hat nach dem Ende des Verbots das Recht auf vertragsgemäße Beschäftigung.",
    "refs": [
      { "label": "§13 I Nr.3", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§18", "href": "{{ELI}}#art-z18_abs-z" },
      { "label": "§25", "href": "{{ELI}}#art-z25_abs-z" }
    ]
  }
}
---
flowchart TD
    start(["Gefährdungsbeurteilung<br/>jeder Tätigkeit"])
    regel{"Laut Ausschussregel<br/>unzulässig?"}
    beurteilung["Gefährdungen beurteilen"]
    doku["Dokumentation und<br/>Information"]
    mitteilung["Mitteilung der Frau"]
    festlegen["Schutzmaßnahmen festlegen,<br/>Gespräch anbieten"]
    gefaehrdung{"Unverantwortbare<br/>Gefährdung?"}
    stufe1["Stufe 1: Umgestaltung<br/>der Arbeitsbedingungen"]
    ausgeschlossen{"Gefährdung ausgeschlossen<br/>und zumutbar?"}
    stufe2{"Stufe 2: Anderer<br/>Arbeitsplatz?"}
    fortfuehrung(["Fortführung der Tätigkeit"])
    wechsel(["Anderer Arbeitsplatz"])
    verbot(["Stufe 3: Betriebliches<br/>Beschäftigungsverbot"])

    start --> regel
    regel -->|"Ja: Tätigkeit unzulässig"| mitteilung
    regel -->|Nein| beurteilung
    beurteilung --> doku
    doku --> mitteilung
    mitteilung --> festlegen
    festlegen --> gefaehrdung
    gefaehrdung -->|Nein| fortfuehrung
    gefaehrdung -->|Ja| stufe1
    stufe1 --> ausgeschlossen
    ausgeschlossen -->|Ja| fortfuehrung
    ausgeschlossen -->|Nein| stufe2
    stufe2 -->|Ja| wechsel
    stufe2 -->|Nein| verbot

    style fortfuehrung fill:#d4edda,stroke:#2d8a4a
    style wechsel fill:#d4edda,stroke:#2d8a4a
    style verbot fill:#f8d7da,stroke:#c0392b
`;export{e as default};