var e=`---
summary: "Die Koordinierung der Reaktion nach einer Warnmeldung: Konsultation der Mitgliedstaaten im Gesundheitssicherheitsausschuss, Abstimmung oder nachträgliche Information bei nationalen Maßnahmen und ergänzende Empfehlungen der Kommission zu gemeinsamen befristeten Maßnahmen."
nodes: {
  "start": {
    "details": "Nach einer Warnmeldung nach Art. 19: Ersuchen der Kommission oder eines Mitgliedstaats.",
    "refs": [{ "label": "Art. 21 Abs. 1", "href": "{{ELI}}#021.001" }]
  },
  "empf": {
    "details": "Fakultativ: Empfehlungen zu gemeinsamen zeitlich befristeten Maßnahmen, gestützt insbesondere auf Empfehlungen von ECDC, WHO, Agenturen oder Beratendem Ausschuss. Die Maßnahmen müssen notwendig, geeignet und verhältnismäßig sein.",
    "refs": [
      { "label": "Art. 22 Abs. 1", "href": "{{ELI}}#022.001" },
      { "label": "Art. 22 Abs. 2 Buchst. a-c", "href": "{{ELI}}#022.002" }
    ]
  },
  "verteil": {
    "details": "Die Empfehlung geht unverzüglich über das EWRS an die nationalen Behörden und an den Gesundheitssicherheitsausschuss; vor einer Veröffentlichung 24 Stunden vorab.",
    "refs": [{ "label": "Art. 22 Abs. 2 Buchst. d", "href": "{{ELI}}#022.002" }]
  },
  "konsult": {
    "details": "Die Mitgliedstaaten konsultieren sich und koordinieren im Benehmen mit der Kommission auf Grundlage der Informationen nach Art. 19 und der Risikobewertungen nach Art. 20: nationale Reaktionen, Risiko- und Krisenkommunikation, Stellungnahmen und Leitlinien, Unterstützung der IPCR. Annahme möglichst im Konsens, sonst mit Zweidrittelmehrheit.",
    "refs": [
      { "label": "Art. 21 Abs. 1", "href": "{{ELI}}#021.001" },
      { "label": "Art. 4 Abs. 4", "href": "{{ELI}}#004.004" }
    ]
  },
  "beabs": {
    "details": "Der Mitgliedstaat beabsichtigt, Maßnahmen für die öffentliche Gesundheit zu ergreifen oder zu beenden. Bei Bedarf kann er über das ERCC um Unterstützung ersuchen.",
    "refs": [
      { "label": "Art. 21 Abs. 2", "href": "{{ELI}}#021.002" },
      { "label": "Art. 21 Abs. 4", "href": "{{ELI}}#021.004" }
    ]
  },
  "dringend": {
    "details": "Ist der Schutz der öffentlichen Gesundheit so dringend, dass ein unverzüglicher Erlass der Maßnahmen notwendig ist?",
    "refs": [
      { "label": "Art. 21 Abs. 2", "href": "{{ELI}}#021.002" },
      { "label": "Art. 21 Abs. 3", "href": "{{ELI}}#021.003" }
    ]
  },
  "erlass": {
    "refs": [
      { "label": "Art. 21 Abs. 2", "href": "{{ELI}}#021.002" },
      { "label": "Art. 21 Abs. 3", "href": "{{ELI}}#021.003" }
    ]
  },
  "vorab": {
    "details": "Vorab Unterrichtung, Konsultation und Abstimmung zu Art, Zweck und Umfang der Maßnahmen, insbesondere mit angrenzenden Mitgliedstaaten.",
    "refs": [{ "label": "Art. 21 Abs. 2", "href": "{{ELI}}#021.002" }]
  },
  "nachher": {
    "details": "Information unverzüglich nach dem Erlass über Art, Zweck und Umfang der Maßnahmen, insbesondere in grenzüberschreitenden Regionen.",
    "refs": [{ "label": "Art. 21 Abs. 3", "href": "{{ELI}}#021.003" }]
  }
}
---
swimlane-beta TD
    subgraph KOM["Kommission"]
        start(["Ersuchen nach<br/>einer Warnmeldung"])
        empf["Empfehlungen zu<br/>gemeinsamen Maßnahmen"]
        verteil(["Übermittlung der Empfehlung"])
    end

    subgraph HSC["Gesundheitssicherheitsausschuss"]
        konsult["Konsultation und<br/>Koordinierung"]
    end

    subgraph MS["Mitgliedstaat"]
        beabs["Maßnahmen beabsichtigt"]
        dringend{"Unverzüglicher Erlass<br/>notwendig?"}
        erlass["Erlass der Maßnahmen"]
    end

    subgraph AND["Andere Mitgliedstaaten und Kommission"]
        vorab["Vorherige Unterrichtung<br/>und Abstimmung"]
        nachher(["Nachträgliche Information"])
    end

    start --> konsult
    konsult -->|"Koordinierung"| beabs
    start -.->|"ergänzend"| empf
    empf --> verteil
    beabs --> dringend
    dringend -->|Nein| vorab
    vorab --> erlass
    dringend -->|Ja| erlass
    erlass -->|"nach dringendem Erlass"| nachher

    style verteil fill:#d4edda,stroke:#2d8a4a
    style nachher fill:#d4edda,stroke:#2d8a4a
`;export{e as default};