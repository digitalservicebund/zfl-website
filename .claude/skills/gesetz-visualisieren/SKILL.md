---
name: gesetz-visualisieren
description: Sucht ein Gesetz über die RIS-Search-API, identifiziert bis zu 5 Prozesse/Abläufe im Gesetzestext und erzeugt dafür Mermaid-Diagramme (Flowcharts oder Swimlanes), optional ergänzt um eine Akteursübersicht, die als Markdown-Dateien (Frontmatter + Mermaid-Block) im Visualisierungs-Tool (src/pages/werkzeuge/ki-prototypen/visualisieren) gespeichert werden. Trigger bei "Gesetz visualisieren", "Mermaid-Diagramm für Gesetz", "Prozessvisualisierung Gesetzestext".
---

# Gesetz visualisieren

Dieser Skill führt den Nutzer durch einen 4-stufigen Ablauf, um aus einem
Gesetzestext bis zu 5 Mermaid-Diagramme (`flowchart` oder `swimlane`) und
optional eine Akteursübersicht (`actors`) zu erzeugen und in dieses Repo
einzupflegen (Tool unter `/werkzeuge/ki-prototypen/visualisieren`).

Ein optionales Argument kann bereits den Gesetznamen enthalten
(`$ARGUMENTS`). Wenn vorhanden, überspringe Schritt 1.

## Schritt 1 — Gesetzname abfragen

Frage den Nutzer nach dem Namen oder der Abkürzung des Gesetzes (z.B.
"Kündigungsschutzgesetz" oder "KSchG"), falls nicht schon als Argument
übergeben.

## Schritt 2 — Gesetzestext über die RIS-Search-API laden

