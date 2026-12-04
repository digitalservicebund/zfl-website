var e=`---
summary: "Unter welchen Voraussetzungen eine Befristung eines Arbeitsvertrags nach § 14 TzBfG zulässig ist – mit oder ohne Sachgrund, unter Beachtung des Vorbeschäftigungsverbots, mit Erleichterungen für Unternehmensgründungen und ältere Arbeitnehmer sowie dem Schriftformerfordernis."
---
flowchart TD
    A(["Arbeitsvertrag soll befristet werden"]) --> Q1{"Liegt ein sachlicher Grund<br/>vor? (z.B. vorübergehender<br/>Bedarf, Vertretung, Erprobung,<br/>Befristung in Person des AN)<br/>— <a href='{{ELI}}#art-z14_abs-z1' target='_blank' rel='noopener'>§14 I</a>"}

    Q1 -->|Ja| Z1["Befristung mit Sachgrund zulässig, keine<br/>gesetzliche Höchstdauer — <a href='{{ELI}}#art-z14_abs-z1' target='_blank' rel='noopener'>§14 I</a>"]

    Q1 -->|Nein| Q2{"Bestand mit demselben<br/>Arbeitgeber bereits zuvor ein<br/>befristetes oder unbefristetes<br/>Arbeitsverhältnis? — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14 II<br/>S.2</a>"}

    Q2 -->|Ja| N1(["Sachgrundlose Befristung unzulässig<br/>(Vorbeschäftigungsverbot) — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14 II S.2</a>"])

    Q2 -->|Nein| Q3{"Befindet sich das Unternehmen<br/>in den ersten 4 Jahren nach<br/>seiner Gründung? — <a href='{{ELI}}#art-z14_abs-z2a' target='_blank' rel='noopener'>§14 IIa</a>"}

    Q3 -->|Ja| Z2["Sachgrundlose Befristung bis zu 4 Jahren<br/>zulässig, mehrfache Verlängerung möglich<br/>— <a href='{{ELI}}#art-z14_abs-z2a' target='_blank' rel='noopener'>§14 IIa S.1</a>"]

    Q3 -->|Nein| Q4{"Hat AN bei Beginn das<br/>52. Lebensjahr vollendet und<br/>war zuvor mind. 4 Monate<br/>beschäftigungslos, im Bezug<br/>von Transferkurzarbeitergeld<br/>oder in geförderter<br/>Beschäftigungsmaßnahme? — <a href='{{ELI}}#art-z14_abs-z3' target='_blank' rel='noopener'>§14<br/>III</a>"}

    Q4 -->|Ja| Z3["Sachgrundlose Befristung bis zu 5 Jahren<br/>zulässig, mehrfache Verlängerung möglich<br/>— <a href='{{ELI}}#art-z14_abs-z3' target='_blank' rel='noopener'>§14 III</a>"]

    Q4 -->|Nein| Z4["Sachgrundlose Befristung bis zu 2 Jahren<br/>zulässig; innerhalb dieser Gesamtdauer<br/>höchstens 3-malige Verlängerung — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14 II<br/>S.1</a><br/>(Tarifvertrag kann Dauer/Anzahl<br/>abweichend regeln — <a href='{{ELI}}#art-z14_abs-z2' target='_blank' rel='noopener'>§14 II S.3</a>)"]

    Z1 --> F["Befristung bedarf zu ihrer Wirksamkeit<br/>der Schriftform — <a href='{{ELI}}#art-z14_abs-z4' target='_blank' rel='noopener'>§14 IV</a>"]
    Z2 --> F
    Z3 --> F
    Z4 --> F

    F --> Q5{"Ist die Befristungsabrede<br/>schriftlich vereinbart?"}

    Q5 -->|Ja| E1(["Befristung wirksam"])
    Q5 -->|Nein| E2(["Befristung unwirksam;<br/>Vertrag gilt als unbefristet — <a href='{{ELI}}#art-z16_abs-z' target='_blank' rel='noopener'>§16 S.1</a>"])

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
    style N1 fill:#f8d7da,stroke:#c0392b
    style E1 fill:#d4edda,stroke:#2d8a4a
    style E2 fill:#f8d7da,stroke:#c0392b
`;export{e as default};