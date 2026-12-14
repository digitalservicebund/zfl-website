var e=`---
summary: "Die Vorfahrtregeln an Kreuzungen und Einmündungen nach § 8 StVO, einschließlich Vorrang durch Verkehrszeichen, der Rechts-vor-links-Regel, Sonderregeln im Kreisverkehr und Wartepflichten an unübersichtlichen Stellen."
---
flowchart TD
    A(["Fahrzeug nähert sich Kreuzung oder<br/>Einmündung — <a href='{{ELI}}#art-z8' target='_blank' rel='noopener'>§8</a>"]) --> B{"Ist die Vorfahrt durch<br/>Verkehrszeichen geregelt<br/>(Zeichen 205, 206, 301, 306)?<br/>— <a href='{{ELI}}#art-z8_abs-z1' target='_blank' rel='noopener'>§8 Abs. 1 Nr. 1</a>"}
    B -->|Ja| Z1(["Verkehrszeichen maßgeblich befolgen"])
    B -->|Nein| C{"Kommt das eigene Fahrzeug aus<br/>einem Feld- oder Waldweg? — <a href='{{ELI}}#art-z8_abs-z1' target='_blank' rel='noopener'>§8<br/>Abs. 1 Nr. 2</a>"}
    C -->|Ja| Z2(["Keine Vorfahrt — anderer Verkehr hat<br/>Vorrang"])
    C -->|Nein| D{"Zeichen 215 (Kreisverkehr)<br/>unter Zeichen 205 an der<br/>Einmündung angeordnet? — <a href='{{ELI}}#art-z8_abs-z1a' target='_blank' rel='noopener'>§8<br/>Abs. 1a</a>"}
    D -->|Ja| Z3(["Verkehr auf der Kreisfahrbahn hat<br/>Vorfahrt;<br/>Fahrtrichtungsanzeiger bei Einfahrt<br/>unzulässig — <a href='{{ELI}}#art-z8_abs-z1a' target='_blank' rel='noopener'>§8 Abs. 1a</a>"])
    D -->|Nein| E{"Kommt das andere Fahrzeug von<br/>rechts? — <a href='{{ELI}}#art-z8_abs-z1' target='_blank' rel='noopener'>§8 Abs. 1 S. 1</a>"}
    E -->|Ja| F["Wartepflicht: mäßige Geschwindigkeit,<br/>erkennen lassen, dass gewartet wird — <a href='{{ELI}}#art-z8_abs-z2' target='_blank' rel='noopener'>§8<br/>Abs. 2 S. 1</a>"]
    E -->|Nein| Z4(["Eigene Vorfahrt — weiterfahren"])
    F --> G{"Ist übersehbar, dass der<br/>Vorfahrtberechtigte weder<br/>gefährdet noch wesentlich<br/>behindert wird? — <a href='{{ELI}}#art-z8_abs-z2' target='_blank' rel='noopener'>§8 Abs. 2 S.<br/>2</a>"}
    G -->|Ja| Z5(["Weiterfahren erlaubt"])
    G -->|Nein| H{"Ist die Straßenstelle<br/>unübersichtlich? — <a href='{{ELI}}#art-z8_abs-z2' target='_blank' rel='noopener'>§8 Abs. 2<br/>S. 3</a>"}
    H -->|Ja| I["Vorsichtig in Kreuzung/ Einmündung<br/>hineintasten, bis Übersicht gegeben ist<br/>— <a href='{{ELI}}#art-z8_abs-z2' target='_blank' rel='noopener'>§8 Abs. 2 S. 3</a>"]
    I --> G
    H -->|Nein| Z6(["Warten, bis Gefährdung/ Behinderung<br/>ausgeschlossen ist"])

    style Z1 fill:#fff3cd,stroke:#c9a227
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style Z5 fill:#d4edda,stroke:#2d8a4a
    style Z6 fill:#f8d7da,stroke:#c0392b
`;export{e as default};