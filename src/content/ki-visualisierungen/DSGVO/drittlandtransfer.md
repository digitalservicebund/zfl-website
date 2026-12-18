---
name: "Internationale Datenübermittlung"
visType: flowchart
summary: "Die Prüfschritte zur Zulässigkeit einer Übermittlung personenbezogener Daten in ein Drittland oder an eine internationale Organisation nach Art. 45 bis 49 DSGVO, von Angemessenheitsbeschluss über geeignete Garantien bis zu den Ausnahmetatbeständen im Einzelfall."
laws: ["DSGVO"]
order: 4
articles:
  - "Art. 45"
  - "Art. 46"
  - "Art. 49"
patterns: [digital]
nodes:
  "B":
    details: "Gibt es einen Angemessenheitsbeschluss der Kommission für das Drittland oder den Sektor? (Art. 45 Abs. 1, Abs. 3)"
  "Z1":
    details: "Die Übermittlung ist ohne besondere Genehmigung zulässig (Art. 45 Abs. 1)."
  "C":
    details: "Sind geeignete Garantien vorhanden? (Art. 46 Abs. 1)"
  "Z2":
    details: "Bei Garantien nach Art. 46 Abs. 2, z. B. Standarddatenschutzklauseln, BCR oder genehmigten Verhaltensregeln, ist die Übermittlung ohne zusätzliche Genehmigung der Aufsichtsbehörde zulässig."
  "D":
    details: "Bei Garantien nach Art. 46 Abs. 3, z. B. Ad-hoc-Vertragsklauseln oder Verwaltungsvereinbarungen, ist die Genehmigung der zuständigen Aufsichtsbehörde erforderlich (Art. 46 Abs. 3)."
  "E":
    details: "Greift eine Ausnahme nach Art. 49 Abs. 1 UAbs. 1?"
  "Z3":
    details: "Die Übermittlung ist im Einzelfall zulässig bei ausdrücklicher Einwilligung nach Risikoaufklärung (lit. a), zur Vertragserfüllung oder -anbahnung (lit. b, c), aus wichtigen Gründen des öffentlichen Interesses (lit. d), zur Geltendmachung von Rechtsansprüchen (lit. e), zum Schutz lebenswichtiger Interessen (lit. f) oder aus einem öffentlichen Register (lit. g) (Art. 49 Abs. 1)."
  "F":
    details: "Handelt es sich nur um eine gelegentliche, begrenzte Übermittlung zur Wahrung zwingender berechtigter Interessen, mit Interessenabwägung und dokumentierten Garantien? (Art. 49 Abs. 1 UAbs. 2)"
  "Z4":
    details: "Die Übermittlung ist ausnahmsweise zulässig, wenn die Aufsichtsbehörde und die betroffene Person informiert werden (Art. 49 Abs. 1 UAbs. 2)."
---

```mermaid
flowchart TD
    A(["Übermittlung in ein Drittland<br/>oder an eine internationale<br/>Organisation geplant"])
    B{"Angemessenheitsbeschluss?"}
    Z1(["Übermittlung zulässig"])
    C{"Geeignete Garantien?"}
    Z2(["Übermittlung ohne Genehmigung<br/>zulässig"])
    D["Genehmigung der<br/>Aufsichtsbehörde"]
    E{"Ausnahme im Einzelfall?"}
    Z3(["Übermittlung im Einzelfall<br/>zulässig"])
    F{"Gelegentliche Übermittlung<br/>aus zwingenden Interessen?"}
    Z4(["Übermittlung ausnahmsweise<br/>zulässig"])
    N(["Übermittlung unzulässig"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|"Ja: z.B. Standardklauseln"| Z2
    C -->|"Ja: z.B. Ad-hoc-Klauseln"| D
    D --> Z2
    C -->|Nein| E
    E -->|"Einwilligung"| Z3
    E -->|"Vertrag"| Z3
    E -->|"Öffentliches Interesse"| Z3
    E -->|"Rechtsansprüche"| Z3
    E -->|"Lebenswichtige Interessen"| Z3
    E -->|"Öffentliches Register"| Z3
    E -->|"Keine Ausnahme"| F
    F -->|"Ja, mit Information"| Z4
    F -->|Nein| N

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#fff3cd,stroke:#c9a227
    style N fill:#f8d7da,stroke:#c0392b
```
