var e=`---
summary: "Der Meldeweg bei meldepflichtigen Krankheiten und Erregernachweisen nach §§6 bis 11 IfSG: Ausnahmen von der Meldepflicht, namentliche Meldung an das Gesundheitsamt binnen 24 Stunden, Übermittlung über die zuständige Landesbehörde an das Robert Koch-Institut sowie die nichtnamentliche Meldung direkt an das Robert Koch-Institut."
nodes: {
  "start": {
    "details": "Ein zur Meldung Verpflichteter (u.a. der feststellende Arzt oder der Leiter einer Untersuchungsstelle) stellt eine meldepflichtige Krankheit (§ 6) oder einen Erregernachweis (§ 7) fest.",
    "refs": [
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§6", "href": "{{ELI}}#art-z6" },
      { "label": "§7", "href": "{{ELI}}#art-z7" }
    ]
  },
  "nichtnamentlich": {
    "details": "Ist der Nachweis nichtnamentlich zu melden?",
    "refs": [
      { "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" },
      { "label": "§7 IV", "href": "{{ELI}}#art-z7_abs-z4" }
    ]
  },
  "ausnahme8II": {
    "details": "Ist der Meldepflichtige im Not- oder Rettungsdienst tätig und wurde der Patient unverzüglich in eine ärztlich geleitete Einrichtung gebracht, oder ist er eine Person nach § 8 I Nr. 5 bis 7 und wurde ein Arzt hinzugezogen?",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "ausnahme8III": {
    "details": "Liegt ein Nachweis vor, dass die Meldung bereits erfolgte, oder wurde bei einer Erkrankung der Verdacht bereits gemeldet und wurden keine anderen Angaben erhoben?",
    "refs": [{ "label": "§8 III", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "meldung": {
    "details": "Namentliche Meldung mit den Angaben nach § 9 I bzw. II an das Gesundheitsamt (u.a. des Aufenthaltsorts): unverzüglich, so dass sie dort spätestens 24 Stunden nach Kenntniserlangung vorliegt. Die Meldung darf nicht wegen fehlender Angaben verzögert werden.",
    "refs": [
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§9 IV", "href": "{{ELI}}#art-z9_abs-z4" },
      { "label": "§9 III S.1, 2", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  },
  "nachmeldung": {
    "details": "Nachmeldung oder Korrektur unverzüglich, auch die Angabe, wenn sich ein Verdacht nicht bestätigt.",
    "refs": [{ "label": "§9 III S.3, 5", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "eingang": {
    "details": "Die Meldung liegt vor; das Gesundheitsamt kann Auskunft über die Pflichtangaben verlangen.",
    "refs": [{ "label": "§9 III S.4", "href": "{{ELI}}#art-z9_abs-z3" }]
  },
  "bewertung": {
    "details": "Das zuständige Gesundheitsamt (Hauptwohnung) bewertet die Meldung anhand der Falldefinitionen des RKI, vervollständigt sie bis zum folgenden Arbeitstag, führt sie ggf. zusammen und übermittelt sie.",
    "refs": [
      { "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" },
      { "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" },
      { "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" }
    ]
  },
  "landesbehoerde": {
    "details": "Übermittelt spätestens am folgenden Arbeitstag an das RKI. Einen Verdacht nach § 6 I Nr. 3 übermittelt das Gesundheitsamt unverzüglich, er wird weiter an das Paul-Ehrlich-Institut übermittelt.",
    "refs": [
      { "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§11 IV", "href": "{{ELI}}#art-z11_abs-z4" }
    ]
  },
  "rkiNN": {
    "details": "Die Meldung geht direkt an das Robert Koch-Institut: bei § 7 III binnen 2 Wochen nach Kenntnis, bei § 7 IV spätestens 24 Stunden nach Kenntnis.",
    "refs": [
      { "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }
    ]
  },
  "rki": {
    "details": "Frühere Übermittlungen werden ggf. berichtigt oder ergänzt.",
    "refs": [{ "label": "§11 I S.4", "href": "{{ELI}}#art-z11_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph MP["Meldepflichtige Person"]
        start(["Meldepflichtiger Befund<br/>festgestellt"])
        nichtnamentlich{"Nichtnamentlich<br/>zu melden?"}
        ausnahme8II{"Rettungsdienst oder<br/>Arzt hinzugezogen?"}
        ausnahme8III{"Bereits gemeldet?"}
        keine(["Keine Meldepflicht"])
        meldung["Namentliche Meldung"]
        nachmeldung["Nachmeldung, Korrektur"]
    end

    subgraph GA["Gesundheitsamt"]
        eingang["Eingang der Meldung"]
        bewertung["Bewertung und Übermittlung"]
    end

    subgraph LB["Zuständige Landesbehörde"]
        landesbehoerde["Übermittlung an das RKI"]
    end

    subgraph RKI["Robert Koch-Institut"]
        rkiNN(["Nichtnamentliche Meldung"])
        rki(["Daten liegen vor"])
    end

    start --> ausnahme8II
    ausnahme8II -->|Ja| keine
    ausnahme8II -->|Nein| ausnahme8III
    ausnahme8III -->|Ja| keine
    ausnahme8III -->|Nein| nichtnamentlich
    nichtnamentlich -->|"Ja: direkt"| rkiNN
    nichtnamentlich -->|"Nein: namentlich"| meldung
    meldung --> eingang
    meldung -.-> nachmeldung
    eingang --> bewertung
    nachmeldung -.-> bewertung
    bewertung --> landesbehoerde
    landesbehoerde --> rki
    keine ~~~ nichtnamentlich
    rkiNN ~~~ rki

    style keine fill:#d4edda,stroke:#2d8a4a
    style rkiNN fill:#d4edda,stroke:#2d8a4a
    style rki fill:#d4edda,stroke:#2d8a4a
`;export{e as default};