Basis-URL: `https://testphase.rechtsinformationen.bund.de`
(OpenAPI-Spec zur Referenz:
https://docs.rechtsinformationen.bund.de/v3/api-docs)

1. Suche das Gesetz:
   `GET /v1/legislation?searchTerm={name}&size=10&pageIndex=0`
   (bei bekannter Abkürzung zusätzlich/alternativ `abbreviation={abk}`
   verwenden, das schränkt präziser ein).
2. Prüfe die Treffer in `member[]`. Vergleiche `name`, `abbreviation` und
   `alternateName` mit der Nutzereingabe. Bei mehreren plausiblen Treffern
   dem Nutzer die Kandidaten (Name + Abkürzung + Datum) zur Auswahl
   vorlegen — nicht raten.
3. Aus dem gewählten Treffer das `encoding[]`-Array auslesen und die
   HTML-Manifestation (Content-Type `text/html`, meist
   `.../regelungstext-1.html` oder `.../regelungstext-verkuendung-1.html`)
   per WebFetch/curl laden. Das ist der vollständige, konsolidierte
   Gesetzestext — er enthält bei jedem Absatz bereits eine Anker-ID
   (`id="art-zN_abs-zM"`), die in Schritt 4 zum Verlinken gebraucht wird.
   Außerdem die **Werk-ELI** des Treffers notieren:
   `exampleOfWork.legislationIdentifier`, z.B. `eli/bund/bgbl-1/1951/s499`
   — **nicht** den fassungsbezogenen `legislationIdentifier`
   (`…/2021-06-18/1/deu`). RIS entfernt alte Fassungen, datierte Links
   brechen dann; die Werk-ELI leitet immer auf die aktuelle Fassung weiter.
   Das HTML als Datei speichern (für `check-anchors.mjs` in Schritt 4).
   Arbeitsdateien (HTML, Hilfsskripte, Renderings) in einem eigenen
   Unterordner `<scratchpad>/{Abkuerzung}/` ablegen, damit parallele Läufe
   für mehrere Gesetze sich nicht gegenseitig überschreiben.
4. Den Fassungsstand prüfen (Datum im fassungsbezogenen
   `legislationIdentifier`). RIS enthält teils nur
   ältere Fassungen (z.B. LkSG: Stand 2023-01-01). Liegt der Stand mehr als
   ~1 Jahr zurück oder sind spätere Änderungen bekannt, den Nutzer darauf
   hinweisen, bevor Prozesse ausgewählt werden, die davon betroffen sein
   könnten.
5. Falls das Gesetz sehr lang ist (>~50 Paragraphen), zunächst nur das
   Inhaltsverzeichnis/die Paragraphenüberschriften sichten und gezielt die
   Abschnitte nachladen, die für Ablaufprüfungen relevant wirken (Fristen,
   Verfahren, Anspruchsvoraussetzungen, Anzeige-/Meldepflichten).

## Schritt 3 — Bis zu 5 visualisierbare Prozesse identifizieren

Gesucht sind Passagen mit klarer Ablauflogik: Fristenketten,
Anwendbarkeits-/Prüfschemata, Entscheidungsbäume mit Wenn-Dann-Verzweigungen,
Verfahrens-/Anzeigepflichten mit mehreren Akteuren, Ausnahmetatbestände.
Reine Definitionskataloge oder unstrukturierte Aufzählungen eignen sich
nicht.

Bereits vorhandene Beispiele in diesem Repo (als Referenz für den
Detailgrad, siehe `src/content/ki-visualisierungen/{Abkuerzung}/*.md`):

- KSchG: Anwendbarkeitsprüfung, Prüfschema "sozial ungerechtfertigt",
  Klagefristen-Kette (alle `flowchart`), Anzeigeverfahren Massenentlassung
  (`swimlane`)
- HeizkostenV: Geltungsbereich, Kürzungsrecht, Kostenverteilung, Pflichten
  des Gebäudeeigentümers (alle `flowchart`)

Wähle bis zu 5 Prozesse (weniger ist ok, wenn das Gesetz nicht mehr
hergibt) und benenne jeden kurz und prägnant (2-4 Wörter, wie oben).

Lege für jeden Prozess den Diagrammtyp (`visType`) fest:

- **`swimlane`** — bevorzugt für Abläufe mit verteilten Zuständigkeiten, bei
  denen mehrere Akteure (z.B. Arbeitgeber, Betriebsrat, Behörde) jeweils
  eigene Schritte übernehmen und Vorgänge zwischen ihnen übergeben werden
  (Anzeige-, Melde-, Antrags-, Beteiligungsverfahren). Jede Bahn steht für
  einen Akteur.
- **`flowchart`** — wenn es vor allem um Entscheidungslogik geht und weniger
  um Zuständigkeiten: Prüfschemata, Anwendbarkeitsprüfungen,
  Anspruchsvoraussetzungen, Fristenketten, Berechnungen. Auch wenn im
  Wesentlichen nur ein Akteur handelt (z.B. "Pflichten des
  Gebäudeeigentümers").

Andere Mermaid-Diagrammtypen (`sequenceDiagram`, `stateDiagram`, `gantt`,
`erDiagram` usw.) nicht verwenden.

### Zusätzlich: Akteursübersicht (`actors`)

Unabhängig von den bis zu 5 Prozessen prüfen, ob sich eine
**Akteursübersicht** lohnt: ein Diagramm, das zeigt, welche Akteure das
Gesetz einrichtet oder adressiert, wofür jeder zuständig ist und wie sie
zueinander stehen (Aufsicht, Zusammenarbeit, Melde-/Berichtspflichten,
Weisungen, Anordnungen, Beteiligung). Es ist weder Ablauf noch Prüfschema,
sondern zeigt Rollen ohne zeitliche Reihenfolge.

- Nur erstellen, wenn das Gesetz **mindestens drei Akteure mit gesetzlich
  bestimmten Rollen** und ausdrücklich geregelte Beziehungen zwischen ihnen
  enthält (typisch: Behördenorganisation, Aufsichts- und Meldestrukturen,
  Rollenmodelle wie Verantwortlicher/Auftragsverarbeiter). Gute Beispiele:
  DDG, GwG, IfSG (Meldewesen), DSGVO, KCanG.
- Nicht erstellen bei Gesetzen, die im Wesentlichen einen Akteur
  adressieren oder vor allem Berechnungen, Definitionen oder Tarife regeln
  (z.B. SolZG, BetrKV, GKG).
- Höchstens **ein** Akteursdiagramm pro Gesetz, zusätzlich zu den bis zu
  5 Prozessdiagrammen.
- Bei sehr umfangreichen Gesetzen auf einen klar benannten Teilbereich
  eingrenzen (z.B. IfSG: "Akteure im Meldewesen") statt alles abzubilden.

## Schritt 4 — Mermaid-Diagramme erstellen und speichern

Für jeden identifizierten Prozess ein Diagramm des in Schritt 3 gewählten
Typs erstellen: `flowchart TD` bzw. `swimlane-beta TD`; auch die
Akteursübersicht als `flowchart TD`. Jedes Diagramm ist eine
Markdown-Datei: ein YAML-Frontmatter mit den Metadaten (Felder siehe
„Speichern“ unten) und den Details der Knoten, danach als einziger Inhalt
ein ` ```mermaid `-Codeblock mit dem Diagramm. Format:

````
---
name: "Antragsverfahren"
visType: flowchart
summary: "Das Antragsverfahren für … nach dem …: Antrag, Prüfung und Entscheidung."
laws: ["BAföG"]
order: 0
articles:
  - "§46"
patterns: [application]
nodes:
  "antrag":
    details: "…"
    refs:
      - { label: "§46 I, II", at: "#art-z46_abs-z1" }
---

```mermaid
flowchart TD
    antrag(["Antrag stellen"])
    ...
```
````

bzw. für Swimlanes `swimlane-beta TD` statt `flowchart TD`.

`summary`: 1-2 Sätze, die den visualisierten Prozess beschreiben. Der Text
erscheint im Wizard unter der Überschrift „Was ist zu sehen?“ und
beantwortet diese Frage elliptisch, also ohne einleitendes Verb wie
„Zeigt“, „Prüft“ oder „Stellt … dar“: mit einer Nominalphrase im Nominativ
(„Das Antragsverfahren für Elterngeld …“, „Die Prüfung, ob …“, „Der Ablauf
…“) oder einem indirekten Fragesatz („Wann …“, „Unter welchen
Voraussetzungen …“, „Wie …“, „Ob …“). Auf einer einzigen Zeile (keine
`<br/>` oder echten Zeilenumbrüche), in doppelten Anführungszeichen;
enthaltene `"` als `\"` und `\` als `\\` escapen.

### Kurzlabels und Details

In allen Diagrammen (`flowchart`, `swimlane`, `actors`) tragen die Knoten
nur **Kurzlabels**, damit sich Ablauf bzw. Akteursgefüge auf einen Blick
erfassen lassen. Der vollständige Inhalt (Tatbestandsmerkmale, Fristen,
Ausnahmen, Nebenpflichten, Zuständigkeiten) und die Paragraphenverweise
stehen im Frontmatter-Feld `nodes`. Im Wizard öffnet ein Klick auf den
Knoten diese Details mit den verlinkten Verweisen. Ergänzungen für
Akteursübersichten stehen in deren Konventionen unten.

````
nodes:
  "antrag":
    details: "Schriftlich beim örtlich zuständigen Amt, mit den Angaben auf den Formblättern."
    refs:
      - { label: "§46 I, II", at: "#art-z46_abs-z1" }
  "frist":
    details: "Ist der Antrag binnen 3 Monaten nach Beginn des Leistungsbezugs gestellt? Ein verspäteter Antrag wirkt nur für die letzten 3 Monate zurück."
    refs:
      - { label: "§4 II S.1", at: "#art-z4_abs-z2" }
      - { label: "§4 II S.2", at: "#art-z4_abs-z2" }
---

```mermaid
flowchart TD
    antrag(["Antrag stellen"])
    frist{"Antrag rechtzeitig?"}
    ...
```
````

`nodes`:

- **Format:** YAML wie im Beispiel: Knoten-IDs und alle Texte in doppelten
  Anführungszeichen, Einrückung 2 Leerzeichen, jeder Verweis als
  einzeilige Map `{ label: "…", at: "…" }` in einer Liste. `nodes` ist der
  letzte Schlüssel im Frontmatter. Fehler im Format, Knoten-IDs, die es im
  Diagramm nicht gibt, und doppelte Verweislabels brechen den Build ab.
- **Schlüssel** sind die Knoten-IDs aus dem Diagramm, in der Reihenfolge
  ihrer Definition. Jeder Knoten mit rechtlichem Inhalt bekommt einen
  Eintrag; nur reine Ausgangslagen ohne Norm (z.B. Startknoten „Steuerbescheid
  wird bekanntgegeben“) oder selbsterklärende Knoten („Antrag geht ein“)
  dürfen fehlen. Ein Eintrag hat `details`, `refs` oder beides.
- **`details`:** 1-3 Sätze Klartext (kein HTML, keine `<br/>`, keine Links),
  die alles enthalten, was das Kurzlabel weglässt: sämtliche
  Tatbestandsmerkmale, Fristen, Formvorgaben, Ausnahmen und Rechtsfolgen,
  nah am Normtext. Bei Entscheidungen die vollständige Frage. Fasst das
  Label Alternativen zusammen (z.B. „Schutz zuerkannt?“), nennt `details`
  sie alle („Asylberechtigung, Flüchtlingseigenschaft oder subsidiärer
  Schutz“). Verweise auf andere Gesetze hier als Text („Mitwirkung nach
  § 60 SGB I“), nicht in `refs`. Sagt das Label schon alles, `details`
  weglassen statt es zu wiederholen.
  Besteht der Inhalt aus mehreren eigenständigen Punkten mit je eigener
  Norm (z.B. die Zuständigkeiten eines Akteurs, oder mehrere Regeln in einem
  Prozessschritt), `details` stattdessen als Liste schreiben, jeder Punkt
  mit eigenen Verweisen; der Wizard zeigt sie als Aufzählung:

  ```
  "BNetzA":
    details:
      - text: "Verbindungsstelle"
        refs:
          - { label: "§23", at: "#art-z23" }
  ```

  `refs` auf Knotenebene entfällt dann meist.

- **`refs`:** Liste der Paragraphen-/Artikelverweise des Knotens als
  `{ label: "§17 I S.1", at: "#art-z17_abs-z1" }`, in der
  Reihenfolge, in der `details` sie anspricht. `label` in der üblichen
  Kurzschreibweise (`§17 I S.1`, `Art. 6 I lit. a`), innerhalb einer
  Verweisliste eindeutig (der Wizard nutzt es als Schlüssel; zwei Absätze
  desselben Paragraphen also mit verschiedenen Labels, auch wenn `at`
  gleich ist). `at` nach den Verlinkungskonventionen unten. Jede
  inhaltliche Aussage in `details` muss durch einen Verweis gedeckt sein,
  damit die Diagramme rechtlich nachvollziehbar bleiben.

Kurzlabels:

- Der Schritt, die Frage oder das Ergebnis in wenigen Worten, möglichst auf
  einer Zeile: Schritte und Start/Ende bis ~30 Zeichen (höchstens ~40, dann
  mit einem `<br/>` umbrechen), Rauten bis ~25 Zeichen als kurze Frage
  („Frist gewahrt?“, „Einspruch statthaft?“). Substantivisch oder mit
  Infinitiv („Anhörung“, „Antrag stellen“, „Entscheidung über den
  Asylantrag“).
- Keine Paragraphenverweise, keine Links, keine Klammerzusätze im Label.
- In Swimlanes den Akteur nicht wiederholen; die Bahn nennt ihn schon
  („Anhörung“ statt „Bundesamt hört an“).
- Das Kurzlabel muss als Zusammenfassung zutreffen und darf nichts
  behaupten, was nicht im Normtext steht; verkürzen ja, verfälschen nein.
  Die Präzision liegt in `details`.

Verbindungsbeschriftungen:

- Nur `Ja`/`Nein` oder eine kurze Bedingung bis ~25 Zeichen („Nein oder
  teilweise“, „nach Ergänzung“), keine Verweise und Links. Lange
  Beschriftungen ziehen Knoten und Bahnen auseinander.
- Bedingungen oder Folgen mit Normbezug, die bisher in der Beschriftung
  standen, in die `details` des Knotens verschieben, von dem die Verbindung
  ausgeht oder zu dem sie führt (z.B. „sonst gilt der Antrag nach 5 Tagen als
  nicht gestellt — §20 I“ in die Details von „Weiterleitung an
  Aufnahmeeinrichtung“).

Nach dem Schreiben jede Datei prüfen (die Gesetzesdatei aus „Speichern“
muss dafür schon angelegt sein):
`node .claude/skills/gesetz-visualisieren/check-details.mjs src/content/ki-visualisierungen/{Abkuerzung}/*.md`
Das Skript führt dieselben Prüfungen aus wie der Build (Fehler: Frontmatter
passt nicht zum Schema, unbekanntes Gesetz, Schlüssel ohne Knoten, doppelte
Verweislabels, Links im Diagramm, Diagramm nicht als einziger
Mermaid-Block) und warnt bei Knoten ohne Details und zu langen Labels.

### Weitere Stilkonventionen

Siehe existierende Dateien unter
`src/content/ki-visualisierungen/{Abkuerzung}/*.md` für Beispiele
(nach der Kurzlabel-Konvention z.B. `AsylG/asylverfahren_ablauf.md`,
`AO/einspruchsverfahren.md`):

- Knotenlabels in doppelten Anführungszeichen, Zeilenumbrüche mit `<br/>`
  (nicht `\n`). Keine Silbentrennung per `-<br/>`.
- Formen: In Prozessdiagrammen (`flowchart`, `swimlane`) nur diese drei
  Knotenformen verwenden (die Legende im Wizard erklärt genau diese):
  - **Start/Ende `id(["..."])`**: Auslöser bzw. Ausgangslage, und jeder
    Knoten ohne ausgehende Verbindung. Ein Startknoten; mehrere nur für
    alternative Auslöser (z.B. in verschiedenen Bahnen). Nie mitten im
    Ablauf; Kreisläufe dürfen ohne Ende bleiben. Ein Endzustand bleibt
    Start/Ende, auch wenn eine gestrichelte Folgeverbindung (`-.->`, z.B.
    `-.->|später|`) von ihm abgeht. Beginnt die Prüfung mit einer
    Entscheidung, davor einen Startknoten mit der Ausgangslage setzen.
  - **Schritt `id["..."]`**: Handlung, Pflicht, Prüfschritt oder Frist.
    Eingänge als Schritt des Empfängers („Nimmt Antrag entgegen“).
    Mehrere ausgehende Verbindungen bedeuten: alle Wege gelten parallel.
  - **Entscheidung `id{"..."}`**: Alternativen; jede ausgehende Verbindung
    beschriftet (`-->|Ja|`, `-->|Nein|`).
  - Keine anderen Formen (auch nicht `id("...")` oder `@{ shape: … }`).
    Voraussetzungen und Dauerpflichten außerhalb des Ablaufs in die
    `details` des Knotens, zu dem sie gehören (siehe unten).
- Terminale Endzustände farblich hervorheben:
  `style <Knoten> fill:#d4edda,stroke:#2d8a4a` (positiv/grün),
  `style <Knoten> fill:#f8d7da,stroke:#c0392b` (negativ/rot),
  `style <Knoten> fill:#fff3cd,stroke:#c9a227` (Zwischenschritt/gelb).
- Nur den Prozess selbst modellieren, keine Meta-Kommentare im Diagramm.
- Ergänzende Hinweise (z.B. Rechte Dritter, Nebenpflichten, Mitwirkung
  weiterer Stellen) in die `details` des Knotens aufnehmen, zu dem sie
  gehören, statt als eigenen Hinweisknoten mit gestrichelter Linie
  (`-.-`). Das hält den Hauptablauf schlank, und die Information bleibt
  einen Klick entfernt.
- **Verlinkung:** Jeden Paragraphenverweis in `refs` mit `at` auf die Norm
  verlinken. `at` ist ein Verweis relativ zur `source` des Gesetzes (siehe
  „Speichern“); der Build setzt daraus die volle URL zusammen, also nie die
  volle URL eintragen. Bei RIS-Gesetzen ist das der Anker
  `#art-zN_abs-zM` (Anker-ID aus dem in Schritt 2 geladenen HTML
  übernehmen, nicht raten). Bezieht sich ein Verweis auf mehrere Absätze
  oder nur pauschal auf den ganzen Paragraphen, stattdessen den
  Paragraphen-Anker `#art-zN` — **nicht** einen Pfad wie `art-zN` oder
  `/art-zN` (ohne `#`): den liefert RIS nur unter einer datierten
  Fassungs-ELI, unter der Werk-ELI ergibt er 404. Paragraphen ohne
  nummerierte Absätze haben im HTML den Anker `art-zN_abs-z` (leere
  Absatznummer), also `at: "#art-zN_abs-z"`. Verweise auf andere Gesetze
  nicht verlinken, sondern als Text in `details`. Bei Gesetzen außerhalb
  von RIS (`source` ist eine URL) wie in den bestehenden Diagrammen des
  Gesetzes: bei gesetze-im-internet.de die Seite des Paragraphen
  (`at: "__17.html"`, alle Absätze teilen sich eine Seite), bei EUR-Lex
  den Anker des Artikels (`at: "#017.001"`).
- Nach dem Schreiben alle Anker gegen das HTML aus Schritt 2 prüfen:
  `node .claude/skills/gesetz-visualisieren/check-anchors.mjs <gesetz.html> src/content/ki-visualisierungen/{Abkuerzung}/*.md`
  (meldet jeden Verweis, dessen Anker-ID im HTML fehlt, und Pfade statt
  Ankern; Gesetze außerhalb von RIS überspringt es).
- Jedes Diagramm (nicht nur Swimlanes) mit `render-check.mjs` rendern und
  das PNG ansehen (siehe `swimlane-layout.md`, Abschnitt „Rendern und
  prüfen“), auch Flowcharts und Akteursübersichten.

Zusätzlich für `swimlane`-Diagramme. Die Syntax ist neu (Beta, ab Mermaid
12), daher vor dem Erstellen die Referenz lesen:
https://mermaid.ai/open-source/syntax/swimlanes.html

- Header `swimlane-beta TD` (Richtung immer explizit angeben, wie bei
  `flowchart TD`).
- Jede Bahn ist ein Top-Level-`subgraph` mit Akteur als Label, z.B.
  `subgraph AG["Arbeitgeber"] ... end`. Knoten innerhalb des `subgraph`
  definieren, auf dessen Akteur der Schritt entfällt.
- Knoten- und Verbindungssyntax wie bei `flowchart`, mit denselben drei
  Formen (siehe „Formen“ oben); `-->`, `-->|Label|`, `-.->` (gestrichelt).
  Den Startknoten in die Bahn des Akteurs legen, der den Ablauf auslöst.
- Entscheidungen in die Bahn des Akteurs legen, der entscheidet, und die
  Ergebnisse zu den Bahnen führen, die darauf handeln.
- Verbindungen zwischen Bahnen stehen für Übergaben. Nebenläufige Übergaben
  (z.B. Abschriften, optionale Stellungnahmen) gestrichelt (`-.->`).
- Verbindungen erst nach allen `subgraph`-Blöcken aufführen.
- Beispiel: `src/content/ki-visualisierungen/KSchG/massenentlassung.md`.
- Der Swimlane-Renderer ordnet Knoten anders an als `flowchart` (eine Zeile
  pro Knoten und Bahn, Endknoten rutschen nach unten), was schnell zu langen
  Umwegverbindungen führt. Vor dem Erstellen `swimlane-layout.md` in diesem
  Skill-Verzeichnis lesen, die dortigen Techniken anwenden (u.a. Hinweise
  in die `details` statt als eigenen Knoten, unsichtbare Verbindungen `~~~`,
  keine Rückverbindungen) und jede Swimlane mit `render-check.mjs` rendern und
  visuell prüfen.

Zusätzlich für die Akteursübersicht (`actors`):

- Header `flowchart TD`. Keine Entscheidungsrauten, keine Nummerierung,
  keine zeitliche Reihenfolge. `flowchart LR` ergibt bei Akteursdiagrammen
  meist sehr breite, flache Bilder (Seitenverhältnis ~3-5:1) mit schmalen,
  hohen Knoten; `TD` ist kompakter und die Knoten zeigen eine Zuständigkeit
  pro Zeile. Nur wenn `TD` beim Rendern deutlich breiter als `LR` wird
  (viele Verbindungen in Gegenrichtung, z.B. JuSchG), `LR` vergleichen.
- 6-12 Akteure; Randakteure, die nur in einem Nebensatz vorkommen,
  weglassen statt das Diagramm zu überladen. Lange Aufzählungen
  gleichartiger Akteure (z.B. die Aufsichtsbehörden nach §50 GwG) zu
  einem Knoten zusammenfassen. Akteure mit Namen aus dem Gesetzestext
  benennen (z.B. "nach den medienrechtlichen Bestimmungen der Länder
  benannte Stellen", nicht "Landesmedienanstalten", wenn das Gesetz diesen
  Begriff nicht verwendet); überlässt das Gesetz die Zuständigkeit dem
  Landesrecht, die Rolle benennen ("Zuständige Behörde").
- Zentraler Akteur zuerst: der Akteur mit den meisten Beziehungen (nicht
  zwingend der Hauptadressat des Gesetzes, z.B. KCanG: zuständige Behörde
  statt Anbauvereinigung). Gibt es keinen klaren Mittelpunkt, keinen
  Akteur als zentral markieren.
- Ein Knoten pro Akteur. Label: der Name in `<b>…</b>` (bei langen Namen
  mit `<br/>` auf zwei Zeilen à ~25-30 Zeichen), optional darunter eine
  Zeile mit der Kernrolle in wenigen Worten, ohne Verweis („Durchsetzung
  des DSA“, „Wettbewerbsaufsicht“), wenn der Name sie nicht schon sagt.
  Die Kernrolle hält die Übersicht ohne Klicken verständlich; ohne sie
  bleibt nur ein Netz aus Namen. Der Wizard nutzt den fett gesetzten Namen
  als Überschrift der Details. Beispiel:
  `KDD["<b>Koordinierungsstelle für<br/>digitale Dienste</b><br/>Durchsetzung des DSA"]`
- Zuständigkeiten, Pflichten und Befugnisse als Liste in `details`
  (höchstens ~5 Punkte), jeder Punkt mit eigenem Verweis, z.B.
  `- text: "völlig unabhängig"` mit `refs: [{ label: "§15", at: "#art-z15" }]`.
- Verbindungen sind Beziehungen und immer beschriftet, kurz und ohne
  Verweis (`-->|beherbergt|`, `<-->|Zusammenarbeit|`); lange
  Beschriftungen ziehen die Verbindungen auseinander. Die Beziehung mit
  ihrem Verweis zusätzlich als Listenpunkt in die `details` eines der
  beiden Akteure: des nicht zentralen (bei Beziehungen zum zentralen
  Akteur), sonst des handelnden. So zeigt ein Klick auf einen Akteur
  dessen Verhältnis zum Mittelpunkt, und der zentrale Akteur behält nur
  seine eigenen Zuständigkeiten. Beispiel: `KDD <-->|Zusammenarbeit| BzKJ`
  und in den Details der BzKJ
  der Listenpunkt `- text: "Zusammenarbeit und Datenaustausch mit der Koordinierungsstelle"`
  mit den Verweisen `§18 I` und `§18 III`.
  - `-->` gerichtete Beziehungen (Aufsicht, Weisung, Anordnung, Meldung,
    Bericht, Beauftragung).
  - `<-->` gegenseitige Beziehungen (Zusammenarbeit, Informationsaustausch).
  - `-.-` lose Anbindung (Beratung, Beirat, freiwillige Mitwirkung).
  - Stehen zwei Akteure in beide Richtungen in unterschiedlicher Beziehung
    (z.B. Meldung an die Behörde, Anordnungen der Behörde), zwei
    gerichtete Verbindungen statt einer `<-->`-Verbindung mit Sammelbeschriftung.
    Jede solche Verbindung in Gegenrichtung läuft aber als Bogen um das ganze
    Diagramm (die Anordnung folgt allein der Verbindungsrichtung; Reihenfolge
    von Knoten, Gruppen und Verbindungen im Quelltext ändert daran nichts). Ist
    eine der beiden Richtungen nur eine Nebenbeziehung, sie stattdessen nur
    als Listenpunkt in die `details` des handelnden Akteurs aufnehmen (z.B.
    BetrVG: „beantragt Maßnahmen beim BR — §70 I“ bei der JAV) und nur die
    Hauptbeziehung als Verbindung zeichnen.
  - Verbindungen möglichst in eine Richtung laufen lassen (von den Akteuren, die
    einrichten, beaufsichtigen oder anordnen, zu denen, die ausführen), dann
    bleiben die Verbindungen kurz. Beziehungen dafür, wo sinnvoll, aus Sicht des
    zentralen Akteurs formulieren (z.B. „nimmt Beschwerden entgegen" statt
    einer Verbindung in Gegenrichtung „beschwert sich“).
  - Höchstens ~15 verbundene Akteurspaare (ein Paar mit Verbindungen in
    beide Richtungen zählt einfach).
  - Beziehung zu mehreren Akteuren gleichzeitig: `A --> B & C`.
- Akteure mit top-level `subgraph ID["Label"] ... end` nach Ebene oder
  Rolle gruppieren (z.B. `Bund["Bundesbehörden"]`, `Laender["Länder"]`,
  `EU["EU-Ebene"]`, `Verpflichtete["Verpflichtete"]`), 2-4 Gruppen. ID
  ohne Bindestriche und Umlaute, Anzeigename im Label. Der zentrale Akteur
  darf außerhalb der Gruppen stehen. Zerfällt das Gesetz in getrennte
  Akteursinseln, die nichts miteinander zu tun haben, nur den
  zusammenhängenden Kern abbilden; eine kleine Insel darf als Gruppe
  `Weitere["Weitere Akteure"]` dazukommen, wenn sie für das Verständnis
  wichtig ist.
- Farben per `classDef` am Ende, in allen Akteursdiagrammen einheitlich:
  ```
      classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
      classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
      classDef privat fill:#f5f5f5,stroke:#999
      classDef parlament fill:#ede7f6,stroke:#7e57c2
      classDef gremium fill:#e6f4ea,stroke:#2d8a4a
      class KDD zentral
      class BNetzA,BfDI behoerde
  ```
  `zentral` für den zentralen Akteur (auch wenn er selbst eine Behörde
  ist), `behoerde` für Behörden, Institute und Gerichte, `privat` für
  Verpflichtete, Unternehmen, Vereinigungen und Bürger, `parlament` für
  Parlamente, Regierungen und Ministerien, `gremium` für Beiräte,
  Ausschüsse und EU-Gremien. Knoten-IDs dürfen nicht wie eine
  `classDef` heißen (z.B. nicht `behoerde`).
- Die Verlinkungskonventionen oben gelten (bei EU-Rechtsakten ohne ELI
  Verweise als Klartext wie in den übrigen Diagrammen des Gesetzes).
- Beispiel: `src/content/ki-visualisierungen/DDG/akteure.md`.

Speichern:

1. Das Gesetz: Falls es noch keine Datei
   `src/content/gesetze/{Abkuerzung}.yaml` gibt, eine anlegen
   (`Abkuerzung` = amtliche Abkürzung des Gesetzes, z.B. `KSchG.yaml`).
   Für `Abkuerzung` nur eine offizielle oder in der Praxis gebräuchliche
   Abkürzung verwenden (z.B. aus dem `abbreviation`-Feld der RIS-Trefferliste
   aus Schritt 2, aus dem Gesetzestext selbst oder einer verbreiteten
   Fundstelle) — niemals eine neue Abkürzung erfinden (z.B. durch
   Kombinieren von Fragmenten wie einem englischen Akronym mit "VO"). Gibt
   es keine gebräuchliche deutsche Abkürzung (z.B. bei neueren EU-Verordnungen),
   die im Ausland/EU-Kontext gebräuchliche Abkürzung verwenden (z.B. `ELVR`
   statt einer selbst konstruierten wie `ELVVO`). Ist auch das nicht
   auffindbar, den Nutzer nach der gewünschten Abkürzung fragen statt zu raten.
   Die Datei ist reine YAML-Daten, kein Markdown-Frontmatter:

   ```
   title: "Kündigungsschutzgesetz"
   source: "eli/bund/bgbl-1/1951/s499"
   owners: [BMAS]
   ```

   - `title`: offizieller Name ohne Abkürzung.
   - `source`: die Werk-ELI aus Schritt 2. Für ein Gesetz außerhalb von RIS
     die URL, gegen die die Verweise (`at`) aufgelöst werden, bei
     gesetze-im-internet.de mit abschließendem `/`
     (`https://www.gesetze-im-internet.de/ao_1977/`).
   - `abbreviation`: nur, wenn die Abkürzung sich nicht als Dateiname
     eignet (z.B. `BMeldDÜV2.yaml` mit `abbreviation: "2. BMeldDÜV"`).
   - `owners`: Liste der aktuell federführenden Bundesministerien als
     Abkürzung aus `BUNDESMINISTERIEN` in `src/content.config.ts` (Ressortzuschnitt
     nach Organisationserlass 2025, z.B. `[BMAS]`). Meist genau eines; mehrere
     nur bei gemeinsamer Federführung (z.B. `[BMBFSFJ, BMG]` beim PflBG) oder
     gemeinsam erlassenen Verordnungen. Für EU-Rechtsakte `[EU]`. Zuständigkeit
     nach dem aktuellen Ressortzuschnitt bestimmen, nicht nach dem Ministerium,
     das das Gesetz ursprünglich erarbeitet hat; im Zweifel recherchieren
     (z.B. Lobbyregister/Bundesrat-Drucksachen zur letzten Änderung) statt
     raten.

2. Die Diagramme: pro Prozess eine Datei
   `src/content/ki-visualisierungen/{Abkuerzung}/{slug}.md` (`slug` =
   kurzer, kebab-freier snake_case-Bezeichner ohne Abkürzungspräfix, z.B.
   `KSchG/klagefristen.md`), im Format von oben. Das Frontmatter hat diese
   Felder, in dieser Reihenfolge:
   - `name`: Prozessname aus Schritt 3.
   - `visType`: `flowchart` oder `swimlane` (siehe Schritt 3).
   - `summary`: siehe oben.
   - `laws`: `["{Abkuerzung}"]`, der Dateiname aus 1. ohne `.yaml`.
   - `order`: Position unter den Diagrammen des Gesetzes, ab 0 in der
     Reihenfolge aus Schritt 3; hat das Gesetz schon Diagramme, hinter
     dem höchsten vorhandenen Wert weiterzählen.
   - `articles`: die Liste der
     **Haupt-Paragraphen/Artikel**, in denen die im Diagramm visualisierte
     Logik tatsächlich verankert ist (die Norm(en), aus denen sich Fristen,
     Voraussetzungen, Prüfschritte oder Rechtsfolgen des Diagramms ergeben) —
     nicht jede im Diagramm verlinkte Nebenfundstelle. Reine Querverweise
     (z.B. eine Begriffsbestimmungsnorm, ein "vgl. §X"-Verweis, eine
     Verfahrensvorschrift, die im Diagramm nur am Rande erwähnt wird, ohne
     dass ihre eigene Prüflogik abgebildet ist) gehören nicht in `articles`,
     auch wenn im Knotenlabel auf sie verlinkt wird. Faustregel: Nur Normen
     aufnehmen, ohne die das Diagramm seinen Sinn verliert, weil eine
     zentrale Frist, Voraussetzung oder Rechtsfolge fehlen würde — nicht
     jede Norm, die irgendwo im Diagramm auftaucht. In der Praxis meist 1-2
     Paragraphen pro Prozess. Im Zweifel (z.B. bei einer Ausnahmeregel, die
     eine eigene Voraussetzungsprüfung enthält) mit gesundem Menschenverstand
     entscheiden, ob die Norm tragend oder nur begleitend ist.
     Dedupliziert, jeweils mit dem im Gesetzestext verwendeten Präfix
     (z.B. `"§29a"` bei deutschen Gesetzen/Verordnungen, `"Art. 17"` bei
     EU-Rechtsakten — Schreibweise wie in den Verweislabels (`refs`) des
     Diagramms übernehmen). Mindestens drei unmittelbar aufeinanderfolgende Paragraphen/
     Artikel zu einem Bereich zusammenfassen statt einzeln aufzulisten, z.B.
     `"§7", "§8", "§9"` → `"§§7-9"` (Doppel-Paragraphenzeichen bei
     Bereichen deutscher Normen) und `"Art. 3", "Art. 4", "Art. 5"` →
     `"Art. 3-5"`. Bei nur zwei aufeinanderfolgenden oder bei Lücken in der
     Nummerierung einzeln auflisten (z.B. `"§7", "§9"` bleibt getrennt, da
     §8 fehlt).
     Aus den Verweisen (`refs`) der so identifizierten Hauptparagraphen
     ableiten: bei RIS-Ankern `#art-zN_abs-zM` nur Zahl+Buchstabe (`N`), nicht
     die Absatznummer, und mit "§" versehen, außer bei EU-Rechtsakten
     (siehe Schritt 2/4-Linkkonvention), dort das im Diagramm verwendete
     "Art. N"-Format übernehmen. Verweise auf andere Gesetze nicht
     aufnehmen. Kein Prozess ohne Paragraphenbezug → `articles` weglassen.
   - `patterns`: die Kategorie(n), also welches Regelungsinstrument
     das Diagramm zeigt. Darüber suchen Legistinnen und Legisten im Tool nach
     Vorlagen, wie andere Gesetze dasselbe Instrument regeln. Die Werte sind
     englische IDs, die deutschen Filterlabels stehen in
     `regulatoryPatternLabels` in
     `src/pages/werkzeuge/ki-prototypen/visualisieren/_types.ts` (dort ist die
     Liste maßgeblich; bei Abweichungen gilt sie):
     - `scope` (Anwendungsbereich & Begriffsbestimmungen): ob ein Gesetz oder
       eine Regelung greift, wer Normadressat ist, was unter einen Begriff
       fällt und wie etwas abzugrenzen ist (z.B. umlagefähige Betriebskosten,
       Steuerart, Beschäftigung oder Selbständigkeit).
     - `entitlement` (Anspruch & Leistung): Voraussetzungen und Ausschlüsse
       eines Anspruchs, z.B. Sozial- oder Förderleistungen, Entschädigung,
       Schadensersatz und Haftung, Betroffenenrechte, Anspruch auf Teilzeit
       oder Einbürgerung.
     - `application` (Antrags- & Genehmigungsverfahren): Antrags- und
       Bewilligungsverfahren, Genehmigung, Erlaubnis, Zulassung oder
       Anerkennung samt Prüfung der Voraussetzungen im Verfahren sowie deren
       Rücknahme, Widerruf, Erlöschen oder Ende (z.B. einer Förderung).
     - `participation` (Anhörung & Beteiligung): Beteiligung anderer Stellen
       oder Dritter, z.B. Anhörung, Zustimmung einer anderen Behörde,
       Mitbestimmung des Betriebsrats, Sternverfahren, Amtshilfe.
     - `notification` (Anzeige-, Melde- & Informationspflichten): Melde-,
       Anzeige-, Mitteilungs-, Berichts-, Informations- und
       Nachweispflichten, auch eine Registrierungspflicht ohne behördliche
       Prüfung.
     - `duties` (Gebote & Verbote): Verhaltensregeln und ihre Ausnahmen (z.B.
       StVO, Arbeitszeit, Jugendschutz, Benachteiligungs- oder
       Kündigungsverbot) sowie Sorgfalts- und Organisationspflichten der
       Normadressaten (z.B. Risikomanagement, Schutzmaßnahmen des
       Arbeitgebers).
     - `digital` (Datenverarbeitung & elektronische Verfahren): Datenerhebung,
       -verarbeitung, -übermittlung und -abgleich, Speicher- und
       Löschfristen, elektronische Form und Bekanntgabe, Identifizierung,
       Zugang zu Registern.
     - `calculation` (Berechnung & Bemessung): Höhe, Dauer oder Verteilung
       von Leistungen, Steuern, Gebühren oder Entgelten.
     - `remedy` (Rechtsschutz & Streitbeilegung): Widerspruch, Einspruch,
       Klage und gerichtliche Verfahren samt Zulässigkeit, Schlichtung,
       Einigungsstelle, interne Beschwerdeverfahren.
     - `enforcement` (Aufsicht & Durchsetzung): behördliche Aufsicht und
       Kontrolle, Anordnungen und Eingriffsmaßnahmen, Zwangsmittel und
       Vollstreckung.
     - `sanctions` (Sanktionen (Bußgeld & Strafe)): Ordnungswidrigkeiten und
       Straftaten, Bußgeld- und Strafrahmen.

     Nach dem bestimmen, welches Instrument das Diagramm im Kern zeigt, nicht
     nach jedem Aspekt, den es streift; meist 1-2 Werte, in der Reihenfolge
     der Liste oben, z.B. `patterns: [entitlement, application]`. Nicht nach
     dem Aufbau der Norm einordnen: Fast jede Regelung hat Tatbestand und
     Ausnahmen, entscheidend ist das Instrument. Fristen sind bewusst keine
     Kategorie: Fast jedes Verfahren hat welche, und die Textsuche findet
     sie. Passt keine Kategorie (z.B. zivilrechtliche Kündigung oder
     Befristung, Prüfungsablauf, Wahlverfahren), `patterns` weglassen statt
     eine passend zu machen, und das in der Zusammenfassung (Schritt 3)
     erwähnen. Häufen sich solche Fälle, ist das ein Hinweis, die Liste zu
     überarbeiten.

   - `nodes`: siehe „Kurzlabels und Details“ oben.

   Die Akteursübersicht (falls erstellt) kommt in
   `{Abkuerzung}/akteure.md`, mit `name: "Akteure und Zuständigkeiten"`
   (bei eingegrenztem Teilbereich entsprechend, z.B. `Akteure im
Meldewesen`), `visType: actors`, als letztes Diagramm (höchste `order`)
   und ohne `articles` — die Übersicht beruht auf dem gesamten
   Gesetzestext, nicht auf einzelnen Paragraphen. Kein `patterns`: Die
   Darstellung „Akteure“ deckt sie bereits ab.

   Danach `check-details.mjs` und `check-anchors.mjs` (siehe oben) über
   alle neuen Dateien laufen lassen.

3. Kurze Zusammenfassung an den Nutzer: welches Gesetz, welche Prozesse
   (jeweils mit Diagrammtyp und Kategorien) und ob eine Akteursübersicht erstellt wurde
   (falls nicht, kurz warum), wo gespeichert. Stellen auflisten, an denen
   das Diagramm über den Wortlaut hinausgeht oder vereinfacht (z.B. aus
   allgemeinem Verfahrensrecht oder Rechtsprechung abgeleitete Schritte,
   bewusst weggelassene Ausnahmen), damit sie fachlich geprüft werden
   können. Auf `/werkzeuge/ki-prototypen/visualisieren` im lokalen
   Dev-Server verweisen,
   um die Diagramme zu prüfen.

Nicht committen, es sei denn der Nutzer bittet explizit darum.
