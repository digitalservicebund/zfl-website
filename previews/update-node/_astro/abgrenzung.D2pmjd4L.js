var e=`---
summary: "Wie eine Kostenart nach der Betriebskostenverordnung von nicht umlagefähigen Verwaltungs- und Instandhaltungskosten abzugrenzen und dem Betriebskostenkatalog des §2 zuzuordnen ist, um als auf den Mieter umlagefähige Betriebskosten zu gelten."
nodes: {
  "A": {
    "details": "Die Kostenart entsteht dem Eigentümer oder Erbbauberechtigten durch das Eigentum oder den bestimmungsmäßigen Gebrauch des Grundstücks bzw. Gebäudes.",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "B": {
    "details": "Entsteht die Kostenart laufend, also wiederkehrend?",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "Z1": {
    "details": "Z.B. bei einer einmaligen Anschaffung.",
    "refs": [{ "label": "§1 I S.1", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "C": {
    "details": "Handelt es sich um Kosten für Personal und Einrichtungen der Verwaltung, für Aufsicht, Jahresabschlussprüfung oder Geschäftsführung?",
    "refs": [{ "label": "§1 II Nr.1", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "Z2": {
    "details": "Verwaltungskosten sind keine Betriebskosten und nicht umlagefähig.",
    "refs": [{ "label": "§1 II Nr.1", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "D": {
    "details": "Handelt es sich um Instandhaltungs- oder Instandsetzungskosten, also Kosten zur Beseitigung von Abnutzungs-, Alterungs- oder Witterungsschäden?",
    "refs": [{ "label": "§1 II Nr.2", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "Z3": {
    "details": "Instandhaltungs- und Instandsetzungskosten sind keine Betriebskosten und nicht umlagefähig.",
    "refs": [{ "label": "§1 II Nr.2", "href": "{{ELI}}#art-z1_abs-z2" }]
  },
  "E": {
    "details": "Ist die Kostenart in einer der 17 Positionen des Katalogs erfasst? Ist keine konkrete Position einschlägig, die Kostenart aber vergleichbar laufend, kommt Nr. 17 in Betracht.",
    "refs": [{ "label": "§2 Nr.1-17", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "F": {
    "refs": [{ "label": "§2 Nr.17", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "G": {
    "details": "Umlagefähige Betriebskosten gemäß der konkreten Nr. 1-16.",
    "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }]
  },
  "H": {
    "details": "Hat der Eigentümer oder Erbbauberechtigte die Sach- oder Arbeitsleistung selbst erbracht?",
    "refs": [{ "label": "§1 I S.2, 3", "href": "{{ELI}}#art-z1_abs-z1" }]
  },
  "I": {
    "details": "Ansatz wie die Leistung eines Dritten, jedoch ohne dessen Umsatzsteuer.",
    "refs": [{ "label": "§1 I S.2, 3", "href": "{{ELI}}#art-z1_abs-z1" }]
  }
}
---
flowchart TD
    A(["Kosten des Eigentümers<br/>für Grundstück oder Gebäude"])
    B{"Laufend entstehend?"}
    Z1(["Keine Betriebskosten"])
    C{"Verwaltungskosten?"}
    Z2(["Keine Betriebskosten"])
    D{"Instandhaltung oder<br/>Instandsetzung?"}
    Z3(["Keine Betriebskosten"])
    E{"Im Katalog erfasst?"}
    F["Sonstige Betriebskosten"]
    G["Konkrete Katalogposition"]
    H{"Eigenleistung?"}
    I["Ansatz wie Drittleistung"]
    J["Ansatz der tatsächlichen<br/>Kosten des Dritten"]
    Z4(["Umlagefähige Betriebskosten"])

    A --> B
    B -->|"Nein, nur einmalig"| Z1
    B -->|Ja| C
    C -->|Ja| Z2
    C -->|Nein| D
    D -->|Ja| Z3
    D -->|Nein| E
    E -->|"Nein, aber vergleichbar"| F
    E -->|"Ja: Nr. 1-16"| G
    F --> H
    G --> H
    H -->|Ja| I
    H -->|Nein| J
    I --> Z4
    J --> Z4

    style Z1 fill:#f8d7da,stroke:#c0392b
    style Z2 fill:#f8d7da,stroke:#c0392b
    style Z3 fill:#f8d7da,stroke:#c0392b
    style Z4 fill:#d4edda,stroke:#2d8a4a
`;export{e as default};