var e=`---
summary: "Das Verfahren zur zeitlich nicht begrenzten Verringerung der Arbeitszeit nach § 8 TzBfG zwischen Arbeitnehmer/in und Arbeitgeber: Voraussetzungen, Geltendmachung, Erörterung, Entscheidung des Arbeitgebers bis zur Verringerung durch Einigung, Zustimmung oder fehlende rechtzeitige Ablehnung oder zur berechtigten Ablehnung."
nodes: {
  "start": {
    "details": "Die Arbeitnehmerin oder der Arbeitnehmer möchte die vertraglich vereinbarte Arbeitszeit verringern.",
    "refs": [{ "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" }]
  },
  "voraussetzungen": {
    "details": "Hat das Arbeitsverhältnis länger als 6 Monate bestanden, und beschäftigt der Arbeitgeber in der Regel mehr als 15 Arbeitnehmer, unabhängig von Personen in Berufsbildung?",
    "refs": [
      { "label": "§8 I", "href": "{{ELI}}#art-z8_abs-z1" },
      { "label": "§8 VII", "href": "{{ELI}}#art-z8_abs-z7" }
    ]
  },
  "keinAnspruch": {
    "refs": [{ "label": "§8", "href": "{{ELI}}#art-z8" }]
  },
  "geltend": {
    "details": "Verringerung und Umfang sind spätestens 3 Monate vor Beginn in Textform geltend zu machen; die gewünschte Verteilung soll angegeben werden.",
    "refs": [{ "label": "§8 II", "href": "{{ELI}}#art-z8_abs-z2" }]
  },
  "einigung": {
    "details": "Kommt eine Einigung über die Verringerung zustande?",
    "refs": [{ "label": "§8 III S.1", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "verringert": {
    "details": "Die Arbeitszeit wird verringert. Nach Zustimmung des Arbeitgebers kann eine erneute Verringerung frühestens nach 2 Jahren verlangt werden.",
    "refs": [{ "label": "§8 VI", "href": "{{ELI}}#art-z8_abs-z6" }]
  },
  "eroertern": {
    "details": "Der Arbeitgeber erörtert die gewünschte Verringerung mit dem Ziel einer Vereinbarung und soll Einvernehmen über die Verteilung erzielen.",
    "refs": [{ "label": "§8 III", "href": "{{ELI}}#art-z8_abs-z3" }]
  },
  "gruende": {
    "details": "Stehen betriebliche Gründe entgegen, insbesondere eine wesentliche Beeinträchtigung von Organisation, Arbeitsablauf oder Sicherheit im Betrieb oder unverhältnismäßige Kosten? Ablehnungsgründe können auch durch Tarifvertrag festgelegt werden.",
    "refs": [{ "label": "§8 IV", "href": "{{ELI}}#art-z8_abs-z4" }]
  },
  "zustimmung": {
    "details": "Der Arbeitgeber hat der Verringerung zuzustimmen und die Verteilung entsprechend den Wünschen festzulegen. Die Entscheidung ist spätestens 1 Monat vor Beginn in Textform mitzuteilen.",
    "refs": [
      { "label": "§8 IV S.1", "href": "{{ELI}}#art-z8_abs-z4" },
      { "label": "§8 V S.1", "href": "{{ELI}}#art-z8_abs-z5" }
    ]
  },
  "ablehnung": {
    "details": "Lehnt der Arbeitgeber spätestens 1 Monat vor dem gewünschten Beginn in Textform ab? Sonst verringert sich die Arbeitszeit im gewünschten Umfang.",
    "refs": [{ "label": "§8 V S.1-2", "href": "{{ELI}}#art-z8_abs-z5" }]
  },
  "abgelehnt": {
    "details": "Die Verringerung ist berechtigt abgelehnt; ein erneutes Verlangen ist frühestens nach 2 Jahren möglich.",
    "refs": [{ "label": "§8 VI", "href": "{{ELI}}#art-z8_abs-z6" }]
  },
  "verteilung": {
    "details": "Ohne Einvernehmen über die Verteilung gilt die gewünschte Verteilung als festgelegt, wenn der Arbeitgeber sie nicht spätestens 1 Monat vor Beginn in Textform ablehnt. Eine spätere Änderung ist möglich, wenn das betriebliche Interesse erheblich überwiegt und sie 1 Monat vorher angekündigt wird.",
    "refs": [
      { "label": "§8 V S.3", "href": "{{ELI}}#art-z8_abs-z5" },
      { "label": "§8 V S.4", "href": "{{ELI}}#art-z8_abs-z5" }
    ]
  }
}
---
swimlane-beta TD
    subgraph AN["Arbeitnehmer/in"]
        start(["Wunsch nach Verringerung"])
        voraussetzungen{"Wartezeit und<br/>Betriebsgröße erfüllt?"}
        keinAnspruch(["Kein Anspruch"])
        geltend["Geltendmachung"]
        verringert["Arbeitszeit verringert"]
    end

    subgraph AG["Arbeitgeber"]
        eroertern["Erörterung"]
        einigung{"Einigung?"}
        gruende{"Betriebliche Gründe<br/>entgegen?"}
        zustimmung["Zustimmung"]
        ablehnung{"Rechtzeitig in Textform<br/>abgelehnt?"}
        abgelehnt(["Berechtigte Ablehnung"])
        verteilung(["Festlegung der Verteilung"])
    end

    start --> voraussetzungen
    voraussetzungen -->|Nein| keinAnspruch
    voraussetzungen -->|Ja| geltend
    geltend --> eroertern
    eroertern --> einigung
    einigung -->|"Ja: wie vereinbart"| verringert
    einigung -->|Nein| gruende
    gruende -->|Nein| zustimmung
    gruende -->|Ja| ablehnung
    zustimmung --> verringert
    ablehnung -->|Ja| abgelehnt
    ablehnung -->|"Nein: wie gewünscht"| verringert
    verringert --> verteilung
    keinAnspruch ~~~ geltend
    zustimmung ~~~ ablehnung

    style keinAnspruch fill:#f8d7da,stroke:#c0392b
    style abgelehnt fill:#f8d7da,stroke:#c0392b
    style verringert fill:#d4edda,stroke:#2d8a4a
    style verteilung fill:#fff3cd,stroke:#c9a227
`;export{e as default};