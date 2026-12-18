---
name: "Gründung: Absicherung und erste Beschäftigte"
visType: swimlane
summary: "Wie Gründende sich selbst absichern und was sie mit den ersten Beschäftigten melden müssen, über elf Gesetze hinweg: Gründungszuschuss, Rentenversicherungspflicht, Kranken-, Unfall- und Arbeitslosenversicherung, Betriebsnummer, Meldung zur Sozialversicherung mit Statusfeststellung, Lohnsteuer und weitere Arbeitgeberpflichten."
laws:
  [
    "SGB III",
    "SGB II",
    "SGB VI",
    "KSVG",
    "SGB V",
    "SGB VII",
    "SGB IV",
    "UBRegG",
    "AAG",
    "EStG",
    "NachwG",
    "ArbSchG",
    "ASiG",
    "MiLoG",
    "SGB IX",
  ]
group: "Lebenslagen"
order: 3
articles:
  - { law: "SGB III", label: "§§28a, 93" }
  - { law: "SGB VI", label: "§§2, 190a" }
  - { law: "SGB IV", label: "§§7a, 18i, 28a" }
  - { law: "EStG", label: "§41a" }
patterns: [notification, entitlement]
nodes:
  "status":
    details: "Die Deutsche Rentenversicherung Bund entscheidet, ob eine Beschäftigung oder eine selbständige Tätigkeit vorliegt; auch die Beteiligten selbst können die Entscheidung beantragen."
    refs:
      - { law: "SGB IV", label: "§7a I", at: "__7a.html" }
  "statusQ":
    details: "Ergibt sich aus der Meldung, dass der Beschäftigte Ehegatte, Lebenspartner oder Abkömmling des Arbeitgebers oder geschäftsführender Gesellschafter einer GmbH ist? Dann muss die Einzugsstelle die Feststellung des Erwerbsstatus beantragen."
    refs:
      - { law: "SGB IV", label: "§7a I S.2", at: "__7a.html" }
  "gzQ":
    details: "Gründungszuschuss bewilligt? Die Agentur für Arbeit entscheidet nach Ermessen. Er wird nicht geleistet, solange Ruhenstatbestände wie eine Sperrzeit vorliegen, und ist ausgeschlossen, wenn eine frühere Förderung der Selbständigkeit weniger als 24 Monate zurückliegt."
    refs:
      - { law: "SGB III", label: "§93 I", at: "__93.html" }
      - { law: "SGB III", label: "§93 III", at: "__93.html" }
      - { law: "SGB III", label: "§93 IV", at: "__93.html" }
  "alv":
    details: "Wer eine selbständige Tätigkeit von mindestens 15 Stunden wöchentlich aufnimmt, kann sich auf Antrag in der Arbeitslosenversicherung versichern; der Antrag ist spätestens drei Monate nach Aufnahme der Tätigkeit zu stellen."
    refs:
      - { law: "SGB III", label: "§28a I Nr.2", at: "__28a.html" }
      - { law: "SGB III", label: "§28a III", at: "__28a.html" }
  "bnrVergabe":
    details: "Die Betriebsnummern eines Unternehmens werden auch im Basisregister für Unternehmensbasisdaten gespeichert."
    refs:
      - { law: "UBRegG", label: "§3 III Nr.8", at: "__3.html" }
  "start":
    details: "Ausgangslage: Eine Person macht sich selbständig. Die Register- und Anzeigepflichten der Gründung zeigt das Diagramm „Unternehmensgründung“."
  "gzAntrag":
    details:
      - text: "Wer durch eine hauptberufliche Selbständigkeit die Arbeitslosigkeit beendet, kann einen Gründungszuschuss erhalten, wenn bei Aufnahme der Tätigkeit noch mindestens 150 Tage Anspruch auf Arbeitslosengeld bestehen, die Tragfähigkeit durch die Stellungnahme einer fachkundigen Stelle wie IHK, Handwerkskammer oder Kreditinstitut nachgewiesen ist und Kenntnisse und Fähigkeiten dargelegt sind."
        refs:
          - { law: "SGB III", label: "§93 I", at: "__93.html" }
          - { law: "SGB III", label: "§93 II", at: "__93.html" }
      - text: "Bezieher von Bürgergeld können bei Aufnahme einer selbständigen Erwerbstätigkeit Einstiegsgeld erhalten, wenn dies zur Eingliederung erforderlich ist."
        refs:
          - { law: "SGB II", label: "§16b I", at: "__16b.html" }
  "rvQ":
    details: "Ist die Tätigkeit rentenversicherungspflichtig? Das gilt unter anderem für selbständige Lehrer, Erzieher und Pflegepersonen ohne versicherungspflichtige Arbeitnehmer, Hebammen, Künstler und Publizisten nach dem Künstlersozialversicherungsgesetz, Hausgewerbetreibende, in die Handwerksrolle eingetragene Handwerker und Selbständige ohne versicherungspflichtige Arbeitnehmer, die auf Dauer und im Wesentlichen nur für einen Auftraggeber tätig sind."
    refs:
      - { law: "SGB VI", label: "§2", at: "__2.html" }
      - { law: "KSVG", label: "§1", at: "__1.html" }
  "rvMelden":
    details: "Versicherungspflichtige Selbständige melden sich binnen drei Monaten nach Aufnahme der Tätigkeit beim zuständigen Rentenversicherungsträger; Handwerker teilen binnen drei Monaten mit, dass sie die Eintragungsvoraussetzungen selbst erfüllen. Selbständige Künstler und Publizisten melden sich bei der Künstlersozialkasse."
    refs:
      - { law: "SGB VI", label: "§190a I", at: "__190a.html" }
      - { law: "KSVG", label: "§11 I", at: "__11.html" }
  "absicherung":
    details:
      - text: "Wer hauptberuflich selbständig ist, ist in der gesetzlichen Krankenversicherung nicht versicherungspflichtig; das wird vermutet, wenn regelmäßig mindestens ein Arbeitnehmer mehr als geringfügig beschäftigt wird."
        refs:
          - { law: "SGB V", label: "§5 V", at: "__5.html" }
      - text: "Nicht pflichtversicherte Selbständige können die Rentenversicherungspflicht binnen fünf Jahren nach Aufnahme der Tätigkeit beantragen."
        refs:
          - { law: "SGB VI", label: "§4 II", at: "__4.html" }
      - text: "Arbeitslosenversicherung auf Antrag binnen drei Monaten, bei mindestens 15 Wochenstunden."
        refs:
          - { law: "SGB III", label: "§28a I, III", at: "__28a.html" }
      - text: "Unternehmer und mitarbeitende Ehegatten oder Lebenspartner können sich auf Antrag freiwillig in der Unfallversicherung versichern, soweit die Satzung des Trägers sie nicht ohnehin einbezieht."
        refs:
          - { law: "SGB VII", label: "§6 I Nr.1", at: "__6.html" }
          - { law: "SGB VII", label: "§3 I Nr.1", at: "__3.html" }
  "bnr":
    details: "Zur Teilnahme an den Meldeverfahren beantragt der Arbeitgeber für jeden Beschäftigungsbetrieb elektronisch eine Betriebsnummer bei der Bundesagentur für Arbeit, mit Name und Anschrift, Beschäftigungsort, wirtschaftlicher Tätigkeit, Rechtsform und Unternehmernummer der Unfallversicherung. Betriebe mit unterschiedlicher Tätigkeit oder in verschiedenen Gemeinden erhalten je eine eigene Nummer."
    refs:
      - { law: "SGB IV", label: "§18i I, II", at: "__18i.html" }
      - { law: "SGB IV", label: "§18i III", at: "__18i.html" }
  "anmeldenSV":
    details:
      - text: "Für jeden kraft Gesetzes Versicherten meldet der Arbeitgeber den Beginn der Beschäftigung der Einzugsstelle; das ist die Krankenkasse, bei der der Beschäftigte versichert ist."
        refs:
          - { law: "SGB IV", label: "§28a I", at: "__28a.html" }
          - { law: "SGB IV", label: "§28i", at: "__28i.html" }
      - text: "Im Bau-, Gaststätten-, Beherbergungs-, Personenbeförderungs-, Transport- und Logistik-, Schausteller-, Gebäudereinigungs-, Messebau-, Wach- und Sicherheits- sowie Friseur- und Kosmetikgewerbe, in der Fleischwirtschaft und im Prostitutionsgewerbe zusätzlich spätestens bei Arbeitsaufnahme eine Sofortmeldung an die Datenstelle der Rentenversicherung."
        refs:
          - { law: "SGB IV", label: "§28a IV", at: "__28a.html" }
      - text: "Den Gesamtsozialversicherungsbeitrag zahlt der Arbeitgeber."
        refs:
          - { law: "SGB IV", label: "§28e I", at: "__28e.html" }
      - text: "Arbeitgebern mit in der Regel nicht mehr als 30 Arbeitnehmern erstatten die Krankenkassen 80 Prozent des bei Arbeitsunfähigkeit fortgezahlten Entgelts und der Arbeitgeberbeiträge darauf."
        refs:
          - { law: "AAG", label: "§1 I", at: "__1.html" }
  "lohnsteuer":
    details: "Arbeitnehmer teilen bei Eintritt ihre Identifikationsnummer und ihren Geburtstag zum Abruf der Lohnsteuerabzugsmerkmale mit. Der Arbeitgeber übermittelt bis zum 10. Tag nach Ablauf jedes Anmeldungszeitraums elektronisch die Lohnsteuer-Anmeldung an das Betriebsstättenfinanzamt und führt die Lohnsteuer ab. Anmeldungszeitraum ist grundsätzlich der Monat; bei neuen Betriebsstätten zählt die auf ein Jahr hochgerechnete Lohnsteuer des ersten vollen Monats."
    refs:
      - { law: "EStG", label: "§39e IV", at: "__39e.html" }
      - { law: "EStG", label: "§41a I", at: "__41a.html" }
      - { law: "EStG", label: "§41a II", at: "__41a.html" }
  "agPflichten":
    details:
      - text: "Wesentliche Vertragsbedingungen schriftlich niederlegen, unterzeichnen und aushändigen; Textform genügt, wenn der Arbeitnehmer den Empfang bestätigt."
        refs:
          - { law: "NachwG", label: "§2 I", at: "__2.html" }
      - text: "Gefährdungsbeurteilung durchführen und erforderliche Arbeitsschutzmaßnahmen ermitteln; Betriebsärzte schriftlich bestellen, soweit Betriebsart und Gefahren das erfordern."
        refs:
          - { law: "ArbSchG", label: "§5 I", at: "__5.html" }
          - { law: "ASiG", label: "§2 I", at: "__2.html" }
      - text: "Bei Minijobs und in den Branchen der Schwarzarbeitsbekämpfung Beginn, Ende und Dauer der Arbeitszeit spätestens bis zum siebten Tag aufzeichnen."
        refs:
          - { law: "MiLoG", label: "§17 I", at: "__17.html" }
      - text: "Ab jahresdurchschnittlich 20 Arbeitsplätzen auf mindestens 5 Prozent schwerbehinderte Menschen beschäftigen."
        refs:
          - { law: "SGB IX", label: "§154 I", at: "__154.html" }
      - text: "Unternehmen, die etwa Verlage betreiben oder für eigene Zwecke nicht nur gelegentlich selbständige Künstler beauftragen, zahlen Künstlersozialabgabe und melden die Entgelte bis zum 31. März des Folgejahres."
        refs:
          - { law: "KSVG", label: "§24 I", at: "__24.html" }
          - { law: "KSVG", label: "§27 I", at: "__27.html" }
  "uvFrei":
    details: "Freiwillige Versicherung auf schriftlichen oder elektronischen Antrag."
    refs:
      - { law: "SGB VII", label: "§6 I", at: "__6.html" }
