var e=`---
summary: "Die Berechnungskaskade der Entgeltbescheinigung nach § 1 EBV: von der Erfassung einzelner Bezüge und Abzüge über das Gesamtbruttoentgelt bis zur Ermittlung von Nettoentgelt und Auszahlungsbetrag."
---
flowchart TD
    A(["Sämtliche Bezüge und Abzüge einzeln nach<br/>Art erfassen (außer Beiträgen zu<br/>freiw./privater KV/PV und AG-Anteil<br/>berufsständ. Versorgung) — <a href='{{ELI}}#art-z1_abs-z2' target='_blank' rel='noopener'>§1 Abs. 2 Nr.<br/>1</a>"]) --> B["Saldo der Bezüge und Abzüge je Kategorie<br/>bilden — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2' target='_blank' rel='noopener'>§1 Abs. 2 Nr. 2</a>"]

    B --> C(["Steuerpflichtiger Arbeitslohn, getrennt<br/>nach laufenden/sonstigen Bezügen — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n1' target='_blank' rel='noopener'>Nr. 2<br/>Bst. a</a>"])
    B --> D(["Sozialversicherungsbruttoentgelt, ggf.<br/>je Versicherungszweig getrennt — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n2' target='_blank' rel='noopener'>Nr. 2<br/>Bst. b</a>"])
    B --> E["Gesamtbruttoentgelt ohne Trennung nach<br/>laufend/einmalig — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n3' target='_blank' rel='noopener'>Nr. 2 Bst. c</a>"]
    B --> F(["Pauschal besteuerte Bezüge nach ihrer<br/>gesetzl. Grundlage getrennt — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2_liste-n1_listenelem-n4' target='_blank' rel='noopener'>Nr. 2 Bst.<br/>d</a>"])

    E --> G{"Wirkt sich der einzelne Wert<br/>auf das Gesamtbruttoentgelt<br/>aus? — <a href='{{ELI}}#art-z1_abs-z3' target='_blank' rel='noopener'>§1 Abs. 3</a>"}

    G -->|"erhöhend: z.B.<br/>ATZ-Aufstockung, Nebenbezüge,<br/>AG-Zuschüsse zu<br/>Entgeltersatzleistungen"| H["Wert erhöht das Gesamtbruttoentgelt — <a href='{{ELI}}#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n1' target='_blank' rel='noopener'>§1<br/>Abs. 3 Nr. 1</a>"]
    G -->|"mindernd: z.B. übernommene<br/>AG-Leistungen, Einstellung in<br/>Wertguthaben"| I["Wert mindert das Gesamtbruttoentgelt<br/>— <a href='{{ELI}}#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n2' target='_blank' rel='noopener'>§1 Abs. 3 Nr. 2</a>"]
    G -->|"neutral: z.B.<br/>Entgeltumwandlung, Beiträge<br/>zur Zukunftssicherung"| J["Wert bleibt beim Gesamtbruttoentgelt<br/>unberücksichtigt — <a href='{{ELI}}#art-z1_abs-z3_inhalt-n1_liste-n1_listenelem-n3' target='_blank' rel='noopener'>§1 Abs. 3 Nr. 3</a>"]

    H --> K
    I --> K
    J --> K

    K["Gesetzliche Abzüge ermitteln:<br/>Lohn-/Kirchensteuer, Soli, AN-Beiträge<br/>zur Sozialversicherung — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n3' target='_blank' rel='noopener'>§1 Abs. 2 Nr. 3</a>"] --> L["Nettoentgelt = Gesamtbruttoentgelt<br/>abzüglich gesetzliche Abzüge — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n4' target='_blank' rel='noopener'>§1 Abs. 2<br/>Nr. 4</a>"]

    L --> M["Weitere Bezüge/Abzüge, Verrechnungen und<br/>Einbehalte ohne Bruttowirkung (<a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n6' target='_blank' rel='noopener'>Nr. 6</a>)<br/>sowie AG-Zuschuss zu freiw./privater<br/>KV/PV (<a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n5' target='_blank' rel='noopener'>§1 Abs. 2<br/>Nr. 5</a>)"]

    M --> N(["Auszahlungsbetrag = Nettoentgelt<br/>saldiert mit Beträgen nach Nr. 5 und 6<br/>— <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n7' target='_blank' rel='noopener'>§1 Abs. 2 Nr. 7</a>"])

    style N fill:#d4edda,stroke:#2d8a4a
`;export{e as default};