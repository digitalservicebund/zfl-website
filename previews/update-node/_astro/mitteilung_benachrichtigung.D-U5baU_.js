var e=`---
summary: "Was nach der Mitteilung einer Schwangerschaft oder der Stillzeit an den Arbeitgeber passiert: Nachweis auf Verlangen, unverzügliche Benachrichtigung der Aufsichtsbehörde, Festlegung der Schutzmaßnahmen mit Gesprächsangebot und die Aufsicht durch die Behörde."
nodes: {
  "start": {
    "details": "Die Frau teilt dem Arbeitgeber die Schwangerschaft und den voraussichtlichen Entbindungstag mit, sobald sie davon weiß; das Stillen so früh wie möglich.",
    "refs": [{ "label": "§15 I", "href": "{{ELI}}#art-z15_abs-z1" }]
  },
  "zeugnis": {
    "details": "Die Frau legt ein Zeugnis eines Arztes, einer Hebamme oder eines Entbindungspflegers mit dem voraussichtlichen Entbindungstag vor. Die Kosten trägt der Arbeitgeber.",
    "refs": [
      { "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" },
      { "label": "§9 VI S.2", "href": "{{ELI}}#art-z9_abs-z6" }
    ]
  },
  "informiert": {
    "details": "Die Frau wird über die Gefährdungsbeurteilung und die für sie erforderlichen Schutzmaßnahmen informiert.",
    "refs": [{ "label": "§14 III", "href": "{{ELI}}#art-z14_abs-z3" }]
  },
  "nachweis": {
    "details": "Verlangt der Arbeitgeber einen Nachweis der Schwangerschaft?",
    "refs": [{ "label": "§15 II", "href": "{{ELI}}#art-z15_abs-z2" }]
  },
  "benachrichtigen": {
    "details": "Der Arbeitgeber benachrichtigt unverzüglich die Aufsichtsbehörde; beim Stillen nicht, wenn er schon über die Schwangerschaft benachrichtigt hat. Er darf die Angaben nicht unbefugt an Dritte weitergeben.",
    "refs": [
      { "label": "§27 I S.1 Nr.1", "href": "{{ELI}}#art-z27_abs-z1" },
      { "label": "§27 I S.2", "href": "{{ELI}}#art-z27_abs-z1" }
    ]
  },
  "schutz": {
    "details": "Der Arbeitgeber legt unverzüglich die erforderlichen Schutzmaßnahmen fest (Gefährdungsbeurteilung, Rangfolge nach § 13) und bietet der Frau ein Gespräch über weitere Anpassungen an.",
    "refs": [
      { "label": "§13", "href": "{{ELI}}#art-z13_abs-z1" },
      { "label": "§10 II", "href": "{{ELI}}#art-z10_abs-z2" }
    ]
  },
  "taetigkeit": {
    "details": "Der Arbeitgeber lässt nur Tätigkeiten ausüben, für die Schutzmaßnahmen getroffen sind, und dokumentiert das.",
    "refs": [
      { "label": "§10 III", "href": "{{ELI}}#art-z10_abs-z3" },
      { "label": "§14 I", "href": "{{ELI}}#art-z14_abs-z1" }
    ]
  },
  "eingang": {
    "details": "Zuständig ist die nach Landesrecht zuständige Behörde.",
    "refs": [{ "label": "§29 I", "href": "{{ELI}}#art-z29_abs-z1" }]
  },
  "aufsicht": {
    "details": "Die Behörde kann Angaben und Unterlagen verlangen und berät Arbeitgeber und Beschäftigte.",
    "refs": [
      { "label": "§27 II, III", "href": "{{ELI}}#art-z27_abs-z2" },
      { "label": "§29 IV", "href": "{{ELI}}#art-z29_abs-z4" }
    ]
  },
  "anordnung": {
    "details": "Die Behörde kann im Einzelfall die erforderlichen Maßnahmen anordnen, z.B. Schutzmaßnahmen nach §§ 9, 13 oder Tätigkeitsverbote.",
    "refs": [{ "label": "§29 III", "href": "{{ELI}}#art-z29_abs-z3" }]
  }
}
---
swimlane-beta TD
    subgraph FR["Schwangere oder stillende Frau"]
        start(["Mitteilung an Arbeitgeber"])
        zeugnis["Zeugnis vorlegen"]
        informiert(["Information über<br/>Schutzmaßnahmen"])
    end

    subgraph AG["Arbeitgeber"]
        erhalt["Mitteilung geht ein"]
        nachweis{"Nachweis verlangt?"}
        benachrichtigen["Benachrichtigung der<br/>Aufsichtsbehörde"]
        schutz["Schutzmaßnahmen festlegen,<br/>Gespräch anbieten"]
        taetigkeit["Nur geschützte Tätigkeiten"]
    end

    subgraph BH["Aufsichtsbehörde"]
        eingang["Benachrichtigung geht ein"]
        aufsicht["Auskunft und Beratung"]
        anordnung(["Anordnungen im Einzelfall"])
    end

    start --> erhalt
    erhalt --> nachweis
    nachweis -->|Ja| zeugnis
    zeugnis --> benachrichtigen
    nachweis -->|Nein| benachrichtigen
    benachrichtigen --> schutz
    benachrichtigen --> eingang
    eingang --> aufsicht
    aufsicht --> anordnung
    schutz --> taetigkeit
    taetigkeit --> informiert

    style informiert fill:#d4edda,stroke:#2d8a4a
    style anordnung fill:#fff3cd,stroke:#c9a227
`;export{e as default};