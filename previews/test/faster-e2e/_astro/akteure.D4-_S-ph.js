var e=`---
summary: "Die Akteure des Informationsfreiheitsgesetzes: die informationspflichtigen Behörden des Bundes, Antragsteller und betroffene Dritte, der Bundesbeauftragte für die Informationsfreiheit, die Verwaltungsgerichte und das für die Gebühren zuständige Bundesministerium mit ihren Beziehungen."
nodes: {
  "Behoerde": {
    "details": [
      { "text": "gewähren Zugang zu amtlichen Informationen", "refs": [{ "label": "§1 Abs. 1 S. 1", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "ebenso sonstige Bundesorgane und -einrichtungen, soweit sie Verwaltungsaufgaben wahrnehmen", "refs": [{ "label": "§1 Abs. 1 S. 2", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "entscheiden über den Antrag", "refs": [{ "label": "§7 Abs. 1 S. 1", "href": "{{ELI}}#art-z7_abs-z1" }] },
      { "text": "sollen Informationssammlungen verzeichnen und Pläne zugänglich machen", "refs": [{ "label": "§11", "href": "{{ELI}}#art-z11" }] }
    ]
  },
  "Antragsteller": {
    "details": [
      { "text": "jeder hat Anspruch auf Zugang zu amtlichen Informationen", "refs": [{ "label": "§1 Abs. 1 S. 1", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "wählt die Art des Informationszugangs", "refs": [{ "label": "§1 Abs. 2 S. 2", "href": "{{ELI}}#art-z1_abs-z2" }] },
      { "text": "stellt den Antrag bei der Behörde und erhält Zugang oder eine Ablehnung (§ 9)", "refs": [{ "label": "§7 Abs. 1", "href": "{{ELI}}#art-z7_abs-z1" }, { "label": "§7 Abs. 5", "href": "{{ELI}}#art-z7_abs-z5" }] },
      { "text": "zahlt Gebühren und Auslagen, außer für einfache Auskünfte", "refs": [{ "label": "§10 Abs. 1", "href": "{{ELI}}#art-z10_abs-z1" }] },
      { "text": "kann den Bundesbeauftragten anrufen und Verpflichtungsklage erheben", "refs": [{ "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" }, { "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" }] }
    ]
  },
  "Dritter": {
    "details": [
      { "text": "jeder, über den Informationen vorliegen", "refs": [{ "label": "§2 Nr. 2", "href": "{{ELI}}#art-z2" }] },
      { "text": "wird von der Behörde angehört", "refs": [{ "label": "§8 Abs. 1", "href": "{{ELI}}#art-z8_abs-z1" }] },
      { "text": "willigt ggf. in die Offenlegung ein", "refs": [{ "label": "§5 Abs. 1", "href": "{{ELI}}#art-z5_abs-z1" }, { "label": "§6 S. 2", "href": "{{ELI}}#art-z6" }] },
      { "text": "kann gegen die Entscheidung klagen", "refs": [{ "label": "§8 Abs. 2 S. 3", "href": "{{ELI}}#art-z8_abs-z2" }] }
    ]
  },
  "Private2": {
    "details": [
      { "text": "stehen einer Behörde gleich, soweit sich diese ihrer bedient", "refs": [{ "label": "§1 Abs. 1 S. 3", "href": "{{ELI}}#art-z1_abs-z1" }] }
    ]
  },
  "BfI": {
    "details": [
      { "text": "kann von jedem angerufen werden", "refs": [{ "label": "§12 Abs. 1", "href": "{{ELI}}#art-z12_abs-z1" }] },
      { "text": "Aufgabe des Bundesbeauftragten für den Datenschutz", "refs": [{ "label": "§12 Abs. 2", "href": "{{ELI}}#art-z12_abs-z2" }] },
      { "text": "Kontrolle und Beanstandung der Behörden", "refs": [{ "label": "§12 Abs. 3", "href": "{{ELI}}#art-z12_abs-z3" }] }
    ]
  },
  "BMI": {
    "details": [
      { "text": "bestimmt Gebührentatbestände und -sätze per Rechtsverordnung", "refs": [{ "label": "§10 Abs. 3", "href": "{{ELI}}#art-z10_abs-z3" }] }
    ]
  },
  "Gericht": {
    "details": [
      { "text": "entscheiden über Verpflichtungsklagen", "refs": [{ "label": "§9 Abs. 4", "href": "{{ELI}}#art-z9_abs-z4" }] }
    ]
  }
}
---
flowchart TD
    Behoerde["<b>Behörden des Bundes</b><br/>gewähren Informationszugang"]

    subgraph Private["Antragsteller und Betroffene"]
        Antragsteller["<b>Antragsteller</b><br/>Anspruch für jeden"]
        Dritter["<b>Dritter</b><br/>betroffene Person"]
        Private2["<b>Natürliche und juristische<br/>Personen des Privatrechts</b>"]
    end

    subgraph Bund["Weitere Stellen des Bundes"]
        BfI["<b>Bundesbeauftragter für die<br/>Informationsfreiheit</b><br/>Kontrolle"]
        BMI["<b>Bundesministerium des<br/>Innern, für Bau und Heimat</b><br/>Gebührenverordnung"]
    end

    subgraph Gerichte["Gerichte"]
        Gericht["<b>Verwaltungsgerichte</b>"]
    end

    Antragsteller -->|Antrag| Behoerde
    Antragsteller -->|Anrufung| BfI
    BfI -->|"Kontrolle, Beanstandung"| Behoerde
    BMI -->|Gebührenverordnung| Behoerde
    Behoerde -->|"Zugang oder Ablehnung"| Antragsteller
    Behoerde -->|Anhörung| Dritter
    Behoerde -->|"bedient sich"| Private2
    Antragsteller -->|Verpflichtungsklage| Gericht
    Dritter -->|Klage| Gericht

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class Behoerde zentral
    class BfI,Gericht behoerde
    class Antragsteller,Dritter,Private2 privat
    class BMI parlament
`;export{e as default};