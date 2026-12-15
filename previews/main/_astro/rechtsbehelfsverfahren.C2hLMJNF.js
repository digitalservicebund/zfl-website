var e=`---
summary: "Der Rechtsweg gegen die Ablehnung eines Kriegsdienstverweigerungsantrags nach dem KDVG, von Widerspruch über die Klage vor dem Verwaltungsgericht bis zur Nichtzulassungs- bzw. Rechtswegbeschwerde vor dem Bundesverwaltungsgericht."
nodes: {
  "widerspruch": {
    "details": "Ist Widerspruch eingelegt? Auch die gesetzliche Vertretung kann selbstständig Anträge stellen und Rechtsbehelfe einlegen.",
    "refs": [{ "label": "§9 Abs. 2", "href": "{{ELI}}#art-z9_abs-z2" }]
  },
  "nzb": {
    "details": "Ist Beschwerde gegen die Nichtzulassung der Revision (§ 135 in Verbindung mit § 133 VwGO) erhoben?",
    "refs": [{ "label": "§10 Abs. 2 S. 2", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "ablehnung": {
    "refs": [{ "label": "§7", "href": "{{ELI}}#art-z7" }]
  },
  "abhilfe": {
    "details": "Widerspruchsverfahren nach §§ 68 ff. VwGO, soweit das KDVG nichts anderes bestimmt; § 8 gilt entsprechend. Ist der Widerspruch erfolgreich?",
    "refs": [
      { "label": "§9 Abs. 1", "href": "{{ELI}}#art-z9_abs-z1" },
      { "label": "§9 Abs. 3", "href": "{{ELI}}#art-z9_abs-z3" }
    ]
  },
  "verfahren": {
    "details": "Für das Verfahren vor dem Verwaltungsgericht gelten §§ 8 und 9 Abs. 2 entsprechend; § 67 VwGO bleibt unberührt. Die Beschwerde gegen Beschlüsse über den Rechtsweg nach § 17a Abs. 2 und 3 GVG ist zulässig; § 17a Abs. 4 S. 4 bis 6 GVG gilt entsprechend.",
    "refs": [
      { "label": "§10 Abs. 1", "href": "{{ELI}}#art-z10_abs-z1" },
      { "label": "§10 Abs. 2 S. 2", "href": "{{ELI}}#art-z10_abs-z2" },
      { "label": "§10 Abs. 2 S. 3", "href": "{{ELI}}#art-z10_abs-z2" }
    ]
  },
  "urteil": {
    "details": "Gibt das Verwaltungsgericht der Klage statt?"
  },
  "ausgeschlossen": {
    "details": "Berufung gegen das Urteil und Beschwerde gegen andere Entscheidungen des Verwaltungsgerichts sind ausgeschlossen.",
    "refs": [{ "label": "§10 Abs. 2 S. 1", "href": "{{ELI}}#art-z10_abs-z2" }]
  },
  "bverwg": {
    "details": "Das Bundesverwaltungsgericht entscheidet über die Beschwerde; §§ 8 und 9 Abs. 2 gelten entsprechend.",
    "refs": [{ "label": "§10 Abs. 1", "href": "{{ELI}}#art-z10_abs-z1" }]
  }
}
---
swimlane-beta TD
    subgraph AS["Antragsteller/in"]
        widerspruch{"Widerspruch eingelegt?"}
        bestandskraft(["Ablehnung bestandskräftig"])
        nzb{"Nichtzulassungsbeschwerde?"}
        rechtskraft(["Klageabweisung rechtskräftig"])
    end

    subgraph BAFzA["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"]
        ablehnung(["Ablehnung des Antrags"])
        abhilfe{"Widerspruch erfolgreich?"}
        anerkannt(["Anerkennung als<br/>Kriegsdienstverweigerer/in"])
    end

    subgraph VG["Verwaltungsgericht"]
        verfahren["Klageverfahren"]
        urteil{"Klage erfolgreich?"}
        ausgeschlossen["Berufung ausgeschlossen"]
    end

    subgraph BVerwG["Bundesverwaltungsgericht"]
        bverwg(["Entscheidung über<br/>die Beschwerde"])
    end

    ablehnung --> widerspruch
    widerspruch -->|"Nein, Frist verstrichen"| bestandskraft
    widerspruch -->|Ja| abhilfe
    abhilfe -->|Ja| anerkannt
    abhilfe -->|"Nein: Klage"| verfahren
    verfahren --> urteil
    urteil -->|Ja| anerkannt
    urteil -->|Nein| ausgeschlossen
    ausgeschlossen --> nzb
    nzb -->|Nein| rechtskraft
    nzb -->|Ja| bverwg
    bestandskraft ~~~ abhilfe

    style bestandskraft fill:#f8d7da,stroke:#c0392b
    style rechtskraft fill:#f8d7da,stroke:#c0392b
    style anerkannt fill:#d4edda,stroke:#2d8a4a
    style bverwg fill:#fff3cd,stroke:#c9a227
`;export{e as default};