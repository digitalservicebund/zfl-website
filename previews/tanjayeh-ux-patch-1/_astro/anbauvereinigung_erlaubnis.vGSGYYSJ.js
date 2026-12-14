var e=`---
summary: "Das Erlaubnisverfahren für Anbauvereinigungen nach dem KCanG, von der Antragstellung über die Prüfung zwingender und ermessensabhängiger Versagungsgründe bis zur befristeten Erteilung, einem möglichen Widerruf oder der Verlängerung der Erlaubnis."
---
flowchart TD
    Start(["Anbauvereinigung stellt Antrag auf<br/>Erlaubnis für gemeinschaftlichen<br/>Eigenanbau — <a href='{{ELI}}#art-z11_abs-z1' target='_blank' rel='noopener'>§11 Abs.1</a>, <a href='{{ELI}}#art-z11_abs-z2' target='_blank' rel='noopener'>Abs.2</a>"]) --> F1{"Antrag enthält alle Angaben/<br/>Nachweise nach <a href='{{ELI}}#art-z11_abs-z4' target='_blank' rel='noopener'>§11 Abs.4</a><br/>(Führungszeugnis, Standort,<br/>Mengen, Präventions- und<br/>Schutzkonzept etc.)?"}

    F1 -->|Nein| UNVOLLST["Antrag unvollständig — die<br/>3-Monats-Entscheidungsfrist beginnt erst<br/>mit Vollständigkeit — <a href='{{ELI}}#art-z11_abs-z5' target='_blank' rel='noopener'>§11 Abs.5</a>"]
    UNVOLLST --> F1

    F1 -->|Ja| F2{"Zwingender Versagungsgrund<br/>nach <a href='{{ELI}}#art-z12_abs-z1' target='_blank' rel='noopener'>§12 Abs.1</a> einschlägig?<br/>(fehlende Zuverlässigkeit/<br/>Geschäftsfähigkeit; kein<br/>Präventionsbeauftragter; kein<br/>Gesundheits-/Jugendschutzkonzept;<br/>Satzungsmängel;<br/>Standort <200 m zu Schule/<br/>Kita/Spielplatz, in Wohnung<br/>oder militärischem Bereich)"}

    F2 -->|Ja| VERSAGT(["Erlaubnis ist zu versagen — <a href='{{ELI}}#art-z12_abs-z1' target='_blank' rel='noopener'>§12 Abs.1</a>"])

    F2 -->|Nein| F3{"Ermessens-Versagungsgrund nach<br/><a href='{{ELI}}#art-z12_abs-z3' target='_blank' rel='noopener'>§12 Abs.3</a> einschlägig?<br/>(baulicher Verbund/räumliche<br/>Nähe zu Anbauflächen anderer<br/>Anbauvereinigungen; konkrete<br/>Verstoßwahrscheinlichkeit)"}

    F3 -->|"Ja, Behörde übt Ermessen<br/>zulasten aus"| VERSAGT2(["Erlaubnis kann versagt werden — <a href='{{ELI}}#art-z12_abs-z3' target='_blank' rel='noopener'>§12<br/>Abs.3</a>"])

    F3 -->|"Nein bzw. Ermessen zugunsten<br/>der Vereinigung"| ERTEILT["Erlaubnis wird erteilt, befristet auf 7<br/>Jahre — <a href='{{ELI}}#art-z11_abs-z3' target='_blank' rel='noopener'>§11 Abs.3</a>, <a href='{{ELI}}#art-z14_abs-z' target='_blank' rel='noopener'>§14 S.1</a><br/>Inhalt: Standortbindung, jährliche<br/>Anbau-/Weitergabemenge, ggf.<br/>Bedingungen/Auflagen — <a href='{{ELI}}#art-z13' target='_blank' rel='noopener'>§13</a>"]

    ERTEILT --> BETRIEB{"Während der Laufzeit:<br/>Widerrufsgrund nach <a href='{{ELI}}#art-z15_abs-z1' target='_blank' rel='noopener'>§15 Abs.1</a><br/>erfüllt? (nicht genehmigter<br/>Standort; wiederholte<br/>Mengenüberschreitung;<br/>wiederholt zu hoher THC-Gehalt<br/>bei Weitergabe an<br/>Heranwachsende; 2 Jahre<br/>ungenutzt; wiederholte<br/>Verletzung der<br/>Mitwirkungspflichten)"}

    BETRIEB -->|Ja| WIDERRUF(["Erlaubnis kann ganz oder teilweise<br/>widerrufen werden (nach VwVfG) — <a href='{{ELI}}#art-z15' target='_blank' rel='noopener'>§15</a>"])

    BETRIEB -->|"Nein, Ablauf der 7 Jahre naht"| VERLAENGERUNG{"Verlängerungsantrag frühestens<br/>nach 5 Jahren gestellt? — <a href='{{ELI}}#art-z14_abs-z' target='_blank' rel='noopener'>§14<br/>S.2</a>"}

    VERLAENGERUNG -->|"Ja, Voraussetzungen <a href='{{ELI}}#art-z11' target='_blank' rel='noopener'>§§11-13</a><br/>weiter erfüllt"| ERTEILT
    VERLAENGERUNG -->|Nein| ABLAUF(["Erlaubnis erlischt mit Fristablauf — <a href='{{ELI}}#art-z14_abs-z' target='_blank' rel='noopener'>§14<br/>S.1</a>"])

    style ERTEILT fill:#d4edda,stroke:#2d8a4a
    style VERSAGT fill:#f8d7da,stroke:#c0392b
    style VERSAGT2 fill:#f8d7da,stroke:#c0392b
    style WIDERRUF fill:#f8d7da,stroke:#c0392b
    style ABLAUF fill:#f8d7da,stroke:#c0392b
    style UNVOLLST fill:#fff3cd,stroke:#c9a227
`;export{e as default};