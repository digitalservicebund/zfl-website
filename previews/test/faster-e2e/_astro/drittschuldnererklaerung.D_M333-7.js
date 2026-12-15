var e=`---
summary: "Wann der Drittschuldner nach einer Forderungspfändung eine Erklärung abgeben muss, welche Angaben sie enthält, wem gegenüber sie abgegeben werden kann und was bei Nichterfüllung folgt."
nodes: {
  "start": {
    "details": "Der Pfändungsbeschluss wird dem Drittschuldner zugestellt.",
    "refs": [{ "label": "§829 III", "href": "https://www.gesetze-im-internet.de/zpo/__829.html" }]
  },
  "aufforderung": {
    "details": "Wurde die Aufforderung zur Erklärung zusammen mit dem Pfändungsbeschluss übermittelt?",
    "refs": [{ "label": "§840 II S.1", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  },
  "keinePflicht": {
    "details": "Ohne Aufforderung besteht keine Erklärungspflicht nach § 840 I.",
    "refs": [{ "label": "§840 I", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  },
  "frist": {
    "details": "Die Frist beträgt 2 Wochen ab Zustellung des Pfändungsbeschlusses. Die Erklärung kann gegenüber dem Gläubiger oder innerhalb der Frist gegenüber dem Gerichtsvollzieher abgegeben werden. Wird sie bei der Zustellung nach § 193 abgegeben, wird sie in die Zustellungsurkunde aufgenommen und ist vom Drittschuldner zu unterschreiben.",
    "refs": [
      { "label": "§840 I", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" },
      { "label": "§840 III S.1", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" },
      { "label": "§193", "href": "https://www.gesetze-im-internet.de/zpo/__193.html" },
      { "label": "§840 III S.2", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }
    ]
  },
  "inhalt": {
    "details": "Der Drittschuldner erklärt dem Gläubiger: 1. ob und inwieweit er die Forderung als begründet anerkennt und zur Zahlung bereit ist, 2. ob und welche Ansprüche andere Personen an die Forderung machen, 3. ob und wegen welcher Ansprüche die Forderung bereits für andere Gläubiger gepfändet ist.",
    "refs": [{ "label": "§840 I Nr. 1-3", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  },
  "konto": {
    "details": "Ist Guthaben auf einem Konto gepfändet?",
    "refs": [{ "label": "§840 I Nr. 4, 5", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  },
  "kontoAngaben": {
    "details": "Zusätzlich: 4. ob in den letzten 12 Monaten für das Konto die Unpfändbarkeit des Guthabens nach § 907 festgesetzt wurde, 5. ob es ein Pfändungsschutzkonto (§ 850k) oder ein Gemeinschaftskonto (§ 850l) ist; beim Gemeinschaftskonto auch, ob der Schuldner nur gemeinsam mit anderen verfügungsbefugt ist.",
    "refs": [
      { "label": "§907", "href": "https://www.gesetze-im-internet.de/zpo/__907.html" },
      { "label": "§850k", "href": "https://www.gesetze-im-internet.de/zpo/__850k.html" },
      { "label": "§850l", "href": "https://www.gesetze-im-internet.de/zpo/__850l.html" },
      { "label": "§840 I Nr. 4, 5", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }
    ]
  },
  "erfuellt": {
    "details": "Hat der Drittschuldner seine Erklärungspflicht fristgerecht erfüllt?",
    "refs": [{ "label": "§840 II S.2", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  },
  "haftung": {
    "details": "Der Drittschuldner haftet dem Gläubiger für den aus der Nichterfüllung seiner Verpflichtung entstehenden Schaden.",
    "refs": [{ "label": "§840 II S.2", "href": "https://www.gesetze-im-internet.de/zpo/__840.html" }]
  }
}
---
flowchart TD
    start(["Zustellung des Pfändungsbeschlusses"])
    aufforderung{"Zur Erklärung aufgefordert?"}
    keinePflicht(["Keine Erklärungspflicht"])
    frist["Erklärung binnen 2 Wochen"]
    inhalt["Angaben zur Forderung"]
    konto{"Kontoguthaben gepfändet?"}
    kontoAngaben["Zusätzliche Angaben zum Konto"]
    erfuellt{"Fristgerecht erklärt?"}
    ok(["Erklärungspflicht erfüllt"])
    haftung(["Haftung für Schaden"])

    start --> aufforderung
    aufforderung -->|Nein| keinePflicht
    aufforderung -->|Ja| frist
    frist --> inhalt
    inhalt --> konto
    konto -->|Ja| kontoAngaben
    konto -->|Nein| erfuellt
    kontoAngaben --> erfuellt
    erfuellt -->|Ja| ok
    erfuellt -->|Nein| haftung

    style ok fill:#d4edda,stroke:#2d8a4a
    style haftung fill:#f8d7da,stroke:#c0392b
    style keinePflicht fill:#fff3cd,stroke:#c9a227
`;export{e as default};