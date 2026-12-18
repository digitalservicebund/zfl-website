---
name: "Geburt eines Kindes"
visType: swimlane
summary: "Was nach der Geburt eines Kindes geschieht, über sieben Gesetze und zwei Verordnungen hinweg: Geburtsanzeige und Beurkundung, Steuer-ID über die Meldebehörde, Kindergeld, Mutterschutz und Mutterschaftsgeld, Elternzeit und Elterngeld."
laws:
  ["PStG", "PStV", "BMG", "BMeldDÜV2", "AO", "EStG", "MuSchG", "SGB V", "BEEG"]
group: "Lebenslagen"
order: 0
articles:
  - { law: "PStG", label: "§18" }
  - { law: "AO", label: "§139b" }
  - { law: "EStG", label: "§§62, 63, 67, 70" }
  - { law: "MuSchG", label: "§3" }
  - { law: "MuSchG", label: "§19" }
  - { law: "SGB V", label: "§24i" }
  - { law: "BEEG", label: "§1" }
  - { law: "BEEG", label: "§7" }
  - { law: "BEEG", label: "§16" }
patterns: [application, notification]
nodes:
  "geburt":
    details: "Ausgangslage: eine gesetzlich krankenversicherte Arbeitnehmerin bringt ihr Kind im Inland zur Welt, das Kind lebt in der Wohnung der Eltern."
  "anzeige":
    details: "Die Geburt ist binnen einer Woche dem Standesamt des Geburtsorts anzuzeigen: von jedem sorgeberechtigten Elternteil mündlich oder schriftlich, bei Geburten im Krankenhaus oder in einer anderen geburtshilflichen Einrichtung schriftlich von deren Träger. Die Eltern bleiben dann zur Anzeige berechtigt und müssen fehlende Angaben machen."
    refs:
      - { law: "PStG", label: "§18 I", at: "__18.html" }
      - { law: "PStG", label: "§19", at: "__19.html" }
      - { law: "PStG", label: "§20", at: "__20.html" }
  "ezVerlangen":
    details: "Elternzeit bis zum 3. Geburtstag ist spätestens 7 Wochen vor ihrem Beginn in Textform vom Arbeitgeber zu verlangen, mit der Erklärung, für welche Zeiten innerhalb von 2 Jahren sie genommen wird. Schließt sie an die Schutzfrist nach der Entbindung an (in der Regel 8 Wochen), wird diese angerechnet. Eine Mutter, die direkt im Anschluss Elternzeit nehmen will, muss sie also schon etwa eine Woche nach der Geburt verlangen."
    refs:
      - { law: "BEEG", label: "§16 I", at: "#art-z16_abs-z1" }
      - { law: "MuSchG", label: "§3 II", at: "#art-z3_abs-z2" }
  "egAntrag":
    details: "Schriftlicher Antrag bei der nach Landesrecht zuständigen Elterngeldstelle, mit Angabe der Lebensmonate für Basiselterngeld, Elterngeld Plus und Partnerschaftsbonus und unterschrieben auch von der anderen berechtigten Person. Elterngeld wird rückwirkend nur für die letzten 3 Lebensmonate vor dem Antragsmonat gezahlt. Im Antrag kann in den Abruf der Geburtsdaten beim Standesamt und in die elektronische Abfrage der Entgeltdaten eingewilligt werden."
    refs:
      - { law: "BEEG", label: "§7 I", at: "#art-z7_abs-z1" }
      - { law: "BEEG", label: "§7 III", at: "#art-z7_abs-z3" }
      - { law: "BEEG", label: "§12 I", at: "#art-z12_abs-z1" }
      - { law: "BEEG", label: "§25", at: "#art-z25" }
      - { law: "BEEG", label: "§9 II", at: "#art-z9_abs-z2" }
  "kgAntrag":
    details: "Antrag bei der Familienkasse, elektronisch nach amtlich vorgeschriebenem Datensatz oder schriftlich und eigenhändig unterschrieben. Gezahlt wird rückwirkend nur für die letzten 6 Monate vor dem Antragsmonat."
    refs:
      - { law: "EStG", label: "§67", at: "__67.html" }
      - { law: "EStG", label: "§70 I S.2", at: "__70.html" }
  "beurkunden":
    details:
      - text: "Eintrag ins Geburtenregister: Vornamen, Geburtsname, Ort und Zeitpunkt der Geburt, Geschlecht, Eltern"
        refs:
          - { law: "PStG", label: "§21 I", at: "__21.html" }
      - text: "Geburtsurkunde"
        refs:
          - { law: "PStG", label: "§59", at: "__59.html" }
      - text: "unverzügliche Mitteilung der Beurkundung an die Meldebehörde"
        refs:
          - { law: "BMG", label: "§17 IV S.1", at: "__17.html" }
          - { law: "PStV", label: "§57 I Nr.3", at: "__57.html" }
      - text: "Mitteilung an die Elterngeldstelle, wenn ein Elterngeldantrag bekannt ist und die antragstellende Person eingewilligt hat"
        refs:
          - { law: "PStV", label: "§57 I Nr.8", at: "__57.html" }
  "melderegister":
    details:
      - text: "keine Anmeldung des Kindes nötig, wenn es in die Wohnung der Eltern oder der Mutter aufgenommen wird"
        refs:
          - { law: "BMG", label: "§17 III S.2", at: "__17.html" }
      - text: "vergibt ein vorläufiges Bearbeitungsmerkmal"
        refs:
          - { law: "AO", label: "§139b VI S.2", at: "__139b.html" }
      - text: "übermittelt die Daten des Kindes unverzüglich dem Bundeszentralamt für Steuern zur Zuteilung der IdNr"
        refs:
          - { law: "AO", label: "§139b VII", at: "__139b.html" }
          - { law: "BMeldDÜV2", label: "§9 I", at: "__9.html" }
  "idZuteilen":
    details:
      - text: "teilt dem Kind eine Identifikationsnummer zu"
        refs:
          - { law: "AO", label: "§139a I S.1", at: "__139a.html" }
          - { law: "AO", label: "§139b VII", at: "__139b.html" }
      - text: "teilt sie der Meldebehörde mit, die sie speichert und an das Standesamt weitergibt"
        refs:
          - { law: "AO", label: "§139b VI S.4", at: "__139b.html" }
          - { law: "BMG", label: "§17 IV S.2", at: "__17.html" }
      - text: "unterrichtet die betroffene Person unverzüglich"
        refs:
          - { law: "AO", label: "§139a I S.4", at: "__139a.html" }
      - text: "übermittelt der Familienkasse die Daten des Kindes und der Eltern, bei denen ein Kinderfreibetrag berücksichtigt wird"
        refs:
          - { law: "EStG", label: "§69 S.3", at: "__69.html" }
  "kgPruefen":
    details: "Hat die antragstellende Person einen Wohnsitz oder gewöhnlichen Aufenthalt im Inland (oder ist sie unbeschränkt einkommensteuerpflichtig), und sind sie und das Kind durch ihre IdNr identifiziert? Wird die IdNr nachträglich vergeben, wirkt das auf die Monate zurück, in denen die übrigen Voraussetzungen vorlagen. Für nicht freizügigkeitsberechtigte Ausländer gelten zusätzliche Voraussetzungen."
    refs:
      - { law: "EStG", label: "§62 I", at: "__62.html" }
      - { law: "EStG", label: "§63 I", at: "__63.html" }
      - { law: "EStG", label: "§62 II", at: "__62.html" }
  "kgFest":
    details: "Festsetzung durch Bescheid und Auszahlung durch die Familienkasse, rückwirkend höchstens für die letzten 6 Monate vor dem Antragsmonat."
    refs:
      - { law: "EStG", label: "§70 I", at: "__70.html" }
  "schutzfrist":
    details: "Bis 8 Wochen nach der Entbindung darf die Frau nicht beschäftigt werden; 12 Wochen bei Früh- und Mehrlingsgeburten und auf Antrag, wenn beim Kind binnen 8 Wochen eine Behinderung festgestellt wird. Bei vorzeitiger Entbindung verlängert sich die Frist um die Tage, die vor der Entbindung verkürzt wurden. Die Schutzfrist vor der Entbindung (6 Wochen) liegt außerhalb dieses Ablaufs."
    refs:
      - { law: "MuSchG", label: "§3 II", at: "#art-z3_abs-z2" }
      - { law: "MuSchG", label: "§3 I", at: "#art-z3_abs-z1" }
  "zuschuss":
    details: "Für die Schutzfristen und den Entbindungstag zahlt der Arbeitgeber den Unterschied zwischen 13 Euro und dem durchschnittlichen kalendertäglichen Nettoentgelt der letzten 3 abgerechneten Monate."
    refs:
      - { law: "MuSchG", label: "§20 I", at: "#art-z20_abs-z1" }
      - { law: "SGB V", label: "§24i II S.4", at: "__24i.html" }
  "ezBescheinigen":
    details: "Der Arbeitgeber hat die Elternzeit zu bescheinigen. Ab dem Verlangen, frühestens 8 Wochen vor Beginn, und während der Elternzeit darf er nicht kündigen; Ausnahmen nur mit Zulässigkeitserklärung der obersten Landesarbeitsschutzbehörde."
    refs:
      - { law: "BEEG", label: "§16 I S.8", at: "#art-z16_abs-z1" }
      - { law: "BEEG", label: "§18 I", at: "#art-z18_abs-z1" }
  "entgelt":
    details: "Auf Verlangen der Elterngeldstelle bescheinigt der Arbeitgeber Arbeitsentgelt, Abzugsmerkmale und Arbeitszeit. Mit Einwilligung der Beschäftigten kann die Elterngeldstelle die Daten elektronisch abfragen (§ 108a SGB IV); Arbeitgeber mit systemgeprüfter Entgeltabrechnung müssen sie dann so übermitteln."
    refs:
      - { law: "BEEG", label: "§9 I", at: "#art-z9_abs-z1" }
      - { law: "BEEG", label: "§9 II", at: "#art-z9_abs-z2" }
  "mg":
    details: "Gesetzlich versicherte Mitglieder erhalten für die Schutzfristen vor und nach der Entbindung und den Entbindungstag Mutterschaftsgeld, bei Arbeitnehmerinnen in Höhe des Nettoentgelts, höchstens 13 Euro je Kalendertag. Nicht gesetzlich Versicherte erhalten auf Antrag beim Bundesamt für Soziale Sicherung insgesamt höchstens 210 Euro. Das Mutterschaftsgeld der Krankenkasse wird ab dem Tag der Geburt auf das Elterngeld angerechnet."
    refs:
      - { law: "MuSchG", label: "§19 I", at: "#art-z19_abs-z1" }
      - { law: "SGB V", label: "§24i", at: "__24i.html" }
      - { law: "MuSchG", label: "§19 II", at: "#art-z19_abs-z2" }
      - { law: "BEEG", label: "§3 I Nr.1", at: "#art-z3_abs-z1" }
  "geburtsdaten":
    details: "Mit Einwilligung ruft die Elterngeldstelle Tag und Ort der Geburt sowie die Namen von Kind und Eltern automatisiert beim Standesamt ab. Alternativ teilt das Standesamt die Beurkundung von sich aus mit, wenn ihm der Antrag bekannt ist."
    refs:
      - { law: "BEEG", label: "§25", at: "#art-z25" }
      - { law: "PStV", label: "§57 I Nr.8", at: "__57.html" }
  "egPruefen":
    details: "Wohnsitz oder gewöhnlicher Aufenthalt in Deutschland, Kind im eigenen Haushalt, selbst betreut und erzogen, keine volle Erwerbstätigkeit (höchstens 32 Wochenstunden im Durchschnitt des Lebensmonats), und zu versteuerndes Einkommen im letzten Veranlagungszeitraum vor der Geburt nicht über 175.000 Euro (bei zwei Berechtigten zusammen)?"
    refs:
      - { law: "BEEG", label: "§1 I", at: "#art-z1_abs-z1" }
      - { law: "BEEG", label: "§1 VI", at: "#art-z1_abs-z6" }
      - { law: "BEEG", label: "§1 VIII", at: "#art-z1_abs-z8" }
  "egBewilligt":
    details: "Mutterschaftsgeld und Arbeitgeberzuschuss, die ab dem Tag der Geburt zustehen, werden auf das Elterngeld angerechnet; in den Wochen der Schutzfrist bleibt für die Mutter deshalb meist wenig oder kein Elterngeld."
    refs:
      - { law: "BEEG", label: "§3 I Nr.1", at: "#art-z3_abs-z1" }
