var e=`---
summary: "Die zentralen Akteure der DSGVO – vom Verantwortlichen über Auftragsverarbeiter und Datenschutzbeauftragte bis zu Aufsichtsbehörden, Europäischem Datenschutzausschuss und Kommission – mit ihren Aufgaben und den Beziehungen zueinander."
nodes: {
  "V": {
    "details": [
      { "text": "entscheidet über Zwecke und Mittel der Verarbeitung — Art. 4 Nr. 7" },
      { "text": "weist die Einhaltung nach — Art. 5 Abs. 2" },
      { "text": "setzt Maßnahmen um — Art. 24" }
    ]
  },
  "GV": {
    "details": [
      { "text": "legen Zwecke und Mittel gemeinsam fest und vereinbaren ihre Pflichten — Art. 26 Abs. 1" }
    ]
  },
  "AV": {
    "details": [
      { "text": "verarbeitet im Auftrag des Verantwortlichen — Art. 4 Nr. 8" },
      { "text": "nur auf dokumentierte Weisung — Art. 29" },
      { "text": "Vertrag und Weisungen des Verantwortlichen — Art. 28 Abs. 3" }
    ]
  },
  "VT": {
    "details": [
      { "text": "für Verantwortliche ohne EU-Niederlassung, schriftlich benannt — Art. 27 Abs. 1" },
      { "text": "Anlaufstelle für Behörden und Betroffene — Art. 27" }
    ]
  },
  "DSB": {
    "details": [
      { "text": "wird benannt — Art. 37" },
      { "text": "weisungsfrei, berichtet der höchsten Managementebene — Art. 38 Abs. 3" },
      { "text": "unterrichtet, berät und überwacht den Verantwortlichen — Art. 39 Abs. 1" },
      { "text": "Zusammenarbeit mit der Aufsichtsbehörde und Anlaufstelle für sie — Art. 39 Abs. 1" }
    ]
  },
  "ZS": {
    "details": [
      { "text": "erteilt und widerruft Datenschutzzertifizierungen — Art. 42 Abs. 5, Art. 43" },
      { "text": "wird von der Aufsichtsbehörde akkreditiert — Art. 43 Abs. 1" }
    ]
  },
  "BP": {
    "details": [
      { "text": "identifizierte oder identifizierbare natürliche Person — Art. 4 Nr. 1" },
      { "text": "macht Betroffenenrechte gegenüber dem Verantwortlichen geltend — Art. 12–22" },
      { "text": "erhält Informationen und bei Datenpannen eine Benachrichtigung — Art. 13, 34" },
      { "text": "Beschwerde bei der Aufsichtsbehörde — Art. 77" }
    ]
  },
  "FAB": {
    "details": [
      { "text": "unabhängige Behörde — Art. 52" },
      { "text": "zuständig für die Hauptniederlassung; einziger Ansprechpartner bei grenzüberschreitender Verarbeitung — Art. 56" },
      { "text": "erhält Meldungen von Datenpannen und wird vorher konsultiert — Art. 33, 36" },
      { "text": "Abhilfemaßnahmen und Geldbußen gegenüber dem Verantwortlichen — Art. 58, 83" },
      { "text": "legt den betroffenen Aufsichtsbehörden einen Beschlussentwurf vor — Art. 60" }
    ]
  },
  "BAB": {
    "details": [
      { "text": "weitere Behörden, z. B. wegen Beschwerde oder Betroffenen im eigenen Staat — Art. 4 Nr. 22" },
      { "text": "Einspruch gegen den Beschlussentwurf — Art. 60" }
    ]
  },
  "EDSA": {
    "details": [
      { "text": "Leiter der Aufsichtsbehörden und EDSB — Art. 68" },
      { "text": "sichert die einheitliche Anwendung — Art. 70" },
      { "text": "Stellungnahmen und Streitbeilegung gegenüber der Aufsichtsbehörde — Art. 64, 65" },
      { "text": "berät die Kommission — Art. 70 Abs. 1" }
    ]
  },
  "KOM": {
    "details": [
      { "text": "erlässt Angemessenheitsbeschlüsse — Art. 45" },
      { "text": "erlässt Durchführungsrechtsakte — Art. 93" }
    ]
  }
}
---
flowchart TD
    subgraph Verarbeitungsseite["Verarbeitungsseite"]
        V["<b>Verantwortlicher</b><br/>entscheidet über Zwecke und Mittel"]
        GV["<b>Gemeinsam Verantwortliche</b>"]
        AV["<b>Auftragsverarbeiter</b><br/>Verarbeitung im Auftrag"]
        VT["<b>Vertreter in der Union</b><br/>Anlaufstelle"]
        DSB["<b>Datenschutzbeauftragter</b><br/>Beratung und Überwachung"]
        ZS["<b>Zertifizierungsstelle</b><br/>Datenschutzzertifizierung"]
    end

    BP["<b>Betroffene Person</b><br/>Betroffenenrechte"]

    subgraph Aufsicht["Aufsicht"]
        FAB["<b>Federführende<br/>Aufsichtsbehörde</b><br/>einziger Ansprechpartner"]
        BAB["<b>Betroffene<br/>Aufsichtsbehörden</b>"]
    end

    subgraph EU["EU-Ebene"]
        EDSA["<b>Europäischer<br/>Datenschutzausschuss</b><br/>einheitliche Anwendung"]
        KOM["<b>Europäische Kommission</b><br/>Angemessenheitsbeschlüsse"]
    end

    V -->|"Vertrag, Weisungen"| AV
    V <-->|"Vereinbarung"| GV
    VT -.-|"benannte Vertretung"| V
    DSB -->|"Beratung, Überwachung"| V
    ZS -->|"Zertifizierung"| V

    BP -->|"Betroffenenrechte"| V
    V -->|"Information"| BP
    BP -->|"Beschwerde"| BAB

    V -->|"Meldung, Konsultation"| FAB
    FAB -->|"Abhilfe, Geldbußen"| V
    DSB <-->|"Zusammenarbeit"| FAB
    FAB -->|"Akkreditierung"| ZS
    FAB -->|"Beschlussentwurf"| BAB
    BAB -->|"Einspruch"| FAB

    EDSA -->|"Stellungnahmen"| FAB
    EDSA -->|"Beratung"| KOM
    KOM -->|"Angemessenheit"| V

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a

    class V zentral
    class FAB,BAB behoerde
    class GV,AV,VT,DSB,ZS,BP privat
    class KOM parlament
    class EDSA gremium
`;export{e as default};