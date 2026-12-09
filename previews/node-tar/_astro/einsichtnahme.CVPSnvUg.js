var e=`---
summary: "Die verschiedenen Zugriffswege auf das Unternehmensregister nach § 13 URV, je danach ob eine vorherige Registrierung erforderlich ist und ob es sich um unmittelbar zugängliche Daten, Originaldaten der Register oder dauerhaft hinterlegte Unterlagen handelt."
---
flowchart TD
    START(["Nutzer möchte auf das<br/>Unternehmensregister zugreifen — <a href='{{ELI}}#art-z13_abs-z1' target='_blank' rel='noopener'>§13 I<br/>S.1</a>"]) --> Q1{"Zugriff auf unmittelbar<br/>zugänglich gemachte Daten (§8b<br/>III S.1 HGB) oder auf<br/>Bekanntmachungen (§8b II<br/>Nr.11, 12 HGB)?"}

    Q1 -->|Ja| FREI["Keine vorherige Registrierung<br/>erforderlich — <a href='{{ELI}}#art-z13_abs-z1' target='_blank' rel='noopener'>§13 I S.2</a>"]
    FREI --> SUCHE["Suche nach allen eingestellten Daten<br/>sowie über Indexdaten möglich — <a href='{{ELI}}#art-z14_abs-z' target='_blank' rel='noopener'>§14</a>"]
    SUCHE --> KOPIE(["Ausdruck oder elektronische Kopie<br/>möglich, gekennzeichnet mit „Auszug aus<br/>dem Unternehmensregister“ und<br/>Erstellungsdatum — <a href='{{ELI}}#art-z13_abs-z3' target='_blank' rel='noopener'>§13 III</a>"])

    Q1 -->|Nein| Q2{"Zugriff auf Originaldaten der<br/>Register-/Insolvenzeintragungen<br/>über Suchergebnisse? (§8b II<br/>Nr.1-3, 11, 12 HGB) — <a href='{{ELI}}#art-z13_abs-z2' target='_blank' rel='noopener'>§13 II<br/>S.1</a>"}

    Q2 -->|Ja| ORIG(["Zugang über die<br/>Landesjustizverwaltungen; einheitliche<br/>Darstellung mit Hinweis auf<br/>Originalbestand der Register — <a href='{{ELI}}#art-z13_abs-z2' target='_blank' rel='noopener'>§13 II<br/>S.2-3</a>"])

    Q2 -->|Nein| Q3{"Antrag auf Übermittlung einer<br/>Kopie lediglich dauerhaft<br/>hinterlegter Unterlagen? — <a href='{{ELI}}#art-z13_abs-z4' target='_blank' rel='noopener'>§13<br/>IV S.1</a>"}

    Q3 -->|Ja| REG["Vorherige Registrierung erforderlich<br/>— <a href='{{ELI}}#art-z13_abs-z4' target='_blank' rel='noopener'>§13 IV S.1</a>"]
    REG --> UEBERM(["Elektronische Übermittlung,<br/>gekennzeichnet mit „Auszug aus dem<br/>Unternehmensregister“ und<br/>Hinterlegungsdatum — <a href='{{ELI}}#art-z13_abs-z4' target='_blank' rel='noopener'>§13 IV S.2-3</a>"])

    Q3 -->|Nein| SONST(["Kein gesonderter Zugriffsweg nach dieser<br/>Verordnung"])

    style KOPIE fill:#d4edda,stroke:#2d8a4a
    style ORIG fill:#d4edda,stroke:#2d8a4a
    style UEBERM fill:#d4edda,stroke:#2d8a4a
    style SONST fill:#f8d7da,stroke:#c0392b
`;export{e as default};