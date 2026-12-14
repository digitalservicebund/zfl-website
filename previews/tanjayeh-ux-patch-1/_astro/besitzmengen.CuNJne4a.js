var e=`---
summary: "Die Einordnung des Besitzes von Cannabis oder Cannabispflanzen je nach Besitzort und Menge als erlaubte Handlung, Ordnungswidrigkeit oder Straftat nach dem KCanG."
---
flowchart TD
    Start(["Besitz von Cannabis (Blüten/Blätter/<br/>Pflanzenmaterial, Trockengewicht) oder<br/>lebenden Cannabispflanzen"]) --> ORT{"Besitzort?"}

    ORT -->|"Andernorts (nicht Wohnsitz/<br/>gewöhnlicher Aufenthalt)"| A1{"Menge getrocknetes Cannabis?"}
    ORT -->|"Am Wohnsitz oder gewöhnlichen<br/>Aufenthalt"| B1{"Menge getrocknetes Cannabis?"}

    A1 -->|"≤ 25 g"| LEGAL_A(["Erlaubter Besitz — <a href='{{ELI}}#art-z3_abs-z1' target='_blank' rel='noopener'>§3 Abs.1</a>"])
    A1 -->|"> 25 g bis 30 g"| OWI_A(["Ordnungswidrigkeit, Bußgeld bis 30.000 €<br/>— <a href='{{ELI}}#art-z36_abs-z1' target='_blank' rel='noopener'>§36 Abs.1 Nr.1a</a>, <a href='{{ELI}}#art-z36_abs-z2' target='_blank' rel='noopener'>Abs.2</a>"])
    A1 -->|"> 30 g"| STRAF_A(["Straftat: Freiheitsstrafe bis 3 Jahre<br/>oder Geldstrafe — <a href='{{ELI}}#art-z34_abs-z1' target='_blank' rel='noopener'>§34 Abs.1 Nr.1a</a>"])

    B1 -->|"≤ 50 g"| B2{"Zahl lebender<br/>Cannabispflanzen?"}
    B1 -->|"> 50 g bis 60 g"| OWI_B(["Ordnungswidrigkeit, Bußgeld bis 30.000 €<br/>— <a href='{{ELI}}#art-z36_abs-z1' target='_blank' rel='noopener'>§36 Abs.1 Nr.1b</a>, <a href='{{ELI}}#art-z36_abs-z2' target='_blank' rel='noopener'>Abs.2</a>"])
    B1 -->|"> 60 g"| STRAF_B(["Straftat: Freiheitsstrafe bis 3 Jahre<br/>oder Geldstrafe — <a href='{{ELI}}#art-z34_abs-z1' target='_blank' rel='noopener'>§34 Abs.1 Nr.1b</a>"])

    B2 -->|"≤ 3 Pflanzen"| LEGAL_B(["Erlaubter Besitz — <a href='{{ELI}}#art-z3_abs-z2' target='_blank' rel='noopener'>§3 Abs.2 Nr.1 u. 2</a><br/>Hinweis: In Summe mit Besitz nach <a href='{{ELI}}#art-z3_abs-z1' target='_blank' rel='noopener'>Abs.1</a><br/>max. 50 g — <a href='{{ELI}}#art-z3_abs-z2' target='_blank' rel='noopener'>§3 Abs.2 S.2</a>"])
    B2 -->|"> 3 Pflanzen"| STRAF_C(["Straftat: Freiheitsstrafe bis 3 Jahre<br/>oder Geldstrafe — <a href='{{ELI}}#art-z34_abs-z1' target='_blank' rel='noopener'>§34 Abs.1 Nr.1c</a>"])

    style LEGAL_A fill:#d4edda,stroke:#2d8a4a
    style LEGAL_B fill:#d4edda,stroke:#2d8a4a
    style OWI_A fill:#fff3cd,stroke:#c9a227
    style OWI_B fill:#fff3cd,stroke:#c9a227
    style STRAF_A fill:#f8d7da,stroke:#c0392b
    style STRAF_B fill:#f8d7da,stroke:#c0392b
    style STRAF_C fill:#f8d7da,stroke:#c0392b
`;export{e as default};