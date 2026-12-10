var e=`---
summary: "Die Sanktionsfolgen bei Verstößen gegen Berichts- und Abgabepflichten im Brennstoffemissionshandel, von der Kontosperrung bei fehlendem Emissionsbericht über die Zahlungspflicht bei fehlenden Zertifikaten bis zu möglichen Bußgeldern wegen Ordnungswidrigkeiten."
---
flowchart TD
    A(["Einführungsphase (Festpreisverkauf) nach<br/>§10 Abs. 2 S. 1, 2 ist beendet"]) --> B{"Ist der Verantwortliche seiner<br/>Berichtspflicht nach §7 Abs. 1<br/>nachgekommen? — <a href='{{ELI}}#art-z20' target='_blank' rel='noopener'>§20 S. 1</a>"}
    B -->|Nein| C["Zuständige Behörde sperrt das Konto im<br/>nationalen Emissionshandelsregister<br/>— <a href='{{ELI}}#art-z20' target='_blank' rel='noopener'>§20 S. 1</a>"]
    C --> D{"Emissionsbericht nachgereicht<br/>und als ausreichend anerkannt,<br/>oder Schätzung nach §21 Abs. 2<br/>erfolgt? — <a href='{{ELI}}#art-z20' target='_blank' rel='noopener'>§20 S. 2</a>"}
    D -->|Nein| C
    D -->|Ja| E["Kontosperrung wird aufgehoben — <a href='{{ELI}}#art-z20' target='_blank' rel='noopener'>§20 S. 2</a>"]
    B -->|Ja| F
    E --> F{"Wurden ausreichend<br/>Emissionszertifikate nach §8<br/>abgegeben? — <a href='{{ELI}}#art-z21_abs-z1' target='_blank' rel='noopener'>§21 Abs. 1 S. 1</a>"}
    F -->|Ja| Z1(["Keine Sanktion nach §21"])
    F -->|Nein| G{"Konnte der Verantwortliche<br/>wegen höherer Gewalt nicht<br/>abgeben? — <a href='{{ELI}}#art-z21_abs-z1' target='_blank' rel='noopener'>§21 Abs. 1 S. 3</a>"}
    G -->|Ja| H(["Von Leistungsbescheid kann abgesehen<br/>werden — <a href='{{ELI}}#art-z21_abs-z1' target='_blank' rel='noopener'>§21 Abs. 1 S. 3</a>"])
    G -->|Nein| I["Zahlungspflicht je fehlender Tonne CO2:<br/>Doppelter Festpreis (Einführungsphase)<br/>bzw. Zahlungspflicht nach §46 Abs. 1<br/>TEHG — <a href='{{ELI}}#art-z21_abs-z1' target='_blank' rel='noopener'>§21 Abs. 1 S. 1, 2</a>"]
    I --> J["Fehlende Zertifikate zusätzlich bis 30.<br/>September des Folgejahres abzugeben<br/>— <a href='{{ELI}}#art-z21_abs-z3' target='_blank' rel='noopener'>§21 Abs. 3</a>"]
    J --> K{"Liegt zugleich ein<br/>vorsätzlicher oder<br/>fahrlässiger Verstoß gegen<br/>Berichts-, Überwachungsplan-,<br/>Auskunfts- oder<br/>Anzeigepflichten vor? — <a href='{{ELI}}#art-z22' target='_blank' rel='noopener'>§22<br/>Abs. 1, 3</a>"}
    K -->|"Verstoß gegen Berichtspflicht<br/>§7 Abs. 1"| L(["Ordnungswidrigkeit: Bußgeld bis 500.000<br/>Euro — <a href='{{ELI}}#art-z22_abs-z1' target='_blank' rel='noopener'>§22 Abs. 1</a>, <a href='{{ELI}}#art-z22_abs-z4' target='_blank' rel='noopener'>Abs. 4 S. 1</a>"])
    K -->|"Verstoß gegen §6 Abs. 1/4, §14<br/>Abs. 2 oder §18 Abs. 1"| M(["Ordnungswidrigkeit: Bußgeld bis 50.000<br/>Euro — <a href='{{ELI}}#art-z22_abs-z3' target='_blank' rel='noopener'>§22 Abs. 3</a>, <a href='{{ELI}}#art-z22_abs-z4' target='_blank' rel='noopener'>Abs. 4 S. 1</a>"])
    K -->|Nein| Z2(["Keine Ordnungswidrigkeit"])

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style H fill:#fff3cd,stroke:#c9a227
    style C fill:#f8d7da,stroke:#c0392b
    style I fill:#f8d7da,stroke:#c0392b
    style L fill:#f8d7da,stroke:#c0392b
    style M fill:#f8d7da,stroke:#c0392b
`;export{e as default};