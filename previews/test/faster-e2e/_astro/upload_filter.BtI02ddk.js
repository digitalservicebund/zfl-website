var e=`---
summary: "Wie automatisierte Upload-Filter beim Blockierverlangen eines Rechtsinhabers zwischen mutmaßlich erlaubten Nutzungen und zu blockierenden Inhalten unterscheiden müssen, einschließlich Geringfügigkeits- und Kennzeichnungsregeln."
nodes: {
  "A": {
    "details": "Der Rechtsinhaber verlangt eine qualifizierte oder einfache Blockierung und stellt die erforderlichen Informationen bereit.",
    "refs": [
      { "label": "§7 I", "href": "{{ELI}}#art-z7_abs-z1" },
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }
    ]
  },
  "B": {
    "details": "Setzt der Diensteanbieter beim Hochladen ein automatisiertes Verfahren ein?",
    "refs": [{ "label": "§7 II S.2", "href": "{{ELI}}#art-z7_abs-z2" }]
  },
  "Z1": {
    "details": "Manuelle Prüfung; Blockierung nur bei tatsächlichem Verstoß."
  },
  "C": {
    "details": "Enthält der nutzergenerierte Inhalt weniger als die Hälfte eines fremden Werks, kombiniert mit anderem Inhalt?",
    "refs": [{ "label": "§9 II Nr.1-2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "Z2": {
    "details": "Automatisierte Blockierung; der Nutzer wird informiert und auf das Beschwerderecht hingewiesen.",
    "refs": [{ "label": "§7 III", "href": "{{ELI}}#art-z7_abs-z3" }]
  },
  "D": {
    "details": "Ist die Nutzung geringfügig, z.B. höchstens 15 Sekunden Film oder Ton, 160 Zeichen Text oder 125 KB Bild?",
    "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10" }]
  },
  "Z3": {
    "details": "Mutmaßlich erlaubte Nutzung: Der Inhalt bleibt online.",
    "refs": [{ "label": "§9 II", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "E": {
    "details": "Kennzeichnet der Nutzer den Inhalt beim Hochladen als gesetzlich erlaubt nach § 5?",
    "refs": [{ "label": "§11 I Nr.3", "href": "{{ELI}}#art-z11_abs-z1" }]
  },
  "F": {
    "details": "Erfolgt die Blockierung erst nachträglich, nach dem Hochladen?",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "Z4": {
    "details": "Der Inhalt gilt für 48 Stunden als mutmaßlich erlaubt, auch ohne Kennzeichnung.",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "G": {
    "details": "Der Rechtsinhaber wird informiert und kann Beschwerde nach § 14 einlegen, um die Vermutung zu widerlegen.",
    "refs": [
      { "label": "§14", "href": "{{ELI}}#art-z14" },
      { "label": "§9 III", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  }
}
---
flowchart TD
    A(["Blockierverlangen des<br/>Rechtsinhabers"])
    B{"Automatisiertes<br/>Verfahren?"}
    Z1(["Manuelle Prüfung"])
    C{"Weniger als die Hälfte<br/>eines fremden Werks?"}
    Z2(["Automatisierte Blockierung"])
    D{"Geringfügige Nutzung?"}
    Z3["Mutmaßlich erlaubt:<br/>Inhalt bleibt online"]
    E{"Als erlaubt<br/>gekennzeichnet?"}
    F{"Blockierung nachträglich?"}
    Z4["48 Stunden<br/>mutmaßlich erlaubt"]
    G(["Rechtsinhaber informiert,<br/>Beschwerde möglich"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C -->|Nein| Z2
    C -->|Ja| D
    D -->|Ja| Z3
    D -->|Nein| E
    E -->|Ja| Z3
    E -->|Nein| F
    F -->|"Ja, nachträglich"| Z4
    F -->|"Nein, beim Hochladen"| Z2
    Z3 --> G
    Z4 --> G

    style Z1 fill:#f5f5f5,stroke:#999
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#d4edda,stroke:#2d8a4a
    style Z4 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};