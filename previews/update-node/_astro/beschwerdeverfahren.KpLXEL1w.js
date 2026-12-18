var e=`---
summary: "Das interne Beschwerdeverfahren nach §14 UrhDaG mit Nutzer, Diensteanbieter und Rechtsinhaber: Beschwerde gegen Blockierung oder öffentliche Wiedergabe, sofortige Blockierung auf Erklärung eines vertrauenswürdigen Rechtsinhabers und Entscheidung binnen einer Woche."
nodes: {
  "beschwerdeNutzer": {
    "details": "Der Nutzer kann Beschwerde gegen die Blockierung einlegen; sie ist zu begründen. Die Teilnahme am Beschwerdeverfahren ist freiwillig.",
    "refs": [
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" }
    ]
  },
  "blockiert": {
    "details": "Der Inhalt wurde blockiert. Der Diensteanbieter informiert den Nutzer sofort und weist ihn auf das Beschwerderecht hin.",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "wiedergabe": {
    "details": "Eine mutmaßlich erlaubte Nutzung wurde öffentlich wiedergegeben. Der Diensteanbieter informiert den Rechtsinhaber sofort und weist ihn auf das Beschwerderecht hin.",
    "refs": [{ "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "sofort": {
    "details": "Sofortige Blockierung bis zum Abschluss des Beschwerdeverfahrens, abweichend von § 9 I.",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§14 IV", "href": "{{ELI}}#art-z14_abs-z4" }
    ]
  },
  "mitteilung": {
    "details": "Der Diensteanbieter teilt die Beschwerde unverzüglich allen Beteiligten mit und gibt ihnen Gelegenheit zur Stellungnahme, gegebenenfalls über eine anerkannte externe Beschwerdestelle. Ohne sofortige Blockierung bleibt die Nutzung bis zum Abschluss des Verfahrens öffentlich wiedergegeben.",
    "refs": [
      { "label": "§14 III Nr.1, 2", "href": "{{ELI}}#art-z14_abs-z3" },
      { "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" },
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }
    ]
  },
  "entscheidung": {
    "details": "Unparteiische natürliche Personen entscheiden über die Beschwerde, unverzüglich, spätestens innerhalb einer Woche nach Einlegung.",
    "refs": [
      { "label": "§14 V", "href": "{{ELI}}#art-z14_abs-z5" },
      { "label": "§14 III Nr.3", "href": "{{ELI}}#art-z14_abs-z3" }
    ]
  },
  "beschwerdeRI": {
    "details": "Der Rechtsinhaber kann Beschwerde gegen die öffentliche Wiedergabe einlegen, um die Vermutung nach § 9 II überprüfen zu lassen; sie ist zu begründen.",
    "refs": [
      { "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "vertrauen": {
    "details": "Erklärt ein vertrauenswürdiger Rechtsinhaber nach Prüfung durch eine natürliche Person, dass die Vermutung nach § 9 II zu widerlegen ist und die fortdauernde öffentliche Wiedergabe die wirtschaftliche Verwertung des Werkes erheblich beeinträchtigt?",
    "refs": [
      { "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§14 IV", "href": "{{ELI}}#art-z14_abs-z4" }
    ]
  }
}
---
swimlane-beta TD
    subgraph NU["Nutzer"]
        beschwerdeNutzer["Beschwerde gegen Blockierung"]
    end

    subgraph DA["Diensteanbieter"]
        blockiert(["Inhalt blockiert"])
        wiedergabe(["Mutmaßlich erlaubte<br/>Nutzung wiedergegeben"])
        sofort["Sofortige Blockierung"]
        mitteilung["Mitteilung an Beteiligte,<br/>Stellungnahme"]
        entscheidung(["Entscheidung binnen<br/>einer Woche"])
    end

    subgraph RI["Rechtsinhaber"]
        beschwerdeRI["Beschwerde gegen<br/>Wiedergabe"]
        vertrauen{"Vertrauenswürdiger<br/>Rechtsinhaber erklärt<br/>Beeinträchtigung?"}
    end

    blockiert --> beschwerdeNutzer
    beschwerdeNutzer --> mitteilung
    wiedergabe --> beschwerdeRI
    beschwerdeRI --> vertrauen
    vertrauen -->|Ja| sofort
    vertrauen -->|"Nein: Wiedergabe bleibt"| mitteilung
    sofort --> mitteilung
    mitteilung --> entscheidung

    style sofort fill:#fff3cd,stroke:#c9a227
    style entscheidung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};