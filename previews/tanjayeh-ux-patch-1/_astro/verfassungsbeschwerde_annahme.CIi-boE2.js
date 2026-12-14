var e=`---
summary: "Das Annahmeverfahren für zulässige Verfassungsbeschwerden: Vorprüfung durch die Dreierkammer, Stattgabe bei bereits geklärter Rechtsfrage und die Entscheidung des Senats über die Annahme."
---
flowchart TD
    ZUL(["Zulässige Verfassungsbeschwerde bedarf<br/>der Annahme zur Entscheidung — <a href='{{ELI}}#art-z93a_abs-z1' target='_blank' rel='noopener'>§93a I</a>"]) --> V{"Grundsätzliche<br/>verfassungsrechtliche<br/>Bedeutung? — <a href='{{ELI}}#art-z93a_abs-z2' target='_blank' rel='noopener'>§93a II a</a>"}

    V -->|Ja| SENAT
    V -->|Nein| DURCHS{"Zur Durchsetzung der<br/>Grundrechte angezeigt oder<br/>besonders schwerer Nachteil<br/>bei Versagung? — <a href='{{ELI}}#art-z93a_abs-z2' target='_blank' rel='noopener'>§93a II b</a>"}

    DURCHS -->|Nein| KAB{"Kammer lehnt Annahme ab — <a href='{{ELI}}#art-z93b' target='_blank' rel='noopener'>§93b<br/>S.1</a><br/>(nur einstimmig) — <a href='{{ELI}}#art-z93d_abs-z3' target='_blank' rel='noopener'>§93d III</a>"}

    KAB -->|Einstimmig| NICHT(["Nichtannahme:<br/>unanfechtbar, ohne Begründung — <a href='{{ELI}}#art-z93d_abs-z1' target='_blank' rel='noopener'>§93d I</a>"])
    KAB -->|Nicht einstimmig| SENAT["Senat entscheidet über die Annahme<br/>— <a href='{{ELI}}#art-z93b' target='_blank' rel='noopener'>§93b S.2</a>"]

    DURCHS -->|Ja| GEKLAERT{"Maßgebliche Rechtsfrage vom<br/>BVerfG bereits entschieden und<br/>Beschwerde offensichtlich<br/>begründet? — <a href='{{ELI}}#art-z93c_abs-z1' target='_blank' rel='noopener'>§93c I</a>"}

    GEKLAERT -->|Nein| SENAT
    GEKLAERT -->|Ja| NICHTIG{"Soll ein Gesetz für nichtig/<br/>unvereinbar erklärt werden?<br/>— <a href='{{ELI}}#art-z93c_abs-z1' target='_blank' rel='noopener'>§93c I S.3</a>"}

    NICHTIG -->|Ja| SENAT
    NICHTIG -->|Nein| KSTATT{"Kammer gibt einstimmig statt<br/>— <a href='{{ELI}}#art-z93d_abs-z3' target='_blank' rel='noopener'>§93d III</a>"}

    KSTATT -->|Ja| STATTG(["Stattgabe durch Kammer, steht<br/>Senatsentscheidung gleich — <a href='{{ELI}}#art-z93c_abs-z1' target='_blank' rel='noopener'>§93c I S.2</a>"])
    KSTATT -->|Nein| SENAT

    SENAT --> SANN{"Annahme durch mindestens 3<br/>Richter beschlossen? — <a href='{{ELI}}#art-z93d_abs-z3' target='_blank' rel='noopener'>§93d<br/>III S.2</a>"}

    SANN -->|Ja| ANG(["Angenommen:<br/>Entscheidung in der Sache"])
    SANN -->|Nein| NICHT

    style NICHT fill:#f8d7da,stroke:#c0392b
    style STATTG fill:#d4edda,stroke:#2d8a4a
    style ANG fill:#d4edda,stroke:#2d8a4a
`;export{e as default};