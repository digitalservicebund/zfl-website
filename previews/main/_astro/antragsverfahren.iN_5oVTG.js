var e=`---
summary: "Das Antrags- und Bewilligungsverfahren für Ausbildungsförderung nach dem BAföG: Antrag beim Amt für Ausbildungsförderung, Einkommensangaben von Eltern und Ehegatten, Anrechnung des Einkommens, Bescheid für den Bewilligungszeitraum, Leistungsnachweis ab dem 5. Fachsemester und Weiterzahlung bei rechtzeitigem Folgeantrag."
nodes: {
  "leistung": {
    "details": "Nach Beginn des 4. Fachsemesters bescheinigt die Ausbildungsstätte die üblichen Leistungen (oder Zwischenprüfung, ECTS-Nachweis). An Hochschulen, Akademien und Höheren Fachschulen gibt es ab dem 5. Fachsemester Förderung erst ab Vorlage dieses Nachweises.",
    "refs": [
      { "label": "§48 I", "href": "https://www.gesetze-im-internet.de/baf_g/__48.html" },
      { "label": "§47 I", "href": "https://www.gesetze-im-internet.de/baf_g/__47.html" }
    ]
  },
  "antrag": {
    "details": "Schriftlich oder elektronisch beim örtlich zuständigen Amt, mit Angaben auf den Formblättern. Ist das Einkommen im Bewilligungszeitraum wesentlich niedriger, ggf. besonderer Antrag.",
    "refs": [
      { "label": "§46 I, II", "href": "https://www.gesetze-im-internet.de/baf_g/__46.html" },
      { "label": "§24 III", "href": "https://www.gesetze-im-internet.de/baf_g/__24.html" }
    ]
  },
  "abschlag": {
    "details": "Beim Erstantrag: Ist binnen 6 Wochen keine Feststellung oder binnen 10 Wochen keine Zahlung möglich, werden für 4 Monate bis zu 4/5 des voraussichtlichen Bedarfs unter Vorbehalt der Rückforderung gezahlt.",
    "refs": [
      { "label": "§51 II", "href": "https://www.gesetze-im-internet.de/baf_g/__51.html" }
    ]
  },
  "zahlung": {
    "details": "Der Förderungsbetrag wird unbar und monatlich im Voraus gezahlt; Beträge unter 10 Euro entfallen.",
    "refs": [
      { "label": "§51 I", "href": "https://www.gesetze-im-internet.de/baf_g/__51.html" },
      { "label": "§51 IV", "href": "https://www.gesetze-im-internet.de/baf_g/__51.html" }
    ]
  },
  "folge": {
    "details": "Folgeantrag im Wesentlichen vollständig mit Nachweisen spätestens 2 Monate vor Ablauf des Bewilligungszeitraums gestellt?",
    "refs": [
      { "label": "§50 IV", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" }
    ]
  },
  "weiter": {
    "details": "Ergeht bis zum Ablauf kein neuer Bescheid, wird nach dem früheren Bescheid unter Vorbehalt der Rückforderung weitergezahlt.",
    "refs": [
      { "label": "§50 IV S.1", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" }
    ]
  },
  "keinWeiter": {
    "details": "Bis ein neuer Bescheid ergeht, wird nicht nach dem früheren Bescheid weitergezahlt.",
    "refs": [
      { "label": "§50 IV S.2", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" }
    ]
  },
  "eingang": {
    "details": "Das Amt fordert Bescheinigungen der Ausbildungsstätte und Einkommensangaben an, ggf. mit angemessener Frist.",
    "refs": [
      { "label": "§47 I", "href": "https://www.gesetze-im-internet.de/baf_g/__47.html" },
      { "label": "§47 VI", "href": "https://www.gesetze-im-internet.de/baf_g/__47.html" }
    ]
  },
  "anrechnung": {
    "details": "Das Amt ermittelt den Bedarf und rechnet Einkommen und Vermögen des Auszubildenden, dann Einkommen von Ehegatten oder Lebenspartner und Eltern an. Maßgeblich ist das Einkommen im vorletzten Kalenderjahr vor dem Bewilligungszeitraum. Liegt der Steuerbescheid noch nicht vor, wird nach glaubhaft gemachtem Einkommen unter Vorbehalt der Rückforderung entschieden.",
    "refs": [
      { "label": "§11 II", "href": "https://www.gesetze-im-internet.de/baf_g/__11.html" },
      { "label": "§24 I", "href": "https://www.gesetze-im-internet.de/baf_g/__24.html" },
      { "label": "§24 II", "href": "https://www.gesetze-im-internet.de/baf_g/__24.html" }
    ]
  },
  "bescheid": {
    "details": "Schriftlich oder elektronisch, mit Bedarf, Einkommen, Freibeträgen und angerechneten Beträgen; in der Regel für ein Jahr (Bewilligungszeitraum).",
    "refs": [
      { "label": "§50 I", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" },
      { "label": "§50 II", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" },
      { "label": "§50 III", "href": "https://www.gesetze-im-internet.de/baf_g/__50.html" }
    ]
  },
  "angaben": {
    "details": "Eltern, Ehegatte oder Lebenspartner machen Angaben zu ihrem Einkommen (Mitwirkung nach § 60 SGB I). Der Arbeitgeber bescheinigt auf Verlangen den Arbeitslohn.",
    "refs": [
      { "label": "§47 IV", "href": "https://www.gesetze-im-internet.de/baf_g/__47.html" },
      { "label": "§47 V Nr. 1", "href": "https://www.gesetze-im-internet.de/baf_g/__47.html" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AST["Ausbildungsstätte"]
        leistung["Leistungsnachweis"]
    end

    subgraph AZ["Auszubildende"]
        antrag(["Antrag stellen"])
        abschlag(["Abschlagszahlung"])
        zahlung["Monatliche Zahlung"]
        folge{"Folgeantrag rechtzeitig?"}
        weiter(["Weiterzahlung"])
        keinWeiter(["Keine Weiterzahlung"])
    end

    subgraph AMT["Amt für Ausbildungsförderung"]
        eingang["Antragseingang"]
        anrechnung["Bedarf und Anrechnung"]
        bescheid["Bescheid"]
    end

    subgraph EL["Eltern, Ehegatte oder Lebenspartner"]
        angaben["Einkommensangaben"]
    end

    antrag --> eingang
    eingang --> angaben
    eingang -.->|"Entscheidung<br/>verzögert sich"| abschlag
    angaben --> anrechnung
    anrechnung --> bescheid
    bescheid -->|Bewilligung| zahlung
    zahlung --> leistung
    leistung --> folge
    folge -->|Ja| weiter
    folge -->|Nein| keinWeiter
    weiter ~~~ keinWeiter

    style weiter fill:#d4edda,stroke:#2d8a4a
    style keinWeiter fill:#f8d7da,stroke:#c0392b
    style abschlag fill:#fff3cd,stroke:#c9a227
`;export{e as default};