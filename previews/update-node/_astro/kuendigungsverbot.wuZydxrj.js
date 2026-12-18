var e=`---
summary: "Das Kündigungsverbot nach dem MuSchG: die geschützten Zeiträume, die Kenntnis des Arbeitgebers oder die nachträgliche Mitteilung durch die Frau innerhalb von zwei Wochen und die ausnahmsweise Zulässigerklärung der Kündigung durch die oberste Landesbehörde."
nodes: {
  "frei": {
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "mitteilung": {
    "details": "Hat die Frau dem Arbeitgeber die Schwangerschaft, Fehlgeburt oder Entbindung binnen 2 Wochen nach Zugang der Kündigung mitgeteilt? Dann ist die bereits ausgesprochene Kündigung unzulässig.",
    "refs": [{ "label": "§17 I S.1", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "verspaetet": {
    "details": "Hat die Frau die Fristüberschreitung nicht zu vertreten und die Mitteilung unverzüglich nachgeholt? Dann ist die bereits ausgesprochene Kündigung unzulässig.",
    "refs": [{ "label": "§17 I S.2", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "keinSchutz": {
    "details": "Die Kündigung ist nicht nach § 17 I unzulässig.",
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "start": {
    "details": "Der Arbeitgeber beabsichtigt eine Kündigung; das Verbot gilt auch für Vorbereitungsmaßnahmen.",
    "refs": [{ "label": "§17 I S.3", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "zeitraum": {
    "details": "Fällt die Kündigung in die Schwangerschaft, in die Zeit bis 4 Monate nach einer Fehlgeburt nach der 12. Schwangerschaftswoche oder bis zum Ende der Schutzfrist nach der Entbindung (mindestens 4 Monate)?",
    "refs": [{ "label": "§17 I S.1 Nr.1-3", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "kenntnis": {
    "details": "War dem Arbeitgeber die Schwangerschaft, Fehlgeburt oder Entbindung bei der Kündigung bekannt?",
    "refs": [{ "label": "§17 I S.1", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "verbot": {
    "details": "Das Kündigungsverbot greift: Eine Kündigung ist nur nach behördlicher Zulässigerklärung möglich.",
    "refs": [
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }
    ]
  },
  "unzulaessig": {
    "refs": [{ "label": "§17 I S.1", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "schriftlich": {
    "details": "Der Arbeitgeber kündigt schriftlich unter Angabe des Kündigungsgrundes. Den Zuschuss zum Mutterschaftsgeld zahlt danach die für das Mutterschaftsgeld zuständige Stelle.",
    "refs": [
      { "label": "§17 II S.2", "href": "{{ELI}}#art-z17_abs-z2" },
      { "label": "§20 III", "href": "{{ELI}}#art-z20_abs-z3" }
    ]
  },
  "besonders": {
    "details": "Liegt ein besonderer Fall vor, der nicht mit dem Zustand der Frau in der Schwangerschaft, nach einer Fehlgeburt oder nach der Entbindung zusammenhängt?",
    "refs": [{ "label": "§17 II S.1", "href": "{{ELI}}#art-z17_abs-z2" }]
  },
  "zulaessig": {
    "refs": [{ "label": "§17 II S.1", "href": "{{ELI}}#art-z17_abs-z2" }]
  }
}
---
swimlane-beta TD
    subgraph FR["Frau"]
        frei(["Kein Kündigungsverbot"])
        mitteilung{"Mitteilung binnen 2 Wochen?"}
        verspaetet{"Unverschuldet verspätet<br/>und nachgeholt?"}
        keinSchutz(["Kein Kündigungsverbot"])
    end

    subgraph AG["Arbeitgeber"]
        start(["Kündigung beabsichtigt"])
        zeitraum{"Im Schutzzeitraum?"}
        kenntnis{"Arbeitgeber in Kenntnis?"}
        verbot["Kündigungsverbot"]
        unzulaessig(["Kündigung unzulässig"])
        schriftlich(["Schriftliche Kündigung<br/>mit Begründung"])
    end

    subgraph BH["Oberste Landesbehörde für Arbeitsschutz<br/>oder von ihr bestimmte Stelle"]
        besonders{"Besonderer Fall?"}
        zulaessig["Zulässigerklärung"]
    end

    start --> zeitraum
    zeitraum -->|Nein| frei
    zeitraum -->|Ja| kenntnis
    kenntnis -->|Ja| verbot
    kenntnis -->|"Nein: gekündigt"| mitteilung
    mitteilung -->|"Ja: unzulässig"| verbot
    mitteilung -->|Nein| verspaetet
    verspaetet -->|"Ja: unzulässig"| verbot
    verspaetet -->|Nein| keinSchutz
    verbot -->|"Zulässigerklärung einholen"| besonders
    besonders -->|Nein| unzulaessig
    besonders -->|Ja| zulaessig
    zulaessig --> schriftlich

    style frei fill:#d4edda,stroke:#2d8a4a
    style keinSchutz fill:#d4edda,stroke:#2d8a4a
    style schriftlich fill:#d4edda,stroke:#2d8a4a
    style unzulaessig fill:#f8d7da,stroke:#c0392b
    style verbot fill:#fff3cd,stroke:#c9a227
`;export{e as default};