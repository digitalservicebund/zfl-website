var e=`---
summary: "Das Zuweisungsverfahren nach §7: Aufzeichnungen und Mitteilungen der Wettanbieter zum zuweisungsfähigen Steueraufkommen, die Festsetzung der Anteile durch die zuständige Landesbehörde und die zweckgebundene Verwendung der Zuweisung durch die Rennvereine."
nodes: {
  "aufzeichnung": {
    "details": "Im Inland ansässige Totalisatorbetreiber und Buchmacher sowie im Ausland ansässige Veranstalter von Sportwetten auf inländische Pferderennen führen für das zuweisungsfähige Steueraufkommen besondere Aufzeichnungen.",
    "refs": [{ "label": "§7 III S.1", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "mitteilung": {
    "details": "Buchmacher und ausländische Sportwettveranstalter teilen monatlich die für Wetten auf inländische Pferderennen angemeldeten und abgeführten Steuerbeträge aufgeschlüsselt mit. Die Angaben dürfen auch im Steueranmeldungsverfahren angefordert werden.",
    "refs": [
      { "label": "§7 III S.2", "href": "{{ELI}}#art-z7_abs-z3" },
      { "label": "§7 III S.3", "href": "{{ELI}}#art-z7_abs-z3" }
    ]
  },
  "offenbarung": {
    "details": "Die Finanzbehörde kann die nach § 30 AO geschützten Daten der für das Zuweisungsverfahren zuständigen Behörde offenbaren.",
    "refs": [{ "label": "§61", "href": "{{ELI}}#art-z61" }]
  },
  "ausnahme": {
    "details": "Handelt es sich um Totalisatorsteuer aus Erlaubnissen nach § 1 IV oder um Buchmacher- oder Sportwettensteuer aus Anlass von Pferderennen im Ausland?",
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "keine": {
    "details": "Dieses Aufkommen ist nicht zuweisungsfähig.",
    "refs": [{ "label": "§7 II", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "festsetzung": {
    "details": "Setzt die Anteile der Rennvereine fest (bis zu 96 % des Aufkommens der Totalisator- und Buchmachersteuer sowie der Sportwettensteuer ausländischer Veranstalter für inländische Pferderennen) und trifft die erforderlichen Bestimmungen. Die Anteile können je Rennverein unterschiedlich bemessen werden, höchstens zur Deckung seiner Nettokosten der öffentlichen Leistungsprüfungen für Pferde.",
    "refs": [
      { "label": "§7 I S.1, 3", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§7 I S.4-5", "href": "{{ELI}}#art-z7_abs-z1" }
    ]
  },
  "verwendung": {
    "details": "Die Rennvereine erhalten die Zuweisung und verwenden die Beträge zu Zwecken der öffentlichen Leistungsprüfungen für Pferde.",
    "refs": [{ "label": "§7 I S.1-2", "href": "{{ELI}}#art-z7_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph WA["Totalisatorbetreiber, Buchmacher, Sportwettveranstalter"]
        aufzeichnung(["Besondere Aufzeichnungen"])
        mitteilung["Steuerbeträge<br/>monatlich mitteilen"]
    end

    subgraph FB["Finanzbehörde"]
        offenbarung["Geschützte Daten<br/>offenbaren"]
    end

    subgraph LB["Nach Landesrecht zuständige Behörde"]
        ausnahme{"Aufkommen aus<br/>Rennen im Ausland?"}
        keine(["Nicht zuweisungsfähig"])
        festsetzung["Anteile der Rennvereine<br/>festsetzen"]
    end

    subgraph RV["Rennvereine, die einen Totalisator betreiben"]
        verwendung(["Zuweisung zweckgebunden<br/>verwenden"])
    end

    aufzeichnung --> mitteilung
    mitteilung --> offenbarung
    offenbarung --> ausnahme
    ausnahme -->|Ja| keine
    ausnahme -->|Nein| festsetzung
    festsetzung --> verwendung
    keine ~~~ festsetzung

    style keine fill:#f8d7da,stroke:#c0392b
    style verwendung fill:#d4edda,stroke:#2d8a4a
`;export{e as default};