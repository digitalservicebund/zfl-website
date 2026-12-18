---
name: "Pfandschein"
visType: flowchart
summary: "Die Aushändigung des Pfandscheins nach Abschluss eines Pfandleihvertrags, die formellen Mindestangaben nach §6 PfandlV sowie das Verfahren bei einer späteren Verlängerung oder Änderung des Vertrags."
laws: ["PfandlV"]
order: 1
articles:
  - "§3"
  - "§6"
patterns: [duties]
nodes:
  "B":
    details: "Der Pfandleiher händigt dem Verpfänder unverzüglich einen von ihm oder seinem Bevollmächtigten unterzeichneten Pfandschein aus."
    refs:
      - { label: "§6 I", at: "#art-z6_abs-z1" }
  "C":
    details: "Enthält der Pfandschein die Angaben nach §3 II Nr.1-3, 5-8 sowie die Geschäftsbedingungen, und ist er gut lesbar?"
    refs:
      - { label: "§3 II Nr.1-3, 5-8", at: "#art-z3_abs-z2" }
      - { label: "§6 II", at: "#art-z6_abs-z2" }
  "E":
    details: "Wird der Pfandleihvertrag später verlängert oder sonst geändert (Erneuerung)?"
    refs:
      - { label: "§6 III", at: "#art-z6_abs-z3" }
  "F":
    details: "Der Pfandleiher händigt einen neuen Pfandschein aus."
    refs:
      - { label: "§6 III", at: "#art-z6_abs-z3" }
---

```mermaid
flowchart TD
    A(["Pfandleihvertrag abgeschlossen"])
    B["Aushändigung des Pfandscheins"]
    C{"Pflichtangaben enthalten<br/>und gut lesbar?"}
    X(["Pfandschein formell mangelhaft"])
    D["Pfandschein wirksam ausgehändigt"]
    E{"Vertrag verlängert<br/>oder geändert?"}
    F["Neuer Pfandschein"]
    G(["Ursprünglicher Pfandschein<br/>bleibt maßgeblich"])

    A --> B
    B --> C
    C -->|Nein| X
    C -->|Ja| D
    D --> E
    E -->|Ja| F
    F --> C
    E -->|Nein| G

    style X fill:#f8d7da,stroke:#c0392b
    style D fill:#d4edda,stroke:#2d8a4a
    style G fill:#d4edda,stroke:#2d8a4a
```
