var e=`---
summary: "Wie der Betreiber des Bundesanzeigers, die Veröffentlichungs- und Offenlegungspflichtigen und die BaFin Daten nach §§ 10-11 URV an das Unternehmensregister übermitteln und wie die registerführende Stelle sie nach § 12 URV prüft, zugänglich macht, berichtigt und löscht."
nodes: {
  "baz": {
    "details": "Übermittelt Daten nach § 8b III S.1 Nr. 1 HGB unverzüglich nach der Veröffentlichung, spätestens bis Ablauf des folgenden Arbeitstages, über eine gesicherte Verbindung im strukturierten Format (z.B. XML). Der Eingang wird mit Zeitstempel dokumentiert.",
    "refs": [{ "label": "§10", "href": "{{ELI}}#art-z10_abs-z" }]
  },
  "vop1": {
    "details": "Übermitteln Daten nach § 8b II Nr. 9 HGB unverzüglich nach der Veröffentlichung und nach Nr. 10 unverzüglich nach der Mitteilung, ggf. auch über Internetformulare. Dafür ist eine Registrierung nach § 3 erforderlich.",
    "refs": [
      { "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" },
      { "label": "§3", "href": "{{ELI}}#art-z3" }
    ]
  },
  "vop2": {
    "details": "Übermitteln Rechnungslegungsunterlagen (§ 8b II Nr. 4 HGB) und dauerhaft zu hinterlegende Unterlagen über eine gesicherte Internetverbindung mit Vertrauensdienst im vorgeschriebenen Format (einheitliches elektronisches Berichtsformat, Offenlegungs- oder Erstellungsformat, sonst XML).",
    "refs": [{ "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }]
  },
  "verlangen": {
    "details": "Hat die registerführende Stelle Unterlagen fehlerhaft eingestellt, können die Übermittelnden die Berichtigung verlangen.",
    "refs": [{ "label": "§12 I S.4", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "bafinEnd": {
    "details": "Die Daten der BaFin sind für 10 Jahre zugänglich zu halten und anschließend zu löschen.",
    "refs": [{ "label": "§12 II S.2", "href": "{{ELI}}#art-z12_abs-z2" }]
  },
  "zug1": {
    "details": [
      { "text": "Unverzüglich, spätestens bis Ablauf des folgenden Arbeitstages unmittelbar zugänglich gemacht", "refs": [{ "label": "§12 I S.1", "href": "{{ELI}}#art-z12_abs-z1" }] },
      { "text": "Löschung der Daten nach § 10, wenn die Originaldaten nicht mehr im Bundesanzeiger zugänglich sind", "refs": [{ "label": "§12 II S.1", "href": "{{ELI}}#art-z12_abs-z2" }] },
      { "text": "Löschung der Daten nach § 11 I nach 10 Jahren", "refs": [{ "label": "§12 II S.2", "href": "{{ELI}}#art-z12_abs-z2" }] }
    ]
  },
  "pruefen": {
    "details": "Prüft unverzüglich nach § 329 I bis III HGB, soweit eine Prüfung gesetzlich vorgeschrieben ist.",
    "refs": [{ "label": "§12 I S.2", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "zug2": {
    "details": [
      { "text": "Unverzüglich nach Prüfung bzw. Übermittlung unmittelbar zugänglich gemacht, außer zur dauerhaften Hinterlegung eingestellte Unterlagen", "refs": [{ "label": "§12 I S.3", "href": "{{ELI}}#art-z12_abs-z1" }] },
      { "text": "Gesetzliche Löschungsregelungen bleiben unberührt", "refs": [{ "label": "§12 II S.3", "href": "{{ELI}}#art-z12_abs-z2" }] }
    ]
  },
  "berichtigt": {
    "details": "Die Berichtigung wird als solche gekennzeichnet.",
    "refs": [{ "label": "§12 I S.4-5", "href": "{{ELI}}#art-z12_abs-z1" }]
  },
  "bafin": {
    "details": "Übermittelt Daten nach § 8b II Nr. 13 HGB elektronisch über eine gesicherte Internetverbindung.",
    "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph BAZ["Betreiber des Bundesanzeigers"]
        baz(["Übermittlung veröffentlichter<br/>Daten"])
    end

    subgraph VOP["Veröffentlichungs-/Offenlegungspflichtige oder beauftragte Dritte"]
        vop1(["Übermittlung von Daten"])
        vop2(["Übermittlung von<br/>Rechnungslegungsunterlagen"])
        verlangen["Berichtigung verlangen"]
    end

    subgraph RS["Registerführende Stelle"]
        bafinEnd(["10 Jahre zugänglich,<br/>dann Löschung"])
        zug1["Zugänglichmachung"]
        pruefen["Prüfung"]
        zug2["Zugänglichmachung"]
        berichtigt(["Berichtigung"])
    end

    subgraph BaFin["Bundesanstalt für Finanzdienstleistungsaufsicht"]
        bafin(["Übermittlung von Daten"])
    end

    baz --> zug1
    vop1 --> zug1
    vop2 --> pruefen
    pruefen --> zug2
    bafin --> bafinEnd
    zug1 -.-> verlangen
    zug2 -.-> verlangen
    verlangen --> berichtigt
    vop2 ~~~ vop1

    style bafinEnd fill:#d4edda,stroke:#2d8a4a
    style zug1 fill:#d4edda,stroke:#2d8a4a
    style zug2 fill:#d4edda,stroke:#2d8a4a
    style berichtigt fill:#fff3cd,stroke:#c9a227
`;export{e as default};