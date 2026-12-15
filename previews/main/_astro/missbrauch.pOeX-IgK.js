var e=`---
summary: "Die Missbrauchstatbestände des UrhDaG und die jeweils vorgesehenen Konsequenzen, je nachdem ob vermeintliche Rechtsinhaber, Rechtsinhaber, Nutzer oder der Diensteanbieter selbst missbräuchlich handeln."
nodes: {
  "A": {
    "details": "Prüfung auf Missbrauch der Verfahren nach §§ 7, 8, 11 und 14.",
    "refs": [
      { "label": "§7", "href": "{{ELI}}#art-z7" },
      { "label": "§8", "href": "{{ELI}}#art-z8" },
      { "label": "§11", "href": "{{ELI}}#art-z11" },
      { "label": "§14", "href": "{{ELI}}#art-z14" }
    ]
  },
  "C": {
    "details": "Verlangt der vermeintliche Rechtsinhaber wiederholt die Blockierung eines fremden oder gemeinfreien Werks als eigenes Werk? Handelt er dabei vorsätzlich oder fahrlässig, ist er außerdem schadensersatzpflichtig.",
    "refs": [{ "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }]
  },
  "D": {
    "details": "Ausschluss von den Verfahren nach § 7 und § 8 für einen angemessenen Zeitraum.",
    "refs": [
      { "label": "§7", "href": "{{ELI}}#art-z7" },
      { "label": "§8", "href": "{{ELI}}#art-z8" },
      { "label": "§18 I", "href": "{{ELI}}#art-z18_abs-z1" }
    ]
  },
  "D2": {
    "details": "Der Diensteanbieter muss zudem bestmöglich sicherstellen, dass das gemeinfreie Werk nicht erneut blockiert wird.",
    "refs": [{ "label": "§18 IV", "href": "{{ELI}}#art-z18_abs-z4" }]
  },
  "E": {
    "details": "Schadensersatzpflicht gegenüber Diensteanbieter und Nutzer bei vorsätzlichem oder fahrlässigem Handeln.",
    "refs": [{ "label": "§18 II", "href": "{{ELI}}#art-z18_abs-z2" }]
  },
  "F": {
    "details": "Verlangt der Rechtsinhaber wiederholt zu Unrecht eine sofortige Blockierung nach § 14 IV oder eine Blockierung wegen Entstellung nach § 8?",
    "refs": [
      { "label": "§14 IV", "href": "{{ELI}}#art-z14_abs-z4" },
      { "label": "§8", "href": "{{ELI}}#art-z8" },
      { "label": "§18 III", "href": "{{ELI}}#art-z18_abs-z3" }
    ]
  },
  "G": {
    "details": "Ausschluss vom jeweiligen Verfahren für einen angemessenen Zeitraum.",
    "refs": [{ "label": "§18 III", "href": "{{ELI}}#art-z18_abs-z3" }]
  },
  "H": {
    "details": "Kennzeichnet der Nutzer wiederholt fälschlich eine Nutzung als gesetzlich erlaubt?",
    "refs": [{ "label": "§18 V", "href": "{{ELI}}#art-z18_abs-z5" }]
  },
  "I": {
    "details": "Ausschluss von der Möglichkeit, Nutzungen als gesetzlich erlaubt zu kennzeichnen, für einen angemessenen Zeitraum.",
    "refs": [{ "label": "§18 V", "href": "{{ELI}}#art-z18_abs-z5" }]
  },
  "J": {
    "details": "Blockiert der Diensteanbieter wiederholt fälschlicherweise erlaubte Nutzungen?",
    "refs": [{ "label": "§18 VI", "href": "{{ELI}}#art-z18_abs-z6" }]
  },
  "K": {
    "details": "Ein eingetragener Verein, der die Interessen von Nutzern fördert, hat einen Unterlassungsanspruch.",
    "refs": [{ "label": "§18 VI", "href": "{{ELI}}#art-z18_abs-z6" }]
  }
}
---
flowchart TD
    A(["Prüfung auf Missbrauch"])
    B{"Wer handelt<br/>missbräuchlich?"}
    C{"Blockierung fremder Werke<br/>als eigene verlangt?"}
    D["Ausschluss von<br/>Blockierverfahren"]
    D2(["Keine erneute Blockierung<br/>des gemeinfreien Werks"])
    E(["Schadensersatzpflicht"])
    F{"Wiederholt zu Unrecht<br/>Blockierung verlangt?"}
    G(["Ausschluss vom Verfahren"])
    H{"Wiederholt fälschlich<br/>gekennzeichnet?"}
    I(["Ausschluss von<br/>der Kennzeichnung"])
    J{"Wiederholt erlaubte<br/>Nutzungen blockiert?"}
    K(["Unterlassungsanspruch"])

    A --> B
    B -->|"Vermeintlicher<br/>Rechtsinhaber"| C
    C -->|Ja| D
    D --> D2
    C -->|"Ja, schuldhaft"| E
    B -->|Rechtsinhaber| F
    F -->|Ja| G
    B -->|Nutzer| H
    H -->|Ja| I
    B -->|Diensteanbieter| J
    J -->|Ja| K

    style D2 fill:#d4edda,stroke:#2d8a4a
    style D fill:#f8d7da,stroke:#c0392b
    style E fill:#f8d7da,stroke:#c0392b
    style G fill:#f8d7da,stroke:#c0392b
    style I fill:#f8d7da,stroke:#c0392b
    style K fill:#f8d7da,stroke:#c0392b
`;export{e as default};