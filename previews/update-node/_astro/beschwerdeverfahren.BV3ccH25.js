var e=`---
summary: "Das unternehmensinterne Beschwerdeverfahren nach §8 LkSG mit hinweisgebender Person, den mit dem Verfahren betrauten Personen und dem Unternehmen: vom Hinweis über Eingangsbestätigung und Erörterung bis zur Berücksichtigung der Erkenntnisse im Risikomanagement und im Jahresbericht."
nodes: {
  "hinweis": {
    "details": "Hinweis auf Risiken oder Pflichtverletzungen im eigenen Geschäftsbereich oder bei Zulieferern. Die Identität der hinweisgebenden Person bleibt vertraulich, sie ist vor Benachteiligung geschützt.",
    "refs": [
      { "label": "§8 I S.2", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§8 IV", "href": "{{ELI}}#art-z8_abs-z4" }
    ]
  },
  "beilegungHG": {
    "refs": [{ "label": "§8 I S.5", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "eingang": {
    "details": "Die betrauten Personen bestätigen den Eingang des Hinweises. Sie handeln unparteiisch, weisungsfrei und verschwiegen.",
    "refs": [
      { "label": "§8 I S.3", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§8 III", "href": "{{ELI}}#art-z8_abs-z3" }
    ]
  },
  "eroerterung": {
    "details": "Erörterung mit der hinweisgebenden Person.",
    "refs": [{ "label": "§8 I S.4", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "angebot": {
    "details": "Die betrauten Personen können ein Verfahren der einvernehmlichen Beilegung anbieten.",
    "refs": [{ "label": "§8 I S.5", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "einrichtung": {
    "details": "Das Unternehmen richtet ein internes Beschwerdeverfahren ein oder beteiligt sich an einem externen. Die Verfahrensordnung ist öffentlich.",
    "refs": [
      { "label": "§8 I S.1, 6", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }
    ]
  },
  "erkenntnisse": {
    "details": "Das Unternehmen berücksichtigt die Erkenntnisse in Risikoanalyse, Prävention und Abhilfe.",
    "refs": [
      { "label": "§5 IV S.2", "href": "{{ELI}}#art-z5_abs-z4" },
      { "label": "§6 V S.2", "href": "{{ELI}}#art-z6_abs-z5" },
      { "label": "§7 IV S.2", "href": "{{ELI}}#art-z7_abs-z4" }
    ]
  },
  "bericht": {
    "details": "Maßnahmen aufgrund von Beschwerden stehen im Jahresbericht. Das Verfahren ist jährlich auf seine Wirksamkeit zu prüfen.",
    "refs": [
      { "label": "§10 II S.2 Nr.2", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§8 V", "href": "{{ELI}}#art-z8_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph HG["Hinweisgebende Person"]
        hinweis(["Hinweis auf Risiken oder<br/>Pflichtverletzungen"])
        beilegungHG(["Einvernehmliche Beilegung"])
    end

    subgraph BV["Mit dem Verfahren betraute Personen"]
        eingang["Eingangsbestätigung"]
        eroerterung["Erörterung des Sachverhalts"]
        angebot["Angebot einer<br/>einvernehmlichen Beilegung"]
    end

    subgraph U["Unternehmen"]
        einrichtung(["Einrichtung des<br/>Beschwerdeverfahrens"])
        erkenntnisse["Berücksichtigung<br/>der Erkenntnisse"]
        bericht(["Jahresbericht und<br/>Wirksamkeitsprüfung"])
    end

    hinweis --> eingang
    einrichtung -.->|betraut| eingang
    eingang --> eroerterung
    eroerterung --> angebot
    angebot -.->|optional| beilegungHG
    angebot --> erkenntnisse
    erkenntnisse --> bericht

    style bericht fill:#d4edda,stroke:#2d8a4a
    style beilegungHG fill:#fff3cd,stroke:#c9a227
`;export{e as default};