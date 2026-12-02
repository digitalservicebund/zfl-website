var e=`---
summary: "Der gesetzlich festgelegte Preispfad für Emissionszertifikate nach §10 BEHG: von den Festpreisen der Einführungsphase 2021 bis 2025 über den Preiskorridor 2026 bis zur marktbasierten Preisbildung durch Versteigerung ab 2027."
---
flowchart TD
    A(["Zuständige Behörde veräußert die nach §4<br/>festgelegte Zertifikatsmenge zzgl.<br/>Zusatzbedarf der Einführungsphase — <a href='{{ELI}}#art-z10_abs-z1' target='_blank' rel='noopener'>§10<br/>Abs. 1 S. 1</a>"]) --> B{"In welchem Kalenderjahr<br/>erfolgt der Verkauf? — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10<br/>Abs. 2</a>"}
    B -->|2021| C1["Festpreis: 25 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 2<br/>Nr. 1</a>"]
    B -->|2022| C2["Festpreis: 30 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 2<br/>Nr. 2</a>"]
    B -->|2023| C3["Festpreis: 30 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 2<br/>Nr. 3</a>"]
    B -->|2024| C4["Festpreis: 45 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 2<br/>Nr. 4</a>"]
    B -->|2025| C5["Festpreis: 55 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 2<br/>Nr. 5</a>"]
    C1 --> D{"Bis zu 10% der im Vorjahr<br/>erworbenen Zertifikate im<br/>Folgejahr zum Vorjahrespreis<br/>nacherwerben? — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S.<br/>3</a>"}
    C2 --> D
    C3 --> D
    C4 --> D
    C5 --> D
    D -->|"Ja, bis 30. September des<br/>Folgejahres"| E(["Nacherwerb zur Erfüllung der<br/>Abgabepflicht nach §8 für das Vorjahr<br/>möglich"])
    D -->|Nein| F(["Regulärer Erwerb zum Festpreis des<br/>laufenden Jahres"])
    B -->|2026| G["Preiskorridor: Mindestpreis 55 Euro,<br/>Höchstpreis 65 Euro je<br/>Emissionszertifikat — <a href='{{ELI}}#art-z10_abs-z2' target='_blank' rel='noopener'>§10 Abs. 2 S. 4</a>"]
    G --> H["Versteigerung auf nationaler<br/>Versteigerungsplattform in gleichen<br/>Teilmengen, Termine mind. 2 Monate im<br/>Voraus bekannt gemacht — <a href='{{ELI}}#art-z10_abs-z1' target='_blank' rel='noopener'>§10 Abs. 1 S.<br/>2-4</a>"]
    B -->|"ab 2027, sofern nach RVO zu<br/>§24 Abs. 2 Nr. 2 eine<br/>jährliche Emissionsmenge<br/>verbleibt"| I["Fortführung des Verkaufs zu<br/>marktbasiertem Preis nach Maßgabe der<br/>Rechtsverordnung — <a href='{{ELI}}#art-z10_abs-z3' target='_blank' rel='noopener'>§10 Abs. 3 Nr. 4</a>"]
    H --> Z1(["Preisbildung durch<br/>Versteigerungsverfahren"])
    I --> Z1

    style E fill:#fff3cd,stroke:#c9a227
    style F fill:#fff3cd,stroke:#c9a227
    style Z1 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};