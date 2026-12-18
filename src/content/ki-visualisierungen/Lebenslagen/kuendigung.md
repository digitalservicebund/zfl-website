---
name: "Kündigung und Arbeitslosengeld"
visType: swimlane
summary: "Was nach einer ordentlichen Kündigung durch den Arbeitgeber geschieht, über sechs Gesetze hinweg: Anhörung des Betriebsrats, Schriftform und Kündigungsfrist, dreiwöchige Klagefrist, Arbeitsuchend- und Arbeitslosmeldung, Arbeitsbescheinigung sowie Ruhen und Sperrzeiten beim Arbeitslosengeld."
laws: ["BetrVG", "BGB", "KSchG", "SGB III", "SGB IV", "SGB X"]
group: "Lebenslagen"
order: 1
articles:
  - { law: "BetrVG", label: "§102" }
  - { law: "BGB", label: "§§622, 623" }
  - { law: "KSchG", label: "§§1a, 3, 4, 7" }
  - { law: "SGB III", label: "§38" }
  - { law: "SGB III", label: "§§137, 141" }
  - { law: "SGB III", label: "§§157-159" }
  - { law: "SGB III", label: "§§312, 313a" }
patterns: [participation, remedy, notification, entitlement]
nodes:
  "stellungnahme":
    details: "Bedenken gegen eine ordentliche Kündigung teilt der Betriebsrat dem Arbeitgeber spätestens innerhalb einer Woche schriftlich unter Angabe der Gründe mit; äußert er sich nicht, gilt seine Zustimmung als erteilt. In derselben Frist kann er widersprechen, etwa weil soziale Gesichtspunkte bei der Auswahl nicht ausreichend berücksichtigt wurden oder der Arbeitnehmer an einem anderen Arbeitsplatz weiterbeschäftigt werden kann. Soweit erforderlich, soll er vorher den Arbeitnehmer hören."
    refs:
      - { law: "BetrVG", label: "§102 II", at: "#art-z102_abs-z2" }
      - { law: "BetrVG", label: "§102 III", at: "#art-z102_abs-z3" }
  "start":
    details: "Ausgangslage: Der Arbeitgeber will einem Arbeitnehmer ordentlich kündigen. Im Betrieb besteht ein Betriebsrat, und der allgemeine Kündigungsschutz nach dem KSchG ist anwendbar."
  "anhoerung":
    details: "Der Betriebsrat ist vor jeder Kündigung zu hören; der Arbeitgeber hat ihm die Gründe mitzuteilen. Eine ohne Anhörung ausgesprochene Kündigung ist unwirksam."
    refs:
      - { law: "BetrVG", label: "§102 I", at: "#art-z102_abs-z1" }
  "kuendigung":
    details:
      - text: "schriftlich; die elektronische Form ist ausgeschlossen"
        refs:
          - { law: "BGB", label: "§623", at: "__623.html" }
      - text: "Kündigungsfrist 4 Wochen zum Fünfzehnten oder zum Monatsende, für den Arbeitgeber je nach Bestehen des Arbeitsverhältnisses im Betrieb oder Unternehmen 1 bis 7 Monate zum Monatsende"
        refs:
          - { law: "BGB", label: "§622 I", at: "__622.html" }
          - { law: "BGB", label: "§622 II", at: "__622.html" }
      - text: "hat der Betriebsrat widersprochen, mit der Kündigung eine Abschrift seiner Stellungnahme zuleiten"
        refs:
          - { law: "BetrVG", label: "§102 IV", at: "#art-z102_abs-z4" }
      - text: "bei Kündigung wegen dringender betrieblicher Erfordernisse kann der Arbeitgeber in der Kündigungserklärung darauf hinweisen, dass der Arbeitnehmer bei Verstreichenlassen der Klagefrist eine Abfindung beanspruchen kann; nur dann entsteht der Anspruch"
        refs:
          - { law: "KSchG", label: "§1a I S.2", at: "#art-z1a_abs-z1" }
      - text: "der Arbeitgeber soll den Arbeitnehmer vor der Beendigung frühzeitig über eigene Suchaktivitäten und die Pflicht zur Arbeitsuchendmeldung informieren und ihn dafür freistellen"
        refs:
          - { law: "SGB III", label: "§2 II S.2 Nr.3", at: "__2.html" }
  "bescheinigung":
    details: "Auf Verlangen der Bundesagentur oder des Arbeitnehmers bescheinigt der Arbeitgeber alle Tatsachen, die für den Anspruch auf Arbeitslosengeld erheblich sein können, insbesondere Art der Tätigkeit, Beginn, Ende und Grund der Beendigung sowie das Arbeitsentgelt. Er übermittelt die Bescheinigung der Bundesagentur elektronisch aus systemgeprüften Programmen oder mittels maschinell erstellter Ausfüllhilfen; die Bundesagentur leitet dem Arbeitnehmer unverzüglich einen Nachweis über die übermittelten Daten zu."
    refs:
      - { law: "SGB III", label: "§312 I", at: "__312.html" }
      - { law: "SGB III", label: "§313a I", at: "__313a.html" }
      - { law: "SGB IV", label: "§108 I", at: "__108.html" }
  "beratung":
    details: "Unverzüglich nach der Arbeitsuchendmeldung soll die Agentur ein erstes Beratungs- und Vermittlungsgespräch führen, persönlich oder im Einvernehmen per Videotelefonie. Die Arbeitsvermittlung ist bis zum angegebenen Beendigungszeitpunkt durchzuführen."
    refs:
      - { law: "SGB III", label: "§38 Ia", at: "__38.html" }
      - { law: "SGB III", label: "§38 IV", at: "__38.html" }
  "antrag":
    details: "Mit der Arbeitslosmeldung gilt Arbeitslosengeld als beantragt, wenn der Arbeitslose keine andere Erklärung abgibt."
    refs:
      - { law: "SGB III", label: "§323 I S.2", at: "__323.html" }
  "anspruchQ":
    details: "Ist der Arbeitnehmer arbeitslos, also beschäftigungslos, um Beschäftigung bemüht und für die Vermittlung verfügbar, hat er sich arbeitslos gemeldet und in der Rahmenfrist mindestens 12 Monate in einem Versicherungspflichtverhältnis gestanden (Anwartschaftszeit)?"
    refs:
      - { law: "SGB III", label: "§137 I", at: "__137.html" }
      - { law: "SGB III", label: "§138 I", at: "__138.html" }
      - { law: "SGB III", label: "§142 I", at: "__142.html" }
  "ruhen":
    details:
      - text: "Sperrzeit von 1 Woche, wenn die Arbeitsuchendmeldung verspätet war"
        refs:
          - { law: "SGB III", label: "§159 I S.2 Nr.9", at: "__159.html" }
          - { law: "SGB III", label: "§159 VI", at: "__159.html" }
      - text: "Sperrzeit bei Arbeitsaufgabe, wenn der Arbeitnehmer ohne wichtigen Grund durch arbeitsvertragswidriges Verhalten Anlass für die Kündigung gegeben und die Arbeitslosigkeit dadurch vorsätzlich oder grob fahrlässig herbeigeführt hat: 12 Wochen, verkürzt auf 3 oder 6 Wochen"
        refs:
          - { law: "SGB III", label: "§159 I S.2 Nr.1", at: "__159.html" }
          - { law: "SGB III", label: "§159 III", at: "__159.html" }
      - text: "Sperrzeiten mindern auch die Anspruchsdauer, eine 12-wöchige Sperrzeit bei Arbeitsaufgabe um mindestens ein Viertel"
        refs:
          - { law: "SGB III", label: "§148 I Nr.3, 4", at: "__148.html" }
      - text: "Ruhen, solange Arbeitsentgelt zu beanspruchen ist, und für die Zeit eines abgegoltenen Urlaubs"
        refs:
          - { law: "SGB III", label: "§157 I, II", at: "__157.html" }
      - text: "Ruhen bei einer Abfindung, wenn das Arbeitsverhältnis ohne Einhaltung einer der ordentlichen Kündigungsfrist entsprechenden Frist geendet hat: bis zu dem Tag, an dem es bei Einhaltung der Frist geendet hätte, längstens ein Jahr"
        refs:
          - { law: "SGB III", label: "§158 I", at: "__158.html" }
          - { law: "SGB III", label: "§158 II", at: "__158.html" }
      - text: "Erhält der Arbeitslose Entgelt, Urlaubsabgeltung oder Abfindung tatsächlich nicht, wird Arbeitslosengeld trotz Ruhens gezahlt; sein Anspruch gegen den Arbeitgeber geht bis zur Höhe der Leistung auf die Bundesagentur über"
        refs:
          - { law: "SGB III", label: "§157 III", at: "__157.html" }
          - { law: "SGB III", label: "§158 IV", at: "__158.html" }
          - { law: "SGB X", label: "§115 I", at: "__115.html" }
  "zugang":
    details: "Mit dem Zugang der schriftlichen Kündigung laufen zwei Fristen nebeneinander: 3 Wochen für die Kündigungsschutzklage und, wenn bis zum Ende weniger als 3 Monate bleiben, 3 Tage für die Arbeitsuchendmeldung."
    refs:
      - { law: "KSchG", label: "§4", at: "#art-z4_abs-z" }
      - { law: "SGB III", label: "§38 I", at: "__38.html" }
  "klageQ":
    details: "Erhebt der Arbeitnehmer innerhalb von 3 Wochen nach Zugang der schriftlichen Kündigung Klage beim Arbeitsgericht auf Feststellung, dass das Arbeitsverhältnis durch die Kündigung nicht aufgelöst ist? Hält er die Kündigung für sozial ungerechtfertigt, kann er binnen einer Woche Einspruch beim Betriebsrat einlegen, der dann eine Verständigung mit dem Arbeitgeber zu versuchen hat; dessen Stellungnahme soll er der Klage beifügen."
    refs:
      - { law: "KSchG", label: "§4", at: "#art-z4_abs-z" }
      - { law: "KSchG", label: "§3", at: "#art-z3_abs-z" }
  "fiktion":
    details: "Wird die Unwirksamkeit nicht rechtzeitig geltend gemacht, gilt die Kündigung als von Anfang an rechtswirksam. Enthielt eine betriebsbedingte Kündigung den Hinweis auf die Abfindung, hat der Arbeitnehmer mit Ablauf der Kündigungsfrist Anspruch auf 0,5 Monatsverdienste für jedes Jahr des Arbeitsverhältnisses."
    refs:
      - { law: "KSchG", label: "§7", at: "#art-z7_abs-z" }
      - { law: "KSchG", label: "§1a I", at: "#art-z1a_abs-z1" }
      - { law: "KSchG", label: "§1a II", at: "#art-z1a_abs-z2" }
  "arbeitsuchend":
    details: "Spätestens 3 Monate vor Ende des Arbeitsverhältnisses bei der Agentur für Arbeit arbeitsuchend melden, mit den persönlichen Daten und dem Beendigungszeitpunkt. Liegen zwischen der Kenntnis des Beendigungszeitpunkts und dem Ende weniger als 3 Monate, binnen 3 Tagen nach Kenntnis. Die Pflicht besteht auch, wenn der Fortbestand des Arbeitsverhältnisses gerichtlich geltend gemacht wird."
    refs:
      - { law: "SGB III", label: "§38 I", at: "__38.html" }
  "arbeitslos":
    details: "Elektronisch im Fachportal der Bundesagentur oder persönlich bei der zuständigen Agentur für Arbeit arbeitslos melden; zulässig schon, wenn die Arbeitslosigkeit innerhalb der nächsten 3 Monate zu erwarten ist."
    refs:
      - { law: "SGB III", label: "§141 I", at: "__141.html" }
  "verfahren":
    details:
      - text: "Das Arbeitsgericht entscheidet, ob das Arbeitsverhältnis durch die Kündigung aufgelöst ist; das gerichtliche Verfahren selbst ist nicht dargestellt."
        refs:
          - { law: "KSchG", label: "§4 S.1", at: "#art-z4_abs-z" }
      - text: "Hat der Betriebsrat frist- und ordnungsgemäß widersprochen, muss der Arbeitgeber den Arbeitnehmer auf dessen Verlangen nach Ablauf der Kündigungsfrist bis zum rechtskräftigen Abschluss des Rechtsstreits zu unveränderten Bedingungen weiterbeschäftigen."
        refs:
          - { law: "BetrVG", label: "§102 V S.1", at: "#art-z102_abs-z5" }
      - text: "Auf Antrag des Arbeitgebers kann das Gericht ihn durch einstweilige Verfügung davon entbinden, wenn die Klage keine hinreichende Aussicht auf Erfolg bietet oder mutwillig erscheint, die Weiterbeschäftigung ihn unzumutbar wirtschaftlich belasten würde oder der Widerspruch offensichtlich unbegründet war."
        refs:
          - { law: "BetrVG", label: "§102 V S.2", at: "#art-z102_abs-z5" }
