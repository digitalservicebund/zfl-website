---
name: "Rechtmäßigkeit der Verarbeitung"
visType: flowchart
summary: "Die Prüfung der Rechtmäßigkeit einer Verarbeitung personenbezogener Daten anhand der Erlaubnistatbestände des Art. 6 Abs. 1 DSGVO, einschließlich der Interessenabwägung beim berechtigten Interesse."
laws: ["DSGVO"]
order: 0
articles:
  - "Art. 6"
patterns: [digital]
nodes:
  "B":
    details: "Liegt eine der Bedingungen aus Art. 6 Abs. 1 vor: Einwilligung (lit. a), Vertragserfüllung oder vorvertragliche Maßnahme (lit. b), rechtliche Verpflichtung (lit. c), Schutz lebenswichtiger Interessen (lit. d), öffentliches Interesse oder öffentliche Gewalt (lit. e) oder berechtigtes Interesse (lit. f)?"
  "C":
    details: "Ist der Verantwortliche eine Behörde in Erfüllung ihrer Aufgaben? (Art. 6 Abs. 1 UAbs. 2)"
  "D":
    details: "Überwiegen die Interessen oder Grundrechte und Grundfreiheiten der betroffenen Person, insbesondere wenn es sich um ein Kind handelt? (Art. 6 Abs. 1 lit. f)"
---

```mermaid
flowchart TD
    A(["Personenbezogene Daten<br/>sollen verarbeitet werden"])
    B{"Erlaubnistatbestand<br/>erfüllt?"}
    Z(["Verarbeitung ist rechtmäßig"])
    C{"Behörde in Erfüllung<br/>ihrer Aufgaben?"}
    N(["Verarbeitung ist unrechtmäßig"])
    D{"Interessen der Person<br/>überwiegen?"}

    A --> B
    B -->|"Einwilligung"| Z
    B -->|"Vertrag"| Z
    B -->|"Rechtliche Verpflichtung"| Z
    B -->|"Lebenswichtige Interessen"| Z
    B -->|"Öffentliches Interesse"| Z
    B -->|"Berechtigtes Interesse"| C
    B -->|"Keine Bedingung erfüllt"| N
    C -->|Ja| N
    C -->|Nein| D
    D -->|Ja| N
    D -->|Nein| Z

    style Z fill:#d4edda,stroke:#2d8a4a
    style N fill:#f8d7da,stroke:#c0392b
```
