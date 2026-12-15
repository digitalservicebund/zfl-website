var e=`---
summary: "Das Erlaubnisverfahren für den Betrieb eines Steuerlagers für Schaumwein beim Hauptzollamt, die laufende Überprüfung während des Betriebs sowie die Voraussetzungen für Widerruf, Erlöschen und Fortführung der Erlaubnis."
nodes: {
  "B": {
    "details": "Antrag auf amtlichem Vordruck vor dem geplanten Betriebsbeginn beim Hauptzollamt, mit Lageplänen und Betriebserklärung (je 2-fach).",
    "refs": [{ "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" }]
  },
  "C": {
    "details": "Verlangt das Hauptzollamt weitere Angaben oder Unterlagen zur Steueraufsicht?",
    "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }]
  },
  "D": {
    "details": "Ist nur die Lagerung von Schaumwein geplant und liegt der Umschlag unter 100 hl im Jahr oder die durchschnittliche Lagerdauer unter 1,5 Monaten?",
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "E": {
    "details": "Ist ein Ausnahmefall nach § 5 III einschlägig, z.B. ein bestehendes Herstellungslager, unversteuerte Abgabe oder Lohnherstellung?",
    "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }]
  },
  "ABLEHN": {
    "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }]
  },
  "F": {
    "details": "Gibt es Anzeichen für eine Gefährdung der Steuer?",
    "refs": [{ "label": "§5 I S.4", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "G": {
    "details": "Vor Erteilung der Erlaubnis ist Sicherheit nach § 6 zu leisten.",
    "refs": [{ "label": "§6", "href": "{{ELI}}#art-z6" }]
  },
  "H": {
    "details": "Das Hauptzollamt erteilt die Erlaubnis schriftlich oder elektronisch unter Widerrufsvorbehalt und vergibt Verbrauchsteuernummern.",
    "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }]
  },
  "I": {
    "details": "Im laufenden Betrieb werden die Erlaubnisvoraussetzungen regelmäßig binnen 3 Jahren überprüft.",
    "refs": [{ "label": "§6a", "href": "{{ELI}}#art-z6a_abs-z" }]
  },
  "J": {
    "details": "Ändern sich die angegebenen Verhältnisse, z.B. Gesellschafter, Sitz oder Auflösung?",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "J1": {
    "details": "Vorherige schriftliche Anzeige beim Hauptzollamt; räumliche Änderungen bedürfen der Zustimmung.",
    "refs": [{ "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" }]
  },
  "K": {
    "details": "Wird der Betrieb eingestellt oder ruht er mehr als 6 Wochen?",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "L": {
    "details": "Schriftliche Anzeige vor Einstellung oder Ruhen; bei Einstellung widerruft das Hauptzollamt die Erlaubnis.",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "M": {
    "details": "Ist ein Erlöschensgrund nach § 8 I eingetreten, z.B. Verzicht, Tod, Auflösung, Übergabe, Umwandlung oder Insolvenz?",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "O": {
    "details": "Wurde vor dem Erlöschen die Fortführung angezeigt (Erben, Insolvenzverwalter etc.) oder eine neue Erlaubnis beantragt?",
    "refs": [{ "label": "§8 III, IV", "href": "{{ELI}}#art-z8" }]
  },
  "P": {
    "details": "Die alte Erlaubnis gilt bis zur Bestandskraft der Entscheidung bzw. bis zur festgesetzten Frist fort.",
    "refs": [{ "label": "§8 III, IV", "href": "{{ELI}}#art-z8" }]
  },
  "Q": {
    "details": "Wurde die neue Erlaubnis erteilt bzw. die Fortführung nicht widerrufen?"
  },
  "ERLOSCH": {
    "details": "Die Erlaubnis erlischt zum maßgeblichen Zeitpunkt.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "R": {
    "details": "Der Bestand gilt als in den freien Verkehr überführt; der Verantwortliche gibt eine Steueranmeldung ab; die Steuer ist sofort fällig.",
    "refs": [{ "label": "§8 VI", "href": "{{ELI}}#art-z8_abs-z6" }]
  }
}
---
flowchart TD
    A(["Steuerlager für Schaumwein<br/>geplant"])
    B["Antrag beim Hauptzollamt"]
    C{"Weitere Unterlagen<br/>verlangt?"}
    C1["Angaben ergänzen"]
    D{"Reines Lager unter<br/>den Schwellenwerten?"}
    E{"Ausnahmefall?"}
    ABLEHN(["Keine Erlaubnis"])
    F{"Steuergefährdung?"}
    G["Sicherheitsleistung"]
    H["Erteilung der Erlaubnis"]
    I["Regelmäßige Überprüfung"]
    J{"Verhältnisse geändert?"}
    J1["Anzeige der Änderung"]
    K{"Einstellung oder Ruhen?"}
    L["Anzeige, ggf. Widerruf"]
    N["Erlaubnis bleibt bestehen"]
    M{"Erlöschensgrund?"}
    O{"Fortführung angezeigt oder<br/>neue Erlaubnis beantragt?"}
    P["Vorläufige Fortgeltung"]
    Q{"Fortführung gesichert?"}
    FORT(["Steuerlagerbetrieb läuft fort"])
    ERLOSCH["Erlöschen der Erlaubnis"]
    R(["Steuer sofort fällig"])

    A --> B
    B --> C
    C -->|Ja| C1
    C1 --> D
    C -->|Nein| D
    D -->|Nein| F
    D -->|Ja| E
    E -->|Nein| ABLEHN
    E -->|Ja| F
    F -->|Ja| G
    G --> H
    F -->|Nein| H
    H --> I
    I --> J
    J -->|Ja| J1
    J1 --> K
    J -->|Nein| K
    K -->|Ja| L
    L --> M
    K -->|Nein| N
    N --> M
    M -->|Nein| N
    M -->|Ja| O
    O -->|Ja| P
    P --> Q
    Q -->|Ja| FORT
    Q -->|Nein| ERLOSCH
    O -->|Nein| ERLOSCH
    ERLOSCH --> R

    style FORT fill:#d4edda,stroke:#2d8a4a
    style H fill:#d4edda,stroke:#2d8a4a
    style ABLEHN fill:#f8d7da,stroke:#c0392b
    style ERLOSCH fill:#f8d7da,stroke:#c0392b
    style R fill:#f8d7da,stroke:#c0392b
    style G fill:#fff3cd,stroke:#c9a227
    style P fill:#fff3cd,stroke:#c9a227
`;export{e as default};