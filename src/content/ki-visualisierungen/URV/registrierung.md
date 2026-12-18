---
name: "Registrierung der Nutzer"
visType: flowchart
summary: "Der Registrierungsprozess für die Nutzung des Unternehmensregisters nach § 3 URV, mit den erforderlichen Mindestangaben, zusätzlicher Identifikation bei Datenübermittlungen und der Authentifizierung über Kennung und Passwort."
laws: ["URV"]
order: 0
articles:
  - "§3"
  - "§11"
  - "§13"
patterns: [digital]
nodes:
  "START":
    details: "Eine Nutzung des Unternehmensregisters, die eine Registrierung erfordert: Datenübermittlung, Antrag auf Kopie oder Dienstleistungen."
    refs:
      - { label: "§11 I", at: "#art-z11_abs-z1" }
      - { label: "§13 IV", at: "#art-z13_abs-z4" }
      - { label: "§15 I", at: "#art-z15_abs-z1" }
  "REG":
    details: "Registrierung über eine nach dem Stand der Technik gesicherte Internetverbindung."
    refs:
      - { label: "§3 I S.1", at: "#art-z3_abs-z1" }
  "ANG":
    details: "Mindestangaben: Firma oder Name, Anschrift, elektronische Postadresse, Rufnummer."
    refs:
      - { label: "§3 I S.2", at: "#art-z3_abs-z1" }
  "Q1":
    details: "Erfolgt die Registrierung nach § 13 IV, also für einen Antrag auf Kopie dauerhaft hinterlegter Unterlagen?"
    refs:
      - { label: "§13 IV", at: "#art-z13_abs-z4" }
  "ANG2":
    details: "Die Rufnummer ist nicht erforderlich."
    refs:
      - { label: "§3 I S.3", at: "#art-z3_abs-z1" }
  "Q2":
    details: "Erfolgt die Registrierung zur Datenübermittlung nach § 11 II für ein im Handels- oder Genossenschaftsregister eingetragenes Unternehmen?"
    refs:
      - { label: "§11 II", at: "#art-z11_abs-z2" }
      - { label: "§3 II", at: "#art-z3_abs-z2" }
  "ANG3":
    details: "Zusätzliche Angaben: Firma des Unternehmens, Registergericht, Registerart, Registernummer."
    refs:
      - { label: "§3 II", at: "#art-z3_abs-z2" }
  "IDENT":
    details: "Eine elektronische Identifikation des Nutzers ist erforderlich."
    refs:
      - { label: "§3a I", at: "#art-z3a_abs-z1" }
  "AUTH":
    details: "Der Nutzer bestimmt bei der Registrierung eine Kennung und ein Passwort oder ein gleichwertiges Authentifizierungsverfahren."
    refs:
      - { label: "§3 III S.1-2", at: "#art-z3_abs-z3" }
  "Q3":
    details: "Ist der Nutzer Kunde eines Datenverarbeiters mit Großkundenschnittstelle?"
    refs:
      - { label: "§3 III S.3", at: "#art-z3_abs-z3" }
  "GK":
    details: "Die Registrierung durch den Datenverarbeiter ist ohne Vergabe von Kennung und Passwort möglich, sofern die registerführende Stelle dies vorsieht."
    refs:
      - { label: "§3 III S.3", at: "#art-z3_abs-z3" }
---

```mermaid
flowchart TD
    START(["Nutzung mit<br/>Registrierungspflicht"])
    REG["Registrierung"]
    ANG["Mindestangaben"]
    Q1{"Kopie hinterlegter<br/>Unterlagen?"}
    ANG2["Ohne Rufnummer"]
    Q2{"Datenübermittlung für<br/>eingetragenes Unternehmen?"}
    ANG3["Zusätzliche Angaben"]
    IDENT["Elektronische Identifikation"]
    AUTH["Kennung und Passwort festlegen"]
    Q3{"Großkundenschnittstelle?"}
    GK["Registrierung durch<br/>Datenverarbeiter"]
    ENDE(["Registrierung abgeschlossen"])

    START --> REG
    REG --> ANG
    ANG --> Q1
    Q1 -->|Ja| ANG2
    Q1 -->|Nein| Q2
    ANG2 --> Q2
    Q2 -->|Ja| ANG3
    ANG3 --> IDENT
    Q2 -->|Nein| AUTH
    IDENT --> AUTH
    AUTH --> Q3
    Q3 -->|Ja| GK
    Q3 -->|Nein| ENDE
    GK --> ENDE

    style ENDE fill:#d4edda,stroke:#2d8a4a
    style IDENT fill:#fff3cd,stroke:#c9a227
```
