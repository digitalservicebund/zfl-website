var e=`---
summary: "Die Pflichten des Betreibers einer kritischen Anlage, z.B. eines Krankenhauses, nach dem KRITIS-Dachgesetz: eigene Risikoanalyse und Risikobewertung, Resilienzmaßnahmen, Resilienzplan und Umsetzung durch die Geschäftsleitung sowie die Überprüfung durch die zuständige Behörde."
nodes: {
  "START": {
    "details": "Zum Beispiel ein Krankenhaus."
  },
  "NRA": {
    "details": "Das BBK übermittelt die für den Betreiber wesentlichen Teile der nationalen Risikoanalysen und Risikobewertungen.",
    "refs": [{ "label": "§11 VI", "href": "{{ELI}}#art-z11_abs-z6" }]
  },
  "RA": {
    "details": "Erstmals 9 Monate nach der Registrierung, danach im Bedarfsfall, mindestens alle 4 Jahre. Zu berücksichtigen sind naturbedingte, technische und menschlich verursachte Risiken, u. a. gesundheitliche Notlagen und hybride Bedrohungen, sowie Abhängigkeiten von und für andere Sektoren und Staaten.",
    "refs": [
      { "label": "§8 VII", "href": "{{ELI}}#art-z8_abs-z7" },
      { "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" },
      { "label": "§11 II Nr. 1", "href": "{{ELI}}#art-z11_abs-z2" },
      { "label": "§12 I Nr. 2", "href": "{{ELI}}#art-z12_abs-z1" }
    ]
  },
  "MASS": {
    "details": "Verhältnismäßige technische, sicherheitsbezogene und organisatorische Maßnahmen (ab 10 Monaten nach der Registrierung), um Vorfälle zu verhindern, physisch zu schützen, auf Vorfälle zu reagieren und die Dienstleistung wiederherzustellen. Beispiele: Notfallvorsorge, Objektschutz, Zugangskontrollen, Alarmabläufe, Notstromversorgung, alternative Lieferketten, Personalsicherheit, Schulungen und Übungen. Konkretisierung durch Mindestanforderungen und branchenspezifische Resilienzstandards.",
    "refs": [
      { "label": "§8 VII", "href": "{{ELI}}#art-z8_abs-z7" },
      { "label": "§13 I", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§13 II", "href": "{{ELI}}#art-z13_abs-z2" },
      { "label": "§13 III", "href": "{{ELI}}#art-z13_abs-z3" },
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" },
      { "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }
    ]
  },
  "PLAN": {
    "details": "Maßnahmen und Erwägungen darstellen, auf die eigene Risikoanalyse Bezug nehmen und den Plan anwenden; Vorlagen des BBK.",
    "refs": [
      { "label": "§13 IV S.1-3", "href": "{{ELI}}#art-z13_abs-z4" },
      { "label": "§13 V", "href": "{{ELI}}#art-z13_abs-z5" }
    ]
  },
  "GL": {
    "details": "Die Geschäftsleitung setzt die Maßnahmen um und stellt die Umsetzung sicher; sie haftet für schuldhaft verursachte Schäden.",
    "refs": [
      { "label": "§20 I", "href": "{{ELI}}#art-z20_abs-z1" },
      { "label": "§20 II", "href": "{{ELI}}#art-z20_abs-z2" }
    ]
  },
  "F1": {
    "details": "Wählt die zuständige Behörde den Betreiber risikobasiert zur Kontrolle aus? Zuerst kann sie über das BBK beim BSI vorhandene Nachweise anfordern; andere Nachweise und Feststellungen anderer Behörden sind anrechenbar. Für Strom, Gas und Wasserstoff gilt § 5f EnWG.",
    "refs": [
      { "label": "§16 II S.3, 4", "href": "{{ELI}}#art-z16_abs-z2" },
      { "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" },
      { "label": "§17 I", "href": "{{ELI}}#art-z17_abs-z1" },
      { "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" },
      { "label": "§16 VII", "href": "{{ELI}}#art-z16_abs-z7" }
    ]
  },
  "AKT": {
    "details": "Der Resilienzplan ist bei Bedarf und nach jeder neuen Risikoanalyse zu aktualisieren.",
    "refs": [{ "label": "§13 IV S.4", "href": "{{ELI}}#art-z13_abs-z4" }]
  },
  "NACHWEIS": {
    "details": "Vorlage weiterer Informationen und Nachweise, z. B. Resilienzplan oder Auditergebnisse; gegebenenfalls Prüfung vor Ort.",
    "refs": [
      { "label": "§16 II", "href": "{{ELI}}#art-z16_abs-z2" },
      { "label": "§16 III", "href": "{{ELI}}#art-z16_abs-z3" },
      { "label": "§16 IV", "href": "{{ELI}}#art-z16_abs-z4" }
    ]
  },
  "F2": {
    "refs": [{ "label": "§16 V", "href": "{{ELI}}#art-z16_abs-z5" }]
  },
  "MBP": {
    "details": "Anordnung eines Mängelbeseitigungsplans und der Beseitigung in angemessener Frist, gegebenenfalls Nachweis der Beseitigung.",
    "refs": [{ "label": "§16 V", "href": "{{ELI}}#art-z16_abs-z5" }]
  }
}
---
flowchart TD
    START(["Registrierter Betreiber einer<br/>kritischen Anlage"])
    NRA["Nationale Risikoanalysen<br/>vom BBK"]
    RA["Risikoanalyse und<br/>Risikobewertung"]
    MASS["Resilienzmaßnahmen"]
    PLAN["Resilienzplan"]
    GL["Umsetzung durch die<br/>Geschäftsleitung"]
    F1{"Zur Kontrolle ausgewählt?"}
    AKT(["Pflichten erfüllt"])
    NACHWEIS["Nachweise vorlegen"]
    F2{"Mängel festgestellt?"}
    MBP(["Mängelbeseitigung<br/>angeordnet"])

    START --> NRA
    NRA --> RA
    RA --> MASS
    MASS --> PLAN
    PLAN --> GL
    GL --> F1
    F1 -->|Nein| AKT
    F1 -->|Ja| NACHWEIS
    NACHWEIS --> F2
    F2 -->|Nein| AKT
    F2 -->|Ja| MBP

    style AKT fill:#d4edda,stroke:#2d8a4a
    style MBP fill:#fff3cd,stroke:#c9a227
`;export{e as default};