---
name: "Führerschein machen"
visType: swimlane
summary: "Wie man die Fahrerlaubnis der Klasse B erwirbt, über drei Gesetze und drei Verordnungen hinweg: Sehtest und Erste-Hilfe-Kurs, Ausbildung in der Fahrschule, Antrag und Registerauskunft bei der Fahrerlaubnisbehörde, theoretische und praktische Prüfung bei der Technischen Prüfstelle, Aushändigung des Führerscheins und Probezeit."
laws: ["StVG", "FeV", "FahrlG", "FahrschAusbO", "KfSachvG", "GebOSt"]
group: "Lebenslagen"
order: 4
articles:
  - { law: "StVG", label: "§2" }
  - { law: "StVG", label: "§2a" }
  - { law: "StVG", label: "§§28, 48, 51" }
  - { law: "FeV", label: "§§10-12" }
  - { law: "FeV", label: "§§15-19" }
  - { law: "FeV", label: "§§21, 22, 22a" }
  - { law: "FeV", label: "§48a" }
  - { law: "FahrschAusbO", label: "§§4-6" }
  - { law: "FahrlG", label: "§§12, 32" }
  - { law: "KfSachvG", label: "§10" }
patterns: [application, digital, entitlement]
nodes:
  "start":
    details:
      - text: "Ausgangslage: Eine Person mit ordentlichem Wohnsitz im Inland, die noch keine Fahrerlaubnis besitzt, will die Klasse B erwerben. Wer auf öffentlichen Straßen ein Kraftfahrzeug führt, braucht eine Fahrerlaubnis der Fahrerlaubnisbehörde."
        refs:
          - { law: "StVG", label: "§2 I", at: "__2.html" }
      - text: "Voraussetzungen: Wohnsitz im Inland, Mindestalter, Eignung, Ausbildung nach dem Fahrlehrergesetz, bestandene theoretische und praktische Prüfung, Erste Hilfe, keine EU/EWR-Fahrerlaubnis derselben Klasse."
        refs:
          - { law: "StVG", label: "§2 II", at: "__2.html" }
      - text: "Mindestalter für Klasse B ist 18 Jahre, beim Begleiteten Fahren ab 17 Jahre."
        refs:
          - { law: "FeV", label: "§10 I Nr.5", at: "__10.html" }
      - text: "Welche Behörde Fahrerlaubnisbehörde ist, bestimmt das Landesrecht (außerhalb des Korpus); örtlich zuständig ist die Behörde am Ort der Hauptwohnung."
        refs:
          - { law: "FeV", label: "§73 I, II", at: "__73.html" }
  "anmelden":
    details:
      - text: "Die Fahrschule bildet ihre Entgelte frei und hängt sie mit den Geschäftsbedingungen in den Geschäftsräumen aus: einen Grundbetrag (allgemeine Aufwendungen, gesamter Theorieunterricht) und Entgelte je Fahrstunde zu 45 Minuten sowie für die Vorstellung zur Prüfung."
        refs:
          - { law: "FahrlG", label: "§32 I, II", at: "__32.html" }
      - text: "Die ausbildende Fahrschule ist im Antrag auf die Fahrerlaubnis anzugeben."
        refs:
          - { law: "FeV", label: "§21 I S.3 Nr.2", at: "__21.html" }
  "nachweise":
    details:
      - text: "Beides ist unabhängig von der Fahrschule und in beliebiger Reihenfolge möglich; die Bescheinigungen werden dem Antrag beigefügt."
        refs:
          - { law: "FeV", label: "§21 III Nr.3, 5", at: "__21.html" }
      - text: "Bewerber um Klasse B unterziehen sich einem Sehtest bei einer amtlich anerkannten Sehteststelle, die vorher die Identität prüft. Bestanden ist er, wenn die zentrale Tagessehschärfe mit oder ohne Sehhilfe den Wert nach Anlage 6 erreicht; die Sehteststelle stellt eine Sehtestbescheinigung aus. Statt des Sehtests genügt ein augenärztliches Zeugnis; wer den Sehtest nicht besteht, muss sich augenärztlich untersuchen lassen. Bescheinigung oder Zeugnis dürfen bei Antragstellung höchstens zwei Jahre alt sein."
        refs:
          - { law: "FeV", label: "§12 II-V", at: "__12.html" }
          - { law: "FeV", label: "§12 VII", at: "__12.html" }
          - { law: "FeV", label: "§67", at: "__67.html" }
      - text: "Schulung in Erster Hilfe mit mindestens neun Unterrichtseinheiten zu je 45 Minuten, einschließlich Grundwissen zur Organ- und Gewebespende. Nachweis durch Bescheinigung einer amtlich anerkannten Stelle; entbehrlich etwa für Ärztinnen, Gesundheitsfachberufe und Sanitätsausbildung."
        refs:
          - { law: "FeV", label: "§19", at: "__19.html" }
          - { law: "FeV", label: "§68 I", at: "__68.html" }
          - { law: "StVG", label: "§2 II Nr.6", at: "__2.html" }
  "theorieUnterricht":
    details:
      - text: "Theoretischer Unterricht in Präsenz nach Rahmenplan: Grundstoff mindestens 12 Doppelstunden zu 90 Minuten, Zusatzstoff für Klasse B mindestens 2 Doppelstunden. Das Ausfüllen von Prüfungsbögen zählt nicht zum Mindestunterricht."
        refs:
          - { law: "FahrschAusbO", label: "§4 Ia-IV", at: "__4.html" }
      - text: "Der Fahrlehrer schließt die Ausbildung erst ab, wenn der vorgeschriebene Umfang absolviert ist und er die Ausbildungsziele erreicht sieht. Die Fahrschule bestätigt den Abschluss der theoretischen Ausbildung; ohne diese Bestätigung oder wenn der Abschluss mehr als zwei Jahre zurückliegt, darf die Prüfung nicht stattfinden."
        refs:
          - { law: "FahrschAusbO", label: "§6", at: "__6.html" }
          - { law: "FeV", label: "§16 III S.6-8", at: "__16.html" }
  "praxisUnterricht":
    details:
      - text: "Praktischer Unterricht, mit dem Theorieunterricht verzahnt: Grundausbildung, danach besondere Ausbildungsfahrten zu je 45 Minuten; für Klasse B 5 Überland-, 4 Autobahn- und 3 Nachtfahrten (Anlage 4)."
        refs:
          - { law: "FahrschAusbO", label: "§5 I-III", at: "__5.html" }
      - text: "Fahrlehrer bilden gewissenhaft aus und unterrichten auch über die Folgen von Verstößen und die Kfz-Pflichtversicherung. Bei Ausbildungs- und Prüfungsfahrten gilt der begleitende Fahrlehrer als Führer des Fahrzeugs."
        refs:
          - { law: "FahrlG", label: "§12", at: "__12.html" }
          - { law: "StVG", label: "§2 XV", at: "__2.html" }
      - text: "Nach Abschluss bescheinigt die Fahrschule die theoretische und praktische Ausbildung im Ausbildungsnachweis, auch elektronisch."
        refs:
          - { law: "FahrschAusbO", label: "§6 II", at: "__6.html" }
  "antrag":
    details:
      - text: "Schriftlich oder elektronisch bei der nach Landesrecht zuständigen Stelle, frühestens 6 Monate vor Erreichen des Mindestalters. Anzugeben sind Personendaten, Wohnsitz, Ausweisart, die ausbildende Fahrschule und ob schon eine ausländische Fahrerlaubnis besteht."
        refs:
          - { law: "FeV", label: "§21 I, II", at: "__21.html" }
          - { law: "FeV", label: "§21 IV", at: "__21.html" }
          - { law: "StVG", label: "§2 VI", at: "__2.html" }
      - text: "Beizufügen: amtlicher Nachweis über Ort und Tag der Geburt, Lichtbild nach der Passverordnung, Sehtestbescheinigung, Nachweis über die Erste-Hilfe-Schulung."
        refs:
          - { law: "FeV", label: "§21 III", at: "__21.html" }
      - text: "Begleitetes Fahren ab 17: Im Antrag werden die Begleitpersonen benannt (mindestens 30 Jahre alt, seit 5 Jahren Klasse B, höchstens 1 Punkt im Fahreignungsregister)."
        refs:
          - { law: "FeV", label: "§48a V", at: "__48a.html" }
      - text: "Gebühr der Behörde für die Ersterteilung 35,70 € zuzüglich 5,10 € für die Antragsprüfung."
        refs:
          - {
              law: "GebOSt",
              label: "§1 mit Anl. Nr. 201, 202.1",
              at: "__1.html",
            }
  "antragPruefen":
    details: "Die Behörde kann die Angaben durch eine Auskunft aus dem Melderegister prüfen. Sie ermittelt, ob Bedenken gegen die Eignung bestehen und ob der Bewerber bereits eine Fahrerlaubnis besitzt oder besaß; dazu holt sie auf seine Kosten Auskünfte aus dem Fahreignungsregister und dem Zentralen Fahrerlaubnisregister ein, beim Begleiteten Fahren auch zu den Begleitpersonen."
    refs:
      - { law: "FeV", label: "§22 I, II", at: "__22.html" }
      - { law: "StVG", label: "§2 VII", at: "__2.html" }
      - { law: "FeV", label: "§48a V S.4", at: "__48a.html" }
  "auskunft":
    details: "Das Kraftfahrt-Bundesamt führt das Fahreignungsregister und das Zentrale Fahrerlaubnisregister und erteilt der Fahrerlaubnisbehörde Auskunft. Auskünfte aus ausländischen Registern kann die Behörde in der Regel über das Kraftfahrt-Bundesamt einholen."
    refs:
      - { law: "StVG", label: "§28 I", at: "__28.html" }
      - { law: "StVG", label: "§48 II", at: "__48.html" }
      - { law: "FeV", label: "§22 II S.3", at: "__22.html" }
  "eignungQ":
    details: "Sind Tatsachen bekannt, die Bedenken gegen die körperliche oder geistige Eignung begründen, oder hat der Bewerber erheblich oder wiederholt gegen Verkehrsvorschriften oder Strafgesetze verstoßen? Wurde ihm in einem anderen Staat die Fahrerlaubnis entzogen, wird sie nicht erteilt, solange die Gründe fortbestehen."
    refs:
      - { law: "StVG", label: "§2 IV", at: "__2.html" }
      - { law: "FeV", label: "§11 I", at: "__11.html" }
      - { law: "FeV", label: "§22 IIa", at: "__22.html" }
  "gutachten":
    details: "Die Behörde ordnet an, dass der Bewerber innerhalb einer angemessenen Frist ein ärztliches, augenärztliches oder medizinisch-psychologisches Gutachten beibringt; sie bestimmt die Art des Gutachters. Bei nur bedingter Eignung wird die Fahrerlaubnis mit Beschränkungen oder Auflagen erteilt."
    refs:
      - { law: "StVG", label: "§2 VIII", at: "__2.html" }
      - { law: "FeV", label: "§11 II, III", at: "__11.html" }
      - { law: "FeV", label: "§§13, 14", at: "__13.html" }
      - { law: "FeV", label: "§12 VIII", at: "__12.html" }
      - { law: "StVG", label: "§2 IV S.2", at: "__2.html" }
  "versagung":
    details: "Ist die Eignung nicht nachgewiesen, wird die Fahrerlaubnis versagt; die Gebühr beträgt 33,20 bis 256 €. Der Rechtsschutz dagegen ist nicht dargestellt."
    refs:
      - { law: "StVG", label: "§2 II Nr.3", at: "__2.html" }
      - { law: "GebOSt", label: "§1 mit Anl. Nr. 206", at: "__1.html" }
  "pruefauftrag":
    details:
      - text: "Die Behörde beauftragt die zuständige Technische Prüfstelle mit der Prüfung und übersendet ihr den vorbereiteten Führerschein ohne Erteilungsdatum."
        refs:
          - { law: "FeV", label: "§22 IV S.1", at: "__22.html" }
      - text: "Mit Zustimmung der obersten Landesbehörde kann sie stattdessen einen elektronischen Prüfauftrag mit den Bewerberdaten und dem Lichtbild übermitteln; dann gibt es nach der Prüfung einen Vorläufigen Nachweis."
        refs:
          - { law: "FeV", label: "§22a I, II", at: "__22a.html" }
      - text: "Die Technische Prüfstelle gibt den Auftrag zurück, wenn die Theorieprüfung nicht binnen 12 Monaten nach Eingang des Auftrags bestanden ist."
        refs:
          - { law: "FeV", label: "§22 V", at: "__22.html" }
  "theoriePruefung":
    details:
      - text: "Bei einem amtlich anerkannten Sachverständigen oder Prüfer der Technischen Prüfstelle, frühestens 3 Monate vor Erreichen des Mindestalters, nach Identitätsprüfung und gegen die Bestätigung der Fahrschule. Für Klasse B im Ersterwerb 30 Fragen, höchstens 10 Fehlerpunkte."
        refs:
          - { law: "FeV", label: "§15 I, V", at: "__15.html" }
          - { law: "FeV", label: "§16", at: "__16.html" }
      - text: "Nicht bestanden: Wiederholung in der Regel frühestens nach 2 Wochen, bei Täuschung bis zu 9 Monate Sperre."
        refs:
          - { law: "FeV", label: "§18 I", at: "__18.html" }
      - text: "Die Technische Prüfstelle wird von einer Stelle unterhalten, die die Landesregierung beauftragt, und darf keinen auf Gewinn abzielenden Geschäftsbetrieb führen."
        refs:
          - { law: "KfSachvG", label: "§10 I, II", at: "__10.html" }
          - { law: "FeV", label: "§69 I", at: "__69.html" }
      - text: "Gebühr 11,10 €, am PC zuzüglich 9,90 €."
        refs:
          - { law: "GebOSt", label: "§1 mit Anl. Nr. 401", at: "__1.html" }
  "praxisPruefung":
    details:
      - text: "Erst nach bestandener Theorie und frühestens 1 Monat vor Erreichen des Mindestalters; spätestens 12 Monate nach der Theorieprüfung, sonst verliert diese ihre Gültigkeit. Abzulegen am Ort der Hauptwohnung, der Ausbildung oder der Arbeitsstelle, inner- und außerorts. Für Klasse B mindestens 55 Minuten, davon 30 Minuten Fahrzeit."
        refs:
          - { law: "FeV", label: "§17 I, III, IV", at: "__17.html" }
          - { law: "FeV", label: "§18 II S.1, 2", at: "__18.html" }
      - text: "Vorher legt der Bewerber die Bestätigung der Fahrschule vor, dass alle vorgeschriebenen Ausbildungsinhalte absolviert sind; der Abschluss darf höchstens zwei Jahre zurückliegen."
        refs:
          - { law: "FeV", label: "§17 V", at: "__17.html" }
      - text: "Nicht bestanden: Wiederholung in der Regel frühestens nach 2 Wochen. Zweifel an der Eignung meldet der Prüfer der Behörde."
        refs:
          - { law: "FeV", label: "§18 I, III", at: "__18.html" }
      - text: "Gebühr 109,10 €."
        refs:
          - { law: "GebOSt", label: "§1 mit Anl. Nr. 402.3", at: "__1.html" }
  "aushaendigung":
    details:
      - text: "Nach bestandener Prüfung setzt der Prüfer das Aushändigungsdatum ein und händigt den Führerschein aus, wenn die Identität zweifelsfrei feststeht. Mit der Aushändigung ist die Fahrerlaubnis erteilt. Er teilt der Behörde das Aushändigungsdatum mit."
        refs:
          - { law: "FeV", label: "§22 IV S.3-6", at: "__22.html" }
      - text: "Beim elektronischen Prüfauftrag erhält der Bewerber einen Vorläufigen Nachweis (nur im Inland, höchstens 3 Monate gültig); der Prüfer übermittelt das Ergebnis elektronisch, die Behörde lässt den Kartenführerschein herstellen und übersendet ihn."
        refs:
          - { law: "FeV", label: "§22a III, VII", at: "__22a.html" }
      - text: "Begleitetes Fahren ab 17: Statt des Führerscheins gibt es eine Prüfungsbescheinigung mit den Begleitpersonen, gültig im Inland bis 3 Monate nach dem 18. Geburtstag; danach auf Antrag der Führerschein."
        refs:
          - { law: "FeV", label: "§48a II, III, VII", at: "__48a.html" }
          - { law: "StVG", label: "§6e", at: "__6e.html" }
  "zferMelden":
    details: "Die Fahrerlaubnisbehörde teilt dem Kraftfahrt-Bundesamt die Daten über die Erteilung unverzüglich zur Speicherung im Zentralen Fahrerlaubnisregister mit."
    refs:
      - { law: "StVG", label: "§51", at: "__51.html" }
      - { law: "FeV", label: "§49", at: "__49.html" }
  "speichern":
    details: "Das Kraftfahrt-Bundesamt speichert die Fahrerlaubnis im Zentralen Fahrerlaubnisregister. Daraus kann es auf Antrag auch einen digitalen Führerschein für das Smartphone erstellen, der im Inland als Nachweis gilt."
    refs:
      - { law: "StVG", label: "§48 II", at: "__48.html" }
      - { law: "StVG", label: "§2d", at: "__2d.html" }
      - { law: "StVG", label: "§2 Ia", at: "__2.html" }
  "fahrerlaubnis":
    details:
      - text: "Beim erstmaligen Erwerb wird die Fahrerlaubnis auf Probe erteilt; die Probezeit dauert 2 Jahre."
        refs:
          - { law: "StVG", label: "§2a I", at: "__2a.html" }
      - text: "Bei einer schwerwiegenden oder zwei weniger schwerwiegenden Zuwiderhandlungen in der Probezeit ordnet die Behörde ein Aufbauseminar an; die Probezeit verlängert sich dann um 2 Jahre. Bei weiteren Verstößen folgen Verwarnung und Entziehung."
        refs:
          - { law: "StVG", label: "§2a II, IIa", at: "__2a.html" }
      - text: "In der Probezeit und vor dem 21. Geburtstag gilt ein Alkohol- und Cannabisverbot am Steuer."
        refs:
          - { law: "StVG", label: "§24c I", at: "__24c.html" }
      - text: "Der Führerschein ist 15 Jahre gültig; die Fahrerlaubnis selbst ist für Klasse B unbefristet."
        refs:
          - { law: "FeV", label: "§24a I", at: "__24a.html" }
          - { law: "FeV", label: "§23 I", at: "__23.html" }
