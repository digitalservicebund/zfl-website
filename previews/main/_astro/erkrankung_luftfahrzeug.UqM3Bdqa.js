var e=`---
summary: "Der Meldeweg bei einem Erkrankungsfall oder sonstigen Anzeichen einer erheblichen Gefahr für die öffentliche Gesundheit an Bord eines Luftfahrzeugs nach §§9 und 11 IGV-DG: Meldung über Flugsicherung und Luftfahrtunternehmen an das Gesundheitsamt, mögliche Umleitung auf einen Flughafen mit IGV-Kapazitäten und Übermittlung an die Landesbehörde."
nodes: {
  "start": {
    "details": "Die Luftfahrzeugführung erfährt, dass eine Person an Bord ist, bei der klinische Anzeichen auf eine übertragbare Krankheit hindeuten, die die öffentliche Gesundheit erheblich gefährdet, oder dass sonstige Anzeichen für eine erhebliche Gefahr bestehen. Das gilt auch auf Inlandsflügen.",
    "refs": [
      { "label": "§11 I S.1", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§11 I S.2", "href": "{{ELI}}#art-z11_abs-z1" }
    ]
  },
  "meldung": {
    "details": "Unverzügliche Meldung mit Mindestangaben: Funkrufzeichen, Start- und Zielflughafen, voraussichtliche Ankunftszeit, Zahl der Personen an Bord, Zahl und Art der vermuteten Krankheitsfälle, Art der Gefahr (wenn bekannt).",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "keine": {
    "details": "Keine Umleitungsanordnung.",
    "refs": [{ "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "verstaendigen": {
    "details": "Die Luftfahrzeugführung verständigt rechtzeitig den Flughafen mit Kapazitäten, auf dem sie zu landen beabsichtigt; § 11 gilt entsprechend.",
    "refs": [{ "label": "§9 II S.3", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "weiterleiten": {
    "details": "Flugverkehrskontrollstelle und Verkehrsleitung des Luftfahrtunternehmens leiten die Meldung unverzüglich an die im Notfallplan des Flughafens festgelegten Stellen weiter.",
    "refs": [{ "label": "§11 III S.1", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "informieren": {
    "details": "Die Stellen nach dem Notfallplan informieren unverzüglich das für den Flughafen zuständige Gesundheitsamt.",
    "refs": [{ "label": "§11 III S.2", "href": "{{ELI}}#art-z11_abs-z3" }]
  },
  "eingang": {
    "details": "Auf Verlangen des Gesundheitsamts holt das Luftfahrtunternehmen, ersatzweise die Flugverkehrskontrollstelle, ergänzende Angaben über die Verhältnisse an Bord ein.",
    "refs": [{ "label": "§11 IV", "href": "{{ELI}}#art-z11_abs-z4" }]
  },
  "einrichtungen": {
    "details": "Besteht an Bord eine Gefahr, für deren Beseitigung der Zielflughafen nicht über die erforderlichen Einrichtungen verfügt, und ist der Weiterflug nicht wegen einer Funktionsstörung oder aus sonstigen Gründen unsicher?",
    "refs": [
      { "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§9 II S.2", "href": "{{ELI}}#art-z9_abs-z2" }
    ]
  },
  "anordnung": {
    "details": "Das Gesundheitsamt kann anordnen, dass das Luftfahrzeug zunächst nur auf einem Flughafen mit Kapazitäten nach Anlage 1 Teil B IGV landen darf. Es informiert unverzüglich die zuständige Gesundheitsbehörde des neuen Zielortes.",
    "refs": [
      { "label": "§9 II S.1", "href": "{{ELI}}#art-z9_abs-z2" },
      { "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  },
  "landesbehoerde": {
    "details": "Bei einer übertragbaren Krankheit übermittelt das Gesundheitsamt, das die Meldung erhalten hat, sie an die zuständige Landesbehörde (§ 11 I, II IfSG entsprechend).",
    "refs": [{ "label": "§11 V", "href": "{{ELI}}#art-z11_abs-z5" }]
  }
}
---
swimlane-beta TD
    subgraph LFF["Verantwortliche Luftfahrzeugführung"]
        start(["Verdachtsfall oder<br/>Gefahr an Bord"])
        meldung["Unverzügliche Meldung"]
        keine(["Keine Umleitung"])
        verstaendigen(["Flughafen mit<br/>Kapazitäten verständigen"])
    end

    subgraph FVK["Flugverkehrskontrollstelle und Verkehrsleitung des Luftfahrtunternehmens"]
        weiterleiten["Meldung weiterleiten"]
    end

    subgraph NFP["Stellen nach dem Notfallplan des Flughafens"]
        informieren["Gesundheitsamt informieren"]
    end

    subgraph GA["Gesundheitsamt des Zielflughafens"]
        eingang["Meldung geht ein"]
        einrichtungen{"Zielflughafen ungeeignet,<br/>Weiterflug sicher?"}
        anordnung["Umleitung anordnen"]
    end

    subgraph LB["Zuständige Landesbehörde"]
        landesbehoerde(["Übermittlung bei<br/>übertragbarer Krankheit"])
    end

    start --> meldung
    meldung --> weiterleiten
    weiterleiten --> informieren
    informieren --> eingang
    eingang --> einrichtungen
    eingang -.-> landesbehoerde
    einrichtungen -->|Nein| keine
    einrichtungen -->|Ja| anordnung
    anordnung --> verstaendigen

    style keine fill:#d4edda,stroke:#2d8a4a
    style verstaendigen fill:#fff3cd,stroke:#c9a227
    style landesbehoerde fill:#d4edda,stroke:#2d8a4a
`;export{e as default};