var e=`---
summary: "Die behördliche Überwachung von Anbauvereinigungen nach dem KCanG: Meldungen der Anbauvereinigung zu Gesundheitsrisiken oder abhandengekommenem Cannabis, Kontrollen und Stichproben der Behörde, die abgestuften Anordnungen bei begründetem Verdacht und deren Aufhebung."
nodes: {
  "risiko": {
    "details": "Die Anbauvereinigung weiß oder vermutet ein über typische Gefahren hinausgehendes Gesundheitsrisiko des weitergegebenen Cannabis.",
    "refs": [{ "label": "§26 IV S.1", "href": "{{ELI}}#art-z26_abs-z4" }]
  },
  "abhanden": {
    "refs": [{ "label": "§26 V S.1", "href": "{{ELI}}#art-z26_abs-z5" }]
  },
  "berichte": {
    "details": "Jahresmeldungen bis 31.01., Aufzeichnungen auf Verlangen.",
    "refs": [
      { "label": "§26 II S.1", "href": "{{ELI}}#art-z26_abs-z2" },
      { "label": "§26 III", "href": "{{ELI}}#art-z26_abs-z3" }
    ]
  },
  "meldungRisiko": {
    "details": "Informiert unverzüglich die Behörde.",
    "refs": [{ "label": "§26 IV S.1", "href": "{{ELI}}#art-z26_abs-z4" }]
  },
  "eigeneMassnahmen": {
    "details": "Trifft unverzüglich Maßnahmen: Mitglieder informieren, Rückruf, Rücknahme, Vernichtung.",
    "refs": [{ "label": "§26 IV S.2", "href": "{{ELI}}#art-z26_abs-z4" }]
  },
  "meldungAbh": {
    "details": "Informiert unverzüglich die Behörde; bei Selbstbelastung besteht ein Auskunftsverweigerungsrecht.",
    "refs": [{ "label": "§26 V", "href": "{{ELI}}#art-z26_abs-z5" }]
  },
  "ergaenzend": {
    "refs": [{ "label": "§27 II S.2", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "umsetzung": {
    "details": "Setzt die Anordnung um; Widerspruch und Klage haben keine aufschiebende Wirkung.",
    "refs": [{ "label": "§27 VI", "href": "{{ELI}}#art-z27_abs-z6" }]
  },
  "darlegung": {
    "details": "Legt schlüssig dar, dass wirksame Maßnahmen zur Einhaltung getroffen wurden.",
    "refs": [{ "label": "§27 V", "href": "{{ELI}}#art-z27_abs-z5" }]
  },
  "kontrolle": {
    "details": "Regelmäßige und anlassbezogene Kontrollen vor Ort und Stichproben, mit Befugnissen der Behörde sowie Duldungs- und Mitwirkungspflichten.",
    "refs": [
      { "label": "§27 I", "href": "{{ELI}}#art-z27_abs-z1" },
      { "label": "§28", "href": "{{ELI}}#art-z28" },
      { "label": "§29", "href": "{{ELI}}#art-z29" }
    ]
  },
  "nachfrage": {
    "details": "Sind ergänzende Informationen zur Risikoprüfung nötig?",
    "refs": [{ "label": "§27 II S.2", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "verdacht": {
    "details": "Besteht ein begründeter Verdacht auf einen Verstoß gegen Anforderungen, Schutzvorgaben oder Auflagen?",
    "refs": [{ "label": "§27 III S.1", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "keineMassnahme": {
    "details": "Keine Anordnung, weitere Überwachung."
  },
  "rasch": {
    "details": "Risikobewertung: Erfordert das Gesundheitsrisiko ein rasches Eingreifen?",
    "refs": [{ "label": "§27 IV", "href": "{{ELI}}#art-z27_abs-z4" }]
  },
  "anordnung": {
    "details": "Weitergabe erst bei Konformität, Prüfpflicht, Warnung, Beseitigung von Werbung.",
    "refs": [{ "label": "§27 III Nr.1, 2, 7, 8", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "eingriff": {
    "details": "Zusätzlich vorübergehendes Anbau- oder Weitergabeverbot, Rückruf, Sicherstellung und Vernichtung, Untersagung.",
    "refs": [{ "label": "§27 III Nr.3-6", "href": "{{ELI}}#art-z27_abs-z3" }]
  },
  "behoerdeWarnt": {
    "details": "Unterbleiben die Maßnahmen der Anbauvereinigung oder erfolgen sie nicht rechtzeitig, warnt die Behörde selbst die Öffentlichkeit oder die Mitglieder.",
    "refs": [{ "label": "§27 II S.3", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "aufhebung": {
    "refs": [{ "label": "§27 V", "href": "{{ELI}}#art-z27_abs-z5" }]
  },
  "hinweise": {
    "details": "Beschwerden und Hinweise über Anbauvereinigungen.",
    "refs": [{ "label": "§27 II S.1", "href": "{{ELI}}#art-z27_abs-z2" }]
  },
  "gewarnt": {
    "details": "Werden gewarnt bzw. das Cannabis wird zurückgerufen."
  }
}
---
swimlane-beta TD
    subgraph AV["Anbauvereinigung"]
        risiko(["Gesundheitsrisiko bekannt<br/>oder vermutet"])
        abhanden(["Verdacht auf Abhandenkommen<br/>oder unerlaubte Weitergabe"])
        berichte(["Jahresmeldungen und<br/>Aufzeichnungen"])
        meldungRisiko["Meldung an die Behörde"]
        eigeneMassnahmen["Eigene Maßnahmen"]
        meldungAbh["Meldung an die Behörde"]
        ergaenzend["Ergänzende Informationen"]
        umsetzung["Umsetzung der Anordnung"]
        darlegung["Darlegung wirksamer<br/>Maßnahmen"]
    end

    subgraph BH["Zuständige Behörde"]
        kontrolle["Kontrollen und Stichproben"]
        nachfrage{"Ergänzende Informationen<br/>nötig?"}
        verdacht{"Begründeter Verdacht<br/>auf Verstoß?"}
        keineMassnahme(["Keine Anordnung"])
        rasch{"Rasches Eingreifen<br/>erforderlich?"}
        anordnung["Anordnungen"]
        eingriff["Weitergehende Eingriffe"]
        behoerdeWarnt["Warnung durch die Behörde"]
        aufhebung(["Widerruf oder Änderung<br/>der Maßnahme"])
    end

    subgraph MG["Mitglieder / Öffentlichkeit"]
        hinweise(["Beschwerden und Hinweise"])
        gewarnt(["Warnung oder Rückruf"])
    end

    risiko --> meldungRisiko
    risiko --> eigeneMassnahmen
    eigeneMassnahmen -.-> gewarnt
    eigeneMassnahmen -.->|"unterbleibt oder<br/>verspätet"| behoerdeWarnt
    behoerdeWarnt --> gewarnt
    meldungRisiko --> nachfrage
    nachfrage -->|Ja| ergaenzend
    nachfrage -->|Nein| verdacht
    ergaenzend --> verdacht
    abhanden --> meldungAbh
    meldungAbh --> kontrolle
    berichte -.-> kontrolle
    hinweise -.-> kontrolle
    kontrolle --> verdacht
    verdacht -->|Nein| keineMassnahme
    verdacht -->|Ja| rasch
    rasch -->|Nein| anordnung
    rasch -->|Ja| eingriff
    anordnung --> umsetzung
    eingriff --> umsetzung
    umsetzung --> darlegung
    darlegung --> aufhebung
    meldungRisiko ~~~ abhanden
    ergaenzend ~~~ meldungAbh
    abhanden ~~~ berichte

    style aufhebung fill:#d4edda,stroke:#2d8a4a
    style keineMassnahme fill:#d4edda,stroke:#2d8a4a
    style eingriff fill:#f8d7da,stroke:#c0392b
    style anordnung fill:#fff3cd,stroke:#c9a227
`;export{e as default};