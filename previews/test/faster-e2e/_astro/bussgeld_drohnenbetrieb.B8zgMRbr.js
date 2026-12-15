var e=`---
summary: "Ob ein Verstoß beim Betrieb eines unbemannten Luftfahrzeugsystems (Drohne) nach dem LuftVG als Ordnungswidrigkeit einzuordnen ist, etwa bei fehlerhafter Registrierung oder Verstößen gegen EU-Drohnenvorschriften, und welches Bußgeld droht."
nodes: {
  "B": {
    "details": "Erfolgte der Verstoß vorsätzlich oder fahrlässig?",
    "refs": [{ "label": "§58 I", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "C": {
    "details": "Wurden die Registrierungsdaten nach § 66a Abs. 3 S. 1 oder § 66b Abs. 3 S. 1 nicht, nicht richtig, unvollständig oder verspätet übermittelt, oder wurde ihre Richtigkeit nicht belegt?",
    "refs": [{ "label": "§58 I Nr. 18", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "D": {
    "refs": [{ "label": "§58 I Nr. 18", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "E": {
    "details": "Wurde eine Änderung nach § 66a Abs. 3 S. 2 oder § 66b Abs. 3 S. 3 nicht, nicht richtig, unvollständig oder verspätet gemeldet?",
    "refs": [{ "label": "§58 I Nr. 19", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "F": {
    "refs": [{ "label": "§58 I Nr. 19", "href": "{{ELI}}#art-z58_abs-z1" }]
  },
  "G": {
    "details": "Liegt ein Verstoß gegen die Durchführungsverordnung (EU) 2019/947 vor, z.B. Betrieb ohne Betriebsgenehmigung oder Zulassung, Registrierungsnummer nicht angebracht, Mindestabstände oder Meldepflichten missachtet?",
    "refs": [{ "label": "§58 II", "href": "{{ELI}}#art-z58_abs-z2" }]
  },
  "H": {
    "refs": [{ "label": "§58 II", "href": "{{ELI}}#art-z58_abs-z2" }]
  },
  "I": {
    "details": "Eine Geldbuße bis zu 50 000 Euro ist möglich.",
    "refs": [{ "label": "§58 III", "href": "{{ELI}}#art-z58_abs-z3" }]
  }
}
---
flowchart TD
    A(["Verstoß beim Drohnenbetrieb<br/>festgestellt"])
    B{"Vorsatz oder<br/>Fahrlässigkeit?"}
    Z1(["Keine Ordnungswidrigkeit"])
    C{"Registrierungsdaten<br/>fehlerhaft übermittelt?"}
    D["Ordnungswidrigkeit"]
    E{"Änderung nicht<br/>richtig gemeldet?"}
    F["Ordnungswidrigkeit"]
    G{"Verstoß gegen<br/>EU-Drohnenvorschriften?"}
    H["Ordnungswidrigkeit"]
    I(["Geldbuße bis 50 000 Euro"])

    A --> B
    B -->|Nein| Z1
    B -->|Ja| C
    C -->|Ja| D
    C -->|Nein| E
    E -->|Ja| F
    E -->|Nein| G
    G -->|Ja| H
    G -->|Nein| Z1
    D --> I
    F --> I
    H --> I

    style Z1 fill:#d4edda,stroke:#2d8a4a
    style D fill:#f8d7da,stroke:#c0392b
    style F fill:#f8d7da,stroke:#c0392b
    style H fill:#f8d7da,stroke:#c0392b
    style I fill:#fff3cd,stroke:#c9a227
`;export{e as default};