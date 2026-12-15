var e=`---
summary: "Wann ein Nachtarbeitnehmer nach dem ArbZG verlangen kann, auf einen geeigneten Tagesarbeitsplatz umgesetzt zu werden, und wie der Betriebs- oder Personalrat beteiligt wird, wenn der Arbeitgeber dringende betriebliche Erfordernisse entgegenhält."
nodes: {
  "start": {
    "details": "Der Nachtarbeitnehmer verlangt die Umsetzung auf einen für ihn geeigneten Tagesarbeitsplatz.",
    "refs": [{ "label": "§6 IV S.1", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "kein": {
    "details": "Kein Anspruch auf Umsetzung nach § 6 IV.",
    "refs": [{ "label": "§6 IV", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "umgesetzt": {
    "details": "Umsetzung auf einen geeigneten Tagesarbeitsplatz.",
    "refs": [{ "label": "§6 IV S.1", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "pruefung": {
    "details": "Umsetzungsgründe: a) nach arbeitsmedizinischer Feststellung gefährdet die weitere Nachtarbeit die Gesundheit des Arbeitnehmers; b) im Haushalt lebt ein Kind unter zwölf Jahren, das nicht von einer anderen im Haushalt lebenden Person betreut werden kann; c) der Arbeitnehmer hat einen schwerpflegebedürftigen Angehörigen zu versorgen, der nicht von einem anderen im Haushalt lebenden Angehörigen versorgt werden kann.",
    "refs": [{ "label": "§6 IV S.1", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "grund": {
    "details": "Liegt einer der Gründe a) bis c) vor?"
  },
  "erford": {
    "details": "Stehen nach Auffassung des Arbeitgebers dringende betriebliche Erfordernisse der Umsetzung entgegen?",
    "refs": [{ "label": "§6 IV S.2", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "anhoeren": {
    "details": "Der Arbeitgeber hört den Betriebs- oder Personalrat.",
    "refs": [{ "label": "§6 IV S.2", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "unterbleibt": {
    "details": "Keine Umsetzung, sofern dringende betriebliche Erfordernisse entgegenstehen.",
    "refs": [{ "label": "§6 IV S.1", "href": "{{ELI}}#art-z6_abs-z4" }]
  },
  "vorschlag": {
    "details": "Der Betriebs- oder Personalrat wird gehört und kann dem Arbeitgeber Vorschläge für eine Umsetzung unterbreiten.",
    "refs": [{ "label": "§6 IV S.3", "href": "{{ELI}}#art-z6_abs-z4" }]
  }
}
---
swimlane-beta TD
    subgraph NAN["Nachtarbeitnehmer"]
        start(["Verlangt Umsetzung auf<br/>Tagesarbeitsplatz"])
        kein(["Kein Anspruch"])
        umgesetzt(["Umsetzung"])
    end

    subgraph AG["Arbeitgeber"]
        pruefung["Prüfung der Umsetzungsgründe"]
        grund{"Umsetzungsgrund?"}
        erford{"Dringende betriebliche<br/>Erfordernisse?"}
        anhoeren["Anhörung"]
        unterbleibt(["Keine Umsetzung"])
    end

    subgraph BR["Betriebs- oder Personalrat"]
        vorschlag["Vorschläge möglich"]
    end

    start --> pruefung
    pruefung --> grund
    grund -->|Nein| kein
    grund -->|Ja| erford
    erford -->|Nein| umgesetzt
    erford -->|Ja| anhoeren
    anhoeren --> vorschlag
    vorschlag -->|"ggf. Vorschläge"| unterbleibt

    kein ~~~ erford

    style kein fill:#f8d7da,stroke:#c0392b
    style umgesetzt fill:#d4edda,stroke:#2d8a4a
    style unterbleibt fill:#fff3cd,stroke:#c9a227
`;export{e as default};