var e=`---
summary: "Die Auswirkung eines Prozesskostenhilfeantrags auf die Kostenerhebung nach §§ 28, 14 und 31 GKG: von der gebührenfreien Bewilligungsprüfung über die entfallende Vorschusspflicht bis zur Haftung als Entscheidungsschuldner und möglichen Kostenrückzahlung."
nodes: {
  "START": {
    "details": "Antrag auf Bewilligung von Prozesskostenhilfe, gegebenenfalls einschließlich grenzüberschreitender Prozesskostenhilfe."
  },
  "KEINEGEBUEHR": {
    "details": "Für das Bewilligungsverfahren selbst entsteht keine Gerichtsgebühr.",
    "refs": [{ "label": "KV Nr. 1900", "href": "{{ELI}}#anlagen-n1_anlage-n1" }]
  },
  "BEWILLIGUNG": {
    "details": "Wird die Prozesskostenhilfe bewilligt?"
  },
  "ABLEHNUNG_RUECKNAHME": {
    "details": "Wird der Antrag zurückgenommen oder vom Gericht abgelehnt, oder wird bei grenzüberschreitender Prozesskostenhilfe die Übermittlung oder das Ersuchen abgelehnt?",
    "refs": [{ "label": "§28 III", "href": "{{ELI}}#art-z28_abs-z3" }]
  },
  "ANTRAGSTELLER_HAFTET": {
    "details": "Der Antragsteller schuldet die Auslagen des Verfahrens über die Prozesskostenhilfe.",
    "refs": [{ "label": "§28 III Nr.1, Nr.2", "href": "{{ELI}}#art-z28_abs-z3" }]
  },
  "KEINE_ABHAENGIGMACHUNG": {
    "details": "Die Rechtsverfolgung wird nicht von einer Vorschusszahlung abhängig gemacht; §§ 12, 13 gelten nicht.",
    "refs": [{ "label": "§14 Nr.1", "href": "{{ELI}}#art-z14" }]
  },
  "ENTSCHEIDUNGSSCHULDNER": {
    "details": "Haftet der Empfänger der Prozesskostenhilfe als Entscheidungsschuldner nach § 29 Nr.1 für die Verfahrenskosten?",
    "refs": [{ "label": "§31 III", "href": "{{ELI}}#art-z31_abs-z3" }]
  },
  "KEINE_HAFTUNG_GEGNER": {
    "details": "Die Haftung eines anderen Kostenschuldners darf nicht geltend gemacht werden; bereits gezahlte Kosten sind zurückzuzahlen.",
    "refs": [{ "label": "§31 III S.1", "href": "{{ELI}}#art-z31_abs-z3" }]
  },
  "NORMALE_HAFTUNG": {
    "details": "Die Kostenhaftung nach § 29 bleibt bestehen."
  },
  "AUSNAHME_JVEG": {
    "details": "Handelt es sich um eine Zahlung nach § 13 I, III JVEG, und hat die Partei mit Prozesskostenhilfe der besonderen Vergütung zugestimmt?",
    "refs": [{ "label": "§31 III S.1", "href": "{{ELI}}#art-z31_abs-z3" }]
  }
}
---
flowchart TD
    START(["Antrag auf<br/>Prozesskostenhilfe"])
    KEINEGEBUEHR["Keine Gerichtsgebühr für<br/>das Bewilligungsverfahren"]
    BEWILLIGUNG{"Bewilligt?"}
    ABLEHNUNG_RUECKNAHME{"Rücknahme oder<br/>Ablehnung?"}
    ANTRAGSTELLER_HAFTET(["Antragsteller schuldet<br/>die Auslagen"])
    KEINE_ABHAENGIGMACHUNG["Kein Vorschuss nötig"]
    ENTSCHEIDUNGSSCHULDNER{"Haftung als<br/>Entscheidungsschuldner?"}
    KEINE_HAFTUNG_GEGNER["Keine Inanspruchnahme<br/>anderer Kostenschuldner"]
    NORMALE_HAFTUNG(["Normale Kostenhaftung"])
    AUSNAHME_JVEG{"Zahlung nach JVEG<br/>mit Zustimmung?"}
    RUECKZAHLUNG_AUSGESCHLOSSEN(["Rückzahlung insoweit<br/>ausgeschlossen"])
    RUECKZAHLUNG(["Bereits erhobene Kosten<br/>werden zurückgezahlt"])

    START --> KEINEGEBUEHR
    KEINEGEBUEHR --> BEWILLIGUNG
    BEWILLIGUNG -->|Nein| ABLEHNUNG_RUECKNAHME
    ABLEHNUNG_RUECKNAHME -->|Ja| ANTRAGSTELLER_HAFTET
    BEWILLIGUNG -->|Ja| KEINE_ABHAENGIGMACHUNG
    KEINE_ABHAENGIGMACHUNG --> ENTSCHEIDUNGSSCHULDNER
    ENTSCHEIDUNGSSCHULDNER -->|Ja| KEINE_HAFTUNG_GEGNER
    ENTSCHEIDUNGSSCHULDNER -->|Nein| NORMALE_HAFTUNG
    KEINE_HAFTUNG_GEGNER --> AUSNAHME_JVEG
    AUSNAHME_JVEG -->|Ja| RUECKZAHLUNG_AUSGESCHLOSSEN
    AUSNAHME_JVEG -->|Nein| RUECKZAHLUNG

    style KEINE_ABHAENGIGMACHUNG fill:#d4edda,stroke:#2d8a4a
    style KEINE_HAFTUNG_GEGNER fill:#d4edda,stroke:#2d8a4a
    style RUECKZAHLUNG fill:#d4edda,stroke:#2d8a4a
    style ANTRAGSTELLER_HAFTET fill:#f8d7da,stroke:#c0392b
    style NORMALE_HAFTUNG fill:#fff3cd,stroke:#c9a227
    style RUECKZAHLUNG_AUSGESCHLOSSEN fill:#fff3cd,stroke:#c9a227
`;export{e as default};