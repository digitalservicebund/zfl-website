---
name: "Datenschutz-Folgenabschätzung"
visType: swimlane
summary: "Wann der Verantwortliche eine Datenschutz-Folgenabschätzung nach Art. 35 DSGVO unter Beteiligung des Datenschutzbeauftragten durchführen muss und wann er anschließend die Aufsichtsbehörde nach Art. 36 DSGVO vorher konsultieren muss."
laws: ["DSGVO"]
order: 3
articles:
  - "Art. 35"
  - "Art. 36"
patterns: [duties, digital]
nodes:
  "start":
    details: "Eine Verarbeitung ist geplant, insbesondere mit neuen Technologien (Art. 35 Abs. 1)."
  "risiko":
    details: "Hat die Verarbeitung aufgrund von Art, Umfang, Umständen und Zwecken voraussichtlich ein hohes Risiko für die Rechte und Freiheiten natürlicher Personen zur Folge, insbesondere in den Fällen des Abs. 3 lit. a–c und der Liste nach Abs. 4? (Art. 35 Abs. 1, 3, 4)"
  "ausnahme":
    details: "Beruht die Verarbeitung auf Art. 6 Abs. 1 lit. c oder e, regelt die Rechtsgrundlage den konkreten Vorgang und ist die Folgenabschätzung schon bei ihrem Erlass erfolgt? Dann gelten Abs. 1–7 nur, wenn die Mitgliedstaaten es nach ihrem Ermessen für erforderlich halten (Art. 35 Abs. 10)."
  "keineDSFA":
    details: "Keine Datenschutz-Folgenabschätzung erforderlich (ggf. Liste nach Art. 35 Abs. 5)."
  "dsfa":
    details: "Die Datenschutz-Folgenabschätzung wird vor der Verarbeitung durchgeführt; ähnliche Vorgänge können gemeinsam untersucht werden (Art. 35 Abs. 1)."
  "inhalt":
    details: "Mindestinhalt: Beschreibung und Zwecke, Notwendigkeit und Verhältnismäßigkeit, Risikobewertung und Abhilfemaßnahmen (Art. 35 Abs. 7). Zu berücksichtigen sind Verhaltensregeln (Abs. 8), gegebenenfalls der Standpunkt der Betroffenen (Abs. 9); erforderlichenfalls erfolgt eine Überprüfung (Abs. 11)."
  "hohesRisiko":
    details: "Hätte die Verarbeitung laut Folgenabschätzung ein hohes Risiko zur Folge, sofern keine Maßnahmen zur Eindämmung getroffen werden? (Art. 36 Abs. 1)"
  "konsultation":
    details: "Der Verantwortliche konsultiert die Aufsichtsbehörde vor der Verarbeitung mit den Angaben nach Art. 36 Abs. 3 lit. a–f, u. a. der Folgenabschätzung (Art. 36 Abs. 1, 3)."
  "rat":
    details: "Der Verantwortliche holt den Rat des Datenschutzbeauftragten ein, sofern einer benannt wurde (Art. 35 Abs. 2)."
  "verstoss":
    details: "Stünde die Verarbeitung nach Auffassung der Aufsichtsbehörde nicht im Einklang mit der DSGVO, insbesondere weil das Risiko nicht ausreichend ermittelt oder eingedämmt wurde? (Art. 36 Abs. 2)"
  "keineEmpfehlung":
    details: "Keine Empfehlung nach Art. 36 Abs. 2."
  "empfehlung":
    details: "Schriftliche Empfehlung an den Verantwortlichen und gegebenenfalls den Auftragsverarbeiter binnen bis zu 8 Wochen (Verlängerung um 6 Wochen und Aussetzung möglich); gegebenenfalls Befugnisse nach Art. 58 (Art. 36 Abs. 2)."
---

```mermaid
swimlane-beta TD
    subgraph VA["Verantwortlicher"]
        start(["Verarbeitung geplant"])
        risiko{"Voraussichtlich<br/>hohes Risiko?"}
        ausnahme{"Folgenabschätzung schon<br/>bei Erlass der<br/>Rechtsgrundlage?"}
        keineDSFA(["Keine Folgenabschätzung<br/>erforderlich"])
        dsfa["Folgenabschätzung<br/>durchführen"]
        inhalt["Mindestinhalt"]
        hohesRisiko{"Hohes Risiko<br/>ohne Eindämmung?"}
        keineKonsultation(["Keine Konsultation<br/>erforderlich"])
        konsultation["Vorherige Konsultation"]
    end

    subgraph DSB["Datenschutzbeauftragter"]
        rat["Rat"]
    end

    subgraph AB["Aufsichtsbehörde"]
        verstoss{"Verarbeitung nicht<br/>DSGVO-konform?"}
        keineEmpfehlung(["Keine Empfehlung"])
        empfehlung(["Schriftliche Empfehlung"])
    end

    start --> risiko
    risiko -->|Nein| keineDSFA
    risiko -->|Ja| ausnahme
    ausnahme -->|Ja| keineDSFA
    ausnahme -->|Nein| dsfa
    dsfa -->|"sofern benannt"| rat
    dsfa --> inhalt
    rat -.-> inhalt
    inhalt --> hohesRisiko
    hohesRisiko -->|Nein| keineKonsultation
    hohesRisiko -->|Ja| konsultation
    konsultation --> verstoss
    verstoss -->|Ja| empfehlung
    verstoss -->|Nein| keineEmpfehlung
    keineDSFA ~~~ dsfa
    keineKonsultation ~~~ konsultation
    keineEmpfehlung ~~~ empfehlung

    style keineDSFA fill:#fff3cd,stroke:#c9a227
    style keineKonsultation fill:#d4edda,stroke:#2d8a4a
    style keineEmpfehlung fill:#d4edda,stroke:#2d8a4a
    style empfehlung fill:#f8d7da,stroke:#c0392b
```
