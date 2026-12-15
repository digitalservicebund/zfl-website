var e=`---
summary: "Die Vorpfändung nach der ZPO: Benachrichtigung über die bevorstehende Pfändung durch den Gerichtsvollzieher und die Monatsfrist, innerhalb der die Pfändung bewirkt sein muss, damit die Benachrichtigung wie ein Arrest wirkt."
nodes: {
  "start": {
    "details": "Der Gläubiger hat einen vollstreckbaren Schuldtitel, die Pfändung steht noch aus.",
    "refs": [{ "label": "§845 I S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }]
  },
  "auftrag": {
    "details": "Der Gläubiger lässt durch den Gerichtsvollzieher die Benachrichtigung zustellen, dass die Pfändung bevorstehe. Ist der Gerichtsvollzieher ausdrücklich beauftragt, fertigt er die Benachrichtigung selbst an.",
    "refs": [
      { "label": "§845 I S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" },
      { "label": "§845 I S.2", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }
    ]
  },
  "zustellung": {
    "details": "Zustellung an den Drittschuldner mit der Aufforderung, nicht an den Schuldner zu zahlen, und an den Schuldner mit der Aufforderung, sich jeder Verfügung über die Forderung zu enthalten. Ist der Schuldner im Ausland, wird ihm durch Aufgabe zur Post zugestellt, soweit nicht EU-Recht vorgeht.",
    "refs": [
      { "label": "§845 I S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" },
      { "label": "§845 I S.3", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }
    ]
  },
  "fristbeginn": {
    "details": "Die Monatsfrist beginnt mit dem Tag der Zustellung der Benachrichtigung.",
    "refs": [{ "label": "§845 II S.2", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }]
  },
  "pfaendung": {
    "details": "Ist die Pfändung binnen eines Monats bewirkt, also der Pfändungsbeschluss dem Drittschuldner zugestellt?",
    "refs": [
      { "label": "§845 II S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" },
      { "label": "§829 III", "href": "https://www.gesetze-im-internet.de/zpo/__829.html" }
    ]
  },
  "arrest": {
    "details": "Die Benachrichtigung an den Drittschuldner hat die Wirkung eines Arrestes nach § 930.",
    "refs": [
      { "label": "§930", "href": "https://www.gesetze-im-internet.de/zpo/__930.html" },
      { "label": "§845 II S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }
    ]
  },
  "keineWirkung": {
    "refs": [{ "label": "§845 II S.1", "href": "https://www.gesetze-im-internet.de/zpo/__845.html" }]
  }
}
---
flowchart TD
    start(["Vollstreckbarer Titel,<br/>Pfändung steht aus"])
    auftrag["Benachrichtigung durch<br/>Gerichtsvollzieher"]
    zustellung["Zustellung an Drittschuldner<br/>und Schuldner"]
    fristbeginn["Beginn der Monatsfrist"]
    pfaendung{"Pfändung binnen 1 Monat?"}
    arrest(["Wirkung eines Arrestes"])
    keineWirkung(["Keine Arrestwirkung"])

    start --> auftrag
    auftrag --> zustellung
    zustellung --> fristbeginn
    fristbeginn --> pfaendung
    pfaendung -->|Ja| arrest
    pfaendung -->|Nein| keineWirkung

    style arrest fill:#d4edda,stroke:#2d8a4a
    style keineWirkung fill:#f8d7da,stroke:#c0392b
`;export{e as default};