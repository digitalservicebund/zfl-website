---
name: "Unternehmensgründung"
visType: swimlane
summary: "Welche Register-, Anzeige- und Mitteilungspflichten bei der Gründung eines Unternehmens anfallen, über 15 Gesetze und Verordnungen hinweg: Gesellschaftsvertrag und Handelsregister, Transparenzregister, Erlaubnis und Handwerksrolle, Gewerbeanzeige mit Datenweitergabe an Kammern, Finanzamt und Berufsgenossenschaft, steuerliche Erfassung, Wirtschafts-Identifikationsnummer und Basisregister."
laws:
  [
    "GmbHG",
    "BeurkG",
    "EStDV",
    "HGB",
    "BGB",
    "PartGG",
    "FamFG",
    "GwG",
    "GewO",
    "GewAnzV",
    "GastG",
    "HwO",
    "IHKG",
    "AO",
    "UStG",
    "SGB VII",
    "UBRegG",
    "UBRegV",
    "EStG",
    "GewStG",
    "KStG",
    "DDG",
    "VSBG",
    "DL-InfoV",
    "BDSG",
    "VerpackDG",
    "ElektroG",
    "BattDG",
  ]
group: "Lebenslagen"
order: 2
articles:
  - { law: "GmbHG", label: "§§2, 7, 8" }
  - { law: "HGB", label: "§29" }
  - { law: "GwG", label: "§20" }
  - { law: "GewO", label: "§§14, 15" }
  - { law: "HwO", label: "§§1, 7" }
  - { law: "AO", label: "§§137, 138" }
  - { law: "AO", label: "§139c" }
  - { law: "SGB VII", label: "§192" }
  - { law: "UBRegG", label: "§§3-5" }
