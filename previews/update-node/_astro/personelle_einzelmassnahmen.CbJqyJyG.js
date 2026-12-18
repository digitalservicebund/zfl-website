var e=`---
summary: "Die Zustimmung des Betriebsrats zu Einstellung, Eingruppierung, Umgruppierung und Versetzung: Unterrichtung, Wochenfrist für die Zustimmungsverweigerung, Zustimmungsersetzung durch das Arbeitsgericht und die vorläufige Durchführung bei dringendem Bedarf."
nodes: {
  "start": {
    "details": "Einstellung, Eingruppierung, Umgruppierung oder Versetzung in einem Unternehmen mit in der Regel mehr als 20 wahlberechtigten Arbeitnehmern.",
    "refs": [{ "label": "§99 I S.1", "href": "{{ELI}}#art-z99_abs-z1" }]
  },
  "unterrichtung": {
    "details": "Der Arbeitgeber unterrichtet den Betriebsrat unter Vorlage der Bewerbungsunterlagen, gibt Auskunft über die Beteiligten und die Auswirkungen der Maßnahme und holt die Zustimmung ein.",
    "refs": [{ "label": "§99 I S.1-2", "href": "{{ELI}}#art-z99_abs-z1" }]
  },
  "zugestimmt": {
    "details": "Die Zustimmung ist erteilt oder gilt als erteilt; die Maßnahme darf durchgeführt werden.",
    "refs": [{ "label": "§99 III S.2", "href": "{{ELI}}#art-z99_abs-z3" }]
  },
  "vorlaeufig": {
    "details": "Ist die vorläufige Durchführung aus sachlichen Gründen dringend erforderlich? Das ist auch schon vor der Äußerung des Betriebsrats möglich.",
    "refs": [{ "label": "§100 I S.1", "href": "{{ELI}}#art-z100_abs-z1" }]
  },
  "vorlDurch": {
    "details": "Der Arbeitgeber klärt den Arbeitnehmer über die Sach- und Rechtslage auf und unterrichtet den Betriebsrat unverzüglich.",
    "refs": [
      { "label": "§100 I S.2", "href": "{{ELI}}#art-z100_abs-z1" },
      { "label": "§100 II S.1", "href": "{{ELI}}#art-z100_abs-z2" }
    ]
  },
  "ersetzung": {
    "details": "Antrag beim Arbeitsgericht, die Zustimmung zu ersetzen. Bestreitet der Betriebsrat die Dringlichkeit, ist der Antrag binnen 3 Tagen samt Feststellungsantrag zu stellen, sonst darf die vorläufige Maßnahme nicht aufrechterhalten werden.",
    "refs": [
      { "label": "§99 IV", "href": "{{ELI}}#art-z99_abs-z4" },
      { "label": "§100 II S.3", "href": "{{ELI}}#art-z100_abs-z2" }
    ]
  },
  "ersetzt": {
    "details": "Die Maßnahme darf endgültig durchgeführt werden.",
    "refs": [{ "label": "§99 IV", "href": "{{ELI}}#art-z99_abs-z4" }]
  },
  "verweigerung": {
    "details": "Hat der Betriebsrat die Zustimmung binnen einer Woche schriftlich unter Angabe von Gründen verweigert? Verweigern kann er sie nur aus den Gründen nach § 99 II Nr. 1 bis 6.",
    "refs": [
      { "label": "§99 III S.1", "href": "{{ELI}}#art-z99_abs-z3" },
      { "label": "§99 II Nr. 1-6", "href": "{{ELI}}#art-z99_abs-z2" }
    ]
  },
  "bestreiten": {
    "details": "Der Betriebsrat bestreitet ggf. unverzüglich, dass die Maßnahme dringend erforderlich ist.",
    "refs": [{ "label": "§100 II S.2", "href": "{{ELI}}#art-z100_abs-z2" }]
  },
  "gericht": {
    "details": "Wird die Zustimmung rechtskräftig ersetzt? Ggf. stellt das Gericht auch fest, ob die Maßnahme offensichtlich nicht dringend erforderlich war.",
    "refs": [
      { "label": "§99 IV", "href": "{{ELI}}#art-z99_abs-z4" },
      { "label": "§100 III", "href": "{{ELI}}#art-z100_abs-z3" }
    ]
  },
  "abgelehnt": {
    "details": "Die Maßnahme darf nicht durchgeführt bzw. aufrechterhalten werden: Eine vorläufige Maßnahme endet 2 Wochen nach Rechtskraft. Sonst kann der Betriebsrat die Aufhebung beantragen; Zwangsgeld ist möglich.",
    "refs": [
      { "label": "§100 III", "href": "{{ELI}}#art-z100_abs-z3" },
      { "label": "§101", "href": "{{ELI}}#art-z101" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AG["Arbeitgeber"]
        start(["Personelle Einzelmaßnahme<br/>geplant"])
        unterrichtung["Unterrichtung des Betriebsrats"]
        zugestimmt(["Durchführung zulässig"])
        vorlaeufig{"Vorläufige Durchführung<br/>dringend?"}
        vorlDurch["Vorläufige Durchführung"]
        ersetzung["Zustimmungsersetzung<br/>beantragen"]
        ersetzt(["Endgültige Durchführung"])
    end

    subgraph BR["Betriebsrat"]
        verweigerung{"Zustimmung verweigert?"}
        bestreiten["Dringlichkeit bestreiten"]
    end

    subgraph ArbG["Arbeitsgericht"]
        verfahren["Antrag geht ein"]
        gericht{"Zustimmung ersetzt?"}
        abgelehnt(["Keine Durchführung bzw.<br/>Aufrechterhaltung"])
    end

    start --> unterrichtung
    unterrichtung --> verweigerung
    verweigerung -->|"Nein"| zugestimmt
    verweigerung -->|Ja| vorlaeufig
    vorlaeufig -->|Nein| ersetzung
    vorlaeufig -->|Ja| vorlDurch
    vorlDurch --> bestreiten
    bestreiten --> ersetzung
    ersetzung --> verfahren
    verfahren --> gericht
    gericht -->|Ja| ersetzt
    gericht -->|Nein| abgelehnt

    zugestimmt ~~~ vorlaeufig
    ersetzung ~~~ ersetzt

    style zugestimmt fill:#d4edda,stroke:#2d8a4a
    style ersetzt fill:#d4edda,stroke:#2d8a4a
    style abgelehnt fill:#f8d7da,stroke:#c0392b
`;export{e as default};