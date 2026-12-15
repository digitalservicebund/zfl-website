var e=`---
summary: "Der Anspruch auf zeitlich begrenzte Verringerung der Arbeitszeit (\\"Brückenteilzeit\\") nach § 9a TzBfG, einschließlich Wartezeit, Betriebsgröße, Zumutbarkeitsgrenze, Ablehnungsmöglichkeiten des Arbeitgebers und Rückkehr zur ursprünglichen Arbeitszeit."
nodes: {
  "A": {
    "details": "Der Arbeitnehmer wünscht eine zeitlich begrenzte Verringerung der Arbeitszeit (Brückenteilzeit)."
  },
  "Q1": {
    "details": "Hat das Arbeitsverhältnis länger als 6 Monate bestanden?",
    "refs": [{ "label": "§9a I S.1", "href": "{{ELI}}#art-z9a_abs-z1" }]
  },
  "N1": {
    "refs": [{ "label": "§9a", "href": "{{ELI}}#art-z9a" }]
  },
  "Q2": {
    "details": "Liegt der gewünschte Zeitraum zwischen mindestens 1 und höchstens 5 Jahren?",
    "refs": [{ "label": "§9a I S.2", "href": "{{ELI}}#art-z9a_abs-z1" }]
  },
  "N2": {
    "details": "Das Verlangen ist in dieser Form unzulässig; der Zeitraum muss angepasst werden."
  },
  "Q3": {
    "details": "Beschäftigt der Arbeitgeber in der Regel mehr als 45 Arbeitnehmer?",
    "refs": [{ "label": "§9a I S.3", "href": "{{ELI}}#art-z9a_abs-z1" }]
  },
  "Q4": {
    "details": "Beschäftigt der Arbeitgeber in der Regel mehr als 200 Arbeitnehmer?"
  },
  "P1": {
    "details": "Der Arbeitgeber kann das Verlangen nur aus betrieblichen Gründen entsprechend §8 IV ablehnen.",
    "refs": [
      { "label": "§8 IV", "href": "{{ELI}}#art-z8_abs-z4" },
      { "label": "§9a II S.1", "href": "{{ELI}}#art-z9a_abs-z2" }
    ]
  },
  "Q5": {
    "details": "Haben zum gewünschten Beginn bereits so viele andere Arbeitnehmer ihre Arbeitszeit nach §9a I verringert, wie es der gestaffelten Zumutbarkeitsgrenze der jeweiligen Betriebsgröße entspricht?",
    "refs": [
      { "label": "§9a I", "href": "{{ELI}}#art-z9a_abs-z1" },
      { "label": "§9a II S.2-3", "href": "{{ELI}}#art-z9a_abs-z2" }
    ]
  },
  "N3": {
    "details": "Der Arbeitgeber kann das Verlangen allein deswegen ablehnen (Überforderungsklausel).",
    "refs": [{ "label": "§9a II S.2", "href": "{{ELI}}#art-z9a_abs-z2" }]
  },
  "E": {
    "details": "Umfang und Verteilung werden entsprechend §8 II-V erörtert. Versäumt der Arbeitgeber die Frist, gelten Verringerung und Verteilung wie gewünscht als festgelegt.",
    "refs": [
      { "label": "§8 II-V", "href": "{{ELI}}#art-z8" },
      { "label": "§9a III", "href": "{{ELI}}#art-z9a_abs-z3" }
    ]
  },
  "Q6": {
    "details": "Lehnt der Arbeitgeber form- und fristgerecht ab, spätestens 1 Monat vorher in Textform?"
  },
  "N4": {
    "details": "Berechtigte Ablehnung; die Arbeitszeit wird nicht verringert."
  },
  "Z1": {
    "details": "Die Arbeitszeit verringert sich befristet für den beantragten Zeitraum wie gewünscht."
  },
  "R": {
    "details": "Nach Fristablauf kehrt der Arbeitnehmer automatisch zur ursprünglichen Arbeitszeit zurück. Während der Laufzeit ist keine weitere Verringerung oder Verlängerung nach diesem Gesetz möglich.",
    "refs": [{ "label": "§9a IV", "href": "{{ELI}}#art-z9a_abs-z4" }]
  },
  "S": {
    "details": "Eine erneute Verringerung kann frühestens 1 Jahr nach der Rückkehr zur ursprünglichen Arbeitszeit verlangt werden.",
    "refs": [{ "label": "§9a V S.1", "href": "{{ELI}}#art-z9a_abs-z5" }]
  },
  "S2": {
    "details": "Nach berechtigter Ablehnung aus betrieblichen Gründen ist ein erneuter Antrag frühestens nach 2 Jahren möglich (§8 VI entsprechend), nach Ablehnung wegen der Zumutbarkeitsregelung frühestens nach 1 Jahr.",
    "refs": [
      { "label": "§8 VI", "href": "{{ELI}}#art-z8_abs-z6" },
      { "label": "§9a V S.2-3", "href": "{{ELI}}#art-z9a_abs-z5" }
    ]
  }
}
---
flowchart TD
    A(["Arbeitnehmer wünscht<br/>Brückenteilzeit"])
    Q1{"Länger als 6 Monate<br/>beschäftigt?"}
    N1(["Kein Anspruch"])
    Q2{"Zeitraum 1 bis 5 Jahre?"}
    N2(["Zeitraum anpassen"])
    Q3{"Mehr als 45<br/>Arbeitnehmer?"}
    Q4{"Mehr als 200<br/>Arbeitnehmer?"}
    P1["Ablehnung nur aus<br/>betrieblichen Gründen"]
    Q5{"Zumutbarkeitsgrenze<br/>erreicht?"}
    N3(["Ablehnung möglich"])
    E["Erörterung"]
    Q6{"Form- und fristgerecht<br/>abgelehnt?"}
    N4["Keine Verringerung"]
    Z1["Befristete Verringerung"]
    R["Rückkehr zur<br/>ursprünglichen Arbeitszeit"]
    S(["Erneute Verringerung<br/>nach 1 Jahr"])
    S2(["Erneuter Antrag nach<br/>Sperrfrist"])

    A --> Q1
    Q1 -->|Nein| N1
    Q1 -->|Ja| Q2
    Q2 -->|Nein| N2
    Q2 -->|Ja| Q3
    Q3 -->|Nein| N1
    Q3 -->|Ja| Q4
    Q4 -->|Ja| P1
    Q4 -->|Nein| Q5
    Q5 -->|Ja| N3
    Q5 -->|Nein| P1
    P1 --> E
    E --> Q6
    Q6 -->|Ja| N4
    Q6 -->|Nein| Z1
    Z1 --> R
    R --> S
    N4 --> S2

    style N1 fill:#f8d7da,stroke:#c0392b
    style N2 fill:#f8d7da,stroke:#c0392b
    style N3 fill:#f8d7da,stroke:#c0392b
    style N4 fill:#f8d7da,stroke:#c0392b
    style Z1 fill:#d4edda,stroke:#2d8a4a
    style R fill:#fff3cd,stroke:#c9a227
    style S fill:#fff3cd,stroke:#c9a227
    style S2 fill:#fff3cd,stroke:#c9a227
`;export{e as default};