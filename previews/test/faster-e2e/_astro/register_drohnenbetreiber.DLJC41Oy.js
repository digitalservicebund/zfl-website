var e=`---
summary: "Wann Betreiber unbemannter Fluggeräte sich nach dem LuftVG beim Luftfahrt-Bundesamt registrieren müssen, welche Ausnahmen gelten und wie lange die erhobenen Registrierungsdaten gespeichert und wieder gelöscht werden."
nodes: {
  "A": {
    "details": "Eine Person mit Hauptwohnsitz bzw. Sitz in Deutschland betreibt ein unbemanntes Fluggerät.",
    "refs": [{ "label": "§66a I", "href": "{{ELI}}#art-z66a_abs-z1" }]
  },
  "B": {
    "details": "Betrieb in der Kategorie „offen“ mit einer Startmasse von mindestens 250 g und einer kinetischen Energie von mehr als 80 Joule bei Aufprall auf einen Menschen?",
    "refs": [{ "label": "§66a I Nr. 1", "href": "{{ELI}}#art-z66a_abs-z1" }]
  },
  "E": {
    "details": "Betreibt eine Behörde oder Organisation mit Sicherheitsaufgaben das Fluggerät zur Erfüllung gesetzlicher Aufgaben?",
    "refs": [{ "label": "§66a XII", "href": "{{ELI}}#art-z66a_abs-z12" }]
  },
  "C": {
    "details": "Betrieb in der Kategorie „offen“ mit einem Sensor zur Erhebung oder Speicherung personenbezogener Daten (kein spielzeugkonformes Gerät)?",
    "refs": [{ "label": "§66a I Nr. 2", "href": "{{ELI}}#art-z66a_abs-z1" }]
  },
  "D": {
    "details": "Betrieb in der Kategorie „speziell“, bei beliebiger Startmasse?",
    "refs": [{ "label": "§66a I Nr. 3", "href": "{{ELI}}#art-z66a_abs-z1" }]
  },
  "Z1": {
    "details": "Keine Registrierungspflicht nach § 66a."
  },
  "Z2": {
    "refs": [{ "label": "§66a XII", "href": "{{ELI}}#art-z66a_abs-z12" }]
  },
  "F": {
    "refs": [{ "label": "§66a IV", "href": "{{ELI}}#art-z66a_abs-z4" }]
  },
  "G": {
    "details": "Der Luftsportverband kann die Registrierungsdaten für seine Mitglieder unter Beachtung der DSGVO übermitteln.",
    "refs": [{ "label": "§66a IV", "href": "{{ELI}}#art-z66a_abs-z4" }]
  },
  "H": {
    "details": "Der Betreiber übermittelt dem Luftfahrt-Bundesamt vor dem Erstbetrieb die Registrierungsdaten nach Abs. 2 und belegt deren Richtigkeit auf Verlangen.",
    "refs": [{ "label": "§66a III S.1", "href": "{{ELI}}#art-z66a_abs-z3" }]
  },
  "I": {
    "details": "Das Luftfahrt-Bundesamt registriert den Betreiber (gegebenenfalls automatisiert) und übermittelt eine Registrierungsnummer für alle betriebenen Fluggeräte.",
    "refs": [{ "label": "§66a V", "href": "{{ELI}}#art-z66a_abs-z5" }]
  },
  "J": {
    "details": "Registrierte Betreiber melden jede Änderung der Voraussetzungen oder Daten unverzüglich.",
    "refs": [{ "label": "§66a III S.2", "href": "{{ELI}}#art-z66a_abs-z3" }]
  },
  "K": {
    "details": "Werden die Daten für die Aufgabenerfüllung des Luftfahrt-Bundesamtes noch benötigt?",
    "refs": [{ "label": "§66a IX S.1", "href": "{{ELI}}#art-z66a_abs-z9" }]
  },
  "L": {
    "details": "Wurden innerhalb von 5 Jahren Ermittlungen wegen eines Verstoßes gegen Verkehrsrecht oder Strafgesetze bekannt, für die die Daten erforderlich sind?",
    "refs": [{ "label": "§66a IX S.2", "href": "{{ELI}}#art-z66a_abs-z9" }]
  },
  "M": {
    "details": "Die Daten werden erst nach Abschluss des Ermittlungs- bzw. Strafverfahrens gelöscht.",
    "refs": [{ "label": "§66a IX S.2", "href": "{{ELI}}#art-z66a_abs-z9" }]
  },
  "Z3": {
    "details": "Die Daten werden unverzüglich gelöscht, spätestens nach 5 Jahren.",
    "refs": [{ "label": "§66a IX S.1", "href": "{{ELI}}#art-z66a_abs-z9" }]
  }
}
---
flowchart TD
    A(["Betrieb eines unbemannten<br/>Fluggeräts"])
    B{"Kategorie „offen“,<br/>ab 250 g?"}
    E{"Behörde mit<br/>Sicherheitsaufgaben?"}
    C{"Kategorie „offen“<br/>mit Sensor?"}
    D{"Kategorie „speziell“?"}
    Z1(["Keine Registrierungspflicht"])
    Z2(["Von Registrierung<br/>ausgenommen"])
    F{"Mitglied eines<br/>Luftsportverbands?"}
    G["Übermittlung durch<br/>Luftsportverband möglich"]
    H["Registrierungsdaten<br/>übermitteln"]
    I["Registrierung und<br/>Registrierungsnummer"]
    J["Änderungen melden"]
    K{"Daten noch<br/>benötigt?"}
    L{"Ermittlungen<br/>bekannt?"}
    M["Löschung nach<br/>Verfahrensabschluss"]
    Z3(["Löschung"])

    A --> B
    B -->|Ja| E
    B -->|Nein| C
    C -->|Ja| E
    C -->|Nein| D
    D -->|Ja| E
    D -->|Nein| Z1
    E -->|Ja| Z2
    E -->|Nein| F
    F -->|Ja| G
    F -->|Nein| H
    G --> I
    H --> I
    I --> J
    J --> K
    K -->|Ja| L
    L -->|Ja| M
    L -->|Nein| J
    K -->|Nein| Z3
    M --> Z3

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#fff3cd,stroke:#c9a227
    style Z3 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};