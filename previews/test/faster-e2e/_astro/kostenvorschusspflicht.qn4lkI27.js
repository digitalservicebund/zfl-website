var e=`---
summary: "Das Prüfschema, ob eine Klage nach § 12 GKG erst nach Zahlung der Verfahrensgebühr zugestellt wird, welche Ausnahmen nach §§ 12 und 14 GKG (u.a. Prozesskostenhilfe) die Vorschusspflicht entfallen lassen und wann ein Auslagenvorschuss nach § 17 GKG hinzukommt."
nodes: {
  "START": {
    "details": "Eine Klage in einem bürgerlichen Rechtsstreit wird eingereicht.",
    "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "AUSNAHME12": {
    "details": "Greift eine Ausnahme des § 12 II ein: Widerklage, europäisches Bagatellverfahren, Arbeitnehmererfindungs-Patentstreit oder Restitutionsklage nach § 580 Nr.8 ZPO?",
    "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "ZUSTELLUNG_OHNE": {
    "details": "Die Zustellung erfolgt ohne vorherige Zahlung.",
    "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "AUSNAHME14": {
    "details": "Liegt ein Ausnahmetatbestand des § 14 vor?"
  },
  "KEINE_ABHAENGIG1": {
    "details": "Prozesskostenhilfe ist bewilligt: §§ 12, 13 gelten nicht, keine Abhängigmachung.",
    "refs": [{ "label": "§14 Nr.1", "href": "{{ELI}}#art-z14" }]
  },
  "KEINE_ABHAENGIG2": {
    "details": "Dem Antragsteller steht Gebührenfreiheit zu: §§ 12, 13 gelten nicht, keine Abhängigmachung.",
    "refs": [{ "label": "§14 Nr.2", "href": "{{ELI}}#art-z14" }]
  },
  "KEINE_ABHAENGIG3": {
    "details": "Die Rechtsverfolgung ist nicht aussichtslos oder mutwillig, und Zahlungsschwierigkeiten oder ein drohender Schaden durch Verzögerung sind glaubhaft gemacht: §§ 12, 13 gelten nicht, keine Abhängigmachung.",
    "refs": [{ "label": "§14 Nr.3", "href": "{{ELI}}#art-z14" }]
  },
  "GRUNDSATZ": {
    "details": "Die Klage soll erst nach Zahlung der Verfahrensgebühr zugestellt werden.",
    "refs": [{ "label": "§12 I S.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "ERWEITERUNG": {
    "details": "Wird der Klageantrag später erweitert?"
  },
  "KEINE_HANDLUNG": {
    "details": "Vor Zahlung der Gebühr erfolgt keine weitere gerichtliche Handlung, auch in der Rechtsmittelinstanz.",
    "refs": [{ "label": "§12 I S.2", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "AUSLAGEN": {
    "details": "Wird zusätzlich eine mit Auslagen verbundene Handlung beantragt?"
  },
  "VORSCHUSS_AUSLAGEN": {
    "details": "Der Antragsteller muss einen kostendeckenden Vorschuss zahlen; das Gericht soll die Vornahme der Handlung davon abhängig machen.",
    "refs": [{ "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" }]
  },
  "FORTDAUER": {
    "details": "Die Vorschusspflicht bleibt bestehen, auch wenn die Kosten später einem anderen auferlegt oder von einem anderen übernommen werden.",
    "refs": [{ "label": "§18", "href": "{{ELI}}#art-z18" }]
  }
}
---
flowchart TD
    START(["Klage eingereicht"])
    AUSNAHME12{"Sonderfall ohne<br/>Vorauszahlung?"}
    ZUSTELLUNG_OHNE["Zustellung ohne<br/>vorherige Zahlung"]
    AUSNAHME14{"Befreiung von der<br/>Abhängigmachung?"}
    KEINE_ABHAENGIG1["Keine Abhängigmachung"]
    KEINE_ABHAENGIG2["Keine Abhängigmachung"]
    KEINE_ABHAENGIG3["Keine Abhängigmachung"]
    GRUNDSATZ["Zustellung erst<br/>nach Zahlung"]
    ERWEITERUNG{"Klageerweiterung?"}
    KEINE_HANDLUNG["Keine Handlung<br/>vor Zahlung"]
    ZAHLUNG_ERFOLGT["Verfahrensgebühr wird gezahlt"]
    ZUSTELLUNG_MIT["Klage wird zugestellt"]
    AUSLAGEN{"Auslagenpflichtige<br/>Handlung beantragt?"}
    VORSCHUSS_AUSLAGEN["Auslagenvorschuss"]
    KEIN_AUSLAGENVORSCHUSS["Kein Auslagenvorschuss"]
    FORTDAUER(["Vorschusspflicht<br/>bleibt bestehen"])

    START --> AUSNAHME12
    AUSNAHME12 -->|Ja| ZUSTELLUNG_OHNE
    AUSNAHME12 -->|Nein| AUSNAHME14
    AUSNAHME14 -->|"PKH bewilligt"| KEINE_ABHAENGIG1
    AUSNAHME14 -->|"Gebührenfreiheit"| KEINE_ABHAENGIG2
    AUSNAHME14 -->|"Glaubhaftmachung"| KEINE_ABHAENGIG3
    AUSNAHME14 -->|"Keine Ausnahme"| GRUNDSATZ
    GRUNDSATZ --> ERWEITERUNG
    ERWEITERUNG -->|Ja| KEINE_HANDLUNG
    ERWEITERUNG -->|Nein| ZAHLUNG_ERFOLGT
    KEINE_HANDLUNG --> ZAHLUNG_ERFOLGT
    ZAHLUNG_ERFOLGT --> ZUSTELLUNG_MIT
    ZUSTELLUNG_MIT --> AUSLAGEN
    AUSLAGEN -->|Ja| VORSCHUSS_AUSLAGEN
    AUSLAGEN -->|Nein| KEIN_AUSLAGENVORSCHUSS
    ZUSTELLUNG_OHNE --> FORTDAUER
    KEINE_ABHAENGIG1 --> FORTDAUER
    KEINE_ABHAENGIG2 --> FORTDAUER
    KEINE_ABHAENGIG3 --> FORTDAUER
    VORSCHUSS_AUSLAGEN --> FORTDAUER
    KEIN_AUSLAGENVORSCHUSS --> FORTDAUER

    style ZUSTELLUNG_OHNE fill:#d4edda,stroke:#2d8a4a
    style KEINE_ABHAENGIG1 fill:#d4edda,stroke:#2d8a4a
    style KEINE_ABHAENGIG2 fill:#d4edda,stroke:#2d8a4a
    style KEINE_ABHAENGIG3 fill:#d4edda,stroke:#2d8a4a
    style GRUNDSATZ fill:#f8d7da,stroke:#c0392b
    style VORSCHUSS_AUSLAGEN fill:#f8d7da,stroke:#c0392b
    style FORTDAUER fill:#fff3cd,stroke:#c9a227
`;export{e as default};