var e=`---
summary: "Der Weg von der Gewerbeanzeige über die Empfangsbescheinigung und Datenübermittlung bis zur Gewerbeuntersagung wegen Unzuverlässigkeit nach der GewO, einschließlich Anhörung der Kammern und Wiedergestattung."
nodes: {
  "anzeige": {
    "details": "Zeigt den Beginn eines stehenden Gewerbes gleichzeitig der zuständigen Behörde an; ebenso Verlegung, Wechsel des Gegenstands, Namensänderung und Aufgabe.",
    "refs": [
      { "label": "§14 I S.1", "href": "https://www.gesetze-im-internet.de/gewo/__14.html" },
      { "label": "§14 I S.2", "href": "https://www.gesetze-im-internet.de/gewo/__14.html" }
    ]
  },
  "wieder": {
    "details": "Kann die Fortführung durch einen Stellvertreter beantragen. Wiedergestattung auf Antrag, wenn keine Unzuverlässigkeit mehr vorliegt; vor Ablauf eines Jahres nur aus besonderen Gründen.",
    "refs": [
      { "label": "§35 II", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" },
      { "label": "§35 VI", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }
    ]
  },
  "empfang": {
    "details": "Bescheinigt den Empfang der Anzeige innerhalb von 3 Tagen und nutzt die Daten zur Überwachung der Gewerbeausübung.",
    "refs": [
      { "label": "§15 I", "href": "https://www.gesetze-im-internet.de/gewo/__15.html" },
      { "label": "§14 V S.1", "href": "https://www.gesetze-im-internet.de/gewo/__14.html" }
    ]
  },
  "sonder": {
    "details": "Wenn Tatsachen auf Unzuverlässigkeit deuten: Ist eine Untersagung oder der Widerruf einer Zulassung nach einer besonderen Vorschrift möglich?",
    "refs": [{ "label": "§35 VIII", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }]
  },
  "unzuv": {
    "details": "Belegen Tatsachen die Unzuverlässigkeit und ist die Untersagung zum Schutz der Allgemeinheit oder der Beschäftigten erforderlich?",
    "refs": [{ "label": "§35 I S.1", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }]
  },
  "sonderEnd": {
    "details": "Das Verfahren richtet sich nach der Sondervorschrift; § 35 gilt aber für Vertretungs- und Leitungspersonen.",
    "refs": [{ "label": "§35 VIII", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }]
  },
  "untersagung": {
    "details": "Untersagt das Gewerbe ganz oder teilweise, gegebenenfalls erstreckt auf andere Gewerbe und Tätigkeiten. Die Behörde ist an die Feststellungen eines Strafurteils gebunden.",
    "refs": [
      { "label": "§35 I", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" },
      { "label": "§35 III", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }
    ]
  },
  "daten": {
    "details": "Regelmäßige Übermittlung, u. a. an IHK, Handwerkskammer und Finanzamt.",
    "refs": [{ "label": "§14 VIII", "href": "https://www.gesetze-im-internet.de/gewo/__14.html" }]
  },
  "anhoer": {
    "details": "Aufsichtsbehörden, IHK oder Handwerkskammer werden angehört. Bei Gefahr im Verzug entfällt die Anhörung; die Stellen werden dann unterrichtet.",
    "refs": [{ "label": "§35 IV", "href": "https://www.gesetze-im-internet.de/gewo/__35.html" }]
  }
}
---
swimlane-beta TD
    subgraph GT["Gewerbetreibender"]
        anzeige(["Gewerbeanzeige"])
        wieder(["Stellvertretung oder<br/>Wiedergestattung"])
    end

    subgraph GB["Zuständige Behörde"]
        empfang["Empfangsbescheinigung"]
        sonder{"Sondervorschrift<br/>anwendbar?"}
        unzuv{"Unzuverlässig und Untersagung<br/>erforderlich?"}
        keine(["Keine Untersagung"])
        sonderEnd(["Verfahren nach<br/>Sondervorschrift"])
        untersagung(["Gewerbeuntersagung"])
    end

    subgraph ST["Kammern und weitere Stellen"]
        daten(["Erhalten Daten aus<br/>der Gewerbeanzeige"])
        anhoer["Anhörung"]
    end

    anzeige --> empfang
    empfang -.-> daten
    empfang -->|"Verdacht: unzuverlässig"| sonder
    sonder -->|Ja| sonderEnd
    sonder -->|Nein| unzuv
    unzuv -->|Nein| keine
    unzuv -->|Ja| anhoer
    anhoer --> untersagung
    untersagung -.-> wieder

    style keine fill:#d4edda,stroke:#2d8a4a
    style sonderEnd fill:#fff3cd,stroke:#c9a227
    style untersagung fill:#f8d7da,stroke:#c0392b
    style wieder fill:#fff3cd,stroke:#c9a227
`;export{e as default};