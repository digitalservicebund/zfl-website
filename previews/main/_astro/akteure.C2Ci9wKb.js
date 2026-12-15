var e=`---
summary: "Die Akteure des KCanG und ihre Beziehungen: Die zuständige Landesbehörde erteilt Erlaubnisse für Anbauvereinigungen und überwacht sie, arbeitet mit Behörden anderer Länder zusammen und liefert Daten für die vom Bundesministerium für Gesundheit verantwortete Evaluation; daneben stehen Präventionsaufgaben von BZgA, Präventionsbeauftragten und Suchtberatung."
nodes: {
  "zustBehoerde": {
    "details": [
      { "text": "Erlaubnis und Überwachung der Anbauvereinigungen", "refs": [{ "label": "§33 I", "href": "{{ELI}}#art-z33_abs-z1" }] }
    ]
  },
  "andereLaender": {
    "details": [
      { "text": "Kontrollen bei länderübergreifender Erlaubnis", "refs": [{ "label": "§33 I", "href": "{{ELI}}#art-z33_abs-z1" }] },
      { "text": "Zusammenarbeit mit der zuständigen Behörde (auch § 33 II)", "refs": [{ "label": "§33 I", "href": "{{ELI}}#art-z33_abs-z1" }] }
    ]
  },
  "landesregierung": {
    "details": [
      { "text": "bestimmen die zuständigen Behörden", "refs": [{ "label": "§33 III", "href": "{{ELI}}#art-z33_abs-z3" }] },
      { "text": "können die Zahl der Anbauvereinigungen begrenzen", "refs": [{ "label": "§30", "href": "{{ELI}}#art-z30" }] }
    ]
  },
  "av": {
    "details": [
      { "text": "Verein oder Genossenschaft für gemeinschaftlichen Eigenanbau", "refs": [{ "label": "§1 Nr. 13", "href": "{{ELI}}#art-z1" }] },
      { "text": "Weitergabe an die Mitglieder und deren Information (auch § 21 III)", "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }, { "label": "§19", "href": "{{ELI}}#art-z19" }] },
      { "text": "Erlaubnis, Auflagen und Widerruf durch die zuständige Behörde", "refs": [{ "label": "§11 III", "href": "{{ELI}}#art-z11_abs-z3" }, { "label": "§13 IV", "href": "{{ELI}}#art-z13" }, { "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }] },
      { "text": "Überwachung und Anordnungen durch die Behörde; Berichte und Meldungen an sie", "refs": [{ "label": "§27", "href": "{{ELI}}#art-z27" }, { "label": "§28", "href": "{{ELI}}#art-z28" }, { "label": "§26", "href": "{{ELI}}#art-z26" }, { "label": "§29", "href": "{{ELI}}#art-z29" }] },
      { "text": "ermöglicht Befragungen für die Evaluation", "refs": [{ "label": "§43 IV", "href": "{{ELI}}#art-z43_abs-z4" }] }
    ]
  },
  "vorstand": {
    "details": [
      { "text": "vertritt die Vereinigung, muss Mitglied sein", "refs": [{ "label": "§16 VI", "href": "{{ELI}}#art-z16_abs-z6" }] },
      { "text": "muss zuverlässig sein", "refs": [{ "label": "§12 I", "href": "{{ELI}}#art-z12_abs-z1" }] },
      { "text": "ernennt die oder den Präventionsbeauftragten", "refs": [{ "label": "§23 IV", "href": "{{ELI}}#art-z23_abs-z4" }] }
    ]
  },
  "praevention": {
    "details": [
      { "text": "Ansprechperson für Suchtprävention, berät die Mitglieder", "refs": [{ "label": "§23 IV", "href": "{{ELI}}#art-z23_abs-z4" }] },
      { "text": "sichert das Jugendschutzkonzept", "refs": [{ "label": "§23 IV", "href": "{{ELI}}#art-z23_abs-z4" }] }
    ]
  },
  "mitglieder": {
    "details": [
      { "text": "volljährig, Wohnsitz in Deutschland", "refs": [{ "label": "§16 I", "href": "{{ELI}}#art-z16_abs-z1" }] },
      { "text": "wirken aktiv beim Anbau mit", "refs": [{ "label": "§17 II", "href": "{{ELI}}#art-z17_abs-z2" }] }
    ]
  },
  "bmg": {
    "details": [
      { "text": "verantwortet die Evaluation des Gesetzes", "refs": [{ "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }] },
      { "text": "erhält jährlich Daten der zuständigen Behörden", "refs": [{ "label": "§43 III", "href": "{{ELI}}#art-z43_abs-z3" }] }
    ]
  },
  "dritte": {
    "details": [
      { "text": "führen im Auftrag die Evaluation durch, legen Berichte vor", "refs": [{ "label": "§43 II", "href": "{{ELI}}#art-z43_abs-z2" }] }
    ]
  },
  "bzga": {
    "details": [
      { "text": "digitale Informationsplattform, Prävention, Beratung", "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }] },
      { "text": "Informationsmaterial für Anbauvereinigungen", "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }] }
    ]
  },
  "sucht": {
    "details": [
      { "text": "Zugang zum Suchthilfesystem bei riskantem Konsum; Kooperation mit den Anbauvereinigungen", "refs": [{ "label": "§23 V", "href": "{{ELI}}#art-z23_abs-z5" }] }
    ]
  }
}
---
flowchart TD
    zustBehoerde["<b>Zuständige Behörde</b><br/>Erlaubnis und Überwachung"]

    subgraph Laender["Länder"]
        andereLaender["<b>Behörden anderer Länder</b><br/>länderübergreifende Kontrollen"]
        landesregierung["<b>Landesregierungen</b>"]
    end

    subgraph AVG["Anbauvereinigung"]
        av["<b>Anbauvereinigung</b><br/>gemeinschaftlicher Eigenanbau"]
        vorstand["<b>Vorstand</b>"]
        praevention["<b>Präventionsbeauftragte/r</b><br/>Suchtprävention"]
        mitglieder["<b>Mitglieder</b>"]
    end

    subgraph Bund["Bund"]
        bmg["<b>Bundesministerium<br/>für Gesundheit</b><br/>Evaluation"]
        dritte["<b>Unabhängige Dritte</b><br/>führen Evaluation durch"]
        bzga["<b>Bundeszentrale für<br/>gesundheitliche Aufklärung</b><br/>Prävention und Beratung"]
    end

    subgraph Weitere["Weitere Akteure"]
        sucht["<b>Suchtberatungsstellen vor Ort</b>"]
    end

    zustBehoerde -->|"Erlaubnis, Widerruf"| av
    zustBehoerde -->|"Überwachung, Anordnungen"| av
    av -->|"Berichte, Meldungen"| zustBehoerde
    zustBehoerde <-->|Zusammenarbeit| andereLaender
    landesregierung -->|"bestimmt Zuständigkeit"| zustBehoerde
    zustBehoerde -->|"jährliche Daten"| bmg
    bmg -->|Beauftragung| dritte
    av -.-|"ermöglicht Befragungen"| dritte
    bzga -->|Informationsmaterial| av
    vorstand -->|Ernennung| praevention
    praevention -->|Beratung| mitglieder
    av -->|"Weitergabe, Information"| mitglieder
    vorstand -.-|"muss Mitglied sein"| mitglieder
    av <-->|Kooperation| sucht

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class zustBehoerde zentral
    class andereLaender,bzga behoerde
    class av,vorstand,praevention,mitglieder,sucht,dritte privat
    class landesregierung,bmg parlament
`;export{e as default};