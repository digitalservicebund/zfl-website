var e=`---
summary: "Wie geprüft wird, ob eine Fläche als Kleingarten im Sinne des Bundeskleingartengesetzes gilt und ob sie als Dauerkleingarten mit besonderem Bestandsschutz oder als einfacher Kleingarten einzuordnen ist."
---
flowchart TD
    A(["Liegt für die Fläche ein Kleingarten<br/>i.S.d. Gesetzes vor?"]) --> Q1{"Dient die Fläche der<br/>nichterwerbsmäßigen<br/>gärtnerischen Nutzung<br/>(Eigenbedarf/Erholung) und<br/>liegt sie in einer Anlage mit<br/>mehreren Einzelgärten und<br/>gemeinschaftl. Einrichtungen?<br/>— <a href='{{ELI}}#art-z1_abs-z1' target='_blank' rel='noopener'>§1 I</a>"}

    Q1 -->|Nein| Z1(["Kein Kleingarten i.S.d. Gesetzes<br/>— Gesetz nicht anwendbar"])
    Q1 -->|Ja| Q2{"Liegt einer der<br/>Ausschlusstatbestände vor?<br/>— <a href='{{ELI}}#art-z1_abs-z2' target='_blank' rel='noopener'>§1 II</a>"}

    Q2 -->|"Eigentümergarten — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n1' target='_blank' rel='noopener'>Nr.1</a>"| Z1
    Q2 -->|"Wohnungsgarten — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n2' target='_blank' rel='noopener'>Nr.2</a>"| Z1
    Q2 -->|"Arbeitnehmergarten — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n3' target='_blank' rel='noopener'>Nr.3</a>"| Z1
    Q2 -->|"vertraglich beschränkter Anbau<br/>— <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n4' target='_blank' rel='noopener'>Nr.4</a>"| Z1
    Q2 -->|"Grabeland — <a href='{{ELI}}#art-z1_abs-z2_inhalt-n1_liste-n1_listenelem-n5' target='_blank' rel='noopener'>Nr.5</a>"| Z1
    Q2 -->|Nein| Q3{"Ist die Fläche im<br/>Bebauungsplan für<br/>Dauerkleingärten festgesetzt?<br/>— <a href='{{ELI}}#art-z1_abs-z3' target='_blank' rel='noopener'>§1 III</a>"}

    Q3 -->|Ja| Z2(["Dauerkleingarten: Pachtvertrag nur auf<br/>unbestimmte Zeit — <a href='{{ELI}}#art-z6' target='_blank' rel='noopener'>§6</a>; ordentliche<br/>Kündigung nur nach <a href='{{ELI}}#art-z9' target='_blank' rel='noopener'>§9</a>; Enteignung<br/>zugunsten Pachtwilliger möglich — <a href='{{ELI}}#art-z15' target='_blank' rel='noopener'>§15</a>"])
    Q3 -->|Nein| Z3(["Einfacher Kleingarten:<br/>2. Abschnitt gilt, jedoch kein<br/>besonderer Bestandsschutz als<br/>Dauerkleingarten"])

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#d4edda,stroke:#2d8a4a
    style Z3 fill:#fff3cd,stroke:#c9a227
`;export{e as default};