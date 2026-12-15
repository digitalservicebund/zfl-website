var e=`---
summary: "Der Weg zur Betriebsratswahl: ob der Betrieb betriebsratsfähig ist, wer den Wahlvorstand bestellt oder wählt (Betriebsrat, Gesamt- oder Konzernbetriebsrat, Betriebsversammlung oder Arbeitsgericht) samt Fristen und welches Wahlverfahren anschließend gilt."
nodes: {
  "betriebsratsfaehig": {
    "details": "Hat der Betrieb in der Regel mindestens 5 ständige wahlberechtigte Arbeitnehmer, von denen 3 wählbar sind?",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "nichtFaehig": {
    "details": "Kein eigener Betriebsrat; ggf. Zuordnung zum Hauptbetrieb.",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "brBestellt": {
    "details": "Der Betriebsrat bestellt spätestens 10 Wochen vor Ablauf seiner Amtszeit einen Wahlvorstand aus 3 Wahlberechtigten und einen Vorsitzenden; im vereinfachten Verfahren spätestens 4 Wochen vorher.",
    "refs": [
      { "label": "§16 I S.1", "href": "{{ELI}}#art-z16_abs-z1" },
      { "label": "§17a Nr. 1", "href": "{{ELI}}#art-z17a" }
    ]
  },
  "rechtzeitig": {
    "details": "Ist der Wahlvorstand 8 Wochen vor Ablauf der Amtszeit bestellt (im vereinfachten Verfahren 3 Wochen)?",
    "refs": [
      { "label": "§16 II S.1", "href": "{{ELI}}#art-z16_abs-z2" },
      { "label": "§17a Nr. 1", "href": "{{ELI}}#art-z17a" }
    ]
  },
  "ersatzBestellung": {
    "details": [
      { "text": "Bestellung durch das Arbeitsgericht auf Antrag von mindestens 3 Wahlberechtigten oder einer im Betrieb vertretenen Gewerkschaft", "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }] },
      { "text": "oder durch den Gesamt- oder Konzernbetriebsrat", "refs": [{ "label": "§16 III", "href": "{{ELI}}#art-z16_abs-z3" }] }
    ]
  },
  "gbrKbr": {
    "details": "Bestellt der Gesamt- oder Konzernbetriebsrat einen Wahlvorstand? Nein, wenn keiner besteht oder die Bestellung unterbleibt.",
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "versammlung": {
    "details": [
      { "text": "Einladung durch 3 wahlberechtigte Arbeitnehmer oder eine im Betrieb vertretene Gewerkschaft", "refs": [{ "label": "§17 III", "href": "{{ELI}}#art-z17_abs-z3" }] },
      { "text": "Wahl des Wahlvorstands in einer Betriebsversammlung durch die Mehrheit der anwesenden Arbeitnehmer", "refs": [{ "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }] },
      { "text": "im vereinfachten Verfahren: Wahlversammlung", "refs": [{ "label": "§17a Nr. 3", "href": "{{ELI}}#art-z17a" }] }
    ]
  },
  "gewaehlt": {
    "details": "Findet die Versammlung statt und wählt sie einen Wahlvorstand?",
    "refs": [{ "label": "§17 IV", "href": "{{ELI}}#art-z17_abs-z4" }]
  },
  "arbgBestellung": {
    "details": "Bestellung durch das Arbeitsgericht auf Antrag von mindestens 3 wahlberechtigten Arbeitnehmern oder einer im Betrieb vertretenen Gewerkschaft; im vereinfachten Verfahren nach § 17a Nr. 4.",
    "refs": [
      { "label": "§17 IV", "href": "{{ELI}}#art-z17_abs-z4" },
      { "label": "§17a Nr. 4", "href": "{{ELI}}#art-z17a" }
    ]
  },
  "wahlvorstand": {
    "details": "Der Wahlvorstand leitet die Wahl unverzüglich ein, führt sie durch und stellt das Ergebnis fest.",
    "refs": [{ "label": "§18 I S.1", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "vereinfacht": {
    "details": "Hat der Betrieb in der Regel 5 bis 100 wahlberechtigte Arbeitnehmer? Bei 101 bis 200 wahlberechtigten Arbeitnehmern können Wahlvorstand und Arbeitgeber das vereinfachte Verfahren vereinbaren.",
    "refs": [
      { "label": "§14a I S.1", "href": "{{ELI}}#art-z14a_abs-z1" },
      { "label": "§14a V", "href": "{{ELI}}#art-z14a_abs-z5" }
    ]
  },
  "wvGewaehlt": {
    "details": "Wurde der Wahlvorstand auf einer Wahlversammlung gewählt? Wahlberechtigte, die an der Wahlversammlung verhindert sind, können schriftlich abstimmen.",
    "refs": [
      { "label": "§14a I S.2", "href": "{{ELI}}#art-z14a_abs-z1" },
      { "label": "§14a III", "href": "{{ELI}}#art-z14a_abs-z3" },
      { "label": "§14a IV", "href": "{{ELI}}#art-z14a_abs-z4" }
    ]
  },
  "zweistufig": {
    "details": "Die 1. Wahlversammlung wählt den Wahlvorstand, Wahlvorschläge bis zu deren Ende; eine Woche später wählt die 2. Wahlversammlung den Betriebsrat.",
    "refs": [
      { "label": "§14a I", "href": "{{ELI}}#art-z14a_abs-z1" },
      { "label": "§14a II", "href": "{{ELI}}#art-z14a_abs-z2" }
    ]
  },
  "einstufig": {
    "details": "Wurde der Wahlvorstand durch Betriebsrat, Gesamt- oder Konzernbetriebsrat oder Arbeitsgericht bestellt, wählt nur eine Wahlversammlung den Betriebsrat; Wahlvorschläge bis eine Woche vorher.",
    "refs": [{ "label": "§14a III", "href": "{{ELI}}#art-z14a_abs-z3" }]
  },
  "regulaer": {
    "details": "Geheime und unmittelbare Verhältniswahl; bei nur einem Wahlvorschlag Mehrheitswahl.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  }
}
---
flowchart TD
    start(["Betriebsratswahl steht an"])
    betriebsratsfaehig{"Betriebsratsfähig?"}
    nichtFaehig(["Kein eigener Betriebsrat"])
    brBesteht{"Besteht ein Betriebsrat?"}
    brBestellt["Bestellung durch<br/>Betriebsrat"]
    rechtzeitig{"Rechtzeitig bestellt?"}
    ersatzBestellung["Ersatzbestellung"]
    gbrKbr{"Bestellung durch Gesamt-<br/>oder Konzernbetriebsrat?"}
    versammlung["Wahl in Betriebsversammlung"]
    gewaehlt{"Wahlvorstand gewählt?"}
    arbgBestellung["Bestellung durch<br/>Arbeitsgericht"]
    wahlvorstand["Wahlvorstand leitet Wahl"]
    vereinfacht{"5 bis 100<br/>Wahlberechtigte?"}
    wvGewaehlt{"Wahlvorstand auf Wahl-<br/>versammlung gewählt?"}
    zweistufig(["Zweistufiges Verfahren"])
    einstufig(["Einstufiges Verfahren"])
    regulaer(["Allgemeines Wahlverfahren"])

    start --> betriebsratsfaehig
    betriebsratsfaehig -->|Nein| nichtFaehig
    betriebsratsfaehig -->|Ja| brBesteht
    brBesteht -->|Ja| brBestellt
    brBestellt --> rechtzeitig
    rechtzeitig -->|Ja| wahlvorstand
    rechtzeitig -->|Nein| ersatzBestellung
    ersatzBestellung --> wahlvorstand
    brBesteht -->|Nein| gbrKbr
    gbrKbr -->|Ja| wahlvorstand
    gbrKbr -->|Nein| versammlung
    versammlung --> gewaehlt
    gewaehlt -->|Ja| wahlvorstand
    gewaehlt -->|Nein| arbgBestellung
    arbgBestellung --> wahlvorstand
    wahlvorstand --> vereinfacht
    vereinfacht -->|Ja| wvGewaehlt
    vereinfacht -->|Nein| regulaer
    wvGewaehlt -->|Ja| zweistufig
    wvGewaehlt -->|Nein| einstufig

    style nichtFaehig fill:#f8d7da,stroke:#c0392b
    style wahlvorstand fill:#fff3cd,stroke:#c9a227
    style zweistufig fill:#d4edda,stroke:#2d8a4a
    style einstufig fill:#d4edda,stroke:#2d8a4a
    style regulaer fill:#d4edda,stroke:#2d8a4a
`;export{e as default};