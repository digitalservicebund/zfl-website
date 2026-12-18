var e=`---
summary: "Das Vorlageverfahren der konkreten Normenkontrolle nach Art. 100 GG mit vorlegendem Gericht, Kammer, Senat und Äußerungsberechtigten: Vorlage und Begründung, Zulässigkeitsprüfung durch die Kammer und die auf die Rechtsfrage beschränkte Entscheidung des Senats."
nodes: {
  "start": {
    "details": "Ein Gericht hält ein Gesetz, auf dessen Gültigkeit es bei der Entscheidung ankommt, für verfassungswidrig (Art. 100 Abs. 1 GG)."
  },
  "v100": {
    "details": "Sind die Voraussetzungen des Art. 100 Abs. 1 GG gegeben?",
    "refs": [{ "label": "§80 I", "href": "{{ELI}}#art-z80_abs-z1" }]
  },
  "vorlage": {
    "details": "Das Gericht holt unmittelbar die Entscheidung des Bundesverfassungsgerichts ein, unabhängig von einer Rüge der Prozessbeteiligten. Es begründet, inwiefern seine Entscheidung von der Gültigkeit der Rechtsvorschrift abhängt und mit welcher übergeordneten Rechtsnorm sie unvereinbar ist, und fügt die Akten bei.",
    "refs": [
      { "label": "§80 I", "href": "{{ELI}}#art-z80_abs-z1" },
      { "label": "§80 III", "href": "{{ELI}}#art-z80_abs-z3" },
      { "label": "§80 II", "href": "{{ELI}}#art-z80_abs-z2" }
    ]
  },
  "vorbehalt": {
    "details": "Stammt der Antrag von einem Landesverfassungsgericht oder einem obersten Gerichtshof des Bundes?",
    "refs": [{ "label": "§81a S.2", "href": "{{ELI}}#art-z81a" }]
  },
  "kammer": {
    "details": "Stellt die Kammer durch einstimmigen Beschluss die Unzulässigkeit des Antrags fest?",
    "refs": [{ "label": "§81a S.1", "href": "{{ELI}}#art-z81a" }]
  },
  "senat": {
    "details": "Der Senat entscheidet, in den Fällen des § 81a S.2 auch über die Unzulässigkeit.",
    "refs": [{ "label": "§81a S.2", "href": "{{ELI}}#art-z81a" }]
  },
  "rechtsfrage": {
    "details": "Der Senat entscheidet nur über die Rechtsfrage: Ist die Rechtsvorschrift mit dem Grundgesetz bzw. sonstigem Bundesrecht unvereinbar (§ 78 i.V.m. § 82 I)?",
    "refs": [
      { "label": "§81", "href": "{{ELI}}#art-z81" },
      { "label": "§82 I", "href": "{{ELI}}#art-z82_abs-z1" }
    ]
  },
  "nichtig": {
    "details": "Der Senat erklärt das Gesetz für nichtig, ggf. auch weitere Bestimmungen desselben Gesetzes aus denselben Gründen.",
    "refs": [{ "label": "§78", "href": "{{ELI}}#art-z78" }]
  },
  "bindung": {
    "details": "Die Entscheidung bindet alle Gerichte und Behörden. Sie hat Gesetzeskraft; die Entscheidungsformel wird im Bundesgesetzblatt veröffentlicht.",
    "refs": [
      { "label": "§31 I", "href": "{{ELI}}#art-z31_abs-z1" },
      { "label": "§31 II", "href": "{{ELI}}#art-z31_abs-z2" }
    ]
  },
  "aeusserung": {
    "details": [
      { "text": "Verfassungsorgane nach § 77: Äußerung binnen Frist und Beitritt in jeder Lage des Verfahrens", "refs": [{ "label": "§82 I", "href": "{{ELI}}#art-z82_abs-z1" }, { "label": "§82 II", "href": "{{ELI}}#art-z82_abs-z2" }] },
      { "text": "Beteiligte des Ausgangsverfahrens: Äußerung, Ladung zur mündlichen Verhandlung", "refs": [{ "label": "§82 III", "href": "{{ELI}}#art-z82_abs-z3" }] },
      { "text": "ggf. Stellungnahme oberster Gerichtshöfe auf Ersuchen des Bundesverfassungsgerichts", "refs": [{ "label": "§82 IV", "href": "{{ELI}}#art-z82_abs-z4" }] }
    ]
  }
}
---
swimlane-beta TD
    subgraph VG["Vorlegendes Gericht"]
        start(["Gesetz für verfassungswidrig<br/>gehalten"])
        v100{"Vorlagevoraussetzungen<br/>erfüllt?"}
        keineVorlage(["Keine Vorlage"])
        vorlage["Vorlage an das BVerfG"]
    end

    subgraph K["Kammer"]
        vorbehalt{"Vorlage eines LVerfG oder<br/>obersten Bundesgerichts?"}
        kammer{"Einstimmig unzulässig?"}
        unzulaessig(["Antrag unzulässig"])
    end

    subgraph S["Senat"]
        senat["Entscheidung durch den Senat"]
        rechtsfrage{"Rechtsvorschrift<br/>unvereinbar?"}
        nichtig["Nichtigerklärung"]
        bindung(["Bindungswirkung<br/>und Gesetzeskraft"])
    end

    subgraph AE["Äußerungsberechtigte"]
        aeusserung["Äußerung und Beitritt"]
    end

    start --> v100
    v100 -->|Nein| keineVorlage
    v100 -->|Ja| vorlage
    vorlage --> vorbehalt
    vorbehalt -->|Ja| senat
    vorbehalt -->|Nein| kammer
    kammer -->|Ja| unzulaessig
    kammer -->|Nein| senat
    senat -.->|"Gelegenheit zur Äußerung"| aeusserung
    aeusserung -.-> rechtsfrage
    senat --> rechtsfrage
    rechtsfrage -->|Ja| nichtig
    rechtsfrage -->|"Nein: vereinbar"| bindung
    nichtig --> bindung
    keineVorlage ~~~ vorlage

    style keineVorlage fill:#fff3cd,stroke:#c9a227
    style unzulaessig fill:#f8d7da,stroke:#c0392b
    style nichtig fill:#fff3cd,stroke:#c9a227
    style bindung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};