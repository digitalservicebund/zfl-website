var e=`---
summary: "Unter welchen Voraussetzungen ein Arbeitgeber bei Notfällen oder außergewöhnlichen Fällen von den Höchstarbeitszeit- und Ruhezeitvorschriften des ArbZG abweichen darf und wie die 48-Stunden-Durchschnittsgrenze dabei zu beachten ist."
---
flowchart TD
    START(["Arbeitgeber möchte von den<br/>Höchstarbeitszeit-/Ruhezeitvorschriften<br/>abweichen"]) --> Q1{"Vorübergehende Arbeiten in<br/>einem Notfall oder<br/>außergewöhnlichen Fall, der<br/>unabhängig vom Willen der<br/>Beteiligten eintritt und<br/>dessen Folgen nicht anders zu<br/>beseitigen sind (z.B.<br/>drohender Verderb, Mißlingen<br/>der Arbeit)? — <a href='{{ELI}}#art-z14_abs-z1' target='_blank' rel='noopener'>§14 I</a>"}

    Q1 -->|Ja| ABW1["Abweichung von §§3-5, 6 II, §§7, 9-11<br/>zulässig — <a href='{{ELI}}#art-z14_abs-z1' target='_blank' rel='noopener'>§14 I</a>"]

    Q1 -->|Nein| Q2{"Wird nur eine verhältnismäßig<br/>geringe Zahl von Arbeitnehmern<br/>vorübergehend beschäftigt,<br/>deren Nichterledigung das<br/>Arbeitsergebnis gefährden oder<br/>einen unverhältnismäßigen<br/>Schaden zur Folge hätte? — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14<br/>II Nr.1</a>"}

    Q2 -->|Ja| ABW2["Abweichung von §§3-5, 6 II, §7, 11 I-III<br/>und §12 zulässig — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14 II</a>"]

    Q2 -->|Nein| Q3{"Forschung/Lehre oder<br/>unaufschiebbare<br/>Vor-/Abschlussarbeiten bzw.<br/>unaufschiebbare Pflege-/<br/>Behandlungsarbeiten an<br/>einzelnen Tagen, die dem<br/>Arbeitgeber nicht anders<br/>zugemutet werden können? — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14<br/>II Nr.2</a>"}

    Q3 -->|Ja| ABW2

    Q3 -->|Nein| UNZUL(["Keine Abweichung zulässig - reguläre<br/>Arbeitszeitvorschriften gelten"])

    ABW1 --> CAP{"Übersteigt die Arbeitszeit im<br/>Durchschnitt von 6<br/>Kalendermonaten oder 24 Wochen<br/>48 Stunden wöchentlich? — <a href='{{ELI}}#art-z14_abs-z3' target='_blank' rel='noopener'>§14<br/>III</a>"}
    ABW2 --> CAP

    CAP -->|Ja| UEBERSCHRITTEN(["Unzulässig:<br/>48-Stunden-Durchschnittsgrenze<br/>überschritten"])

    CAP -->|Nein| ZULAESSIG(["Abweichung insgesamt zulässig"])

    style ZULAESSIG fill:#d4edda,stroke:#2d8a4a
    style UNZUL fill:#f8d7da,stroke:#c0392b
    style UEBERSCHRITTEN fill:#f8d7da,stroke:#c0392b
    style ABW1 fill:#fff3cd,stroke:#c9a227
    style ABW2 fill:#fff3cd,stroke:#c9a227
`;export{e as default};