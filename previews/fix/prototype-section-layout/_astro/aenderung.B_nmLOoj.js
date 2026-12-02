var e=`---
summary: "Ob sich geänderte Verhältnisse während des Bewilligungszeitraums als Erhöhungsanspruch auf Antrag, als Verminderung/Wegfall von Amts wegen oder als bloße Mitteilungspflicht auswirken."
---
flowchart TD
    A(["Änderung der Verhältnisse im laufenden<br/>Bewilligungszeitraum"]) --> Q1{"Haushaltsmitglieder erhöht,<br/>oder Miete/Belastung abzgl.<br/>Heizkostenentlastung um mehr<br/>als 10% erhöht, oder<br/>Gesamteinkommen um mehr als<br/>10% verringert (auch durch<br/>Haushaltsverkleinerung)? — <a href='{{ELI}}#art-z27_abs-z1' target='_blank' rel='noopener'>§27<br/>I</a>"}

    Q1 -->|Ja| Z1["Neu zu bewilligen auf Antrag der<br/>wohngeldberechtigten Person — <a href='{{ELI}}#art-z27_abs-z1' target='_blank' rel='noopener'>§27 I S.1</a>"]
    Q1 -->|Nein| Q2{"Miete/Belastung rückwirkend um<br/>mehr als 10% erhöht? — <a href='{{ELI}}#art-z27_abs-z1' target='_blank' rel='noopener'>§27 I<br/>S.2</a>"}

    Z1 --> Z2(["Bei Mieterhöhung: auch rückwirkend<br/>bewilligbar, frühestens ab Beginn des<br/>laufenden Bewilligungszeitraums — <a href='{{ELI}}#art-z27_abs-z1' target='_blank' rel='noopener'>§27 I<br/>S.2</a>"])
    Q2 -->|Ja| Z2
    Q2 -->|Nein| Q3

    Q3{"Haushaltsmitglieder auf mind.<br/>1 verringert, oder<br/>Miete/Belastung abzgl.<br/>Heizkostenentlastung um mehr<br/>als 15% verringert, oder<br/>Gesamteinkommen um mehr als<br/>15% erhöht mit Wegfall/<br/>Verringerung des Wohngeldes<br/>(nicht nur vorübergehend)?<br/>— <a href='{{ELI}}#art-z27_abs-z2' target='_blank' rel='noopener'>§27 II</a>"}
    Q3 -->|Ja| Z3["Neuentscheidung von Amts wegen mit<br/>Wirkung ab Zeitpunkt der Änderung, unter<br/>Aufhebung des Bewilligungsbescheides<br/>— <a href='{{ELI}}#art-z27_abs-z2' target='_blank' rel='noopener'>§27 II</a>"]
    Q3 -->|Nein| Z4["Keine Neuentscheidung von Amts wegen"]

    Z3 --> Q4{"Neuentscheidung binnen 1 Jahr<br/>nach Kenntnis der<br/>Wohngeldbehörde von der<br/>Änderung? — <a href='{{ELI}}#art-z27_abs-z2' target='_blank' rel='noopener'>§27 II S.7</a>"}
    Q4 -->|Ja| Z5(["Neuentscheidung wirksam"])
    Q4 -->|Nein| Z6(["Neuentscheidung von Amts wegen nicht<br/>mehr zulässig"])

    Z4 --> Q5{"Haushaltsverkleinerung/<br/>Ausschluss-Erhöhung,<br/>Miete/Belastung &gt;15%<br/>verringert, oder Einkommen<br/>&gt;15% erhöht (nicht nur<br/>vorübergehend)? — <a href='{{ELI}}#art-z27_abs-z3' target='_blank' rel='noopener'>§27 III</a>"}

    Q5 -->|Ja| Z7["Wohngeldberechtigte Person muss dies der<br/>Wohngeldbehörde unverzüglich mitteilen<br/>— <a href='{{ELI}}#art-z27_abs-z3' target='_blank' rel='noopener'>§27 III</a>"]
    Q5 -->|Nein| Z8(["Keine Mitteilungspflicht nach §27 III"])

    Z7 --> Q6{"Änderung wird erst nach Ablauf<br/>des Bewilligungszeitraums<br/>bekannt und wirkt zurück?<br/>— <a href='{{ELI}}#art-z27_abs-z4' target='_blank' rel='noopener'>§27 IV</a>"}

    Q6 -->|"Ja, nicht mitgeteilt"| Z9(["Entscheidung nach Abs. 2 längstens für<br/>10 Jahre seit Änderung zulässig — <a href='{{ELI}}#art-z27_abs-z4' target='_blank' rel='noopener'>§27 IV<br/>S.3</a>"])
    Q6 -->|"Ja, Kenntnis erst nachträglich<br/>erlangt"| Z10(["Entscheidung nach Abs. 2 längstens für 3<br/>Jahre vor Kenntniserlangung zulässig<br/>— <a href='{{ELI}}#art-z27_abs-z4' target='_blank' rel='noopener'>§27 IV S.2</a>"])
    Q6 -->|Nein| Z11(["Reguläre Fristen nach Abs. 2/3 gelten"])

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#f5f5f5,stroke:#999
    style Z5 fill:#f8d7da,stroke:#c0392b
    style Z6 fill:#f5f5f5,stroke:#999
    style Z7 fill:#fff3cd,stroke:#c9a227
    style Z8 fill:#f5f5f5,stroke:#999
    style Z9 fill:#fff3cd,stroke:#c9a227
    style Z10 fill:#fff3cd,stroke:#c9a227
    style Z11 fill:#f5f5f5,stroke:#999
`;export{e as default};