---

```mermaid
swimlane-beta TD
    subgraph KK["Krankenkasse"]
        mg(["Mutterschaftsgeld gezahlt"])
    end
    subgraph AG["Arbeitgeber"]
        schutzfrist["Beschäftigungsverbot<br/>nach der Entbindung"]
        zuschuss(["Zuschuss zum<br/>Mutterschaftsgeld gezahlt"])
        ezBescheinigen["Elternzeit bescheinigen"]
        ezBeginn(["Elternzeit beginnt"])
        entgelt["Entgelt bescheinigen"]
    end
    subgraph EGS["Elterngeldstelle"]
        geburtsdaten["Geburtsdaten abrufen"]
        egPruefen{"Anspruch auf<br/>Elterngeld?"}
        egBewilligt(["Elterngeld bewilligt"])
        egAbgelehnt(["Kein Elterngeld"])
    end
    subgraph EL["Eltern"]
        geburt(["Kind wird geboren"])
        anzeige["Geburt anzeigen"]
        ezVerlangen["Elternzeit verlangen"]
        egAntrag["Elterngeld beantragen"]
        kgAntrag["Kindergeld beantragen"]
    end
    subgraph SA["Standesamt"]
        beurkunden["Geburt beurkunden"]
    end
    subgraph MB["Meldebehörde"]
        melderegister["Geburt im Melderegister<br/>speichern"]
    end
    subgraph BZSt["Bundeszentralamt für Steuern"]
        idZuteilen["Steuer-ID zuteilen"]
    end
    subgraph FK["Familienkasse"]
        kgPruefen{"Anspruch auf<br/>Kindergeld?"}
        kgFest(["Kindergeld festgesetzt"])
        kgAbgelehnt(["Kein Kindergeld"])
    end

    geburt --> anzeige
    geburt --> schutzfrist
    anzeige --> beurkunden
    beurkunden -->|Mitteilung| melderegister
    melderegister -->|Daten des Kindes| idZuteilen
    idZuteilen -->|Daten des Kindes| kgPruefen
    idZuteilen -.->|Mitteilung der IdNr| kgAntrag
    schutzfrist --> mg
    schutzfrist --> zuschuss
    anzeige --> ezVerlangen
    ezVerlangen --> ezBescheinigen
    ezBescheinigen --> ezBeginn
    ezVerlangen --> egAntrag
    egAntrag --> geburtsdaten
    beurkunden -.->|mit Einwilligung| geburtsdaten
    geburtsdaten -->|auf Verlangen| entgelt
    entgelt --> egPruefen
    egPruefen -->|Ja| egBewilligt
    egPruefen -->|Nein| egAbgelehnt
    egAntrag --> kgAntrag
    kgAntrag --> kgPruefen
    kgPruefen -->|Ja| kgFest
    kgPruefen -->|Nein| kgAbgelehnt

    style kgFest fill:#d4edda,stroke:#2d8a4a
    style egBewilligt fill:#d4edda,stroke:#2d8a4a
    style ezBeginn fill:#d4edda,stroke:#2d8a4a
    style zuschuss fill:#d4edda,stroke:#2d8a4a
    style mg fill:#d4edda,stroke:#2d8a4a
    style kgAbgelehnt fill:#f8d7da,stroke:#c0392b
    style egAbgelehnt fill:#f8d7da,stroke:#c0392b
```
