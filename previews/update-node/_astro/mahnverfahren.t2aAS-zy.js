var e=`---
summary: "Das gerichtliche Mahnverfahren nach der ZPO mit Antragsteller, Antragsgegner, Mahngericht und Streitgericht: Mahnantrag, Mahnbescheid, Widerspruch mit Abgabe ins streitige Verfahren oder Vollstreckungsbescheid mit Einspruch bzw. Zwangsvollstreckung."
nodes: {
  "antrag": {
    "details": "Antrag auf Erlass eines Mahnbescheids wegen eines Anspruchs auf Zahlung einer bestimmten Geldsumme in Euro, der nicht von einer noch ausstehenden Gegenleistung abhängt.",
    "refs": [
      { "label": "§688 I, II", "href": "https://www.gesetze-im-internet.de/zpo/__688.html" },
      { "label": "§690 I", "href": "https://www.gesetze-im-internet.de/zpo/__690.html" }
    ]
  },
  "vbAntrag": {
    "details": "Beantragt der Antragsteller den Vollstreckungsbescheid nach Ablauf der Widerspruchsfrist und binnen 6 Monaten ab Zustellung des Mahnbescheids?",
    "refs": [
      { "label": "§699 I", "href": "https://www.gesetze-im-internet.de/zpo/__699.html" },
      { "label": "§701", "href": "https://www.gesetze-im-internet.de/zpo/__701.html" }
    ]
  },
  "wegfall": {
    "refs": [{ "label": "§701 S.1", "href": "https://www.gesetze-im-internet.de/zpo/__701.html" }]
  },
  "vollstreckung": {
    "details": "Aus dem Vollstreckungsbescheid kann der Antragsteller die Zwangsvollstreckung betreiben.",
    "refs": [{ "label": "§794 I Nr. 4", "href": "https://www.gesetze-im-internet.de/zpo/__794.html" }]
  },
  "widerspruch": {
    "details": "Erhebt der Antragsgegner Widerspruch, bevor der Vollstreckungsbescheid verfügt ist? Der Mahnbescheid fordert ihn auf, binnen 2 Wochen zu widersprechen.",
    "refs": [
      { "label": "§692 I Nr. 3", "href": "https://www.gesetze-im-internet.de/zpo/__692.html" },
      { "label": "§694 I", "href": "https://www.gesetze-im-internet.de/zpo/__694.html" }
    ]
  },
  "einspruch": {
    "details": "Legt der Antragsgegner binnen 2 Wochen ab Zustellung Einspruch ein? Ein verspäteter Widerspruch gilt als Einspruch.",
    "refs": [
      { "label": "§339 I", "href": "https://www.gesetze-im-internet.de/zpo/__339.html" },
      { "label": "§694 II", "href": "https://www.gesetze-im-internet.de/zpo/__694.html" }
    ]
  },
  "eingang": {
    "details": "Der Antrag geht beim Amtsgericht ein, bei dem der Antragsteller seinen allgemeinen Gerichtsstand hat.",
    "refs": [{ "label": "§689 II", "href": "https://www.gesetze-im-internet.de/zpo/__689.html" }]
  },
  "zulaessig": {
    "details": "Entspricht der Antrag den §§ 688-690?",
    "refs": [{ "label": "§691 I", "href": "https://www.gesetze-im-internet.de/zpo/__691.html" }]
  },
  "zurueckgewiesen": {
    "details": "Der Antrag wird nach Anhörung des Antragstellers zurückgewiesen. Die Frist bleibt gewahrt, wenn binnen 1 Monat Klage eingereicht wird.",
    "refs": [{ "label": "§691 I, II", "href": "https://www.gesetze-im-internet.de/zpo/__691.html" }]
  },
  "mahnbescheid": {
    "details": "Das Mahngericht erlässt den Mahnbescheid ohne Prüfung, ob dem Antragsteller der Anspruch zusteht, und stellt ihn dem Antragsgegner zu.",
    "refs": [
      { "label": "§692 I Nr. 2", "href": "https://www.gesetze-im-internet.de/zpo/__692.html" },
      { "label": "§693 I", "href": "https://www.gesetze-im-internet.de/zpo/__693.html" }
    ]
  },
  "abgabe": {
    "details": "Das Mahngericht teilt den Widerspruch dem Antragsteller mit und gibt das Verfahren auf Antrag einer Partei an das Streitgericht ab.",
    "refs": [
      { "label": "§695", "href": "https://www.gesetze-im-internet.de/zpo/__695.html" },
      { "label": "§696 I", "href": "https://www.gesetze-im-internet.de/zpo/__696.html" }
    ]
  },
  "vb": {
    "details": "Das Mahngericht erlässt den Vollstreckungsbescheid und stellt ihn zu. Er steht einem für vorläufig vollstreckbar erklärten Versäumnisurteil gleich.",
    "refs": [
      { "label": "§699 I, IV", "href": "https://www.gesetze-im-internet.de/zpo/__699.html" },
      { "label": "§700 I", "href": "https://www.gesetze-im-internet.de/zpo/__700.html" }
    ]
  },
  "streit": {
    "details": "Das Streitgericht fordert den Antragsteller auf, seinen Anspruch binnen 2 Wochen wie in einer Klageschrift zu begründen; danach geht das Verfahren wie nach Eingang einer Klage weiter. Nach einem Einspruch gibt das Mahngericht das Verfahren von Amts wegen ab.",
    "refs": [
      { "label": "§697 I, II", "href": "https://www.gesetze-im-internet.de/zpo/__697.html" },
      { "label": "§700 III, IV", "href": "https://www.gesetze-im-internet.de/zpo/__700.html" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller"]
        antrag(["Antrag auf Mahnbescheid"])
        vbAntrag{"Vollstreckungsbescheid<br/>rechtzeitig beantragt?"}
        wegfall(["Mahnbescheid wirkungslos"])
        vollstreckung(["Zwangsvollstreckung"])
    end

    subgraph AG["Antragsgegner"]
        widerspruch{"Widerspruch?"}
        einspruch{"Einspruch binnen 2 Wochen?"}
    end

    subgraph MG["Mahngericht (Amtsgericht)"]
        eingang["Antrag geht ein"]
        zulaessig{"Antrag zulässig?"}
        zurueckgewiesen(["Zurückweisung"])
        mahnbescheid["Mahnbescheid"]
        abgabe["Abgabe an Streitgericht"]
        vb["Vollstreckungsbescheid"]
    end

    subgraph SG["Streitgericht"]
        streit(["Streitiges Verfahren"])
    end

    antrag --> eingang
    eingang --> zulaessig
    zulaessig -->|Nein| zurueckgewiesen
    zulaessig -->|Ja| mahnbescheid
    mahnbescheid --> widerspruch
    widerspruch -->|Ja| abgabe
    widerspruch -->|Nein| vbAntrag
    abgabe --> streit
    vbAntrag -->|Nein| wegfall
    vbAntrag -->|Ja| vb
    vb --> einspruch
    einspruch -->|"Ja: Abgabe von Amts wegen"| streit
    einspruch -->|Nein| vollstreckung
    wegfall ~~~ vollstreckung
    zurueckgewiesen ~~~ mahnbescheid

    style zurueckgewiesen fill:#f8d7da,stroke:#c0392b
    style wegfall fill:#f8d7da,stroke:#c0392b
    style vollstreckung fill:#d4edda,stroke:#2d8a4a
    style streit fill:#fff3cd,stroke:#c9a227
`;export{e as default};