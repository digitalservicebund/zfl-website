var e=`---
summary: "Wann der Drittschuldner nach der Überweisung einer gepfändeten Geldforderung an den Gläubiger leisten darf: Monatsfristen bei Kontoguthaben, Gemeinschaftskonten und nicht wiederkehrenden Vergütungen sowie Hinterlegung bei mehrfacher Pfändung."
nodes: {
  "start": {
    "refs": [{ "label": "§835 III S.1", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "natPerson": {
    "details": "Ist der Schuldner eine natürliche Person?",
    "refs": [{ "label": "§835 III S.2, IV", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "konto": {
    "details": "Ist ein Guthaben bei einem Kreditinstitut gepfändet?",
    "refs": [{ "label": "§835 III S.2", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "kontoFrist": {
    "details": "Leistung an den Gläubiger oder Hinterlegung erst 1 Monat nach Zustellung des Überweisungsbeschlusses an den Drittschuldner. Beim Gemeinschaftskonto kann der Schuldner innerhalb der Frist die Übertragung seines Kopfteils auf ein Einzelkonto verlangen.",
    "refs": [
      { "label": "§835 III S.2", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" },
      { "label": "§850l II", "href": "https://www.gesetze-im-internet.de/zpo/__850l.html" }
    ]
  },
  "kuenftig": {
    "details": "Bei künftigem Guthaben darf erst 1 Monat nach der Gutschrift geleistet werden: auf Antrag durch Anordnung des Vollstreckungsgerichts, beim Gemeinschaftskonto kraft Gesetzes.",
    "refs": [
      { "label": "§835 III S.2", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" },
      { "label": "§850l I S.2", "href": "https://www.gesetze-im-internet.de/zpo/__850l.html" }
    ]
  },
  "verguetung": {
    "details": "Ist eine nicht wiederkehrend zahlbare Vergütung für persönlich geleistete Arbeiten oder Dienste oder sind sonstige Einkünfte gepfändet, die kein Arbeitseinkommen sind?",
    "refs": [{ "label": "§835 IV", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "verguetungFrist": {
    "details": "Leistung an den Gläubiger oder Hinterlegung erst 1 Monat nach Zustellung des Überweisungsbeschlusses.",
    "refs": [{ "label": "§835 IV", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "mehrfach": {
    "details": "Ist die Forderung für mehrere Gläubiger gepfändet?",
    "refs": [{ "label": "§853", "href": "https://www.gesetze-im-internet.de/zpo/__853.html" }]
  },
  "hinterlegung": {
    "details": "Der Drittschuldner darf, auf Verlangen eines Überweisungsgläubigers muss er beim Amtsgericht hinterlegen, dessen Beschluss zuerst zugestellt wurde. Er zeigt dabei die Sachlage an und händigt die Beschlüsse aus.",
    "refs": [{ "label": "§853", "href": "https://www.gesetze-im-internet.de/zpo/__853.html" }]
  },
  "zahlung": {
    "details": "Der Drittschuldner ist geschützt, solange der Beschluss nicht aufgehoben und ihm die Aufhebung nicht bekannt ist.",
    "refs": [{ "label": "§836 II", "href": "https://www.gesetze-im-internet.de/zpo/__836.html" }]
  }
}
---
flowchart TD
    start(["Zustellung des<br/>Überweisungsbeschlusses"])
    natPerson{"Schuldner natürliche Person?"}
    konto{"Kontoguthaben gepfändet?"}
    kontoFrist["Leistung erst nach 1 Monat"]
    kuenftig["Künftiges Guthaben: erst<br/>1 Monat nach Gutschrift"]
    verguetung{"Nicht wiederkehrende<br/>Vergütung oder Einkünfte?"}
    verguetungFrist["Leistung erst nach 1 Monat"]
    mehrfach{"Mehrfach gepfändet?"}
    hinterlegung(["Hinterlegung"])
    zahlung(["Leistung an den Gläubiger"])

    start --> natPerson
    natPerson -->|Ja| konto
    natPerson -->|Nein| mehrfach
    konto -->|Ja| kontoFrist
    kontoFrist --> kuenftig
    kuenftig --> mehrfach
    konto -->|Nein| verguetung
    verguetung -->|Ja| verguetungFrist
    verguetung -->|Nein| mehrfach
    verguetungFrist --> mehrfach
    mehrfach -->|Ja| hinterlegung
    mehrfach -->|Nein| zahlung

    style zahlung fill:#d4edda,stroke:#2d8a4a
    style hinterlegung fill:#fff3cd,stroke:#c9a227
`;export{e as default};