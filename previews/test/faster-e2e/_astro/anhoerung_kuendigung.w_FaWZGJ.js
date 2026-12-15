var e=`---
summary: "Die Anhörung des Betriebsrats vor jeder Kündigung: Mitteilung der Gründe durch den Arbeitgeber, Fristen für Bedenken und Widerspruch des Betriebsrats und der Weiterbeschäftigungsanspruch des Arbeitnehmers bis zum Abschluss des Kündigungsschutzprozesses."
nodes: {
  "anhoerung": {
    "details": "Der Arbeitgeber hört den Betriebsrat an und teilt ihm die Gründe für die Kündigung mit. Eine ohne Anhörung ausgesprochene Kündigung ist unwirksam.",
    "refs": [
      { "label": "§102 I S.1-2", "href": "{{ELI}}#art-z102_abs-z1" },
      { "label": "§102 I S.3", "href": "{{ELI}}#art-z102_abs-z1" }
    ]
  },
  "kuendigung": {
    "details": "Bei Zustimmung, bloßen Bedenken oder Schweigen des Betriebsrats kann die Kündigung ausgesprochen werden; ein Weiterbeschäftigungsanspruch nach § 102 V besteht nicht.",
    "refs": [{ "label": "§102 V", "href": "{{ELI}}#art-z102_abs-z5" }]
  },
  "stellungnahme": {
    "details": "Bedenken teilt der Betriebsrat schriftlich mit Gründen mit: bei ordentlicher Kündigung binnen einer Woche, bei außerordentlicher Kündigung unverzüglich, spätestens binnen 3 Tagen. Er soll ggf. vorher den Arbeitnehmer hören. Schweigt er bei ordentlicher Kündigung, gilt seine Zustimmung als erteilt.",
    "refs": [
      { "label": "§102 II S.1, S.3", "href": "{{ELI}}#art-z102_abs-z2" },
      { "label": "§102 II S.4", "href": "{{ELI}}#art-z102_abs-z2" },
      { "label": "§102 II S.2", "href": "{{ELI}}#art-z102_abs-z2" }
    ]
  },
  "widerspruch": {
    "details": "Hat der Betriebsrat einer ordentlichen Kündigung fristgerecht aus einem der Gründe nach § 102 III Nr. 1 bis 5 widersprochen?",
    "refs": [{ "label": "§102 III", "href": "{{ELI}}#art-z102_abs-z3" }]
  },
  "erhalt": {
    "details": "Kündigt der Arbeitgeber trotz Widerspruchs, erhält der Arbeitnehmer mit der Kündigung eine Abschrift der Stellungnahme des Betriebsrats.",
    "refs": [{ "label": "§102 IV", "href": "{{ELI}}#art-z102_abs-z4" }]
  },
  "klage": {
    "details": "Hat der Arbeitnehmer Klage nach dem Kündigungsschutzgesetz erhoben und die Weiterbeschäftigung verlangt?",
    "refs": [{ "label": "§102 V S.1", "href": "{{ELI}}#art-z102_abs-z5" }]
  },
  "keinAnspruch": {
    "details": "Kein Weiterbeschäftigungsanspruch nach § 102 V.",
    "refs": [{ "label": "§102 V", "href": "{{ELI}}#art-z102_abs-z5" }]
  },
  "weiterbeschaeftigung": {
    "details": "Weiterbeschäftigung nach Ablauf der Kündigungsfrist bis zum rechtskräftigen Abschluss des Rechtsstreits, bei unveränderten Arbeitsbedingungen.",
    "refs": [{ "label": "§102 V S.1", "href": "{{ELI}}#art-z102_abs-z5" }]
  },
  "gericht": {
    "details": "Auf Antrag des Arbeitgebers Entbindung von der Weiterbeschäftigungspflicht durch einstweilige Verfügung, wenn die Klage aussichtslos oder mutwillig erscheint, die Weiterbeschäftigung zu einer unzumutbaren wirtschaftlichen Belastung führen würde oder der Widerspruch offensichtlich unbegründet war.",
    "refs": [{ "label": "§102 V S.2 Nr. 1-3", "href": "{{ELI}}#art-z102_abs-z5" }]
  }
}
---
swimlane-beta TD
    subgraph AG["Arbeitgeber"]
        start(["Kündigung beabsichtigt"])
        anhoerung["Anhörung des Betriebsrats"]
        kuendigung(["Kündigung möglich"])
    end

    subgraph BR["Betriebsrat"]
        stellungnahme["Stellungnahme"]
        widerspruch{"Widerspruch?"}
    end

    subgraph AN["Arbeitnehmer"]
        erhalt["Erhält Kündigung mit<br/>Stellungnahme"]
        klage{"Klage und Weiter-<br/>beschäftigung verlangt?"}
        keinAnspruch(["Kein Weiterbeschäftigungs-<br/>anspruch"])
        weiterbeschaeftigung(["Weiterbeschäftigung"])
    end

    subgraph ArbG["Arbeitsgericht"]
        gericht(["Entbindung von der<br/>Weiterbeschäftigung"])
    end

    start --> anhoerung
    anhoerung --> stellungnahme
    stellungnahme --> widerspruch
    widerspruch -->|"Nein"| kuendigung
    widerspruch -->|"Ja, Kündigung trotzdem"| erhalt
    erhalt --> klage
    klage -->|Nein| keinAnspruch
    klage -->|Ja| weiterbeschaeftigung
    weiterbeschaeftigung -.->|"auf Antrag<br/>des AG"| gericht


    style kuendigung fill:#fff3cd,stroke:#c9a227
    style weiterbeschaeftigung fill:#d4edda,stroke:#2d8a4a
    style gericht fill:#fff3cd,stroke:#c9a227
    style keinAnspruch fill:#fff3cd,stroke:#c9a227
`;export{e as default};