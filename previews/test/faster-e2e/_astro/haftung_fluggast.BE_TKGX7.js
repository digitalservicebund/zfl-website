var e=`---
summary: "Die Haftung des Luftfrachtführers nach dem LuftVG für Personenschäden, Verspätung und Gepäckschäden bei der Fluggastbeförderung, einschließlich Haftungsgrenzen, Ausschlussgründen und der zweijährigen Klagefrist."
nodes: {
  "A": {
    "details": "Schaden bei einer vertraglich geschuldeten Luftbeförderung eines Fluggastes.",
    "refs": [{ "label": "§44", "href": "{{ELI}}#art-z44" }]
  },
  "B": {
    "details": "Ist die Haftung bereits durch vorrangiges internationales oder EU-Recht (Warschauer Abkommen, Montrealer Übereinkommen, VO (EG) 2027/97, VO (EG) 785/2004) abschließend geregelt?",
    "refs": [{ "label": "§44", "href": "{{ELI}}#art-z44" }]
  },
  "Z1": {
    "details": "Die Haftungsregeln des LuftVG sind nicht anwendbar, das vorrangige Recht gilt."
  },
  "C": {
    "details": "Geht es um Tod, Körperverletzung oder Gesundheitsschädigung durch einen Unfall, um eine verspätete Personenbeförderung oder um Zerstörung, Beschädigung, Verlust oder Verspätung von aufgegebenem Reisegepäck?"
  },
  "D": {
    "details": "Bei Tod, Körperverletzung oder Gesundheitsschädigung eines Fluggastes durch einen Unfall muss der Luftfrachtführer den Schaden ersetzen.",
    "refs": [{ "label": "§45 I", "href": "{{ELI}}#art-z45_abs-z1" }]
  },
  "E": {
    "details": "Wurde der Schaden durch rechtswidriges und schuldhaftes Handeln des Luftfrachtführers oder seiner Leute oder ausschließlich durch einen Dritten verursacht?",
    "refs": [{ "label": "§45 II", "href": "{{ELI}}#art-z45_abs-z2" }]
  },
  "F": {
    "details": "Die Haftung ist je Fluggast auf 128 821 Rechnungseinheiten begrenzt.",
    "refs": [{ "label": "§45 II", "href": "{{ELI}}#art-z45_abs-z2" }]
  },
  "G": {
    "details": "Keine Haftungsbegrenzung bei rechtswidrigem und schuldhaftem Handeln des Luftfrachtführers oder seiner Leute bzw. bei Vorsatz oder grober Fahrlässigkeit.",
    "refs": [
      { "label": "§45 II", "href": "{{ELI}}#art-z45_abs-z2" },
      { "label": "§46 II S.2", "href": "{{ELI}}#art-z46_abs-z2" },
      { "label": "§47 V", "href": "{{ELI}}#art-z47_abs-z5" }
    ]
  },
  "H": {
    "details": "Bei verspäteter Personenbeförderung muss der Luftfrachtführer den Verspätungsschaden ersetzen.",
    "refs": [{ "label": "§46 I S.1", "href": "{{ELI}}#art-z46_abs-z1" }]
  },
  "I": {
    "details": "Haben der Luftfrachtführer und seine Leute alle zumutbaren Maßnahmen zur Vermeidung des Schadens getroffen, oder war dies unmöglich?",
    "refs": [{ "label": "§46 I S.2", "href": "{{ELI}}#art-z46_abs-z1" }]
  },
  "Z2": {
    "refs": [{ "label": "§46 I S.2", "href": "{{ELI}}#art-z46_abs-z1" }]
  },
  "J": {
    "refs": [{ "label": "§46 II S.2", "href": "{{ELI}}#art-z46_abs-z2" }]
  },
  "K": {
    "details": "Die Haftung ist je Fluggast auf 5 346 Rechnungseinheiten begrenzt.",
    "refs": [{ "label": "§46 II S.1", "href": "{{ELI}}#art-z46_abs-z2" }]
  },
  "L": {
    "details": "Bei Zerstörung, Beschädigung, Verlust oder Verspätung von aufgegebenem Reisegepäck muss der Luftfrachtführer den Schaden ersetzen.",
    "refs": [{ "label": "§47 I, II", "href": "{{ELI}}#art-z47_abs-z1" }]
  },
  "M": {
    "details": "Wurde die Anzeige binnen 7 Tagen (Beschädigung) bzw. 21 Tagen (Verspätung) nach Entdeckung bzw. Bereitstellung erstattet? Ohne rechtzeitige Anzeige ist der Anspruch ausgeschlossen, sofern kein arglistiges Handeln vorliegt.",
    "refs": [{ "label": "§47 VI", "href": "{{ELI}}#art-z47_abs-z6" }]
  },
  "Z3": {
    "refs": [{ "label": "§47 VI", "href": "{{ELI}}#art-z47_abs-z6" }]
  },
  "N": {
    "details": "Handelte der Luftfrachtführer vorsätzlich oder grob fahrlässig?",
    "refs": [{ "label": "§47 V", "href": "{{ELI}}#art-z47_abs-z5" }]
  },
  "O": {
    "details": "Die Haftung ist auf 1 288 Rechnungseinheiten begrenzt, oder bis zum angegebenen und vergüteten Interessewert.",
    "refs": [{ "label": "§47 IV", "href": "{{ELI}}#art-z47_abs-z4" }]
  },
  "P": {
    "details": "Wurde die Klage binnen zwei Jahren ab Ankunft, geplanter Ankunft oder Abbruch der Beförderung erhoben?",
    "refs": [{ "label": "§49a", "href": "{{ELI}}#art-z49a" }]
  },
  "Z4": {
    "refs": [{ "label": "§49a", "href": "{{ELI}}#art-z49a" }]
  }
}
---
flowchart TD
    A(["Schaden bei Luftbeförderung<br/>eines Fluggastes"])
    B{"Vorrangiges Recht<br/>abschließend?"}
    Z1(["LuftVG-Haftung<br/>nicht anwendbar"])
    C{"Schadensart?"}
    D["Ersatz des Personenschadens"]
    E{"Verschulden oder<br/>allein Dritter?"}
    F["Haftung begrenzt"]
    G["Unbegrenzte Haftung"]
    H["Ersatz des Verspätungsschadens"]
    I{"Alle zumutbaren<br/>Maßnahmen getroffen?"}
    Z2(["Haftung ausgeschlossen"])
    J{"Vorsatz oder grobe<br/>Fahrlässigkeit?"}
    K["Haftung begrenzt"]
    L["Ersatz des Gepäckschadens"]
    M{"Schaden rechtzeitig<br/>angezeigt?"}
    Z3(["Anspruch ausgeschlossen"])
    N{"Vorsatz oder grobe<br/>Fahrlässigkeit?"}
    O["Haftung begrenzt"]
    P{"Klage binnen<br/>2 Jahren?"}
    Z4(["Anspruch verfristet"])
    Z5(["Anspruch durchsetzbar"])

    A --> B
    B -->|Ja| Z1
    B -->|Nein| C
    C -->|Personenschaden| D
    D --> E
    E -->|Nein| F
    E -->|Ja| G
    C -->|Verspätung| H
    H --> I
    I -->|Ja| Z2
    I -->|Nein| J
    J -->|Nein| K
    J -->|Ja| G
    C -->|Gepäckschaden| L
    L --> M
    M -->|Nein| Z3
    M -->|Ja| N
    N -->|Ja| G
    N -->|Nein| O
    F --> P
    K --> P
    O --> P
    G --> P
    P -->|Nein| Z4
    P -->|Ja| Z5

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f8d7da,stroke:#c0392b
    style Z5 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};