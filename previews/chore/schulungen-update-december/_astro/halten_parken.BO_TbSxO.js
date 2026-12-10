var e=`---
summary: "Wann Halten und Parken nach § 12 StVO zulässig sind, mit der Unterscheidung von Halteverbots- und Parkverbotssituationen sowie Sonderregeln für schwere Fahrzeuge und länger abgestellte Anhänger."
---
flowchart TD
    A(["Fahrzeug soll angehalten werden — <a href='{{ELI}}#art-z12' target='_blank' rel='noopener'>§12</a>"]) --> B{"Verlässt man das Fahrzeug oder<br/>hält man länger als 3 Minuten?<br/>— <a href='{{ELI}}#art-z12_abs-z2' target='_blank' rel='noopener'>§12 Abs. 2</a>"}
    B -->|Nein: Halten| C{"Liegt eine<br/>Halteverbots-Situation vor<br/>(enge/ unübersichtliche<br/>Stelle, scharfe Kurve,<br/>Ein-/Ausfädelungsstreifen,<br/>Bahnübergang,<br/>Feuerwehrzufahrt)? — <a href='{{ELI}}#art-z12_abs-z1' target='_blank' rel='noopener'>§12 Abs.<br/>1</a>"}
    C -->|Ja| Z1(["Halten unzulässig"])
    C -->|Nein| Z2(["Halten zulässig — rechter<br/>Seitenstreifen/Fahrbahnrand nutzen — <a href='{{ELI}}#art-z12_abs-z4' target='_blank' rel='noopener'>§12<br/>Abs. 4</a>"])
    B -->|Ja: Parken| D{"Liegt eine<br/>Halteverbots-Situation nach<br/>Abs. 1 vor? — <a href='{{ELI}}#art-z12_abs-z1' target='_blank' rel='noopener'>§12 Abs. 1</a>"}
    D -->|Ja| Z3(["Parken unzulässig"])
    D -->|Nein| E{"Liegt eine zusätzliche<br/>Parkverbots-Situation vor<br/>(Kreuzungsnähe 5/8 m,<br/>Parkflächenmarkierung,<br/>Grundstückszufahrt,<br/>Schachtdeckel,<br/>Bordsteinabsenkung)? — <a href='{{ELI}}#art-z12_abs-z3' target='_blank' rel='noopener'>§12<br/>Abs. 3</a>"}
    E -->|Ja| Z3
    E -->|Nein| F{"Kfz über 7,5 t oder Anhänger<br/>über 2 t in<br/>Wohn-/Erholungs-/Kur-/<br/>Klinikgebiet zwischen 22 und 6<br/>Uhr oder an Sonn-/Feiertagen?<br/>— <a href='{{ELI}}#art-z12_abs-z3a' target='_blank' rel='noopener'>§12 Abs. 3a</a>"}
    F -->|Ja| Z3
    F -->|Nein| G{"Kfz-Anhänger ohne Zugfahrzeug<br/>länger als zwei Wochen<br/>abgestellt? — <a href='{{ELI}}#art-z12_abs-z3b' target='_blank' rel='noopener'>§12 Abs. 3b</a>"}
    G -->|Ja| Z3
    G -->|Nein| Z4(["Parken zulässig — platzsparend und<br/>rechter Seitenstreifen/-fahrbahn — <a href='{{ELI}}#art-z12_abs-z6' target='_blank' rel='noopener'>§12<br/>Abs. 6</a>"])

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};