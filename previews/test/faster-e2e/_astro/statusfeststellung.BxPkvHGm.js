var e=`---
summary: "Das Statusfeststellungsverfahren nach §7a SGB IV: Antrag bei der Deutschen Rentenversicherung Bund, Anforderung von Unterlagen, Anhörung und Entscheidung, ob eine Beschäftigung oder eine selbständige Tätigkeit vorliegt, einschließlich des späteren Beginns der Versicherungspflicht bei frühem Antrag."
nodes: {
  "pflicht": {
    "details": "Die Meldung des Arbeitgebers (§ 28a) ergibt, dass der Beschäftigte Ehegatte, Lebenspartner, Abkömmling oder geschäftsführender GmbH-Gesellschafter ist. Die Einzugsstelle muss dann den Antrag stellen.",
    "refs": [{ "label": "§7a I S.2", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "antrag": {
    "details": "Schriftlicher oder elektronischer Antrag auf Entscheidung, ob eine Beschäftigung oder eine selbständige Tätigkeit vorliegt; auf Antrag schon vor Aufnahme der Tätigkeit.",
    "refs": [
      { "label": "§7a I S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" },
      { "label": "§7a IVa", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }
    ]
  },
  "unterlagen": {
    "details": "Machen die Angaben und legen die Unterlagen innerhalb der Frist vor.",
    "refs": [{ "label": "§7a III S.2", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "aeussern": {
    "details": "Können sich zur beabsichtigten Entscheidung äußern.",
    "refs": [{ "label": "§7a IV S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "sperre": {
    "details": "Hatte die Einzugsstelle oder ein anderer Träger bei Antragstellung schon ein Verfahren zur Feststellung der Versicherungspflicht eingeleitet?",
    "refs": [{ "label": "§7a I S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "ausgeschlossen": {
    "details": "Keine Statusfeststellung durch die DRV Bund.",
    "refs": [{ "label": "§7a I S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "anfordern": {
    "details": "Teilt mit, welche Angaben und Unterlagen sie benötigt, und setzt eine angemessene Frist.",
    "refs": [{ "label": "§7a III", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "anhoerung": {
    "details": "Teilt die beabsichtigte Entscheidung und die tragenden Tatsachen mit. Entfällt, wenn die Entscheidung einem übereinstimmenden Antrag der Beteiligten entspricht.",
    "refs": [
      { "label": "§7a IV S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" },
      { "label": "§7a IV S.2", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }
    ]
  },
  "gesamt": {
    "details": "Liegt nach Gesamtwürdigung aller Umstände eine Beschäftigung vor? Wenn ja, wird der Beitrag erst fällig, wenn die Entscheidung unanfechtbar ist.",
    "refs": [
      { "label": "§7a II S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" },
      { "label": "§7a V S.3", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }
    ]
  },
  "selbstaendig": {
    "details": "Selbständige Tätigkeit festgestellt; andere Versicherungsträger sind gebunden.",
    "refs": [{ "label": "§7a II S.4", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "monat": {
    "details": "Wurde der Antrag binnen 1 Monat nach Aufnahme der Tätigkeit gestellt, liegt die Zustimmung vor und besteht eine Absicherung gegen Krankheit und Alter?",
    "refs": [{ "label": "§7a V S.1", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "ab_bekanntgabe": {
    "details": "Die Beschäftigung beginnt mit Bekanntgabe der Entscheidung; die DRV Bund stellt den Zeitpunkt fest.",
    "refs": [{ "label": "§7a V S.1, S.2", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  },
  "ab_aufnahme": {
    "details": "Beschäftigung festgestellt, ohne späteren Eintrittszeitpunkt nach § 7a V. Bei Tätigkeit für einen Dritten wird auch festgestellt, ob sie zu diesem besteht.",
    "refs": [{ "label": "§7a II S.2", "href": "https://www.gesetze-im-internet.de/sgb_4/__7a.html" }]
  }
}
---
swimlane-beta TD
    subgraph EZ["Einzugsstelle"]
        pflicht(["Meldung des Arbeitgebers"])
    end

    subgraph BT["Beteiligte (Auftraggeber und Auftragnehmer)"]
        antrag(["Antrag auf<br/>Statusfeststellung"])
        unterlagen["Angaben und Unterlagen"]
        aeussern["Äußerung"]
    end

    subgraph DRV["Deutsche Rentenversicherung Bund"]
        sperre{"Anderes Verfahren<br/>eingeleitet?"}
        ausgeschlossen(["Keine Statusfeststellung"])
        anfordern["Unterlagen anfordern"]
        anhoerung["Anhörung"]
        gesamt{"Beschäftigung?"}
        selbstaendig(["Selbständige Tätigkeit"])
        monat{"Antrag binnen 1 Monat<br/>und abgesichert?"}
        ab_bekanntgabe(["Beginn mit Bekanntgabe"])
        ab_aufnahme(["Beschäftigung festgestellt"])
    end

    pflicht -->|"Antrag (Pflicht)"| sperre
    antrag --> sperre
    sperre -->|Ja| ausgeschlossen
    sperre -->|Nein| anfordern
    anfordern --> unterlagen
    unterlagen --> anhoerung
    anhoerung --> aeussern
    aeussern --> gesamt
    gesamt -->|Nein| selbstaendig
    gesamt -->|Ja| monat
    monat -->|Ja| ab_bekanntgabe
    monat -->|Nein| ab_aufnahme

    selbstaendig ~~~ monat
    ab_bekanntgabe ~~~ ab_aufnahme

    style selbstaendig fill:#d4edda,stroke:#2d8a4a
    style ab_bekanntgabe fill:#fff3cd,stroke:#c9a227
    style ab_aufnahme fill:#fff3cd,stroke:#c9a227
    style ausgeschlossen fill:#f8d7da,stroke:#c0392b
`;export{e as default};