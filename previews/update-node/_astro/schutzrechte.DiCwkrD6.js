var e=`---
summary: "Die Pflichten rund um das Schutzrecht an einer Diensterfindung: die Anmeldepflicht des Arbeitgebers im Inland mit ihren Ausnahmen, das Nachfristrecht des Arbeitnehmers, die Auslandsfreigabe und die Übertragung an den Arbeitnehmer, wenn der Arbeitgeber das Schutzrecht aufgeben will."
nodes: {
  "start": {
    "details": "Der Arbeitgeber ist verpflichtet und allein berechtigt, die gemeldete Diensterfindung zur Erteilung eines Schutzrechts anzumelden.",
    "refs": [{ "label": "§13 I S.1", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "pflicht": {
    "details": "Entfällt die Anmeldepflicht, weil die Erfindung frei geworden ist, der Arbeitnehmer der Nichtanmeldung zustimmt oder ein Betriebsgeheimnis vorliegt?",
    "refs": [
      { "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" },
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }
    ]
  },
  "keinePflicht": {
    "details": "Ist die Erfindung frei geworden, darf nur der Arbeitnehmer sie anmelden.",
    "refs": [{ "label": "§13 IV", "href": "{{ELI}}#art-z13_abs-z4" }]
  },
  "unverzueglich": {
    "details": "Meldet der Arbeitgeber die Diensterfindung unverzüglich an?",
    "refs": [{ "label": "§13 I S.3", "href": "{{ELI}}#art-z13_abs-z1" }]
  },
  "verfahren": {
    "details": "Anmeldung zum Patent, sofern nicht ein Gebrauchsmuster zweckdienlicher ist. Der Arbeitnehmer erhält Abschriften und wird über den Fortgang unterrichtet.",
    "refs": [
      { "label": "§13 I S.2", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }
    ]
  },
  "ausland": {
    "details": "Der Arbeitgeber darf die Erfindung auch im Ausland anmelden. Für die übrigen Staaten gibt er sie dem Arbeitnehmer rechtzeitig frei, gegebenenfalls mit Benutzungsvorbehalt.",
    "refs": [
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }
    ]
  },
  "aufgabe": {
    "details": "Will der Arbeitgeber die Anmeldung oder das Schutzrecht aufgeben, bevor der Vergütungsanspruch erfüllt ist?",
    "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }]
  },
  "weiter": {
    "details": "Der Arbeitgeber verfolgt die Anmeldung weiter bzw. erhält das Schutzrecht aufrecht."
  },
  "mitteilung": {
    "details": "Der Arbeitgeber teilt die Absicht dem Arbeitnehmer mit. Zugleich kann er sich ein nichtausschließliches Benutzungsrecht gegen angemessene Vergütung vorbehalten.",
    "refs": [
      { "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" },
      { "label": "§16 III", "href": "{{ELI}}#art-z16_abs-z3" }
    ]
  },
  "verlangen": {
    "details": "Verlangt der Arbeitnehmer binnen 3 Monaten nach Zugang der Mitteilung die Übertragung des Rechts?",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "aufgegeben": {
    "details": "Der Arbeitgeber darf das Recht aufgeben.",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "nachfrist": {
    "details": "Nach der Inanspruchnahme setzt der Arbeitnehmer eine angemessene Nachfrist; nach deren fruchtlosem Ablauf meldet er die Erfindung für den Arbeitgeber auf dessen Namen und Kosten an.",
    "refs": [{ "label": "§13 III", "href": "{{ELI}}#art-z13_abs-z3" }]
  },
  "unterstuetzung": {
    "details": "Der Arbeitnehmer unterstützt den Arbeitgeber auf Verlangen beim Erwerb des Schutzrechts und gibt die erforderlichen Erklärungen ab.",
    "refs": [{ "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "uebertragen": {
    "details": "Übertragung des Rechts auf Kosten des Arbeitnehmers und Aushändigung der Unterlagen.",
    "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph AG["Arbeitgeber"]
        start(["Diensterfindung gemeldet"])
        pflicht{"Anmeldepflicht entfällt?"}
        keinePflicht(["Keine Anmeldung durch<br/>den Arbeitgeber"])
        unverzueglich{"Unverzüglich angemeldet?"}
        verfahren["Anmeldung im Inland"]
        ausland["Auslandsanmeldung<br/>und Freigabe"]
        aufgabe{"Aufgabe vor Erfüllung<br/>der Vergütung?"}
        weiter(["Schutzrecht wird<br/>weiterverfolgt"])
        mitteilung["Mitteilung an den<br/>Arbeitnehmer"]
        verlangen{"Übertragung binnen<br/>3 Monaten verlangt?"}
        aufgegeben(["Arbeitgeber darf<br/>das Recht aufgeben"])
    end

    subgraph AN["Arbeitnehmer"]
        nachfrist["Anmeldung nach<br/>fruchtloser Nachfrist"]
        unterstuetzung(["Unterstützung beim<br/>Schutzrechtserwerb"])
        uebertragen(["Übertragung auf<br/>den Arbeitnehmer"])
    end

    start --> pflicht
    pflicht -->|Ja| keinePflicht
    pflicht -->|Nein| unverzueglich
    unverzueglich -->|Ja| verfahren
    unverzueglich -->|Nein| nachfrist
    nachfrist --> verfahren
    verfahren -.-> unterstuetzung
    verfahren --> ausland
    ausland --> aufgabe
    aufgabe -->|Nein| weiter
    aufgabe -->|Ja| mitteilung
    mitteilung --> verlangen
    verlangen -->|Ja| uebertragen
    verlangen -->|Nein| aufgegeben
    keinePflicht ~~~ unverzueglich
    weiter ~~~ mitteilung

    style keinePflicht fill:#fff3cd,stroke:#c9a227
    style weiter fill:#d4edda,stroke:#2d8a4a
    style uebertragen fill:#d4edda,stroke:#2d8a4a
    style aufgegeben fill:#f8d7da,stroke:#c0392b
`;export{e as default};