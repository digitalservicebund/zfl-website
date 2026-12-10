var e=`---
summary: "Welche personenbezogenen Daten das Bundesamt für Migration und Flüchtlinge nach § 4 EinbTestV über eine Prüfstelle für die Durchführung des Einbürgerungstests erheben darf und bis wann diese Daten spätestens zu löschen sind."
---
flowchart TD
    S0(["Einbürgerungstest wird durchgeführt"]) --> A
    A{"Verfahren nach §2 I<br/>(Mitnutzung der vom Bundesamt<br/>benannten Prüfstellen)?"}

    A -->|Nein| B(["§4 nicht einschlägig:<br/>keine Datenerhebungsbefugnis des<br/>Bundesamtes über eine Prüfstelle"])

    A -->|Ja| C["Bundesamt darf über die Prüfstelle<br/>Familienname, Vorname, Geburtsdatum,<br/>Geburtsort und Anschrift des Teilnehmers<br/>erheben und verwenden — <a href='{{ELI}}#art-z4_abs-z' target='_blank' rel='noopener'>§4 S.1</a>"]

    C --> D["Zweck: Durchführung des<br/>Einbürgerungstests und Ausstellung der<br/>Bescheinigung nach einheitlichem<br/>Vordruck — <a href='{{ELI}}#art-z4_abs-z' target='_blank' rel='noopener'>§4 S.1</a>"]

    D --> E{"Sind seit Ausstellung der<br/>Bescheinigung 2 Jahre<br/>vergangen? — <a href='{{ELI}}#art-z4_abs-z' target='_blank' rel='noopener'>§4 S.2</a>"}

    E -->|Nein| D
    E -->|Ja| F(["Daten sind spätestens jetzt zu löschen<br/>— <a href='{{ELI}}#art-z4_abs-z' target='_blank' rel='noopener'>§4 S.2</a>"])

    style B fill:#f5f5f5,stroke:#999
    style F fill:#d4edda,stroke:#2d8a4a
`;export{e as default};