---
name: "Datenverarbeitung und Löschung"
visType: flowchart
summary: "Welche personenbezogenen Daten das Bundesamt für Migration und Flüchtlinge nach § 4 EinbTestV über eine Prüfstelle für die Durchführung des Einbürgerungstests erheben darf und bis wann diese Daten spätestens zu löschen sind."
laws: ["EinbTestV"]
order: 2
articles:
  - "§4"
patterns: [digital]
nodes:
  "A":
    details: "Wird der Test im Verfahren nach § 2 I durchgeführt, also unter Mitnutzung der vom Bundesamt benannten Prüfstellen?"
  "B":
    details: "§ 4 ist nicht einschlägig: Das Bundesamt hat keine Befugnis, Daten über eine Prüfstelle zu erheben."
  "C":
    details: "Das Bundesamt darf über die Prüfstelle Familienname, Vorname, Geburtsdatum, Geburtsort und Anschrift des Teilnehmers erheben und verwenden."
    refs:
      - { label: "§4 S.1", at: "#art-z4_abs-z" }
  "D":
    details: "Zweck ist die Durchführung des Einbürgerungstests und die Ausstellung der Bescheinigung nach einheitlichem Vordruck."
    refs:
      - { label: "§4 S.1", at: "#art-z4_abs-z" }
  "E":
    details: "Sind seit Ausstellung der Bescheinigung 2 Jahre vergangen?"
    refs:
      - { label: "§4 S.2", at: "#art-z4_abs-z" }
  "F":
    details: "Die Daten sind spätestens jetzt zu löschen."
    refs:
      - { label: "§4 S.2", at: "#art-z4_abs-z" }
---

```mermaid
flowchart TD
    S0(["Einbürgerungstest wird<br/>durchgeführt"])
    A{"Mitnutzung der<br/>Prüfstellen des Bundesamtes?"}
    B(["Keine Datenerhebung<br/>über Prüfstelle"])
    C["Erhebung der Personendaten"]
    D["Verwendung für Test<br/>und Bescheinigung"]
    E{"2 Jahre seit Bescheinigung?"}
    F(["Löschung der Daten"])

    S0 --> A
    A -->|Nein| B
    A -->|Ja| C
    C --> D
    D --> E
    E -->|Nein| D
    E -->|Ja| F

    style B fill:#f5f5f5,stroke:#999
    style F fill:#d4edda,stroke:#2d8a4a
```
