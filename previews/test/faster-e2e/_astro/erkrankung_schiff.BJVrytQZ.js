var e=`---
summary: "Der Meldeweg bei einem Erkrankungsfall oder sonstigen Anzeichen einer erheblichen Gefahr für die öffentliche Gesundheit an Bord eines Schiffes nach §§14, 16 und 17 IGV-DG: Meldung über Hafenaufsicht und Hafenärztlichen Dienst an das Gesundheitsamt, mögliche Umleitung in einen Hafen mit IGV-Kapazitäten und Übermittlung an die Landesbehörde."
nodes: {
  "start": {
    "details": "Die Schiffsführung erfährt, dass eine Person an Bord ist, bei der klinische Anzeichen auf eine übertragbare Krankheit hindeuten, die die öffentliche Gesundheit erheblich gefährdet, oder dass sonstige Anzeichen für eine erhebliche Gefahr bestehen. Das gilt auch auf Inlandsreisen.",
    "refs": [
      { "label": "§16 I S.1", "href": "{{ELI}}#art-z16_abs-z1" },
      { "label": "§16 I S.2", "href": "{{ELI}}#art-z16_abs-z1" }
    ]
  },
  "meldung": {
    "details": "Unverzügliche Meldung mit Mindestangaben: Name und Kennung des Schiffes, Start- und Bestimmungshafen, voraussichtliche Ankunftszeit, Zahl der Personen an Bord, Zahl und Art der vermuteten Krankheitsfälle, Art der Gefahr (soweit bekannt).",
    "refs": [{ "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" }]
  },
  "keine": {
    "details": "Keine Umleitungsanordnung.",
    "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "verstaendigen": {
    "details": "Die Schiffsführung verständigt rechtzeitig den Hafen mit Kapazitäten, den sie anzulaufen beabsichtigt; § 16 gilt entsprechend.",
    "refs": [{ "label": "§14 II S.3", "href": "{{ELI}}#art-z14_abs-z2" }]
  },
  "weiterleiten": {
    "details": "Die Hafenaufsicht leitet die Meldung unverzüglich an den zuständigen Hafenärztlichen Dienst weiter.",
    "refs": [{ "label": "§16 III S.1", "href": "{{ELI}}#art-z16_abs-z3" }]
  },
  "eingangHAED": {
    "details": "Die Meldung kann auch vom Lotsen kommen, der bei Anhaltspunkten für eine Gefahr die Schiffsführung befragt. Der Hafenärztliche Dienst kann alle Auskünfte über die gesundheitlichen Verhältnisse an Bord verlangen.",
    "refs": [
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }
    ]
  },
  "informieren": {
    "details": "Der Hafenärztliche Dienst informiert unverzüglich das für den Hafen zuständige Gesundheitsamt.",
    "refs": [{ "label": "§16 III S.2", "href": "{{ELI}}#art-z16_abs-z3" }]
  },
  "eingangGA": {
    "details": "Das Gesundheitsamt des Hafens erhält die Meldung.",
    "refs": [{ "label": "§16 III S.2", "href": "{{ELI}}#art-z16_abs-z3" }]
  },
  "bestimmungshafen": {
    "details": "Besteht an Bord eine Gefahr, für deren Beseitigung der Bestimmungshafen nicht über die erforderlichen Einrichtungen verfügt, und ist die Weiterfahrt nicht wegen einer Funktionsstörung oder aus sonstigen Gründen unsicher?",
    "refs": [
      { "label": "§14 II S.1", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§14 II S.2", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "anordnung": {
    "details": "Die für den Ort des Bestimmungshafens zuständige Gesundheitsbehörde kann anordnen, dass das Schiff zunächst nur einen Hafen mit Kapazitäten nach Anlage 1 Teil B IGV anlaufen darf. Sie informiert unverzüglich die Behörde des neuen Bestimmungshafens.",
    "refs": [
      { "label": "§14 II S.1", "href": "{{ELI}}#art-z14_abs-z2" },
      { "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }
    ]
  },
  "landesbehoerde": {
    "details": "Bei einer übertragbaren Krankheit übermittelt das Gesundheitsamt, das die Meldung erhalten hat, sie an die zuständige Landesbehörde (§ 11 I, II IfSG entsprechend).",
    "refs": [{ "label": "§16 IV", "href": "{{ELI}}#art-z16_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph SF["Schiffsführung"]
        start(["Verdachtsfall oder<br/>Gefahr an Bord"])
        meldung["Unverzügliche Meldung"]
        keine(["Keine Umleitung"])
        verstaendigen(["Hafen mit Kapazitäten<br/>verständigen"])
    end

    subgraph HA["Zuständige Hafenaufsicht"]
        weiterleiten["Meldung weiterleiten"]
    end

    subgraph HAED["Hafenärztlicher Dienst"]
        eingangHAED["Meldung geht ein"]
        informieren["Gesundheitsamt informieren"]
    end

    subgraph GB["Gesundheitsamt / Gesundheitsbehörde am Bestimmungshafen"]
        eingangGA["Meldung geht ein"]
        bestimmungshafen{"Hafen ungeeignet,<br/>Weiterfahrt sicher?"}
        anordnung["Umleitung anordnen"]
    end

    subgraph LB["Zuständige Landesbehörde"]
        landesbehoerde(["Übermittlung bei<br/>übertragbarer Krankheit"])
    end

    start --> meldung
    meldung --> weiterleiten
    weiterleiten --> eingangHAED
    eingangHAED --> informieren
    informieren --> eingangGA
    eingangGA -.-> landesbehoerde
    eingangGA --> bestimmungshafen
    bestimmungshafen -->|Nein| keine
    bestimmungshafen -->|Ja| anordnung
    anordnung --> verstaendigen

    style keine fill:#d4edda,stroke:#2d8a4a
    style verstaendigen fill:#fff3cd,stroke:#c9a227
    style landesbehoerde fill:#d4edda,stroke:#2d8a4a
`;export{e as default};