patterns: [application, notification, digital]
nodes:
  "beurkunden":
    details:
      - text: "Der Gesellschaftsvertrag bedarf notarieller Form und ist von sämtlichen Gesellschaftern zu unterzeichnen."
        refs:
          - { law: "GmbHG", label: "§2 I", at: "__2.html" }
      - text: "Bei höchstens drei Gesellschaftern und einem Geschäftsführer ist die Gründung im vereinfachten Verfahren mit dem Musterprotokoll möglich, ohne vom Gesetz abweichende Bestimmungen; das Musterprotokoll gilt zugleich als Gesellschafterliste."
        refs:
          - { law: "GmbHG", label: "§2 Ia", at: "__2.html" }
      - text: "Die Beurkundung ist auch mittels Videokommunikation über das System der Bundesnotarkammer möglich; die Gesellschafter unterzeichnen dann mit qualifizierter elektronischer Signatur. Der Notar soll ablehnen, wenn er sich so keine Gewissheit über die Person eines Beteiligten verschaffen kann."
        refs:
          - { law: "GmbHG", label: "§2 III", at: "__2.html" }
          - { law: "BeurkG", label: "§16a", at: "__16a.html" }
      - text: "Die Firma muss die Bezeichnung „Gesellschaft mit beschränkter Haftung“ oder eine allgemein verständliche Abkürzung enthalten, bei einem Stammkapital unter 25.000 Euro „Unternehmergesellschaft (haftungsbeschränkt)“ oder „UG (haftungsbeschränkt)“."
        refs:
          - { law: "GmbHG", label: "§4", at: "__4.html" }
          - { law: "GmbHG", label: "§5a I", at: "__5a.html" }
      - text: "Das Stammkapital beträgt mindestens 25.000 Euro; Sacheinlagen sind im Gesellschaftsvertrag festzusetzen und in einem Sachgründungsbericht zu begründen."
        refs:
          - { law: "GmbHG", label: "§5 I", at: "__5.html" }
          - { law: "GmbHG", label: "§5 IV", at: "__5.html" }
      - text: "Der Notar übersendet dem Finanzamt binnen zwei Wochen eine beglaubigte Abschrift der Gründungsurkunde; erst danach darf er den Beteiligten Urschrift, Ausfertigung oder beglaubigte Abschriften aushändigen."
        refs:
          - { law: "EStDV", label: "§54 I", at: "__54.html" }
          - { law: "EStDV", label: "§54 II", at: "__54.html" }
          - { law: "EStDV", label: "§54 III", at: "__54.html" }
      - text: "Vor der Eintragung besteht die GmbH als solche nicht; wer vorher in ihrem Namen handelt, haftet persönlich und gesamtschuldnerisch."
        refs:
          - { law: "GmbHG", label: "§11", at: "__11.html" }
  "anmelden":
    details:
      - text: "Anmeldungen zum Handelsregister sind elektronisch in öffentlich beglaubigter Form einzureichen; die Beglaubigung ist auch mittels Videokommunikation zulässig."
        refs:
          - { law: "HGB", label: "§12 I", at: "__12.html" }
      - text: "GmbH: anzumelden beim Gericht des Sitzes, mit Gesellschaftsvertrag, Legitimation der Geschäftsführer und Gesellschafterliste. Die Geschäftsführer versichern, dass die Einlagen geleistet sind und zu ihrer freien Verfügung stehen und dass keine Bestellungshindernisse bestehen, und geben eine inländische Geschäftsanschrift und ihre Vertretungsbefugnis an."
        refs:
          - { law: "GmbHG", label: "§7 I", at: "__7.html" }
          - { law: "GmbHG", label: "§8", at: "__8.html" }
      - text: "Kaufmann: Firma, Ort und inländische Geschäftsanschrift der Handelsniederlassung anmelden. Die Firma muss Unterscheidungskraft haben, darf nicht irreführen, muss den Zusatz „eingetragener Kaufmann“ bzw. „eingetragene Kauffrau“ oder eine Abkürzung wie „e.K.“ führen und sich von allen am selben Ort eingetragenen Firmen deutlich unterscheiden."
        refs:
          - { law: "HGB", label: "§29", at: "__29.html" }
          - { law: "HGB", label: "§18", at: "__18.html" }
          - { law: "HGB", label: "§19 I", at: "__19.html" }
          - { law: "HGB", label: "§30 I", at: "__30.html" }
      - text: "OHG und KG: Firma, Sitz, Geschäftsanschrift, die Gesellschafter und ihre Vertretungsbefugnis, bei der KG auch die Kommanditisten mit ihrer Haftsumme; anmelden müssen sämtliche Gesellschafter."
        refs:
          - { law: "HGB", label: "§106 I, II", at: "__106.html" }
          - { law: "HGB", label: "§106 VII", at: "__106.html" }
          - { law: "HGB", label: "§162 I", at: "__162.html" }
      - text: "GbR: Name, Sitz, Anschrift, Gesellschafter und Vertretungsbefugnis zum Gesellschaftsregister; Partnerschaft: zum Partnerschaftsregister, mit dem Freien Beruf jedes Partners."
        refs:
          - { law: "BGB", label: "§707 I, II", at: "__707.html" }
          - { law: "PartGG", label: "§4", at: "__4.html" }
  "pruefen":
    details: "Ist das Unternehmen ordnungsgemäß errichtet und angemeldet? Eine GmbH trägt das Gericht nicht ein, wenn das nicht der Fall ist oder Sacheinlagen nicht unwesentlich überbewertet sind; Mängel des Gesellschaftsvertrags zählen nur, soweit sie zwingend einzutragende Tatsachen, gläubigerschützende Vorschriften oder die Nichtigkeit des Vertrags betreffen. In zweifelhaften Fällen kann das Gericht IHK, Handwerkskammer oder andere berufsständische Organe anhören."
    refs:
      - { law: "GmbHG", label: "§9c I", at: "__9c.html" }
      - { law: "GmbHG", label: "§9c II", at: "__9c.html" }
      - { law: "FamFG", label: "§380 I, II", at: "__380.html" }
  "eintragen":
    details:
      - text: "Bei der GmbH werden Firma, Sitz, inländische Geschäftsanschrift, Unternehmensgegenstand, Stammkapital, Tag des Vertragsschlusses, Geschäftsführer und ihre Vertretungsbefugnis eingetragen. Mit der Eintragung entsteht die GmbH; die Partnerschaft wird mit ihr gegenüber Dritten wirksam."
        refs:
          - { law: "GmbHG", label: "§10 I", at: "__10.html" }
          - { law: "GmbHG", label: "§11 I", at: "__11.html" }
          - { law: "PartGG", label: "§7 I", at: "__7.html" }
      - text: "Die Eintragung wird wirksam, sobald sie in den Datenspeicher aufgenommen ist, und ist mit ihrer erstmaligen Abrufbarkeit über das Registerportal bekannt gemacht."
        refs:
          - { law: "HGB", label: "§8a I", at: "__8a.html" }
          - { law: "HGB", label: "§10 I", at: "__10.html" }
      - text: "Die Landesjustizverwaltungen übermitteln die Indexdaten der Eintragung an das Basisregister."
        refs:
          - { law: "UBRegG", label: "§4 I Nr.1", at: "__4.html" }
  "abgelehnt":
    details: "Das Gericht lehnt die Eintragung ab; die Gesellschaft entsteht als GmbH nicht."
    refs:
      - { law: "GmbHG", label: "§9c I", at: "__9c.html" }
      - { law: "GmbHG", label: "§11 I", at: "__11.html" }
  "start":
    details: "Ausgangslage: Eine oder mehrere Personen wollen ein Unternehmen gründen. Dargestellt sind Pflichten nach Bundesrecht. Nicht im Korpus und daher nicht dargestellt: welche Behörde nach Landesrecht für die Gewerbeanzeige zuständig ist, das Gaststättenrecht der meisten Länder, Bauordnungsrecht (z.B. Nutzungsänderung von Räumen), Rundfunkbeitrag, Kammerrecht der Freien Berufe, die Registrierung von Lebensmittelbetrieben und die Pflichten aus der DSGVO (EU-Recht). Soziale Absicherung und erste Beschäftigte zeigt ein eigenes Diagramm."
    refs:
      - { law: "GewO", label: "§155 II", at: "__155.html" }
  "rechtsformQ":
    details: "Wird eine GmbH gegründet, bei einem Stammkapital unter 25.000 Euro als Unternehmergesellschaft (haftungsbeschränkt), oder wird das Unternehmen als Einzelunternehmen oder Personengesellschaft (GbR, OHG, KG, Partnerschaft) betrieben?"
    refs:
      - { law: "GmbHG", label: "§5 I", at: "__5.html" }
      - { law: "GmbHG", label: "§5a I", at: "__5a.html" }
  "einlage":
    details: "Vor der Anmeldung muss auf jeden Geschäftsanteil ein Viertel des Nennbetrags eingezahlt sein, insgesamt mindestens die Hälfte des Mindeststammkapitals; Sacheinlagen sind vollständig zu bewirken. Bei der Unternehmergesellschaft ist das Stammkapital in voller Höhe einzuzahlen, Sacheinlagen sind ausgeschlossen."
    refs:
      - { law: "GmbHG", label: "§7 II", at: "__7.html" }
      - { law: "GmbHG", label: "§7 III", at: "__7.html" }
      - { law: "GmbHG", label: "§5a II", at: "__5a.html" }
  "eintragungQ":
    details: "Erfordert das Unternehmen nach Art oder Umfang einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb, ist sein Inhaber Kaufmann und muss die Firma anmelden; eine Gesellschaft mit einem solchen Handelsgewerbe ist als OHG oder KG anzumelden. Kleingewerbetreibende, kleingewerbliche Gesellschaften und GbR dürfen sich eintragen lassen, müssen es aber nicht. Eine Partnerschaft wird erst mit der Eintragung gegenüber Dritten wirksam."
    refs:
      - { law: "HGB", label: "§1", at: "__1.html" }
      - { law: "HGB", label: "§2", at: "__2.html" }
      - { law: "HGB", label: "§29", at: "__29.html" }
      - { law: "HGB", label: "§106 I", at: "__106.html" }
      - { law: "HGB", label: "§107 I, II", at: "__107.html" }
      - { law: "BGB", label: "§707 I", at: "__707.html" }
      - { law: "PartGG", label: "§7 I", at: "__7.html" }
  "transparenz":
    details: "Juristische Personen des Privatrechts wie die GmbH und eingetragene Personengesellschaften holen zu ihren wirtschaftlich Berechtigten Vor- und Nachname, Geburtsdatum, Wohnort, Art und Umfang des wirtschaftlichen Interesses und alle Staatsangehörigkeiten ein, halten sie aktuell und teilen sie der registerführenden Stelle unverzüglich mit. Wirtschaftlich Berechtigt ist, wer die Vereinigung letztlich besitzt oder kontrolliert, bei Gesellschaften insbesondere mit mehr als 25 Prozent der Anteile oder Stimmrechte; wirtschaftlich Berechtigte und Anteilseigner müssen der Vereinigung die nötigen Angaben machen."
    refs:
      - { law: "GwG", label: "§20 I", at: "#art-z20_abs-z1" }
      - { law: "GwG", label: "§19 I", at: "#art-z19_abs-z1" }
      - { law: "GwG", label: "§3", at: "#art-z3" }
      - { law: "GwG", label: "§20 III", at: "#art-z20" }
  "aufnehmen":
    details: "An den Beginn der Tätigkeit knüpfen die Anzeigepflichten an: Gewerbeanzeige gleichzeitig, Mitteilung an den Unfallversicherungsträger binnen einer Woche, Anzeige beim Finanzamt binnen eines Monats. Ein erlaubnispflichtiges Gewerbe darf erst mit Erlaubnis, ein zulassungspflichtiges Handwerk erst nach Eintragung in die Handwerksrolle betrieben werden."
    refs:
      - { law: "GewO", label: "§14 I S.1", at: "__14.html" }
      - { law: "SGB VII", label: "§192 I", at: "__192.html" }
      - { law: "AO", label: "§138 IV", at: "__138.html" }
      - { law: "GewO", label: "§15 II", at: "__15.html" }
      - { law: "HwO", label: "§1 I", at: "__1.html" }
  "gewerbeQ":
    details: "Ist die Tätigkeit ein Gewerbe? Die Gewerbeordnung gilt unter anderem nicht für Rechtsanwälte, Patentanwälte, Notare, Wirtschaftsprüfer, Steuerberater, das Unterrichtswesen und die Fischerei. Wer eine freiberufliche Tätigkeit aufnimmt, teilt dies nur dem Finanzamt mit."
    refs:
      - { law: "GewO", label: "§6 I", at: "__6.html" }
      - { law: "AO", label: "§138 I S.3", at: "__138.html" }
  "erlaubnisQ":
    details: "Bedarf das Gewerbe einer Erlaubnis, etwa als Bewachungsgewerbe, Immobilienmakler, Darlehensvermittler, Bauträger, Baubetreuer, Wohnimmobilienverwalter, Versicherungsvermittler oder -berater oder als Gaststätte, soweit das Gaststättengesetz des Bundes noch gilt?"
    refs:
      - { law: "GewO", label: "§34a I", at: "__34a.html" }
      - { law: "GewO", label: "§34c I", at: "__34c.html" }
      - { law: "GewO", label: "§34d I", at: "__34d.html" }
      - { law: "GastG", label: "§2 I", at: "__2.html" }
  "handwerkQ":
    details: "Wird ein in Anlage A der Handwerksordnung aufgeführtes Handwerk oder eine dafür wesentliche Tätigkeit handwerksmäßig als stehendes Gewerbe betrieben? Dann ist der selbständige Betrieb nur nach Eintragung in die Handwerksrolle gestattet."
    refs:
      - { law: "HwO", label: "§1 I", at: "__1.html" }
      - { law: "HwO", label: "§1 II", at: "__1.html" }
  "gewerbeanzeige":
    details:
      - text: "Wer den selbständigen Betrieb eines stehenden Gewerbes, einer Zweigniederlassung oder einer unselbständigen Zweigstelle anfängt, muss dies gleichzeitig der zuständigen Behörde anzeigen; das Verfahren kann auch über eine einheitliche Stelle abgewickelt werden."
        refs:
          - { law: "GewO", label: "§14 I S.1", at: "__14.html" }
          - { law: "GewO", label: "§6b I", at: "__6b.html" }
      - text: "Mit dem Vordruck nach Anlage 1, auch elektronisch; die Behörde kann die Identität etwa per Online-Ausweisfunktion prüfen oder eine Ausweiskopie verlangen."
        refs:
          - { law: "GewAnzV", label: "§1", at: "__1.html" }
          - { law: "GewAnzV", label: "§2", at: "__2.html" }
      - text: "Wer einen gewerblichen Betrieb eröffnet, teilt dies auf amtlichem Vordruck auch der Gemeinde mit, die das Finanzamt unverzüglich unterrichtet."
        refs:
          - { law: "AO", label: "§138 I S.1", at: "__138.html" }
      - text: "Eine Gewerbeanzeige binnen einer Woche nach Beginn gilt zugleich als Mitteilung an den Unfallversicherungsträger."
        refs:
          - { law: "SGB VII", label: "§192 I S.2", at: "__192.html" }
      - text: "Bei einem zulassungspflichtigen Handwerk ist mit der Anzeige die Handwerkskarte vorzulegen. Beginn eines zulassungsfreien Handwerks oder handwerksähnlichen Gewerbes zusätzlich unverzüglich der Handwerkskammer anzeigen, die den Betrieb in ein Verzeichnis einträgt."
        refs:
          - { law: "HwO", label: "§16 I", at: "__16.html" }
          - { law: "HwO", label: "§18 I", at: "__18.html" }
          - { law: "HwO", label: "§19", at: "__19.html" }
      - text: "Mit der Anzeige ist zugleich die Auskunftspflicht für die monatliche Gewerbeanzeigenstatistik erfüllt."
        refs:
          - { law: "GewO", label: "§14 XIII", at: "__14.html" }
  "anmeldenFA":
    details:
      - text: "Binnen eines Monats nach Betriebseröffnung oder Aufnahme der freiberuflichen Tätigkeit dem Finanzamt die für die Besteuerung erheblichen Verhältnisse nach amtlichem Datensatz elektronisch übermitteln (Fragebogen zur steuerlichen Erfassung); auf Papier nur auf Antrag zur Vermeidung unbilliger Härten."
        refs:
          - { law: "AO", label: "§138 Ib", at: "__138.html" }
          - { law: "AO", label: "§138 IV", at: "__138.html" }
      - text: "Gesellschaften und andere Steuerpflichtige, die keine natürlichen Personen sind, zeigen Finanzamt und Gemeinde binnen eines Monats insbesondere die Gründung an."
        refs:
          - { law: "AO", label: "§137", at: "__137.html" }
      - text: "Kleinunternehmer: Umsätze sind steuerfrei, wenn der Gesamtumsatz im Vorjahr 25.000 Euro nicht überschritten hat und im laufenden Jahr 100.000 Euro nicht überschreitet; der Verzicht darauf bindet für mindestens fünf Kalenderjahre."
        refs:
          - { law: "UStG", label: "§19 I", at: "__19.html" }
          - { law: "UStG", label: "§19 III", at: "__19.html" }
  "laufend":
    details:
      - text: "Geschäftsbriefe und Bestellscheine nennen Firma, Rechtsformzusatz, Ort der Niederlassung bzw. Sitz, Registergericht und Registernummer, bei der GmbH auch alle Geschäftsführer."
        refs:
          - { law: "HGB", label: "§37a I", at: "__37a.html" }
          - { law: "GmbHG", label: "§35a I", at: "__35a.html" }
      - text: "Website: Impressum mit Name, Anschrift, Kontakt, zuständiger Aufsichtsbehörde, Register und Registernummer, USt-IdNr oder W-IdNr; Hinweis, ob das Unternehmen an Verbraucherschlichtung teilnimmt (nicht bei höchstens zehn Beschäftigten); Dienstleister stellen bestimmte Informationen vor Vertragsschluss bereit."
        refs:
          - { law: "DDG", label: "§5 I", at: "#art-z5_abs-z1" }
          - { law: "VSBG", label: "§36 I", at: "__36.html" }
          - { law: "VSBG", label: "§36 III", at: "__36.html" }
          - { law: "DL-InfoV", label: "§2 I", at: "__2.html" }
      - text: "Kaufleute führen Bücher und stellen zu Beginn eine Eröffnungsbilanz auf; Einzelkaufleute mit nicht mehr als 800.000 Euro Umsatz und 80.000 Euro Jahresüberschuss sind befreit, bei Neugründung schon nach dem ersten Abschlussstichtag. Die Buchführungspflicht gilt auch steuerlich, gewerbliche Unternehmer über diesen Grenzen werden vom Finanzamt dazu verpflichtet; wer nicht bucht, kann den Gewinn als Überschuss der Betriebseinnahmen über die Betriebsausgaben ermitteln. Die UG bildet eine gesetzliche Rücklage aus einem Viertel des Jahresüberschusses."
        refs:
          - { law: "HGB", label: "§238 I", at: "__238.html" }
          - { law: "HGB", label: "§242 I", at: "__242.html" }
          - { law: "HGB", label: "§241a", at: "__241a.html" }
          - { law: "AO", label: "§140", at: "__140.html" }
          - { law: "AO", label: "§141 I, II", at: "__141.html" }
          - { law: "EStG", label: "§4 III", at: "__4.html" }
          - { law: "GmbHG", label: "§5a III", at: "__5a.html" }
      - text: "Umsatzsteuer-Voranmeldung elektronisch bis zum 10. Tag nach Ablauf des Voranmeldungszeitraums; im Gründungsjahr und im Folgejahr monatlich, für die Besteuerungszeiträume 2021 bis 2026 stattdessen nach der voraussichtlichen Steuer des laufenden Jahres."
        refs:
          - { law: "UStG", label: "§18 I", at: "__18.html" }
          - { law: "UStG", label: "§18 II", at: "__18.html" }
      - text: "Rechnungen an andere inländische Unternehmer sind als strukturierte elektronische Rechnung auszustellen, binnen sechs Monaten nach der Leistung."
        refs:
          - { law: "UStG", label: "§14 I", at: "__14.html" }
          - { law: "UStG", label: "§14 II", at: "__14.html" }
      - text: "Elektronische Kassensysteme brauchen eine zertifizierte technische Sicherheitseinrichtung und sind dem Finanzamt binnen eines Monats nach Anschaffung elektronisch mitzuteilen."
        refs:
          - { law: "AO", label: "§146a I", at: "__146a.html" }
          - { law: "AO", label: "§146a IV", at: "__146a.html" }
      - text: "Einkommensteuer-Vorauszahlungen am 10. März, Juni, September und Dezember; Gewerbesteuer auf den Gewerbeertrag, bei natürlichen Personen und Personengesellschaften nach einem Freibetrag von 24.500 Euro, mit elektronischer Erklärung; Kapitalgesellschaften sind körperschaftsteuerpflichtig."
        refs:
          - { law: "EStG", label: "§37 I", at: "__37.html" }
          - { law: "GewStG", label: "§2 I", at: "__2.html" }
          - { law: "GewStG", label: "§11 I", at: "__11.html" }
          - { law: "GewStG", label: "§14a", at: "__14a.html" }
          - { law: "KStG", label: "§1 I", at: "__1.html" }
      - text: "Wer Verpackungen, Elektro- und Elektronikgeräte oder Batterien erstmals in Verkehr bringt, lässt sich vorher registrieren: bei der Zentralen Stelle Verpackungsregister bzw. bei der zuständigen Behörde mit Geräteart oder Batteriekategorie und Marke."
        refs:
          - { law: "VerpackDG", label: "§6 I", at: "__6.html" }
          - { law: "ElektroG", label: "§6 I", at: "__6.html" }
          - { law: "BattDG", label: "§5 I", at: "__5.html" }
      - text: "Ab in der Regel 20 Personen, die ständig personenbezogene Daten automatisiert verarbeiten, ist eine Datenschutzbeauftragte oder ein Datenschutzbeauftragter zu benennen."
        refs:
          - { law: "BDSG", label: "§38 I", at: "__38.html" }
  "trEintrag":
    details: "Die registerführende Stelle macht die Angaben zu den wirtschaftlich Berechtigten im Transparenzregister zugänglich."
    refs:
      - { law: "GwG", label: "§19 I", at: "#art-z19_abs-z1" }
  "handwerksrolle":
    details:
      - text: "Eingetragen wird ein Betrieb, dessen Betriebsleiter im zu betreibenden oder einem verwandten Handwerk die Meisterprüfung oder eine gleichwertige Prüfung bestanden hat, eine Ausnahmebewilligung oder eine Ausübungsberechtigung besitzt."
        refs:
          - { law: "HwO", label: "§7 I, Ia", at: "__7.html" }
          - { law: "HwO", label: "§7 II, III, VII", at: "__7.html" }
      - text: "Eintragung auf Antrag oder von Amts wegen, binnen drei Monaten nach vollständigem Antrag, sonst gilt sie als erfolgt; die Kammer stellt darüber die Handwerkskarte aus."
        refs:
          - { law: "HwO", label: "§10 I", at: "__10.html" }
          - { law: "HwO", label: "§10 II", at: "__10.html" }
      - text: "Beginn des Betriebs und Bestellung des Betriebsleiters unverzüglich der Handwerkskammer anzeigen. Wer ein zulassungspflichtiges Handwerk ohne Eintragung betreibt, dem kann die Behörde nach Anhörung von Handwerkskammer und IHK die Fortsetzung untersagen."
        refs:
          - { law: "HwO", label: "§16 II", at: "__16.html" }
          - { law: "HwO", label: "§16 III", at: "__16.html" }
  "erlaubnisEnt":
    details: "Die zuständige Behörde, bei Versicherungsvermittlern die IHK, entscheidet über die Erlaubnis. Versicherungs-, Finanzanlagen- und Immobiliardarlehensvermittler sind zusätzlich in das Vermittlerregister der IHK einzutragen. Welche Behörde zuständig ist, bestimmt das Landesrecht."
    refs:
      - { law: "GewO", label: "§34d I", at: "__34d.html" }
      - { law: "GewO", label: "§11a I", at: "__11a.html" }
      - { law: "GewO", label: "§155 II", at: "__155.html" }
  "keinBetrieb":
    details: "Wird ein Gewerbe, das eine Erlaubnis braucht, ohne sie betrieben, kann die Behörde die Fortsetzung des Betriebs verhindern."
    refs:
      - { law: "GewO", label: "§15 II", at: "__15.html" }
  "empfang":
    details: "Die Behörde bescheinigt den Empfang der Anzeige innerhalb von drei Tagen."
    refs:
      - { law: "GewO", label: "§15 I", at: "__15.html" }
  "weiterleiten":
    details:
      - text: "Unverzüglich nach der Empfangsbescheinigung übermittelt die Behörde elektronisch die jeweils erforderlichen Felder der Anzeige an IHK, Handwerkskammer, Immissions- und Arbeitsschutzbehörden, Eichbehörde, Bundesagentur für Arbeit, die DGUV zur Weiterleitung an die Berufsgenossenschaft, Zoll, Lebensmittel- und Veterinärbehörden, die Minijob-Zentrale, die Ausländerbehörde, das Finanzamt und die Erlaubnisbehörden, soweit diese nicht verzichtet haben; an die statistischen Ämter spätestens am ersten Arbeitstag des Folgemonats."
        refs:
          - { law: "GewO", label: "§14 VIII", at: "__14.html" }
          - { law: "GewAnzV", label: "§3 I", at: "__3.html" }
          - { law: "GewAnzV", label: "§3 IV, V", at: "__3.html" }
      - text: "Zur IHK gehört, wer zur Gewerbesteuer veranlagt wird und im Bezirk eine Betriebsstätte unterhält. Nicht im Handelsregister eingetragene Gründer sind bei einem Gewerbeertrag bis 25.000 Euro im Gründungsjahr und im Folgejahr beitragsfrei und im dritten und vierten Jahr von der Umlage befreit."
        refs:
          - { law: "IHKG", label: "§2 I", at: "__2.html" }
          - { law: "IHKG", label: "§3 III", at: "__3.html" }
  "uv":
    details: "Binnen einer Woche nach Beginn sind dem Unfallversicherungsträger Art und Gegenstand des Unternehmens, Zahl der Versicherten und Eröffnungstag mitzuteilen; die rechtzeitige Gewerbeanzeige genügt. Über die DGUV erhält jeder Unternehmer bei erstmaliger Aufnahme einer unternehmerischen Tätigkeit unverzüglich eine Unternehmernummer."
    refs:
      - { law: "SGB VII", label: "§192 I", at: "__192.html" }
      - { law: "SGB VII", label: "§136a I", at: "__136a.html" }
  "erfassen":
    details: "Das Finanzamt erhält die Daten aus der Gewerbeanzeige, die Unterrichtung durch die Gemeinde, die Angaben aus dem Fragebogen und bei Kapitalgesellschaften die Abschrift des Notars. Für die Wirtschafts-Identifikationsnummer fordert es beim Bundeszentralamt für Steuern an."
    refs:
      - { law: "GewO", label: "§14 VIII Nr.13", at: "__14.html" }
      - { law: "AO", label: "§138 I", at: "__138.html" }
      - { law: "AO", label: "§139c I", at: "__139c.html" }
  "widnr":
    details: "Die mit „DE“ beginnende Wirtschafts-Identifikationsnummer wird nur einmal vergeben und um ein fünfstelliges Unterscheidungsmerkmal je Tätigkeit, Betrieb oder Betriebsstätte ergänzt. Das Bundeszentralamt speichert dazu u.a. Firma, Rechtsform, Wirtschaftszweig, Anschrift, Registereintrag und Eröffnungsdatum. Sie dient zugleich als bundeseinheitliche Wirtschaftsnummer und wird dem Unternehmen mitgeteilt."
    refs:
      - { law: "AO", label: "§139c I", at: "__139c.html" }
      - { law: "AO", label: "§139c Va", at: "__139c.html" }
      - { law: "AO", label: "§139c III-V", at: "__139c.html" }
      - { law: "UBRegG", label: "§2 I", at: "__2.html" }
      - { law: "UBRegV", label: "§8", at: "__8.html" }
  "ustid":
    details: "Auf schriftlichen Antrag mit Name, Anschrift und umsatzsteuerlicher Steuernummer erteilt das Bundeszentralamt für Steuern eine Umsatzsteuer-Identifikationsnummer."
    refs:
      - { law: "UStG", label: "§27a I", at: "__27a.html" }
  "basis":
    details:
      - text: "Das Statistische Bundesamt führt ein Register über Unternehmensbasisdaten, damit Unternehmen Daten, die bei Behörden schon vorliegen, nicht mehrfach beibringen müssen."
        refs:
          - { law: "UBRegG", label: "§1 I, II", at: "__1.html" }
      - text: "Bei Neugründung übermitteln die Landesjustizverwaltungen (Registereintragungen), die DGUV (Unternehmernummer) und das Bundeszentralamt für Steuern (W-IdNr) Stammdaten und Identifikationsnummern; gespeichert werden auch die Betriebsnummern der Bundesagentur."
        refs:
          - { law: "UBRegG", label: "§4 I, II", at: "__4.html" }
          - { law: "UBRegG", label: "§3 II, III", at: "__3.html" }
      - text: "Das Register gibt die Daten an Registergerichte, Bundeszentralamt, DGUV, Bundesagentur für Arbeit und Statistik weiter, für das Organisationskonto nach dem Onlinezugangsgesetz nur mit Einwilligung des Unternehmens."
        refs:
          - { law: "UBRegG", label: "§5 I, II", at: "__5.html" }
          - { law: "UBRegG", label: "§5 IV", at: "__5.html" }
