var e=`---
summary: "Welche verkürzten Fristen und Sonderregeln im Anerkennungsverfahren nach dem KDVG gelten, wenn ein Spannungs- oder Verteidigungsfall nach dem Grundgesetz vorliegt oder eine Wehrübung angeordnet wurde."
---
flowchart TD
    S0(["Antrag auf Anerkennung als<br/>Kriegsdienstverweigerer"]) --> A
    A{"Liegt ein Spannungsfall (Art.<br/>80a GG) oder ein<br/>Verteidigungsfall (Art. 115a<br/>GG) vor? — <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs. 1</a>"}
    A -->|Nein| Z0(["Reguläres Antrags- und<br/>Widerspruchsverfahren gilt (§§2 bis 10)"])
    A -->|Ja| B["Einberufungssperre bis zur<br/>unanfechtbaren Entscheidung wird nicht<br/>angewendet — <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs. 1 Nr. 1</a> i.V.m. <a href='{{ELI}}#art-z3_abs-z2' target='_blank' rel='noopener'>§3<br/>Abs. 2 S. 1</a>"]
    B --> C["Frist zur schriftlichen Anhörung kann<br/>auf 2 Wochen verkürzt werden (statt 1<br/>Monat) — <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs. 1 Nr. 2</a> i.V.m. <a href='{{ELI}}#art-z6_abs-z1' target='_blank' rel='noopener'>§6 Abs.<br/>1 S. 1</a>"]
    C --> D["Widerspruch gegen eine Entscheidung des<br/>Bundesamtes ist innerhalb einer Woche<br/>nach Bekanntgabe zu erheben — <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs. 1<br/>Nr. 3</a>"]
    D --> E{"Handelt es sich um eine von<br/>der Bundesregierung<br/>angeordnete Wehrübung/Übung<br/>als Bereitschaftsdienst? — <a href='{{ELI}}#art-z11_abs-z2' target='_blank' rel='noopener'>§11<br/>Abs. 2</a>"}
    E -->|Ja| F["Absatz 1 (verkürzte Fristen) gilt<br/>entsprechend — <a href='{{ELI}}#art-z11_abs-z2' target='_blank' rel='noopener'>§11 Abs. 2</a>"]
    E -->|Nein| Z1(["Reguläre Fristen bleiben maßgeblich"])
    F --> Z2(["Verkürztes Verfahren nach <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs. 1</a><br/>anwendbar"])

    style Z0 fill:#fff3cd,stroke:#c9a227
    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};