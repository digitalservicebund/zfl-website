var e=`---
summary: "Das Verfahren zur Tilgung früherer cannabisbezogener Verurteilungen im Bundeszentralregister nach dem KCanG: Antrag der verurteilten Person, Prüfung und Feststellung der Tilgungsfähigkeit durch die Staatsanwaltschaft und Tilgung durch die Registerbehörde, einschließlich einer möglichen Rücknahme."
nodes: {
  "start": {
    "details": "Eintragung im Bundeszentralregister wegen einer Verurteilung nach § 29 BtMG."
  },
  "antrag": {
    "details": "Schriftlich oder zu Protokoll bei jeder Staatsanwaltschaft.",
    "refs": [
      { "label": "§41 I", "href": "{{ELI}}#art-z41_abs-z1" },
      { "label": "§41 III S.4", "href": "{{ELI}}#art-z41_abs-z3" }
    ]
  },
  "glaubhaft": {
    "details": "Die Voraussetzungen sind glaubhaft zu machen, ggf. durch eidesstattliche Versicherung.",
    "refs": [{ "label": "§41 II", "href": "{{ELI}}#art-z41_abs-z2" }]
  },
  "mitteilungErhalten": {
    "refs": [{ "label": "§42 I S.1", "href": "{{ELI}}#art-z42_abs-z1" }]
  },
  "stellungnahme": {
    "details": "Gelegenheit zur Stellungnahme vor der Rücknahme.",
    "refs": [{ "label": "§41 IV S.2", "href": "{{ELI}}#art-z41_abs-z4" }]
  },
  "zustaendig": {
    "details": "Örtlich zuständig ist die Staatsanwaltschaft beim Gericht des ersten Rechtszugs, hilfsweise die am Wohnsitz, bei Wohnsitz im Ausland die Staatsanwaltschaft Berlin.",
    "refs": [{ "label": "§41 III S.1-3", "href": "{{ELI}}#art-z41_abs-z3" }]
  },
  "voraussetzungen": {
    "details": "Ist die Person wegen unerlaubten Umgangs mit Cannabis oder Vermehrungsmaterial verurteilt, und ist die Tat heute straflos oder nur mit Geldbuße bedroht? Das gilt auch für Gesamtstrafen.",
    "refs": [
      { "label": "§40 I Nr.1", "href": "{{ELI}}#art-z40_abs-z1" },
      { "label": "§40 I Nr.2", "href": "{{ELI}}#art-z40_abs-z1" },
      { "label": "§40 II", "href": "{{ELI}}#art-z40_abs-z2" }
    ]
  },
  "q3": {
    "details": "Ist die Person auch wegen weiterhin strafbarer Taten verurteilt? Dann ist die Tilgung ausgeschlossen, auch bei Gesamtstrafen.",
    "refs": [
      { "label": "§40 III", "href": "{{ELI}}#art-z40_abs-z3" },
      { "label": "§40 III S.3", "href": "{{ELI}}#art-z40_abs-z3" }
    ]
  },
  "ablehnung": {
    "details": "Bescheidet die Person unter Angabe der Gründe.",
    "refs": [{ "label": "§42 I S.2", "href": "{{ELI}}#art-z42_abs-z1" }]
  },
  "feststellung": {
    "details": "Stellt die Tilgungsfähigkeit fest und teilt dies der Registerbehörde und der Person mit.",
    "refs": [{ "label": "§42 I S.1", "href": "{{ELI}}#art-z42_abs-z1" }]
  },
  "pruefRuecknahme": {
    "refs": [{ "label": "§41 IV", "href": "{{ELI}}#art-z41_abs-z4" }]
  },
  "ruecknahme": {
    "details": "Nimmt die Feststellung zurück und teilt die Rücknahme und die Daten nach § 5 BZRG der Registerbehörde mit.",
    "refs": [{ "label": "§41 IV S.1", "href": "{{ELI}}#art-z41_abs-z4" }]
  },
  "tilgung": {
    "details": "Tilgt die Eintragung im Bundeszentralregister.",
    "refs": [{ "label": "§42 II", "href": "{{ELI}}#art-z42_abs-z2" }]
  },
  "wiedereintragung": {
    "details": "Trägt die getilgte Verurteilung wieder ein.",
    "refs": [{ "label": "§41 IV S.1", "href": "{{ELI}}#art-z41_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph VP["Verurteilte Person"]
        start(["Eintragung im<br/>Bundeszentralregister"])
        antrag["Antrag auf Feststellung<br/>der Tilgungsfähigkeit"]
        glaubhaft["Glaubhaftmachung"]
        bleibt(["Eintragung bleibt bestehen"])
        mitteilungErhalten(["Mitteilung der Feststellung"])
        stellungnahme["Gelegenheit zur<br/>Stellungnahme"]
    end

    subgraph StA["Staatsanwaltschaft"]
        zustaendig["Örtliche Zuständigkeit"]
        voraussetzungen{"Tilgungsfähige<br/>Verurteilung?"}
        q3{"Auch weiterhin<br/>strafbare Taten?"}
        ablehnung["Bescheid mit Gründen"]
        feststellung["Feststellung der<br/>Tilgungsfähigkeit"]
        pruefRuecknahme["Feststellung zu Unrecht<br/>getroffen"]
        ruecknahme["Rücknahme der Feststellung"]
    end

    subgraph RB["Registerbehörde"]
        tilgung(["Tilgung der Eintragung"])
        wiedereintragung(["Wiedereintragung"])
    end

    start --> antrag
    antrag --> glaubhaft
    glaubhaft --> zustaendig
    zustaendig --> voraussetzungen
    voraussetzungen -->|Nein| ablehnung
    voraussetzungen -->|Ja| q3
    q3 -->|"Ja: Tilgung ausgeschlossen"| ablehnung
    q3 -->|Nein| feststellung
    ablehnung --> bleibt
    feststellung --> tilgung
    feststellung -.-> mitteilungErhalten
    tilgung -.->|später| pruefRuecknahme
    pruefRuecknahme --> stellungnahme
    stellungnahme --> ruecknahme
    ruecknahme --> wiedereintragung

    style tilgung fill:#d4edda,stroke:#2d8a4a
    style bleibt fill:#f8d7da,stroke:#c0392b
    style wiedereintragung fill:#fff3cd,stroke:#c9a227
`;export{e as default};