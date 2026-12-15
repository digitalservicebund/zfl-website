var e=`---
summary: "Das Verfahren vor der Einigungsstelle: wann sie auf Antrag einer Seite oder nur mit Einverständnis beider Seiten tätig wird, ihre Bildung mit Hilfe des Arbeitsgerichts, die zweistufige Abstimmung und die Wirkung und gerichtliche Überprüfung ihres Spruchs."
nodes: {
  "bestellung": {
    "details": "Einigen sich die Seiten nicht über den Vorsitzenden oder die Zahl der Beisitzer, bestellt das Arbeitsgericht den Vorsitzenden bzw. entscheidet über die Zahl der Beisitzer.",
    "refs": [{ "label": "§76 II S.2-3", "href": "{{ELI}}#art-z76_abs-z2" }]
  },
  "kontrolle": {
    "details": "Das Arbeitsgericht prüft, ob die Grenzen des Ermessens überschritten sind. Im erzwingbaren Verfahren ist dies binnen 2 Wochen ab Zuleitung des Spruchs geltend zu machen.",
    "refs": [{ "label": "§76 V S.4", "href": "{{ELI}}#art-z76_abs-z5" }]
  },
  "start": {
    "details": "Meinungsverschiedenheit zwischen Arbeitgeber und Betriebsrat, Gesamt- oder Konzernbetriebsrat.",
    "refs": [{ "label": "§76 I S.1", "href": "{{ELI}}#art-z76_abs-z1" }]
  },
  "ersetzend": {
    "details": "Ersetzt der Spruch kraft Gesetzes die Einigung zwischen Arbeitgeber und Betriebsrat (z.B. § 87 II, § 112 IV)? Dann genügt der Antrag einer Seite.",
    "refs": [
      { "label": "§87 II", "href": "{{ELI}}#art-z87_abs-z2" },
      { "label": "§112 IV", "href": "{{ELI}}#art-z112_abs-z4" },
      { "label": "§76 V S.1", "href": "{{ELI}}#art-z76_abs-z5" }
    ]
  },
  "beide": {
    "details": "Beantragen beide Seiten das Tätigwerden der Einigungsstelle oder sind sie damit einverstanden?",
    "refs": [{ "label": "§76 VI S.1", "href": "{{ELI}}#art-z76_abs-z6" }]
  },
  "keineESt": {
    "refs": [{ "label": "§76 VI S.1", "href": "{{ELI}}#art-z76_abs-z6" }]
  },
  "bildung": {
    "details": "Je gleich viele Beisitzer von Arbeitgeber und Betriebsrat und ein unparteiischer Vorsitzender, auf den sich beide Seiten einigen. Die Kosten trägt der Arbeitgeber.",
    "refs": [
      { "label": "§76 II S.1", "href": "{{ELI}}#art-z76_abs-z2" },
      { "label": "§76a I", "href": "{{ELI}}#art-z76a_abs-z1" }
    ]
  },
  "wirkung": {
    "details": "Ist der Spruch bindend, weil es sich um ein erzwingbares Verfahren handelt oder sich beide Seiten dem Spruch im Voraus unterworfen oder ihn nachträglich angenommen haben?",
    "refs": [
      { "label": "§76 V", "href": "{{ELI}}#art-z76_abs-z5" },
      { "label": "§76 VI S.2", "href": "{{ELI}}#art-z76_abs-z6" }
    ]
  },
  "bindend": {
    "details": "Der Spruch ersetzt die Einigung zwischen Arbeitgeber und Betriebsrat; ein anderweitiger Rechtsweg bleibt offen.",
    "refs": [{ "label": "§76 VII", "href": "{{ELI}}#art-z76_abs-z7" }]
  },
  "unverbindlich": {
    "refs": [{ "label": "§76 VI S.2", "href": "{{ELI}}#art-z76_abs-z6" }]
  },
  "taetig": {
    "details": "Die Einigungsstelle wird unverzüglich tätig und berät mündlich. Bleibt eine Seite fern, entscheiden der Vorsitzende und die erschienenen Mitglieder allein.",
    "refs": [
      { "label": "§76 III S.1-2", "href": "{{ELI}}#art-z76_abs-z3" },
      { "label": "§76 V S.2", "href": "{{ELI}}#art-z76_abs-z5" }
    ]
  },
  "mehrheit": {
    "details": "Kommt eine Stimmenmehrheit ohne die Stimme des Vorsitzenden zustande?",
    "refs": [{ "label": "§76 III S.3", "href": "{{ELI}}#art-z76_abs-z3" }]
  },
  "zweite": {
    "details": "Nach weiterer Beratung erneute Beschlussfassung, bei der der Vorsitzende mitstimmt.",
    "refs": [{ "label": "§76 III S.3", "href": "{{ELI}}#art-z76_abs-z3" }]
  },
  "spruch": {
    "details": "Der Beschluss wird schriftlich niedergelegt und vom Vorsitzenden unterschrieben (oder elektronisch mit qualifizierter elektronischer Signatur) und Arbeitgeber und Betriebsrat zugeleitet.",
    "refs": [{ "label": "§76 III S.4", "href": "{{ELI}}#art-z76_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph ArbG["Arbeitsgericht"]
        bestellung(["Bestellung durch Gericht"])
        kontrolle(["Überprüfung des Ermessens"])
    end

    subgraph Parteien["Arbeitgeber und Betriebsrat"]
        start(["Meinungsverschiedenheit"])
        ersetzend{"Spruch ersetzt Einigung<br/>kraft Gesetzes?"}
        beide{"Beide Seiten<br/>einverstanden?"}
        keineESt(["Einigungsstelle wird<br/>nicht tätig"])
        bildung["Bildung der Einigungsstelle"]
        wirkung{"Spruch bindend?"}
        bindend(["Spruch ersetzt Einigung"])
        unverbindlich(["Spruch ersetzt<br/>Einigung nicht"])
    end

    subgraph ESt["Einigungsstelle"]
        taetig["Mündliche Beratung"]
        mehrheit{"Mehrheit ohne<br/>Vorsitzenden?"}
        zweite["Erneute Abstimmung<br/>mit Vorsitzendem"]
        spruch["Beschluss und Zuleitung"]
    end

    start --> ersetzend
    ersetzend -->|"Ja: Antrag einer Seite"| bildung
    ersetzend -->|Nein| beide
    beide -->|Nein| keineESt
    beide -->|Ja| bildung
    bildung -.->|"keine Einigung"| bestellung
    bildung --> taetig
    taetig --> mehrheit
    mehrheit -->|Ja| spruch
    mehrheit -->|Nein| zweite
    zweite --> spruch
    spruch --> wirkung
    wirkung -->|Ja| bindend
    wirkung -->|Nein| unverbindlich
    bindend -.->|"erzwingbar: 2 Wochen"| kontrolle

    keineESt ~~~ bildung
    unverbindlich ~~~ bindend

    style keineESt fill:#fff3cd,stroke:#c9a227
    style bindend fill:#d4edda,stroke:#2d8a4a
    style unverbindlich fill:#fff3cd,stroke:#c9a227
    style kontrolle fill:#fff3cd,stroke:#c9a227
`;export{e as default};