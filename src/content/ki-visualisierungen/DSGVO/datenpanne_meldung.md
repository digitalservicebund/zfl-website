---
name: "Meldung von Datenschutzverletzungen"
visType: swimlane
summary: "Der Ablauf bei einer Verletzung des Schutzes personenbezogener Daten mit Auftragsverarbeiter, Verantwortlichem, Aufsichtsbehörde und betroffener Person: die Meldung an die Aufsichtsbehörde binnen 72 Stunden nach Art. 33 DSGVO und die Benachrichtigung der betroffenen Person nach Art. 34 DSGVO."
laws: ["DSGVO"]
order: 2
articles:
  - "Art. 33"
  - "Art. 34"
patterns: [notification, digital]
nodes:
  "avMeldung":
    details: "Der Auftragsverarbeiter meldet die Verletzung dem Verantwortlichen unverzüglich nach Bekanntwerden (Art. 33 Abs. 2)."
  "start":
    details: "Eine Verletzung des Schutzes personenbezogener Daten wird bekannt."
  "dokumentation":
    details: "Dokumentation der Verletzung, ihrer Folgen und der ergriffenen Abhilfemaßnahmen (Art. 33 Abs. 5)."
  "risiko":
    details: "Führt die Verletzung voraussichtlich nicht zu einem Risiko für die Rechte und Freiheiten natürlicher Personen? (Art. 33 Abs. 1)"
  "meldung":
    details: "Meldung an die zuständige Aufsichtsbehörde unverzüglich und möglichst binnen 72 Stunden, sonst mit Begründung der Verzögerung. Inhalt: Art der Verletzung, Kontaktstelle, Folgen und Abhilfemaßnahmen (Art. 33 Abs. 1, 3)."
  "hohesRisiko":
    details: "Hat die Verletzung voraussichtlich ein hohes Risiko für die Rechte und Freiheiten der betroffenen Person zur Folge? (Art. 34 Abs. 1)"
  "ausnahmeAB":
    details: "Wurden vorab Schutzvorkehrungen getroffen (z. B. Verschlüsselung) oder wurde das hohe Risiko nachträglich beseitigt? Dann ist keine Benachrichtigung erforderlich (Art. 34 Abs. 3 lit. a, b)."
  "aufwand":
    details: "Wäre die Benachrichtigung mit unverhältnismäßigem Aufwand verbunden? (Art. 34 Abs. 3 lit. c)"
  "benachrichtigung":
    details: "Benachrichtigung der betroffenen Person unverzüglich, in klarer und einfacher Sprache (Art. 34 Abs. 1–2)."
  "bekanntmachung":
    details: "Öffentliche Bekanntmachung statt Einzelbenachrichtigung (Art. 34 Abs. 3 lit. c)."
  "eingang":
    details: "Die Meldung geht bei der Aufsichtsbehörde ein (Art. 33 Abs. 1)."
  "nachholen":
    details: "Verlangt die Aufsichtsbehörde, die Benachrichtigung der betroffenen Person nachzuholen? (Art. 34 Abs. 4)"
  "informiert":
    details: "Die betroffene Person ist über die Verletzung und ihre Folgen informiert (Art. 34 Abs. 2, 3 lit. c)."
---

```mermaid
swimlane-beta TD
    subgraph AV["Auftragsverarbeiter"]
        avKenntnis(["Verletzung wird bekannt"])
        avMeldung["Meldung an Verantwortlichen"]
    end

    subgraph VA["Verantwortlicher"]
        start(["Verletzung wird bekannt"])
        dokumentation["Dokumentation"]
        risiko{"Voraussichtlich<br/>kein Risiko?"}
        keineMeldung(["Keine Meldung erforderlich"])
        meldung["Meldung an Aufsichtsbehörde"]
        hohesRisiko{"Voraussichtlich<br/>hohes Risiko?"}
        ausnahmeAB{"Schutzvorkehrungen<br/>oder Risiko beseitigt?"}
        aufwand{"Unverhältnismäßiger<br/>Aufwand?"}
        benachrichtigung["Benachrichtigung der<br/>betroffenen Person"]
        bekanntmachung["Öffentliche Bekanntmachung"]
    end

    subgraph AB["Aufsichtsbehörde"]
        eingang["Meldung geht ein"]
        nachholen{"Nachholung verlangt?"}
        abgeschlossen(["Verfahren abgeschlossen"])
    end

    subgraph BP["Betroffene Person"]
        informiert(["Person ist informiert"])
    end

    avKenntnis --> avMeldung
    avMeldung --> dokumentation
    start --> dokumentation
    dokumentation --> risiko
    risiko -->|Ja| keineMeldung
    risiko -->|"Nein/unklar"| meldung
    meldung --> eingang
    meldung --> hohesRisiko
    hohesRisiko -->|Ja| ausnahmeAB
    hohesRisiko -->|"Nein: keine Benachrichtigung"| nachholen
    ausnahmeAB -->|"Ja: keine Benachrichtigung"| nachholen
    ausnahmeAB -->|Nein| aufwand
    aufwand -->|Nein| benachrichtigung
    aufwand -->|Ja| bekanntmachung
    eingang -.-> nachholen
    nachholen -->|Ja| benachrichtigung
    nachholen -->|Nein| abgeschlossen
    benachrichtigung --> informiert
    bekanntmachung --> informiert

    style informiert fill:#d4edda,stroke:#2d8a4a
    style abgeschlossen fill:#d4edda,stroke:#2d8a4a
    style keineMeldung fill:#fff3cd,stroke:#c9a227
```
