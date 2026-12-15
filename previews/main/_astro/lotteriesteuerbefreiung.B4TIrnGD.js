var e=`---
summary: "Ob eine erlaubte öffentliche Lotterie oder Ausspielung als Kleinbetrags- oder gemeinnützige Lotterie von der Lotteriesteuer befreit ist und welche Anmeldepflichten bei Steuerpflicht bzw. Befreiung bestehen."
nodes: {
  "ERLAUBT": {
    "details": "Ist die Lotterie oder Ausspielung von der zuständigen inländischen Behörde erlaubt?",
    "refs": [{ "label": "§28", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "STEUERPFLICHTIG": {
    "details": "Keine Befreiung möglich: Die Lotteriesteuer fällt in voller Höhe an."
  },
  "GRENZE1": {
    "details": "Übersteigt der Gesamtbetrag der Teilnahmeentgelte 1.000 Euro?",
    "refs": [{ "label": "§28 Nr.1", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "BEFREIT1": {
    "details": "Befreit als Kleinbetragslotterie bis 1.000 Euro.",
    "refs": [{ "label": "§28 Nr.1", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "GEMEINNUTZ": {
    "details": "Dient die Lotterie ausschließlich gemeinnützigen, mildtätigen oder kirchlichen Zwecken?",
    "refs": [{ "label": "§28 Nr.2", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "GRENZE2": {
    "details": "Übersteigt der Gesamtbetrag der Teilnahmeentgelte 40.000 Euro?",
    "refs": [{ "label": "§28 Nr.2", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "REINERTRAG": {
    "details": "Wird der Reinertrag zeitnah für den gemeinnützigen Zweck verwendet und nachgewiesen?",
    "refs": [{ "label": "§32 IV S.3", "href": "{{ELI}}#art-z32_abs-z4" }]
  },
  "BEFREIT2": {
    "details": "Befreit als gemeinnützige Lotterie bis 40.000 Euro.",
    "refs": [{ "label": "§28 Nr.2", "href": "{{ELI}}#art-z28_abs-z" }]
  },
  "ANMELDUNG": {
    "details": "Abweichend ist eine Steueranmeldung nur für den Monat der letzten Ziehung möglich. Das ist auch wählbar, wenn schon vor der letzten Ziehung feststeht, dass die Befreiung nicht erfüllt wird.",
    "refs": [{ "label": "§32 III", "href": "{{ELI}}#art-z32_abs-z3" }]
  },
  "REGELANMELDUNG": {
    "details": "Reguläre Steueranmeldung für jeden Kalendermonat.",
    "refs": [{ "label": "§32 I, II", "href": "{{ELI}}#art-z32_abs-z1" }]
  }
}
---
flowchart TD
    START(["Öffentliche Lotterie oder Ausspielung<br/>wird durchgeführt"])
    ERLAUBT{"Inländische Erlaubnis?"}
    STEUERPFLICHTIG["Keine Befreiung"]
    GRENZE1{"Entgelte über<br/>1.000 Euro?"}
    BEFREIT1["Befreit: Kleinbetragslotterie"]
    GEMEINNUTZ{"Gemeinnütziger Zweck?"}
    GRENZE2{"Entgelte über<br/>40.000 Euro?"}
    REINERTRAG{"Reinertrag für den<br/>Zweck verwendet?"}
    BEFREIT2["Befreit: gemeinnützige<br/>Lotterie"]
    ANMELDUNG(["Anmeldung nur für den Monat<br/>der letzten Ziehung möglich"])
    REGELANMELDUNG(["Monatliche Steueranmeldung"])

    START --> ERLAUBT
    ERLAUBT -->|Nein| STEUERPFLICHTIG
    ERLAUBT -->|Ja| GRENZE1
    GRENZE1 -->|Nein| BEFREIT1
    GRENZE1 -->|Ja| GEMEINNUTZ
    GEMEINNUTZ -->|Nein| STEUERPFLICHTIG
    GEMEINNUTZ -->|Ja| GRENZE2
    GRENZE2 -->|Ja| STEUERPFLICHTIG
    GRENZE2 -->|Nein| REINERTRAG
    REINERTRAG -->|Nein| STEUERPFLICHTIG
    REINERTRAG -->|Ja| BEFREIT2
    BEFREIT1 --> ANMELDUNG
    BEFREIT2 --> ANMELDUNG
    STEUERPFLICHTIG --> REGELANMELDUNG

    style BEFREIT1 fill:#d4edda,stroke:#2d8a4a
    style BEFREIT2 fill:#d4edda,stroke:#2d8a4a
    style STEUERPFLICHTIG fill:#f8d7da,stroke:#c0392b
    style ANMELDUNG fill:#fff3cd,stroke:#c9a227
    style REGELANMELDUNG fill:#fff3cd,stroke:#c9a227
`;export{e as default};