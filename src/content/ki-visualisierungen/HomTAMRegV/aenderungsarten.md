---
name: "Änderungsarten-Klassifikation"
visType: flowchart
summary: "Welche Änderungen an einem registrierten homöopathischen Tierarzneimittel lediglich anzuzeigen sind, eine Änderung der Registrierung erfordern oder eine komplett neue Registrierung notwendig machen."
laws: ["HomTAMRegV"]
order: 1
articles:
  - "§§3-5"
patterns: [application, notification]
nodes:
  "B":
    details: "Ändert sich die Zusammensetzung der Ursubstanzen nach Art oder Menge (einschließlich Verdünnungsgrad) oder wird zu einer nicht vergleichbaren Darreichungsform gewechselt?"
    refs:
      - { label: "§5", at: "#art-z5" }
  "C":
    details: "Eine neue Registrierung ist zu beantragen."
    refs:
      - { label: "§5", at: "#art-z5" }
  "D":
    details: "Betrifft die Änderung Herstellungsverfahren oder Kontrolle, eine vergleichbare Darreichungsform, Verabreichungsart, Zieltierarten, Dosierung, Wartezeit, Packungsgröße oder zusätzliche Angaben nach § 13 IV TAMG?"
    refs:
      - { label: "§4 I", at: "#art-z4_abs-z1" }
  "E":
    details: "Die Änderung der Registrierung ist bei der zuständigen Bundesoberbehörde zu beantragen."
    refs:
      - { label: "§4 II", at: "#art-z4_abs-z2" }
  "F":
    details: "Betrifft die Änderung Angaben oder Unterlagen nach Art. 87 I VO (EU) 2019/6 oder Kennzeichnungsangaben nach § 13 III oder V TAMG?"
    refs:
      - { label: "§3 I", at: "#art-z3_abs-z1" }
  "G":
    details: "Anzeige bei der zuständigen Bundesoberbehörde innerhalb von 30 Tagen nach der Änderung."
    refs:
      - { label: "§3 I", at: "#art-z3_abs-z1" }
  "H":
    details: "Keine Anzeige-, Änderungs- oder Neuregistrierungspflicht."
---

```mermaid
flowchart TD
    A(["Änderung an registriertem<br/>Tierarzneimittel"])
    B{"Ursubstanzen oder<br/>Darreichungsform?"}
    C(["Neue Registrierung"])
    D{"Änderungspflichtige<br/>Angaben betroffen?"}
    E(["Änderung der Registrierung"])
    F{"Anzeigepflichtige<br/>Angaben betroffen?"}
    G(["Anzeige binnen 30 Tagen"])
    H(["Keine Pflichten"])

    A --> B
    B -->|Ja| C
    B -->|Nein| D
    D -->|Ja| E
    D -->|Nein| F
    F -->|Ja| G
    F -->|Nein| H

    style C fill:#fff3cd,stroke:#c9a227
    style E fill:#fff3cd,stroke:#c9a227
    style G fill:#d4edda,stroke:#2d8a4a
    style H fill:#d4edda,stroke:#2d8a4a
```
