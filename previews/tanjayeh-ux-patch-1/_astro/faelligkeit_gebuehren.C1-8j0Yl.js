var e=`---
summary: "Wann Gerichtsgebühren je nach Verfahrensart nach §§ 6 und 9 GKG fällig werden, etwa mit Einreichung der Klageschrift, mit einer gerichtlichen Entscheidung oder bei Beendigung, Ruhen bzw. Aussetzung des Verfahrens vor den Arbeitsgerichten."
---
flowchart TD
    S0(["Gerichtsgebühr ist entstanden"]) --> START
    START{"In welcher Verfahrensart ist<br/>die Gebühr entstanden?"}

    START -->|"Bürgerliche<br/>Rechtsstreitigkeit,<br/>Insolvenz-/Verteilungsverfahren,<br/>Rechtsmittel des gewerblichen<br/>Rechtsschutzes, Verwaltungs-,<br/>Finanz- oder<br/>Sozialgerichtsbarkeit"| ALLGEMEIN["Verfahrensgebühr wird fällig mit<br/>Einreichung der Klage-, Antrags-,<br/>Einspruchs- oder Rechtsmittelschrift<br/>bzw. mit Erklärung zu Protokoll — <a href='{{ELI}}#art-z6_abs-z1' target='_blank' rel='noopener'>§6 I<br/>S.1</a>"]
    START -->|"Verfahren vor den Gerichten<br/>für Arbeitssachen"| ARBG["Fälligkeit richtet sich nach § 9 — <a href='{{ELI}}#art-z6_abs-z3' target='_blank' rel='noopener'>§6<br/>III</a>"]
    START -->|"Gebühr setzt eine gerichtliche<br/>Entscheidung oder Handlung<br/>voraus"| ENTSCHEIDUNG(["Gebühr wird fällig mit dieser<br/>Entscheidung/Handlung — <a href='{{ELI}}#art-z6_abs-z2' target='_blank' rel='noopener'>§6 II</a>"])

    ALLGEMEIN --> ZUGELASSEN{"Wurde das Rechtsmittel erst<br/>durch das Rechtsmittelgericht<br/>zugelassen?"}
    ZUGELASSEN -->|Ja| ZULASSUNG(["Verfahrensgebühr wird abweichend erst<br/>mit der Zulassung fällig — <a href='{{ELI}}#art-z6_abs-z1' target='_blank' rel='noopener'>§6 I S.2</a>"])
    ZUGELASSEN -->|Nein| ENDE_ALLGEMEIN(["Fälligkeit wie oben"])

    ARBG --> SONSTIGE{"Liegt einer der folgenden<br/>Beendigungs-/Ruhetatbestände<br/>vor? — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9 III</a>"}

    SONSTIGE -->|"Unbedingte Kostenentscheidung<br/>ergangen"| FAELLIG1["Gebühren und Auslagen werden fällig — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9<br/>III Nr.1</a>"]
    SONSTIGE -->|"Verfahren/Rechtszug durch<br/>Vergleich oder Rücknahme<br/>beendet"| FAELLIG2["Gebühren und Auslagen werden fällig — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9<br/>III Nr.2</a>"]
    SONSTIGE -->|"Verfahren ruht oder wird 6<br/>Monate nicht betrieben"| FAELLIG3["Gebühren und Auslagen werden fällig — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9<br/>III Nr.3</a>"]
    SONSTIGE -->|"Verfahren 6 Monate<br/>unterbrochen oder ausgesetzt"| FAELLIG4["Gebühren und Auslagen werden fällig — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9<br/>III Nr.4</a>"]
    SONSTIGE -->|"Verfahren durch anderweitige<br/>Erledigung beendet"| FAELLIG5["Gebühren und Auslagen werden fällig — <a href='{{ELI}}#art-z9_abs-z3' target='_blank' rel='noopener'>§9<br/>III Nr.5</a>"]
    SONSTIGE -->|"Keiner der Tatbestände erfüllt"| NOCH_NICHT(["Gebühr noch nicht fällig"])

    FAELLIG1 --> DOKPAUSCHALE(["Dokumentenpauschale und<br/>Versendungsauslagen werden stets sofort<br/>mit Entstehung fällig — <a href='{{ELI}}#art-z9_abs-z4' target='_blank' rel='noopener'>§9 IV</a>"])
    FAELLIG2 --> DOKPAUSCHALE
    FAELLIG3 --> DOKPAUSCHALE
    FAELLIG4 --> DOKPAUSCHALE
    FAELLIG5 --> DOKPAUSCHALE

    style ZULASSUNG fill:#fff3cd,stroke:#c9a227
    style FAELLIG1 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG2 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG3 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG4 fill:#d4edda,stroke:#2d8a4a
    style FAELLIG5 fill:#d4edda,stroke:#2d8a4a
    style NOCH_NICHT fill:#f8d7da,stroke:#c0392b
    style DOKPAUSCHALE fill:#fff3cd,stroke:#c9a227
`;export{e as default};