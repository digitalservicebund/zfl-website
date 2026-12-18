var e=`---
summary: "Das Antragsverfahren für Elterngeld nach dem BEEG mit antragstellendem Elternteil, anderer berechtigter Person, zuständiger Behörde, Arbeitgeber und Standesamt: schriftlicher Antrag, Einkommens- und Arbeitszeitnachweis, vorläufige Entscheidung oder Zahlung unter Widerrufsvorbehalt und Auszahlung."
nodes: {
  "start": {
    "details": "Beantragt Elterngeld schriftlich und gibt an, für welche Lebensmonate Basiselterngeld, Elterngeld Plus oder Partnerschaftsbonus beantragt wird.",
    "refs": [{ "label": "§7 I S.1, 3", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "allein": {
    "details": "Liegt ein Fall des § 4c vor oder stellt eine allein sorgeberechtigte Person den Antrag?",
    "refs": [{ "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "nachweis": {
    "details": "Bei Angaben zu voraussichtlichem Einkommen: Weist nach Ablauf des Bezugszeitraums das tatsächliche Einkommen aus Erwerbstätigkeit nach.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "unterschrift": {
    "details": "Unterschreibt den Antrag zur Bestätigung der Kenntnisnahme.",
    "refs": [{ "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "eigener": {
    "details": "Stellt die andere berechtigte Person gleichzeitig einen eigenen Antrag oder zeigt sie an, wie viele Monatsbeträge sie beansprucht (bei Überschreitung der Höchstgrenzen nach § 4 III i. V. m. § 4b)?",
    "refs": [{ "label": "§7 III S.2", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "rest": {
    "details": "Sämtliche Monatsbeträge gehen an die antragstellende Person; bei späterem Antrag nur die vom Gesamtanspruch verbleibenden Monatsbeträge.",
    "refs": [{ "label": "§7 III S.3", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "eingang": {
    "details": "Zuständig ist die Behörde des Bezirks, in dem das Kind bei erster Antragstellung seinen inländischen Wohnsitz hat (sonst nach § 12 I S.3). Rückwirkend wird nur für die letzten 3 Lebensmonate vor dem Eingangsmonat gezahlt.",
    "refs": [
      { "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" },
      { "label": "§7 I S.2", "href": "{{ELI}}#art-z7_abs-z1" }
    ]
  },
  "abruf": {
    "details": "Ruft zur Prüfung des Anspruchs nach § 1 die Geburtsdaten automatisiert beim Standesamt ab, wenn die antragstellende Person eingewilligt hat.",
    "refs": [{ "label": "§25", "href": "{{ELI}}#art-z25" }]
  },
  "verlangen": {
    "details": "Verlangt, soweit zum Nachweis erforderlich, eine Bescheinigung vom (ehemaligen) Arbeitgeber. Für das Einkommen ist auch eine elektronische Abfrage nach § 108a SGB IV möglich, wenn die beschäftigte Person eingewilligt hat.",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 II S.1-2", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  },
  "vorlaeufig": {
    "details": "Fehlt der Steuerbescheid und ist eine Überschreitung nach § 1 VIII noch offen, ist das Einkommen vor der Geburt nicht ermittelbar oder ist voraussichtlich Einkommen im Bezugszeitraum zu erwarten? Dann wird über die Höhe vorläufig auf Grundlage der glaubhaft gemachten Angaben entschieden.",
    "refs": [{ "label": "§8 III", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "widerruf": {
    "details": "Ist voraussichtlich kein Einkommen im Bezugszeitraum zu erwarten, oder fehlt der Steuerbescheid und werden die Beträge nach § 1 VIII voraussichtlich nicht überschritten? Dann wird unter dem Vorbehalt des Widerrufs gezahlt.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "zahlung": {
    "details": "Im Laufe des Lebensmonats, für den das Elterngeld bestimmt ist.",
    "refs": [{ "label": "§6", "href": "{{ELI}}#art-z6" }]
  },
  "bescheinigung": {
    "details": "Bescheinigt auf Verlangen Arbeitsentgelt, Abzugsmerkmale (§§ 2e, 2f) und Arbeitszeit; bei Heimarbeit Auftraggeber oder Zwischenmeister. Mit systemgeprüftem Entgeltabrechnungsprogramm elektronische Übermittlung.",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 II S.3", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  },
  "geburt": {
    "details": "Daten über die Beurkundung der Geburt: Tag und Ort der Geburt, Namen des Kindes und der Eltern.",
    "refs": [{ "label": "§25", "href": "{{ELI}}#art-z25" }]
  }
}
---
swimlane-beta TD
    subgraph AP["Andere berechtigte Person"]
        unterschrift["Unterschrift"]
        eigener{"Eigener Antrag oder<br/>Anzeige?"}
        rest["Monatsbeträge an die<br/>antragstellende Person"]
    end

    subgraph EL["Antragstellender Elternteil"]
        start(["Schriftlicher Antrag"])
        allein{"Antrag allein möglich?"}
        nachweis(["Nachweis des Einkommens"])
    end

    subgraph BH["Zuständige Behörde"]
        eingang["Antrag geht ein"]
        abruf["Abruf der Geburtsdaten"]
        verlangen["Bescheinigung verlangen"]
        vorlaeufig{"Vorläufige Entscheidung?"}
        widerruf{"Zahlung unter Vorbehalt?"}
        zahlung["Zahlung"]
    end

    subgraph AGB["Arbeitgeber"]
        bescheinigung["Bescheinigung"]
    end

    subgraph SA["Standesamt"]
        geburt(["Geburtsdaten"])
    end

    start --> allein
    allein -->|Ja| eingang
    allein -->|Nein| unterschrift
    unterschrift --> eigener
    eigener -->|Ja| eingang
    eigener -->|Nein| rest
    rest --> eingang
    eingang --> abruf
    abruf -.-> geburt
    abruf --> verlangen
    verlangen --> bescheinigung
    bescheinigung --> vorlaeufig
    vorlaeufig -->|"Ja: vorläufig"| zahlung
    vorlaeufig -->|Nein| widerruf
    widerruf -->|"Ja: unter Vorbehalt"| zahlung
    widerruf -->|Nein| zahlung
    zahlung -->|"bei Einkommensangaben"| nachweis

    style zahlung fill:#d4edda,stroke:#2d8a4a
    style rest fill:#fff3cd,stroke:#c9a227
    style nachweis fill:#fff3cd,stroke:#c9a227
`;export{e as default};