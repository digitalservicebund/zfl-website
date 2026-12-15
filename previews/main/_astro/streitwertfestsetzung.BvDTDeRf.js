var e=`---
summary: "Die Festsetzung des Streitwerts für die Gerichtsgebühren nach §§ 61 bis 63 GKG von der Wertangabe über die vorläufige und endgültige Festsetzung durch das Prozessgericht bis zur Beschwerde nach § 68 GKG, der das Gericht abhilft oder die es dem nächsthöheren Gericht vorlegt."
nodes: {
  "angabe": {
    "details": "Bei jedem Antrag ist der Wert schriftlich oder zu Protokoll der Geschäftsstelle anzugeben, sofern keine bestimmte Geldsumme verlangt wird, kein fester Wert bestimmt ist und er sich nicht aus früheren Anträgen ergibt. Die Angabe kann jederzeit berichtigt werden.",
    "refs": [{ "label": "§61", "href": "{{ELI}}#art-z61" }]
  },
  "beschwerde": {
    "details": "Wird gegen den Festsetzungsbeschluss Beschwerde beim festsetzenden Gericht eingelegt? Statthaft ist sie, wenn der Beschwerdegegenstand 300 Euro übersteigt oder sie im Beschluss wegen grundsätzlicher Bedeutung zugelassen wurde.",
    "refs": [
      { "label": "§68 I S.1, 2", "href": "{{ELI}}#art-z68_abs-z1" },
      { "label": "§66 V S.5", "href": "{{ELI}}#art-z66_abs-z5" }
    ]
  },
  "keineBeschwerde": {
    "details": "Die Festsetzung wird nicht angefochten. Eine Änderung von Amts wegen ist nur binnen 6 Monaten nach Rechtskraft oder Erledigung möglich.",
    "refs": [{ "label": "§63 III", "href": "{{ELI}}#art-z63_abs-z3" }]
  },
  "vorlaeufigPruefung": {
    "details": "Werden streitwertabhängige Gebühren mit Einreichung fällig, und ist weder eine bestimmte Geldsumme noch ein fester Wert angegeben? Gilt nicht in der Finanzgerichtsbarkeit.",
    "refs": [{ "label": "§63 I", "href": "{{ELI}}#art-z63_abs-z1" }]
  },
  "vorlaeufig": {
    "details": "Sogleich vorläufige Festsetzung durch Beschluss ohne Anhörung der Parteien. Einwendungen sind nur im Beschwerdeverfahren gegen eine Vorauszahlungsanordnung möglich.",
    "refs": [{ "label": "§63 I S.2", "href": "{{ELI}}#art-z63_abs-z1" }]
  },
  "endgueltig": {
    "details": [
      { "text": "Eine bindende Wertfestsetzung für die Zuständigkeit oder die Zulässigkeit eines Rechtsmittels ist auch für die Gebühren maßgebend, außer in Arbeitssachen", "refs": [{ "label": "§62", "href": "{{ELI}}#art-z62" }] },
      { "text": "Sonst Festsetzung durch Beschluss, sobald über den gesamten Streitgegenstand entschieden ist oder sich das Verfahren anderweitig erledigt", "refs": [{ "label": "§63 II S.1", "href": "{{ELI}}#art-z63_abs-z2" }] },
      { "text": "In der Arbeits- und Finanzgerichtsbarkeit nur auf Antrag eines Beteiligten oder der Staatskasse oder wenn das Gericht es für angemessen hält", "refs": [{ "label": "§63 II S.2", "href": "{{ELI}}#art-z63_abs-z2" }] },
      { "text": "Kosten einer Abschätzung durch Sachverständige werden im Beschluss bestimmt", "refs": [{ "label": "§64", "href": "{{ELI}}#art-z64" }] }
    ]
  },
  "abhilfe": {
    "details": "Hält das Gericht die Beschwerde für zulässig und begründet? Sonst legt es sie unverzüglich dem Beschwerdegericht vor.",
    "refs": [
      { "label": "§66 III S.1", "href": "{{ELI}}#art-z66_abs-z3" },
      { "label": "§68 I S.5", "href": "{{ELI}}#art-z68_abs-z1" }
    ]
  },
  "frist": {
    "details": "Ist die Frist gewahrt (6 Monate nach Rechtskraft oder Erledigung, bei späterer Festsetzung 1 Monat nach Zustellung oder Mitteilung), oder wird auf Antrag Wiedereinsetzung wegen unverschuldeter Verhinderung gewährt (Beschwerde binnen 2 Wochen nach Wegfall des Hindernisses, höchstens 1 Jahr nach Fristende)?",
    "refs": [
      { "label": "§68 I S.3", "href": "{{ELI}}#art-z68_abs-z1" },
      { "label": "§68 II", "href": "{{ELI}}#art-z68_abs-z2" }
    ]
  },
  "entscheidung": {
    "details": "Das Beschwerdegericht entscheidet und ist an die Zulassung gebunden; eine Beschwerde an einen obersten Gerichtshof des Bundes findet nicht statt. Weitere Beschwerde zum OLG nur nach Zulassung durch das LG, binnen 1 Monat.",
    "refs": [
      { "label": "§66 III S.2-4", "href": "{{ELI}}#art-z66_abs-z3" },
      { "label": "§66 IV", "href": "{{ELI}}#art-z66_abs-z4" },
      { "label": "§68 I S.6", "href": "{{ELI}}#art-z68_abs-z1" }
    ]
  }
}
---
swimlane-beta TD
    subgraph BET["Beteiligte"]
        angabe(["Wertangabe"])
        beschwerde{"Beschwerde eingelegt?"}
        keineBeschwerde(["Keine Anfechtung"])
    end

    subgraph PG["Prozessgericht"]
        vorlaeufigPruefung{"Vorläufige Festsetzung<br/>nötig?"}
        vorlaeufig["Vorläufige Festsetzung"]
        endgueltig["Endgültige Festsetzung"]
        abhilfe{"Beschwerde zulässig<br/>und begründet?"}
        abgeholfen(["Abhilfe"])
    end

    subgraph BG["Beschwerdegericht (nächsthöheres Gericht)"]
        frist{"Frist gewahrt oder<br/>Wiedereinsetzung?"}
        unzulaessig(["Beschwerde ist unzulässig"])
        entscheidung(["Entscheidung über<br/>die Beschwerde"])
    end

    angabe --> vorlaeufigPruefung
    vorlaeufigPruefung -->|Ja| vorlaeufig
    vorlaeufigPruefung -->|Nein| endgueltig
    vorlaeufig --> endgueltig
    endgueltig --> beschwerde
    beschwerde -->|Nein| keineBeschwerde
    beschwerde -->|Ja| abhilfe
    abhilfe -->|Ja| abgeholfen
    abhilfe -->|"Nein: Vorlage"| frist
    frist -->|Ja| entscheidung
    frist -->|Nein| unzulaessig
    abgeholfen ~~~ frist

    style keineBeschwerde fill:#d4edda,stroke:#2d8a4a
    style abgeholfen fill:#d4edda,stroke:#2d8a4a
    style unzulaessig fill:#f8d7da,stroke:#c0392b
    style entscheidung fill:#fff3cd,stroke:#c9a227
`;export{e as default};