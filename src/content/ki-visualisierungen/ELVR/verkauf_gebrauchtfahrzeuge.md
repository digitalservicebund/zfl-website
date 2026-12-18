---
name: "Verkauf Gebrauchtfahrzeuge"
visType: flowchart
summary: "Wer beim Verkauf eines Gebrauchtfahrzeugs innerhalb der Union welche Nachweise vorlegen muss, dass es sich nicht um ein Altfahrzeug handelt."
laws: ["ELVR"]
order: 5
articles:
  - "Art. 36"
patterns: [notification]
nodes:
  "AKTEUR":
    details: "Überträgt ein Wirtschaftsteilnehmer oder eine private Person (kein Wirtschaftsteilnehmer) das Eigentum?"
    refs:
      - { label: "Art. 36", at: "#art_36" }
  "PFLICHT":
    details: "Nachweispflicht gegenüber jeder erwerbsinteressierten Person, dass kein Altfahrzeug vorliegt."
    refs:
      - { label: "Art. 36 Abs. 1", at: "#036.001" }
  "PRIVCHECK":
    details: "Hat eine Versicherung das Fahrzeug als wirtschaftlichen Totalschaden eingestuft, oder erfolgt der Verkauf vollständig über eine Online-Plattform ohne physische Übergabe? Schon eine der beiden Voraussetzungen genügt."
    refs:
      - { label: "Art. 36 Abs. 2", at: "#036.002" }
  "NACHWEIS":
    details: "Nachweis, dass kein Altfahrzeug vorliegt: entweder durch Unterlagen, die die Verkehrssicherheit belegen, oder durch eine Bewertung gemäß Anhang I, die bestätigt, dass kein Altfahrzeug vorliegt."
    refs:
      - { label: "Art. 36 Abs. 1", at: "#036.001" }
---

```mermaid
flowchart TD
    START(["Eigentumsübertragung an einem<br/>Gebrauchtfahrzeug in der Union"])
    AKTEUR{"Wer überträgt das Eigentum?"}
    PFLICHT["Nachweispflicht"]
    PRIVCHECK{"Totalschaden oder<br/>reiner Online-Verkauf?"}
    FREI["Keine Nachweispflicht"]
    NACHWEIS{"Art des Nachweises?"}
    UEBERTRAGUNG(["Eigentum kann übertragen werden"])

    START --> AKTEUR
    AKTEUR -->|"Wirtschaftsteilnehmer"| PFLICHT
    AKTEUR -->|"Private Person"| PRIVCHECK
    PRIVCHECK -->|Ja| PFLICHT
    PRIVCHECK -->|Nein| FREI
    PFLICHT --> NACHWEIS
    NACHWEIS -->|"Verkehrssicherheit belegt"| UEBERTRAGUNG
    NACHWEIS -->|"Bewertung nach Anhang I"| UEBERTRAGUNG
    FREI --> UEBERTRAGUNG

    style FREI fill:#d4edda,stroke:#2d8a4a
    style UEBERTRAGUNG fill:#d4edda,stroke:#2d8a4a
```
