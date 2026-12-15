var e=`---
summary: "Wie das Gesundheitsamt nach §12 IGV-DG an Daten zur Erreichbarkeit von Flugreisenden und ihren möglichen Kontaktpersonen kommt: über Aussteigekarten, über Daten der Luftfahrtunternehmen und ersatzweise über die Fluggastdatenzentralstelle."
nodes: {
  "F1": {
    "details": "Kommt das Luftfahrzeug aus einem betroffenen Gebiet und hat das Bundesministerium für Gesundheit die Aussteigekarte allgemein angeordnet?",
    "refs": [{ "label": "§12 I S.1", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "F2": {
    "details": "Wurde an Bord eine Gefahr für die öffentliche Gesundheit oder ein entsprechender Verdacht festgestellt?",
    "refs": [{ "label": "§12 III", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "GAAnordnung": {
    "details": "Das Gesundheitsamt des Zielflughafens kann anordnen, dass die Reisenden eine Aussteigekarte ausfüllen.",
    "refs": [{ "label": "§12 III S.1", "href": "{{ELI}}#art-z12_abs-z3" }]
  },
  "Karte": {
    "details": "Die Reisenden machen vor dem Verlassen des Luftfahrzeugs Angaben zum Flug und zu ihrer Erreichbarkeit in den folgenden 30 Tagen (Muster Anlage 1).",
    "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "LU": {
    "details": "Das Luftfahrtunternehmen händigt die Karten aus, hält zu Lesbarkeit und Vollständigkeit an und übergibt sie unverzüglich dem Gesundheitsamt des Zielflughafens.",
    "refs": [{ "label": "§12 II", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "F3": {
    "details": "Verlangt das nach § 25 I IfSG zuständige Gesundheitsamt Daten zur Erreichbarkeit verdächtiger oder betroffener Reisender oder ihrer möglichen Kontaktpersonen?",
    "refs": [{ "label": "§12 V", "href": "{{ELI}}#art-z12_abs-z5" }]
  },
  "Daten": {
    "details": "Das Luftfahrtunternehmen stellt die Daten unverzüglich zur Verfügung. Bei Gefahr der Einschleppung einer bedrohlichen übertragbaren Krankheit kann das Bundesministerium für Gesundheit anordnen, dass Luftfahrtunternehmen bei Flügen aus betroffenen Gebieten vorhandene Daten (u.a. Sitzpläne) bis zu 30 Tage bereithalten.",
    "refs": [
      { "label": "§12 V", "href": "{{ELI}}#art-z12_abs-z5" },
      { "label": "§12 IV", "href": "{{ELI}}#art-z12_abs-z4" }
    ]
  },
  "F4": {
    "details": "Wurden die Daten nicht, nicht rechtzeitig oder nicht vollständig übermittelt?",
    "refs": [{ "label": "§12 Va S.1", "href": "{{ELI}}#art-z12_abs-z5a" }]
  },
  "FDZ": {
    "details": "Das Gesundheitsamt kann die Fluggastdatenzentralstelle (oder die Stelle nach § 1 III FlugDaG) ersuchen; diese übermittelt vorhandene Daten unverzüglich, ohne depersonalisierte Daten.",
    "refs": [{ "label": "§12 Va S.1, 2", "href": "{{ELI}}#art-z12_abs-z5a" }]
  },
  "Verarbeitung": {
    "details": "Das Gesundheitsamt verarbeitet die Daten nur zur Erfüllung seiner Aufgaben. Auf Ersuchen der obersten Landesgesundheitsbehörde kann das Robert Koch-Institut bei Ermittlungen und Kontaktaufnahme Amtshilfe leisten. Im Schiffsverkehr gilt § 12 entsprechend.",
    "refs": [
      { "label": "§12 VI", "href": "{{ELI}}#art-z12_abs-z6" },
      { "label": "§12 VII", "href": "{{ELI}}#art-z12_abs-z7" },
      { "label": "§17 III", "href": "{{ELI}}#art-z17_abs-z3" }
    ]
  }
}
---
flowchart TD
    start(["Luftfahrzeug kommt<br/>im Inland an"])
    F1{"Aussteigekarte<br/>allgemein angeordnet?"}
    F2{"Gefahr oder Verdacht<br/>an Bord?"}
    GAAnordnung["Anordnung durch das<br/>Gesundheitsamt möglich"]
    Karte["Aussteigekarte ausfüllen"]
    LU["Übergabe der Karten<br/>an das Gesundheitsamt"]
    F3{"Gesundheitsamt<br/>verlangt Daten?"}
    KeinVerlangen(["Keine Datenanforderung"])
    Daten["Luftfahrtunternehmen<br/>stellt Daten bereit"]
    F4{"Daten fehlend, verspätet<br/>oder unvollständig?"}
    FDZ["Ersuchen an die<br/>Fluggastdatenzentralstelle"]
    Verarbeitung(["Datenverarbeitung durch<br/>das Gesundheitsamt"])

    start --> F1
    F1 -->|Nein| F2
    F2 -->|Ja| GAAnordnung
    F1 -->|Ja| Karte
    GAAnordnung -->|angeordnet| Karte
    GAAnordnung -->|"nicht<br/>angeordnet"| F3
    Karte --> LU
    F2 -->|Nein| F3
    LU --> F3
    F3 -->|Nein| KeinVerlangen
    F3 -->|Ja| Daten
    Daten --> F4
    F4 -->|Ja| FDZ
    F4 -->|Nein| Verarbeitung
    FDZ --> Verarbeitung

    style KeinVerlangen fill:#fff3cd,stroke:#c9a227
    style Verarbeitung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};