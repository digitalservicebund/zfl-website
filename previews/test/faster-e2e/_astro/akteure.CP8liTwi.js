var e=`---
summary: "Die Akteure des Bundeskleingartengesetzes – Pächter, Verpächter, gemeinnützige Kleingärtnerorganisationen als Zwischenpächter, Gemeinde, Anerkennungsbehörde, Gutachterausschuss und Bedarfsträger – sowie ihre Pacht-, Kündigungs-, Entschädigungs- und Anerkennungsbeziehungen."
nodes: {
  "LB": {
    "details": [
      { "text": "erkennt Kleingärtnerorganisationen als gemeinnützig an", "refs": [{ "label": "§2", "href": "{{ELI}}#art-z2_abs-z" }] }
    ]
  },
  "PA": {
    "details": [
      { "text": "nichterwerbsmäßige gärtnerische Nutzung und Erholung", "refs": [{ "label": "§1 I", "href": "{{ELI}}#art-z1_abs-z1" }] },
      { "text": "Laube höchstens 24 m², nicht zum dauernden Wohnen", "refs": [{ "label": "§3 II", "href": "{{ELI}}#art-z3_abs-z2" }] },
      { "text": "Kündigungsrecht bei Pachterhöhung", "refs": [{ "label": "§5 III", "href": "{{ELI}}#art-z5_abs-z3" }] },
      { "text": "Anspruch auf Kündigungsentschädigung", "refs": [{ "label": "§11 I", "href": "{{ELI}}#art-z11_abs-z1" }] }
    ]
  },
  "VP": {
    "details": [
      { "text": "darf höchstens die Höchstpacht verlangen", "refs": [{ "label": "§5 I", "href": "{{ELI}}#art-z5_abs-z1" }] },
      { "text": "kündigt nur aus gesetzlichen Gründen", "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }] },
      { "text": "Verpachtung, Kündigung und Entschädigung gegenüber dem Pächter", "refs": [{ "label": "§9 I", "href": "{{ELI}}#art-z9_abs-z1" }, { "label": "§5", "href": "{{ELI}}#art-z5" }, { "label": "§11 II", "href": "{{ELI}}#art-z11_abs-z2" }] },
      { "text": "Zwischenpacht mit der Kleingärtnerorganisation und deren Kündigung", "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }, { "label": "§10 I", "href": "{{ELI}}#art-z10_abs-z1" }] },
      { "text": "überträgt die Verwaltung bei öffentlichem Interesse", "refs": [{ "label": "§4 III", "href": "{{ELI}}#art-z4_abs-z3" }] },
      { "text": "tritt nach Kündigung der Zwischenpacht in die Verträge ein", "refs": [{ "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" }] }
    ]
  },
  "KGO": {
    "details": [
      { "text": "einzig zulässige private Zwischenpächterin; verpachtet an die Pächter weiter", "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }] },
      { "text": "übernimmt die Verwaltung von Kleingartenanlagen", "refs": [{ "label": "§4 II S.3", "href": "{{ELI}}#art-z4_abs-z2" }] },
      { "text": "kann Bewertungsregeln für Entschädigungen beschließen", "refs": [{ "label": "§11 I S.2", "href": "{{ELI}}#art-z11_abs-z1" }] }
    ]
  },
  "LPB": {
    "details": [
      { "text": "erteilen dem Gutachterausschuss Auskünfte über die ortsübliche Pacht", "refs": [{ "label": "§5 II S.2", "href": "{{ELI}}#art-z5_abs-z2" }] }
    ]
  },
  "GA": {
    "details": [
      { "text": "Gutachterausschuss nach § 192 BauGB; erstattet auf Antrag des Verpächters oder Pächters ein Gutachten über die ortsübliche Pacht", "refs": [{ "label": "§5 II", "href": "{{ELI}}#art-z5_abs-z2" }] }
    ]
  },
  "BT": {
    "details": [
      { "text": "nimmt die Kleingartenfläche in Anspruch und leistet dem Pächter die Entschädigung", "refs": [{ "label": "§11 II S.2", "href": "{{ELI}}#art-z11_abs-z2" }] },
      { "text": "leistet der Gemeinde einen Ausgleich für bereitgestelltes Ersatzland", "refs": [{ "label": "§14 II", "href": "{{ELI}}#art-z14_abs-z2" }] }
    ]
  },
  "GEM": {
    "details": [
      { "text": "kann Zwischenpächterin sein und an die Pächter weiterverpachten", "refs": [{ "label": "§4 II", "href": "{{ELI}}#art-z4_abs-z2" }] },
      { "text": "stellt bei Dauerkleingärten Ersatzland bereit", "refs": [{ "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }] },
      { "text": "Hamburg gilt auch als Gemeinde", "refs": [{ "label": "§19", "href": "{{ELI}}#art-z19_abs-z" }] }
    ]
  }
}
---
flowchart TD
    subgraph Anerkennung["Anerkennung der Gemeinnützigkeit"]
        LB["<b>Zuständige Landesbehörde</b><br/>Anerkennung der Gemeinnützigkeit"]
    end

    subgraph Pacht["Kleingartenpachtverhältnis"]
        PA["<b>Pächter (Kleingärtner)</b><br/>kleingärtnerische Nutzung"]
        VP["<b>Verpächter</b>"]
        KGO["<b>Als gemeinnützig anerkannte<br/>Kleingärtnerorganisation</b><br/>Zwischenpächterin"]
    end

    subgraph Pachtermittlung["Ermittlung der ortsüblichen Pacht"]
        LPB["<b>Für die Anzeige von<br/>Landpachtverträgen<br/>zuständige Behörden</b><br/>Auskünfte zur Pacht"]
        GA["<b>Gutachterausschuss</b><br/>Gutachten zur Pacht"]
    end

    subgraph Flaeche["Inanspruchnahme der Fläche"]
        BT["<b>Bedarfsträger</b><br/>nimmt die Fläche in Anspruch"]
        GEM["<b>Gemeinde</b><br/>Ersatzland"]
    end


    VP -->|"Verpachtung, Kündigung"| PA
    VP -->|"Zwischenpacht, Kündigung"| KGO
    KGO -->|Weiterverpachtung| PA
    GEM -->|"Weiterverpachtung, Ersatzland"| PA
    LB -->|Anerkennung| KGO
    VP & PA -->|"Antrag auf Gutachten"| GA
    LPB -->|Auskünfte| GA
    BT -->|Entschädigung| PA
    BT -->|Ausgleichsbetrag| GEM

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class PA zentral
    class GEM,LB,LPB behoerde
    class GA gremium
    class VP,KGO,BT privat
`;export{e as default};