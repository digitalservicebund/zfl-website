var e=`---
summary: "Das Einspruchsverfahren gegen einen Steuerbescheid nach der Abgabenordnung: Statthaftigkeit und Einspruchsfrist, Wiedereinsetzung bei Fristversäumnis, erneute Prüfung durch das Finanzamt und Abschluss durch Abhilfe oder Einspruchsentscheidung, einschließlich des Hinweises vor einer Verböserung."
nodes: {
  "statthaft": {
    "details": "Statthaft in Abgabenangelegenheiten, sofern der Einspruch nicht nach § 348 ausgeschlossen ist.",
    "refs": [
      { "label": "§347 I", "href": "https://www.gesetze-im-internet.de/ao_1977/__347.html" },
      { "label": "§348", "href": "https://www.gesetze-im-internet.de/ao_1977/__348.html" }
    ]
  },
  "nichtStatthaft": {
    "details": "Der Einspruch ist nicht statthaft.",
    "refs": [
      { "label": "§348", "href": "https://www.gesetze-im-internet.de/ao_1977/__348.html" }
    ]
  },
  "einlegen": {
    "details": "Schriftlich, elektronisch oder zur Niederschrift bei dem Finanzamt, das den Bescheid erlassen hat. Einspruch einlegen kann nur, wer geltend macht, beschwert zu sein.",
    "refs": [
      { "label": "§357 I, II", "href": "https://www.gesetze-im-internet.de/ao_1977/__357.html" },
      { "label": "§350", "href": "https://www.gesetze-im-internet.de/ao_1977/__350.html" }
    ]
  },
  "belehrung": {
    "refs": [
      { "label": "§356 I", "href": "https://www.gesetze-im-internet.de/ao_1977/__356.html" }
    ]
  },
  "monat": {
    "details": "Einspruch binnen eines Monats nach Bekanntgabe des Bescheids eingelegt?",
    "refs": [
      { "label": "§355 I S.1", "href": "https://www.gesetze-im-internet.de/ao_1977/__355.html" }
    ]
  },
  "jahr": {
    "details": "Ohne oder mit unrichtiger Rechtsbehelfsbelehrung: Einspruch binnen eines Jahres seit Bekanntgabe eingelegt? Nach Ablauf der Jahresfrist ist der Einspruch nur bei höherer Gewalt noch zulässig.",
    "refs": [
      { "label": "§356 II", "href": "https://www.gesetze-im-internet.de/ao_1977/__356.html" }
    ]
  },
  "wiedereinsetzung": {
    "details": "Ohne Verschulden an der Einhaltung der Frist verhindert, Antrag binnen eines Monats nach Wegfall des Hindernisses gestellt und Einspruch nachgeholt? Dann wird Wiedereinsetzung in den vorigen Stand gewährt.",
    "refs": [
      { "label": "§110 I, II", "href": "https://www.gesetze-im-internet.de/ao_1977/__110.html" }
    ]
  },
  "verworfen": {
    "details": "Das Finanzamt verwirft den Einspruch als unzulässig.",
    "refs": [
      { "label": "§358 S.2", "href": "https://www.gesetze-im-internet.de/ao_1977/__358.html" }
    ]
  },
  "pruefung": {
    "details": "Das Finanzamt prüft die Sache in vollem Umfang erneut. Es kann Fristen zur Angabe von Tatsachen und Beweismitteln setzen; Verspätetes bleibt unberücksichtigt. Der Einspruch kann bis zur Bekanntgabe der Entscheidung zurückgenommen werden.",
    "refs": [
      { "label": "§367 II S.1", "href": "https://www.gesetze-im-internet.de/ao_1977/__367.html" },
      { "label": "§364b", "href": "https://www.gesetze-im-internet.de/ao_1977/__364b.html" },
      { "label": "§362 I", "href": "https://www.gesetze-im-internet.de/ao_1977/__362.html" }
    ]
  },
  "abhilfe": {
    "details": "Hält das Finanzamt den Einspruch in vollem Umfang für begründet?"
  },
  "abgeholfen": {
    "details": "Das Finanzamt ändert den Bescheid; eine Einspruchsentscheidung ist nicht nötig.",
    "refs": [
      { "label": "§367 II S.3", "href": "https://www.gesetze-im-internet.de/ao_1977/__367.html" }
    ]
  },
  "verboes": {
    "details": "Soll der Bescheid zum Nachteil des Einspruchsführers geändert werden?",
    "refs": [
      { "label": "§367 II S.2", "href": "https://www.gesetze-im-internet.de/ao_1977/__367.html" }
    ]
  },
  "hinweis": {
    "details": "Hinweis auf die mögliche Verböserung unter Angabe von Gründen; Gelegenheit zur Äußerung.",
    "refs": [
      { "label": "§367 II S.2", "href": "https://www.gesetze-im-internet.de/ao_1977/__367.html" }
    ]
  },
  "zurueck": {
    "details": "Nimmt der Einspruchsführer den Einspruch nach dem Hinweis zurück?",
    "refs": [
      { "label": "§362 I", "href": "https://www.gesetze-im-internet.de/ao_1977/__362.html" }
    ]
  },
  "zurueckgenommen": {
    "details": "Die Rücknahme führt zum Verlust des Einspruchs.",
    "refs": [
      { "label": "§362 II S.1", "href": "https://www.gesetze-im-internet.de/ao_1977/__362.html" }
    ]
  },
  "entscheidung": {
    "details": "Soweit nicht abgeholfen wird: Einspruchsentscheidung, begründet und mit Rechtsbehelfsbelehrung, schriftlich oder elektronisch.",
    "refs": [
      { "label": "§366", "href": "https://www.gesetze-im-internet.de/ao_1977/__366.html" },
      { "label": "§367 I, II S.3", "href": "https://www.gesetze-im-internet.de/ao_1977/__367.html" }
    ]
  }
}
---
flowchart TD
    start(["Steuerbescheid wird bekanntgegeben"])
    statthaft{"Einspruch statthaft?"}
    nichtStatthaft(["Einspruch nicht statthaft"])
    einlegen["Einspruch einlegen"]
    belehrung{"Rechtsbehelfsbelehrung<br/>richtig erteilt?"}
    monat{"Binnen 1 Monat?"}
    jahr{"Binnen 1 Jahr?"}
    wiedereinsetzung{"Wiedereinsetzung?"}
    verworfen(["Verwerfung als unzulässig"])
    pruefung["Erneute Prüfung"]
    abhilfe{"Einspruch begründet?"}
    abgeholfen(["Abhilfe"])
    verboes{"Verböserung?"}
    hinweis["Hinweis auf Verböserung"]
    zurueck{"Einspruch zurückgenommen?"}
    zurueckgenommen(["Rücknahme"])
    entscheidung(["Einspruchsentscheidung"])

    start --> statthaft
    statthaft -->|Nein| nichtStatthaft
    statthaft -->|Ja| einlegen
    einlegen --> belehrung
    belehrung -->|Ja| monat
    belehrung -->|"Nein oder<br/>unterblieben"| jahr
    monat -->|Ja| pruefung
    monat -->|Nein| wiedereinsetzung
    jahr -->|Ja| pruefung
    jahr -->|Nein| wiedereinsetzung
    wiedereinsetzung -->|Ja| pruefung
    wiedereinsetzung -->|Nein| verworfen
    pruefung --> abhilfe
    abhilfe -->|Ja| abgeholfen
    abhilfe -->|"Nein oder<br/>teilweise"| verboes
    verboes -->|Ja| hinweis
    verboes -->|Nein| entscheidung
    hinweis --> zurueck
    zurueck -->|Ja| zurueckgenommen
    zurueck -->|Nein| entscheidung

    style nichtStatthaft fill:#f8d7da,stroke:#c0392b
    style verworfen fill:#f8d7da,stroke:#c0392b
    style abgeholfen fill:#d4edda,stroke:#2d8a4a
    style zurueckgenommen fill:#fff3cd,stroke:#c9a227
    style entscheidung fill:#fff3cd,stroke:#c9a227
`;export{e as default};