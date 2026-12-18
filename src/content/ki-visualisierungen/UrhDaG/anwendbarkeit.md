---
name: "Anwendbarkeitsprüfung"
visType: flowchart
summary: "Ob ein Diensteanbieter dem UrhDaG unterfällt, ob eine Ausnahme greift und ob Erleichterungen für Startup- oder kleine Diensteanbieter bestehen."
laws: ["UrhDaG"]
order: 0
articles:
  - "§2"
  - "§3"
  - "§7"
patterns: [scope]
nodes:
  "B":
    details: "Speichert und organisiert der Anbieter eine große Menge von Dritten hochgeladener geschützter Inhalte, bewirbt er diese zur Gewinnerzielung und konkurriert er mit Online-Inhaltediensten?"
    refs:
      - { label: "§2 I", at: "#art-z2_abs-z1" }
  "Z1":
    details: "Kein Diensteanbieter im Sinne des Gesetzes."
  "C":
    details: "Fällt der Dienst unter eine Ausnahme, u.a. Enzyklopädie, Bildungs- oder Wissenschaftsrepositorium, Open-Source-Plattform, Marktplatz, B2B- oder Eigengebrauchs-Cloud?"
    refs:
      - { label: "§3", at: "#art-z3" }
  "D":
    details: "Beträgt der Umsatz in der EU höchstens 10 Mio. € und ist der Dienst seit weniger als 3 Jahren öffentlich verfügbar?"
    refs:
      - { label: "§2 II", at: "#art-z2_abs-z2" }
  "Z2":
    details: "Startup-Diensteanbieter: keine Pflicht zur qualifizierten Blockierung."
    refs:
      - { label: "§7 IV", at: "#art-z7_abs-z4" }
  "E":
    details: "Beträgt der Umsatz in der EU höchstens 1 Mio. €?"
    refs:
      - { label: "§2 III", at: "#art-z2_abs-z3" }
  "Z3":
    details: "Kleiner Diensteanbieter: Es gilt eine widerlegliche Vermutung gegen die Pflicht zur qualifizierten Blockierung."
    refs:
      - { label: "§7 V", at: "#art-z7_abs-z5" }
  "Z4":
    details: "Der Diensteanbieter unterliegt den vollen Pflichten des Gesetzes."
---

```mermaid
flowchart TD
    A(["Online-Dienst wird geprüft"])
    B{"Alle vier Voraussetzungen<br/>erfüllt?"}
    Z1(["Kein Diensteanbieter"])
    C{"Ausnahme?"}
    D{"Startup-Diensteanbieter?"}
    Z2(["Startup-Diensteanbieter"])
    E{"Umsatz bis 1 Mio. €?"}
    Z3(["Kleiner Diensteanbieter"])
    Z4(["Volle Pflichten"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C -->|Ja| Z1
    C -->|Nein| D
    D -->|Ja| Z2
    D -->|Nein| E
    E -->|Ja| Z3
    E -->|Nein| Z4

    style Z1 fill:#f5f5f5,stroke:#999
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#fff3cd,stroke:#c9a227
    style Z4 fill:#d4edda,stroke:#2d8a4a
```