---

```mermaid
swimlane-beta TD
    subgraph FS["Fahrschüler"]
        start(["Führerschein Klasse B<br/>gewünscht"])
        anmelden["Bei Fahrschule anmelden"]
        nachweise["Sehtest und<br/>Erste-Hilfe-Kurs"]
        antrag["Fahrerlaubnis beantragen"]
        fahrerlaubnis(["Fahrerlaubnis auf Probe"])
    end
    subgraph FSCH["Fahrschule"]
        theorieUnterricht["Theorieunterricht"]
        praxisUnterricht["Fahrstunden und<br/>Sonderfahrten"]
    end
    subgraph TP["Technische Prüfstelle"]
        theoriePruefung["Theoretische Prüfung"]
        praxisPruefung["Praktische Prüfung"]
        aushaendigung["Führerschein aushändigen"]
    end
    subgraph FEB["Fahrerlaubnisbehörde"]
        antragPruefen["Antrag prüfen"]
        eignungQ{"Bedenken gegen<br/>die Eignung?"}
        gutachten["Gutachten anordnen"]
        versagung(["Fahrerlaubnis versagt"])
        pruefauftrag["Prüfauftrag erteilen"]
        zferMelden["Erteilung melden"]
    end
    subgraph KBA["Kraftfahrt-Bundesamt"]
        auskunft["Auskunft aus den<br/>Registern"]
        speichern(["Im Zentralen<br/>Fahrerlaubnisregister"])
    end

    start --> anmelden
    anmelden --> theorieUnterricht
    anmelden --> praxisUnterricht
    anmelden --> nachweise
    nachweise --> antrag
    antrag --> antragPruefen
    antragPruefen --> auskunft
    auskunft --> eignungQ
    eignungQ -->|Nein| pruefauftrag
    eignungQ -->|Ja| gutachten
    gutachten -->|Eignung belegt| pruefauftrag
    gutachten -->|nicht geeignet| versagung
    pruefauftrag --> theoriePruefung
    theorieUnterricht -->|Bestätigung| theoriePruefung
    theoriePruefung -->|bestanden| praxisPruefung
    praxisUnterricht -->|Ausbildungsnachweis| praxisPruefung
    praxisPruefung -->|bestanden| aushaendigung
    aushaendigung --> fahrerlaubnis
    aushaendigung -->|Mitteilung| zferMelden
    zferMelden --> speichern

    theoriePruefung ~~~ praxisUnterricht
    theorieUnterricht ~~~ antrag

    style fahrerlaubnis fill:#d4edda,stroke:#2d8a4a
    style speichern fill:#d4edda,stroke:#2d8a4a
    style versagung fill:#f8d7da,stroke:#c0392b
```
