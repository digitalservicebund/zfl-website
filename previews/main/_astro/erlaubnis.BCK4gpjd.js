var e=`---
summary: "Die Voraussetzungen der Erlaubnis zum Führen der Berufsbezeichnung „Pflegefachfrau“ oder „Pflegefachmann“ und wann die Erlaubnis zurückgenommen, widerrufen oder ihr Ruhen angeordnet wird."
nodes: {
  "start": {
    "details": "Antrag auf Erlaubnis zum Führen der Berufsbezeichnung. Es entscheidet die Behörde des Landes, in dem die Prüfung abgelegt wurde.",
    "refs": [
      { "label": "§1 S.1", "href": "{{ELI}}#art-z1_abs-z" },
      { "label": "§2", "href": "{{ELI}}#art-z2_abs-z" },
      { "label": "§52 I", "href": "{{ELI}}#art-z52_abs-z1" }
    ]
  },
  "nr1": {
    "details": "Ausbildung absolviert und staatliche Abschlussprüfung bestanden?",
    "refs": [{ "label": "§2 Nr.1", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "nr2": {
    "details": "Liegt kein Verhalten vor, aus dem sich die Unzuverlässigkeit ergibt?",
    "refs": [{ "label": "§2 Nr.2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "nr3": {
    "details": "Gesundheitlich zur Berufsausübung geeignet?",
    "refs": [{ "label": "§2 Nr.3", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "nr4": {
    "details": "Verfügt die Person über die erforderlichen Kenntnisse der deutschen Sprache?",
    "refs": [{ "label": "§2 Nr.4", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "versagt": {
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "erteilt": {
    "details": "Die Erlaubnis berechtigt zum Führen der Berufsbezeichnung „Pflegefachfrau“ oder „Pflegefachmann“, nach hochschulischer Ausbildung mit akademischem Grad. Vorbehaltene Aufgaben der Pflegeprozessverantwortung dürfen nur mit Erlaubnis übernommen werden; das Führen der Bezeichnung ohne Erlaubnis ist ordnungswidrig.",
    "refs": [
      { "label": "§1", "href": "{{ELI}}#art-z1_abs-z" },
      { "label": "§4 I", "href": "{{ELI}}#art-z4_abs-z1" },
      { "label": "§57 I Nr.1", "href": "{{ELI}}#art-z57_abs-z1" }
    ]
  },
  "r1": {
    "details": "Fehlte bei Erteilung die Voraussetzung nach §2 Nr.1 oder Nr.2, oder war die Ausbildung nach §§40-42 nicht abgeschlossen? Dann ist die Erlaubnis zurückzunehmen.",
    "refs": [{ "label": "§3 I S.1", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "r2": {
    "details": "Fehlte bei Erteilung die Voraussetzung nach §2 Nr.3 oder Nr.4? Dann kann die Erlaubnis zurückgenommen werden.",
    "refs": [{ "label": "§3 I S.2", "href": "{{ELI}}#art-z3_abs-z1" }]
  },
  "w1": {
    "details": "Wird nachträglich bekannt, dass die Voraussetzung nach §2 Nr.2 nicht erfüllt ist? Dann ist die Erlaubnis zu widerrufen.",
    "refs": [{ "label": "§3 II S.1", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "w2": {
    "details": "Ist die Voraussetzung nach §2 Nr.3 nachträglich weggefallen? Dann kann die Erlaubnis widerrufen werden.",
    "refs": [{ "label": "§3 II S.2", "href": "{{ELI}}#art-z3_abs-z2" }]
  },
  "ruhen": {
    "details": "Läuft ein Strafverfahren wegen einer berufsrelevanten Straftat, ist die Person vorübergehend ungeeignet, oder verweigert sie trotz Zweifeln eine ärztliche Untersuchung?",
    "refs": [{ "label": "§3 III S.1", "href": "{{ELI}}#art-z3_abs-z3" }]
  },
  "ruecknahme": {
    "details": "Die Erlaubnis wird zurückgenommen. Der Herkunftsmitgliedstaat wird unterrichtet; sobald die Entscheidung sofort vollziehbar oder unanfechtbar ist, geht eine Warnmitteilung über IMI an die anderen Staaten.",
    "refs": [
      { "label": "§3 I", "href": "{{ELI}}#art-z3_abs-z1" },
      { "label": "§50 I", "href": "{{ELI}}#art-z50_abs-z1" },
      { "label": "§51 I Nr.1", "href": "{{ELI}}#art-z51_abs-z1" }
    ]
  },
  "widerruf": {
    "details": "Die Erlaubnis wird widerrufen. Der Herkunftsmitgliedstaat wird unterrichtet; sobald die Entscheidung sofort vollziehbar oder unanfechtbar ist, geht eine Warnmitteilung über IMI an die anderen Staaten.",
    "refs": [
      { "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" },
      { "label": "§50 I", "href": "{{ELI}}#art-z50_abs-z1" },
      { "label": "§51 I Nr.1", "href": "{{ELI}}#art-z51_abs-z1" }
    ]
  },
  "ruht": {
    "details": "Das Ruhen der Erlaubnis kann angeordnet werden; die Anordnung wird aufgehoben, wenn ihre Voraussetzungen entfallen. Während des Ruhens dürfen keine vorbehaltenen Aufgaben übernommen werden.",
    "refs": [
      { "label": "§3 III", "href": "{{ELI}}#art-z3_abs-z3" },
      { "label": "§4 I S.2", "href": "{{ELI}}#art-z4_abs-z1" }
    ]
  }
}
---
flowchart TD
    start(["Antrag auf Erlaubnis"])
    nr1{"Abschlussprüfung<br/>bestanden?"}
    nr2{"Zuverlässig?"}
    nr3{"Gesundheitlich<br/>geeignet?"}
    nr4{"Deutschkenntnisse?"}
    versagt(["Erlaubnis nicht erteilt"])
    erteilt["Erlaubnis erteilt"]
    r1{"Ausbildung oder<br/>Zuverlässigkeit fehlte?"}
    r2{"Eignung oder<br/>Sprachkenntnisse fehlten?"}
    w1{"Unzuverlässigkeit<br/>nachträglich bekannt?"}
    w2{"Eignung nachträglich<br/>weggefallen?"}
    ruhen{"Ruhensgrund?"}
    ruecknahme(["Rücknahme"])
    widerruf(["Widerruf"])
    ruht(["Ruhen kann<br/>angeordnet werden"])
    bleibt(["Erlaubnis bleibt bestehen"])

    start --> nr1
    nr1 -->|Ja| nr2
    nr1 -->|Nein| versagt
    nr2 -->|Ja| nr3
    nr2 -->|Nein| versagt
    nr3 -->|Ja| nr4
    nr3 -->|Nein| versagt
    nr4 -->|Ja| erteilt
    nr4 -->|Nein| versagt
    erteilt --> r1
    r1 -->|"Ja: zwingend"| ruecknahme
    r1 -->|Nein| r2
    r2 -->|"Ja: Ermessen"| ruecknahme
    r2 -->|Nein| w1
    w1 -->|"Ja: zwingend"| widerruf
    w1 -->|Nein| w2
    w2 -->|"Ja: Ermessen"| widerruf
    w2 -->|Nein| ruhen
    ruhen -->|Ja| ruht
    ruhen -->|Nein| bleibt

    style erteilt fill:#d4edda,stroke:#2d8a4a
    style bleibt fill:#d4edda,stroke:#2d8a4a
    style versagt fill:#f8d7da,stroke:#c0392b
    style ruecknahme fill:#f8d7da,stroke:#c0392b
    style widerruf fill:#f8d7da,stroke:#c0392b
    style ruht fill:#fff3cd,stroke:#c9a227
`;export{e as default};