---

```mermaid
swimlane-beta TD
    subgraph NO["Notar"]
        beurkunden["Gesellschaftsvertrag<br/>beurkunden"]
        anmelden["Anmeldung beglaubigen<br/>und einreichen"]
    end
    subgraph RG["Registergericht"]
        eingang["Anmeldung geht ein"]
        pruefen{"Eintragungsfähig?"}
        eintragen["Eintragen und<br/>bekannt machen"]
        abgelehnt(["Eintragung abgelehnt"])
    end
    subgraph GR["Gründende"]
        start(["Gründung geplant"])
        rechtsformQ{"Rechtsform?"}
        einlage["Einlagen leisten"]
        eintragungQ{"Eintragung<br/>vorgesehen?"}
        transparenz["Wirtschaftlich Berechtigte<br/>mitteilen"]
        aufnehmen["Tätigkeit aufnehmen"]
        gewerbeQ{"Gewerbe?"}
        erlaubnisQ{"Erlaubnispflichtig?"}
        handwerkQ{"Zulassungspflichtiges<br/>Handwerk?"}
        gewerbeanzeige["Gewerbe anzeigen"]
        anmeldenFA["Beim Finanzamt<br/>steuerlich anmelden"]
        laufend(["Laufende Pflichten"])
    end
    subgraph TR["Transparenzregister"]
        trEintrag(["Eingetragen"])
    end
    subgraph HWK["Handwerkskammer"]
        handwerksrolle["In die Handwerksrolle<br/>eintragen"]
    end
    subgraph GA["Gewerbebehörde"]
        erlaubnisEnt{"Erlaubnis erteilt?"}
        keinBetrieb(["Betrieb unzulässig"])
        empfang["Empfang bescheinigen"]
        weiterleiten["Daten weiterleiten"]
    end
    subgraph UV["Unfallversicherungsträger"]
        uv(["Unternehmen erfasst"])
    end
    subgraph FA["Finanzamt"]
        erfassen["Steuerlich erfassen"]
    end
    subgraph BZSt["Bundeszentralamt für Steuern"]
        widnr["Wirtschafts-IdNr<br/>vergeben"]
        ustid(["USt-IdNr erteilt"])
    end
    subgraph StBA["Statistisches Bundesamt"]
        basis(["Basisregister<br/>aktualisiert"])
    end

    start --> rechtsformQ
    rechtsformQ -->|GmbH oder UG| beurkunden
    rechtsformQ -->|Andere| eintragungQ
    beurkunden --> einlage
    einlage --> anmelden
    eintragungQ -->|Ja| anmelden
    eintragungQ -->|Nein| aufnehmen
    anmelden --> eingang
    eingang --> pruefen
    pruefen -->|Ja| eintragen
    pruefen -->|Nein| abgelehnt
    eintragen --> transparenz
    transparenz --> trEintrag
    eintragen --> aufnehmen
    aufnehmen --> gewerbeQ
    gewerbeQ -->|Ja| erlaubnisQ
    gewerbeQ -->|Nein: freier Beruf| anmeldenFA
    erlaubnisQ -->|Ja| erlaubnisEnt
    erlaubnisQ -->|Nein| handwerkQ
    erlaubnisEnt -->|Ja| handwerkQ
    erlaubnisEnt -->|Nein| keinBetrieb
    handwerkQ -->|Ja| handwerksrolle
    handwerkQ -->|Nein| gewerbeanzeige
    handwerksrolle -->|Handwerkskarte| gewerbeanzeige
    gewerbeanzeige --> empfang
    gewerbeanzeige --> anmeldenFA
    empfang --> weiterleiten
    weiterleiten --> erfassen
    weiterleiten -->|über DGUV| uv
    anmeldenFA --> erfassen
    beurkunden -.->|Abschrift| erfassen
    erfassen -->|Anforderung| widnr
    widnr -->|Mitteilung| laufend
    widnr -->|Daten| basis
    laufend -.->|auf Antrag| ustid

    style laufend fill:#d4edda,stroke:#2d8a4a
    style trEintrag fill:#d4edda,stroke:#2d8a4a
    style uv fill:#d4edda,stroke:#2d8a4a
    style basis fill:#d4edda,stroke:#2d8a4a
    style ustid fill:#d4edda,stroke:#2d8a4a
    style abgelehnt fill:#f8d7da,stroke:#c0392b
    style keinBetrieb fill:#f8d7da,stroke:#c0392b
```
