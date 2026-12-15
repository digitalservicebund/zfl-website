var e=`---
summary: "Die Anzeige- und Nachweispflichten bei unbeabsichtigter Zerstörung oder Verlust, geplanter Vernichtung sowie beabsichtigter Zerstörung von Schaumwein im Steuerlager oder während der Beförderung und deren Auswirkung auf die Steuerpflicht."
nodes: {
  "C": {
    "details": "Ist Schaumwein unbeabsichtigt vollständig zerstört oder ganz oder teilweise unwiederbringlich verloren gegangen, zeigt der Steuerlagerinhaber dies dem Hauptzollamt unverzüglich an und weist es anhand betrieblicher Unterlagen nach.",
    "refs": [{ "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "D": {
    "details": "Lässt das Hauptzollamt Vereinfachungen zu bzw. trifft es Anordnungen zur Nachweisführung?",
    "refs": [{ "label": "§10 I S.2", "href": "{{ELI}}#art-z10_abs-z1" }]
  },
  "F": {
    "details": "Ein regulärer Nachweis anhand betrieblicher Unterlagen ist erforderlich."
  },
  "H": {
    "details": "Kein steuerbarer Verlust; auf die zerstörte oder verlorene Menge fällt keine Steuer an."
  },
  "I": {
    "details": "Die Menge gilt nicht als nachgewiesen zerstört oder verloren; eine Besteuerung ist möglich."
  },
  "J": {
    "details": "Bei einer geplanten Vernichtung nach § 23 Abs. 2 Nr. 4 des Gesetzes zeigt der Steuerlagerinhaber die Vernichtung mindestens 1 Woche im Voraus an und weist sie anhand betrieblicher Unterlagen nach.",
    "refs": [{ "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "K": {
    "details": "Verzichtet das Hauptzollamt auf eine amtliche Überwachung?",
    "refs": [{ "label": "§10 II S.3", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "L": {
    "refs": [{ "label": "§10 II S.3", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "N": {
    "details": "Bei einer beabsichtigten Zerstörung während einer Beförderung unter Steueraussetzung zeigt der Versender die Zerstörung an.",
    "refs": [{ "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }]
  },
  "O": {
    "details": "Erkennt das Hauptzollamt die vorgelegten Nachweise an?"
  },
  "P": {
    "details": "Die für die Beförderung geleistete Sicherheit nach § 18 wird freigegeben.",
    "refs": [
      { "label": "§18", "href": "{{ELI}}#art-z18" },
      { "label": "§10 III S.3", "href": "{{ELI}}#art-z10_abs-z3" }
    ]
  }
}
---
flowchart TD
    A(["Schaumwein im Steuerlager<br/>oder bei Beförderung betroffen"])
    B{"Art des Ereignisses?"}
    C["Anzeige und Nachweis"]
    D{"Vereinfachungen zugelassen?"}
    E["Vereinfachter Nachweis genügt"]
    F["Regulärer Nachweis"]
    G{"Nachweis anerkannt?"}
    H(["Keine Steuer auf die Menge"])
    I(["Besteuerung möglich"])
    J["Anzeige der Vernichtung"]
    K{"Verzicht auf Überwachung?"}
    L["Amtlich überwachte<br/>Vernichtung"]
    M["Vernichtung ohne<br/>amtliche Überwachung"]
    N["Anzeige der Zerstörung"]
    O{"Nachweise anerkannt?"}
    P(["Freigabe der Sicherheit"])

    A --> B
    B -->|"Unbeabsichtigter Verlust"| C
    C --> D
    D -->|Ja| E
    D -->|Nein| F
    E --> G
    F --> G
    G -->|Ja| H
    G -->|Nein| I
    B -->|"Geplante Vernichtung"| J
    J --> K
    K -->|Nein| L
    K -->|Ja| M
    L --> H
    M --> H
    B -->|"Zerstörung bei Beförderung"| N
    N --> O
    O -->|Ja| P
    O -->|Nein| I

    style H fill:#d4edda,stroke:#2d8a4a
    style P fill:#d4edda,stroke:#2d8a4a
    style I fill:#f8d7da,stroke:#c0392b
`;export{e as default};