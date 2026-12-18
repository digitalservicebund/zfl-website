---
name: "Kundensorgfaltspflichten-Prüfschema"
visType: flowchart
summary: "Der Ablauf der allgemeinen Sorgfaltspflichten nach §10 GwG, von der Identifizierung des Vertragspartners und ggf. des wirtschaftlich Berechtigten über die Prüfung auf politisch exponierte Personen bis zur Entscheidung, ob eine Geschäftsbeziehung begründet oder abgelehnt werden muss."
laws: ["GwG"]
order: 0
articles:
  - "§§10-12"
patterns: [duties]
nodes:
  "B":
    details: "Ist ein Auslösetatbestand erfüllt: Begründung einer Geschäftsbeziehung, Überschreiten des Schwellenwerts, Verdachtsmomente oder Zweifel an der Identität?"
    refs:
      - { label: "§10 III", at: "#art-z10" }
  "Z1":
    details: "Die allgemeinen Sorgfaltspflichten werden nicht ausgelöst."
    refs:
      - { label: "§10 III", at: "#art-z10" }
  "C":
    details: "Identifizierung des Vertragspartners und gegebenenfalls der für ihn auftretenden Person."
    refs:
      - { label: "§10 I Nr. 1", at: "#art-z10_abs-z1" }
      - { label: "§11 IV", at: "#art-z11_abs-z4" }
      - { label: "§12 I", at: "#art-z12_abs-z1" }
  "D":
    details: "Handelt der Vertragspartner für einen wirtschaftlich Berechtigten?"
    refs:
      - { label: "§10 I Nr. 2", at: "#art-z10_abs-z1" }
  "E":
    refs:
      - { label: "§11 V", at: "#art-z11_abs-z5" }
      - { label: "§12 III", at: "#art-z12_abs-z3" }
  "F":
    details: "Informationen über Zweck und angestrebte Art der Geschäftsbeziehung einholen und bewerten."
    refs:
      - { label: "§10 I Nr. 3", at: "#art-z10_abs-z1" }
  "G":
    details: "Ist der Vertragspartner oder der wirtschaftlich Berechtigte eine politisch exponierte Person (PEP), ein Familienmitglied oder eine nahestehende Person?"
    refs:
      - { label: "§10 I Nr. 4", at: "#art-z10_abs-z1" }
  "H":
    details: "Zusätzlich die verstärkten Sorgfaltspflichten anwenden."
    refs:
      - { label: "§15", at: "#art-z15" }
  "I":
    details: "Kontinuierliche Überwachung der Geschäftsbeziehung und ihrer Transaktionen, Aktualisierung der Angaben."
    refs:
      - { label: "§10 I Nr. 5", at: "#art-z10_abs-z1" }
  "J":
    details: "Konnten die Sorgfaltspflichten nach § 10 I Nr. 1 bis 4 vollständig erfüllt werden?"
    refs:
      - { label: "§10 IX", at: "#art-z10_abs-z9" }
  "K":
    details: "Handelt es sich um einen Rechtsanwalt, Notar oder Steuerberater (Verpflichtete nach § 2 I Nr. 10 und 12) bei reiner Rechtsberatung oder Prozessvertretung, ohne Kenntnis eines Missbrauchs?"
    refs:
      - { label: "§2 I", at: "#art-z2_abs-z1" }
  "L":
    details: "Ausnahme: Die Geschäftsbeziehung oder Transaktion ist dennoch möglich."
    refs:
      - { label: "§10 IX S.3", at: "#art-z10_abs-z9" }
  "M":
    details: "Geschäftsbeziehung nicht begründen oder fortsetzen, Transaktion nicht durchführen, eine bestehende Geschäftsbeziehung kündigen."
    refs:
      - { label: "§10 IX S.1-2", at: "#art-z10_abs-z9" }
---

```mermaid
flowchart TD
    A(["Geschäftsbeziehung oder<br/>Transaktion"])
    B{"Sorgfaltspflichten<br/>ausgelöst?"}
    Z1(["Keine Sorgfaltspflichten"])
    C["Vertragspartner identifizieren"]
    D{"Wirtschaftlich<br/>Berechtigter?"}
    E["Wirtschaftlich Berechtigten<br/>identifizieren"]
    F["Zweck und Art der<br/>Geschäftsbeziehung klären"]
    G{"Politisch exponierte<br/>Person?"}
    H["Verstärkte Sorgfaltspflichten"]
    I["Kontinuierliche Überwachung"]
    J{"Pflichten vollständig<br/>erfüllt?"}
    N(["Geschäftsbeziehung oder<br/>Transaktion möglich"])
    K{"Rechtsberatung oder<br/>Prozessvertretung?"}
    L(["Ausnahme: dennoch möglich"])
    M(["Ablehnung oder Kündigung"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C --> D
    D -->|Ja| E
    D -->|Nein| F
    E --> F
    F --> G
    G -->|Ja| H
    G -->|Nein| I
    H --> I
    I --> J
    J -->|Ja| N
    J -->|Nein| K
    K -->|Ja| L
    K -->|Nein| M

    style N fill:#d4edda,stroke:#2d8a4a
    style L fill:#d4edda,stroke:#2d8a4a
    style Z1 fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
    style M fill:#f8d7da,stroke:#c0392b
```