---

```mermaid
swimlane-beta TD
    subgraph BR["Betriebsrat"]
        stellungnahme["Stellung nehmen"]
    end
    subgraph AG["Arbeitgeber"]
        start(["Kündigung beabsichtigt"])
        anhoerung["Betriebsrat anhören"]
        kuendigung["Schriftlich kündigen"]
        bescheinigung["Arbeitsbescheinigung<br/>übermitteln"]
    end
    subgraph AA["Agentur für Arbeit"]
        beratung["Beratungs- und<br/>Vermittlungsgespräch"]
        antrag["Antrag geht ein"]
        anspruchQ{"Anspruch auf<br/>Arbeitslosengeld?"}
        ruhen["Ruhen und Sperrzeiten<br/>prüfen"]
        alg(["Arbeitslosengeld<br/>bewilligt"])
        keinAlg(["Kein Arbeitslosengeld"])
    end
    subgraph AN["Arbeitnehmer"]
        zugang["Kündigung geht zu"]
        klageQ{"Klage binnen<br/>3 Wochen?"}
        fiktion(["Kündigung gilt<br/>als wirksam"])
        arbeitsuchend["Arbeitsuchend melden"]
        arbeitslos["Arbeitslos melden"]
    end
    subgraph ARBG["Arbeitsgericht"]
        verfahren(["Kündigungsschutzverfahren"])
    end

    start --> anhoerung
    anhoerung --> stellungnahme
    stellungnahme -->|Antwort oder Fristablauf| kuendigung
    kuendigung --> zugang
    zugang --> klageQ
    zugang --> arbeitsuchend
    klageQ -->|Ja| verfahren
    klageQ -->|Nein| fiktion
    arbeitsuchend --> beratung
    arbeitsuchend --> arbeitslos
    arbeitslos --> antrag
    antrag --> anspruchQ
    antrag -.->|auf Verlangen| bescheinigung
    anspruchQ -->|Ja| ruhen
    anspruchQ -->|Nein| keinAlg
    bescheinigung -->|Daten| ruhen
    ruhen --> alg

    fiktion ~~~ arbeitsuchend
    beratung ~~~ antrag
    alg ~~~ keinAlg

    style alg fill:#d4edda,stroke:#2d8a4a
    style keinAlg fill:#f8d7da,stroke:#c0392b
    style fiktion fill:#f8d7da,stroke:#c0392b
```