---

```mermaid
swimlane-beta TD
    subgraph DRV["Deutsche Rentenversicherung"]
        rvPflicht(["Pflichtversichert"])
        status(["Erwerbsstatus<br/>festgestellt"])
    end
    subgraph KK["Krankenkasse als Einzugsstelle"]
        statusQ{"Angehöriger oder<br/>Gesellschafter-GF?"}
        beitraege(["Beiträge werden<br/>eingezogen"])
    end
    subgraph BA["Bundesagentur für Arbeit"]
        gzQ{"Zuschuss bewilligt?"}
        gzJa(["Gründungszuschuss"])
        gzNein(["Kein Gründungszuschuss"])
        alv(["Versicherungspflicht<br/>auf Antrag"])
        bnrVergabe["Betriebsnummer vergeben"]
    end
    subgraph GR["Gründende"]
        start(["Selbständigkeit geplant"])
        gzAntrag["Gründungszuschuss<br/>beantragen"]
        rvQ{"Pflicht in der<br/>Rentenversicherung?"}
        rvMelden["Bei der Rentenversicherung<br/>melden"]
        absicherung["Kranken-, Arbeitslosen- und<br/>Unfallversicherung klären"]
        bnr["Betriebsnummer<br/>beantragen"]
        anmeldenSV["Beschäftigte anmelden"]
        lohnsteuer["Lohnsteuer anmelden<br/>und abführen"]
        agPflichten(["Weitere Arbeitgeberpflichten"])
    end
    subgraph UV["Unfallversicherungsträger"]
        uvFrei(["Freiwillig versichert"])
    end

    start -.->|bei Arbeitslosigkeit| gzAntrag
    gzAntrag --> gzQ
    gzQ -->|Ja| gzJa
    gzQ -->|Nein| gzNein
    start --> rvQ
    rvQ -->|Ja| rvMelden
    rvMelden --> rvPflicht
    rvMelden --> absicherung
    rvQ -->|Nein| absicherung
    absicherung -.->|Antrag| alv
    absicherung -.->|Antrag| uvFrei
    absicherung -.->|bei Einstellung| bnr
    bnr --> bnrVergabe
    bnrVergabe --> anmeldenSV
    anmeldenSV --> statusQ
    statusQ -->|Ja| status
    statusQ -->|Nein| beitraege
    anmeldenSV --> lohnsteuer
    lohnsteuer --> agPflichten

    gzNein ~~~ rvQ
    alv ~~~ bnr
    uvFrei ~~~ bnr
    status ~~~ lohnsteuer
    beitraege ~~~ lohnsteuer

    style gzJa fill:#d4edda,stroke:#2d8a4a
    style alv fill:#d4edda,stroke:#2d8a4a
    style rvPflicht fill:#d4edda,stroke:#2d8a4a
    style status fill:#d4edda,stroke:#2d8a4a
    style beitraege fill:#d4edda,stroke:#2d8a4a
    style uvFrei fill:#d4edda,stroke:#2d8a4a
    style agPflichten fill:#d4edda,stroke:#2d8a4a
    style gzNein fill:#f8d7da,stroke:#c0392b
```
