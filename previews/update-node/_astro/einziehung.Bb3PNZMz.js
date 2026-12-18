var e=`---
summary: "Die Wahl zwischen Überweisung zur Einziehung und an Zahlungs statt sowie die Rechte und Pflichten des Gläubigers bei der Einziehung einer gepfändeten Forderung: Auskunft des Schuldners, Klage mit Streitverkündung, Haftung bei Verzögerung und Verzicht."
nodes: {
  "wahl": {
    "details": "Der Gläubiger wählt, ob ihm die gepfändete Geldforderung zur Einziehung oder an Zahlungs statt zum Nennwert überwiesen wird.",
    "refs": [{ "label": "§835 I", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "zahlungsstatt": {
    "details": "Bei Überweisung an Zahlungs statt zum Nennwert geht die Forderung auf den Gläubiger über; soweit sie besteht, gilt er als befriedigt.",
    "refs": [{ "label": "§835 II", "href": "https://www.gesetze-im-internet.de/zpo/__835.html" }]
  },
  "einziehung": {
    "details": "Die Überweisung zur Einziehung ersetzt die förmlichen Erklärungen des Schuldners, von denen die Berechtigung zur Einziehung abhängt.",
    "refs": [{ "label": "§836 I", "href": "https://www.gesetze-im-internet.de/zpo/__836.html" }]
  },
  "auskunft": {
    "details": "Der Schuldner muss Auskunft erteilen und die Urkunden über die Forderung herausgeben. Erteilt er die Auskunft nicht, muss er sie auf Antrag zu Protokoll beim Gerichtsvollzieher geben und an Eides statt versichern; die Urkunden können im Wege der Zwangsvollstreckung herausgeholt werden.",
    "refs": [
      { "label": "§836 III S.1", "href": "https://www.gesetze-im-internet.de/zpo/__836.html" },
      { "label": "§836 III S.2-5", "href": "https://www.gesetze-im-internet.de/zpo/__836.html" }
    ]
  },
  "weiter": {
    "details": "Will der Gläubiger die Forderung weiter beitreiben? Verzögert er die Beitreibung, haftet er dem Schuldner für den daraus entstehenden Schaden.",
    "refs": [{ "label": "§842", "href": "https://www.gesetze-im-internet.de/zpo/__842.html" }]
  },
  "klage": {
    "details": "Der Gläubiger klagt die Forderung gegen den Drittschuldner ein.",
    "refs": [{ "label": "§841", "href": "https://www.gesetze-im-internet.de/zpo/__841.html" }]
  },
  "streit": {
    "details": "Der Gläubiger verkündet dem Schuldner den Streit, außer wenn die Zustellung im Ausland oder öffentlich erfolgen müsste.",
    "refs": [{ "label": "§841", "href": "https://www.gesetze-im-internet.de/zpo/__841.html" }]
  },
  "verzicht": {
    "details": "Der Gläubiger kann auf die Rechte aus Pfändung und Überweisung verzichten; sein Anspruch gegen den Schuldner bleibt bestehen. Die Verzichtserklärung wird dem Schuldner und dem Drittschuldner zugestellt.",
    "refs": [{ "label": "§843", "href": "https://www.gesetze-im-internet.de/zpo/__843.html" }]
  }
}
---
flowchart TD
    start(["Geldforderung ist gepfändet"])
    wahl{"Art der Überweisung?"}
    zahlungsstatt(["Forderungsübergang"])
    einziehung["Überweisung zur Einziehung"]
    auskunft["Auskunft und Urkunden"]
    zahlt{"Zahlt der Drittschuldner?"}
    erhalten(["Gläubiger erhält Zahlung"])
    weiter{"Weiter beitreiben?"}
    klage["Klage gegen Drittschuldner"]
    streit(["Streitverkündung an Schuldner"])
    verzicht(["Verzicht"])

    start --> wahl
    wahl -->|"an Zahlungs statt"| zahlungsstatt
    wahl -->|"zur Einziehung"| einziehung
    einziehung --> auskunft
    auskunft --> zahlt
    zahlt -->|Ja| erhalten
    zahlt -->|Nein| weiter
    weiter -->|Ja| klage
    klage --> streit
    weiter -->|"Nein: Verzicht möglich"| verzicht

    style erhalten fill:#d4edda,stroke:#2d8a4a
    style zahlungsstatt fill:#d4edda,stroke:#2d8a4a
    style streit fill:#fff3cd,stroke:#c9a227
    style verzicht fill:#fff3cd,stroke:#c9a227
`;export{e as default};