var e=`---
summary: "Das Erlaubnisverfahren für den Betrieb eines Totalisators durch einen Rennverein und für die gewerbsmäßige Tätigkeit als Buchmacher, jeweils mit den Voraussetzungen der zuständigen Landesbehörde für die Erteilung."
nodes: {
  "START": {
    "details": "Will ein Verein einen Totalisator betreiben, oder will eine Person gewerbsmäßig Wetten abschließen oder vermitteln (Buchmacher)?"
  },
  "TOT": {
    "details": "Antrag auf Erlaubnis bei der nach Landesrecht zuständigen Behörde.",
    "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "BM": {
    "details": "Antrag auf Erlaubnis bei der nach Landesrecht zuständigen Behörde.",
    "refs": [{ "label": "§2 I", "href": "{{ELI}}#art-z2_abs-z1" }]
  },
  "TOT_SICHER1": {
    "details": "Bietet der Verein Sicherheit, dass die Einnahmen ausschließlich der Landespferdezucht dienen?",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "TOT_SICHER2": {
    "details": "Bietet der Verein Sicherheit, dass die Einnahmen ausschließlich der Landespferdezucht dienen?",
    "refs": [{ "label": "§1 IV S.1", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "TOT_ABLEHNUNG": {
    "details": "Die Erlaubnis darf nicht erteilt werden.",
    "refs": [{ "label": "§1 III", "href": "{{ELI}}#art-z1_abs-z3" }]
  },
  "TOT_ERTEILT": {
    "details": "Die Erlaubnis wird erteilt, auch für den Betrieb in Kooperation mit anderen Rennvereinen oder ausländischen Totalisatorveranstaltern.",
    "refs": [{ "label": "§1 I S.2", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "TOT_ERTEILT2": {
    "details": "Die Erlaubnis wird erteilt; eine grenzüberschreitende Kooperation ist zulässig.",
    "refs": [{ "label": "§1 IV S.2", "href": "{{ELI}}#art-z1_abs-z4" }]
  },
  "TOT_AUFLAGE": {
    "details": "Die Erlaubnis kann befristet, mit Widerrufsvorbehalt oder Auflage verbunden oder auf einzelne Veranstaltungen beschränkt werden.",
    "refs": [{ "label": "§1 II", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "BM_UMFANG": {
    "details": "Die Erlaubnis muss die Örtlichkeit und die eingesetzten Personen abdecken.",
    "refs": [{ "label": "§2 II S.1", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "BM_GEBIET": {
    "details": "Liegt die Örtlichkeit im Gebiet der Behörde, die die Erlaubnis erteilt?",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "BM_ABLEHNUNG": {
    "details": "Für diese Örtlichkeit darf die Erlaubnis nicht erteilt werden.",
    "refs": [{ "label": "§2 II S.2", "href": "{{ELI}}#art-z2_abs-z2" }]
  },
  "BM_AUFLAGE": {
    "details": "Die Erlaubnis wird erteilt, gegebenenfalls befristet, mit Widerrufsvorbehalt oder mit einer Auflage verbunden.",
    "refs": [{ "label": "§2 II S.3", "href": "{{ELI}}#art-z2_abs-z2" }]
  }
}
---
flowchart TD
    S0(["Totalisatorbetrieb oder<br/>Buchmachertätigkeit geplant"])
    START{"Wer will tätig werden?"}
    TOT["Erlaubnis beantragen"]
    BM["Erlaubnis beantragen"]
    TOT_ORT{"Rennen im In-<br/>oder Ausland?"}
    TOT_SICHER1{"Einnahmen für die<br/>Landespferdezucht<br/>gesichert?"}
    TOT_SICHER2{"Einnahmen für die<br/>Landespferdezucht<br/>gesichert?"}
    TOT_ABLEHNUNG(["Keine Erlaubnis"])
    TOT_ERTEILT["Erlaubnis erteilt"]
    TOT_ERTEILT2["Erlaubnis erteilt"]
    TOT_AUFLAGE["Nebenbestimmungen möglich"]
    TOT_ENDE(["Totalisatorbetrieb erlaubt"])
    BM_UMFANG["Erlaubnis für Örtlichkeit<br/>und Personen"]
    BM_GEBIET{"Örtlichkeit im Gebiet<br/>der Behörde?"}
    BM_ABLEHNUNG(["Keine Erlaubnis für<br/>diese Örtlichkeit"])
    BM_AUFLAGE["Erlaubnis erteilt"]
    BM_ENDE(["Buchmacher-Tätigkeit erlaubt"])

    S0 --> START
    START -->|"Verein: Totalisator"| TOT
    START -->|"Buchmacher"| BM
    TOT --> TOT_ORT
    TOT_ORT -->|Inland| TOT_SICHER1
    TOT_ORT -->|Ausland| TOT_SICHER2
    TOT_SICHER1 -->|Nein| TOT_ABLEHNUNG
    TOT_SICHER2 -->|Nein| TOT_ABLEHNUNG
    TOT_SICHER1 -->|Ja| TOT_ERTEILT
    TOT_SICHER2 -->|Ja| TOT_ERTEILT2
    TOT_ERTEILT --> TOT_AUFLAGE
    TOT_ERTEILT2 --> TOT_AUFLAGE
    TOT_AUFLAGE --> TOT_ENDE
    BM --> BM_UMFANG
    BM_UMFANG --> BM_GEBIET
    BM_GEBIET -->|Nein| BM_ABLEHNUNG
    BM_GEBIET -->|Ja| BM_AUFLAGE
    BM_AUFLAGE --> BM_ENDE

    style TOT_ENDE fill:#d4edda,stroke:#2d8a4a
    style BM_ENDE fill:#d4edda,stroke:#2d8a4a
    style TOT_ABLEHNUNG fill:#f8d7da,stroke:#c0392b
    style BM_ABLEHNUNG fill:#f8d7da,stroke:#c0392b
`;export{e as default};