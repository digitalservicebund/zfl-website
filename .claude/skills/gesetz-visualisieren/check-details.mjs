// Prüft Diagrammdateien (src/content/ki-visualisierungen/{Abkuerzung}/*.md)
// mit denselben Prüfungen wie der Build, plus Stilwarnungen zur
// Kurzlabel-Konvention. Siehe SKILL.md, Schritt 4.
// Aufruf aus dem Repo-Root:
//   node .claude/skills/gesetz-visualisieren/check-details.mjs <datei.md>...
// Fehler (Exit-Code 1, würden auch den Build abbrechen): Frontmatter
// passt nicht zum Schema, unbekanntes Gesetz, `nodes`-Schlüssel ohne
// Knoten, doppelte Verweislabels, Links im Diagramm, Mermaid nicht als
// einziger ```mermaid-Block. Zusätzlich Fehler: HTML in Details.
// Warnungen: Knoten ohne Details, zu lange Labels, Verweise im Label.
import {
  buildDiagram,
  diagramFrontmatter,
  extractMermaid,
  loadLaws,
  readDiagram,
} from "./diagram-file.mjs";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Aufruf: check-details.mjs <datei.md>...");
  process.exit(1);
}

// Sichtbare Zeichen pro Zeile, ab denen gewarnt wird
const MAX_LABEL = 40;
const MAX_DECISION = 30;
const MAX_EDGE = 30;

// Knotendefinition: id(["…"]), id["…"], id{"…"}
const NODE_PATTERN = /^[ \t]+([\w-]+)(\(\[|\[|\{)"(.*)"(?:\]\)|\]|\})[ \t]*$/gm;
const EDGE_LABEL_PATTERN = /\|"?([^|]*?)"?\|/g;

const visibleLines = (label) =>
  label
    .split(/<br\s*\/?>/i)
    .map((line) => line.replaceAll(/<[^>]+>/g, "").trim());

let errors = 0;
let warnings = 0;
const error = (file, message) => {
  console.log(`FEHLER  ${file}: ${message}`);
  errors++;
};
const warn = (file, message) => {
  console.log(`Warnung ${file}: ${message}`);
  warnings++;
};

const laws = loadLaws();

for (const file of files) {
  let id, raw, body;
  try {
    ({ id, data: raw, body } = readDiagram(file));
  } catch (e) {
    error(file, e.message);
    continue;
  }

  const parsed = diagramFrontmatter.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      error(file, `${issue.path.join(".") || "Frontmatter"}: ${issue.message}`);
    }
    continue;
  }
  const data = parsed.data;

  // Prüfungen des Builds (Gesetze, Verweise, Knoten, Links im Diagramm)
  try {
    buildDiagram(id, data, body, laws);
  } catch (e) {
    error(file, e.message.replace(`${id}: `, ""));
  }

  for (const [nodeId, { details }] of Object.entries(data.nodes)) {
    const texts =
      typeof details === "string"
        ? [details]
        : (details ?? []).map((item) => item.text);
    if (texts.some((text) => /[<>]/.test(text))) {
      error(file, `${nodeId}: "details" ist Klartext, ohne HTML und Links`);
    }
  }

  let mermaid;
  try {
    mermaid = extractMermaid(body, id);
  } catch {
    continue; // schon oben als Fehler gemeldet
  }

  const defined = new Map(
    [...mermaid.matchAll(NODE_PATTERN)].map(([, nodeId, open, label]) => [
      nodeId,
      { label, decision: open === "{" },
    ]),
  );
  for (const [nodeId, { label, decision }] of defined) {
    const text = visibleLines(label);
    if (!Object.hasOwn(data.nodes, nodeId)) {
      warn(file, `${nodeId}: keine Details ("${text.join(" ")}")`);
    }
    const max = decision ? MAX_DECISION : MAX_LABEL;
    for (const line of text) {
      if (line.length > max) {
        warn(
          file,
          `${nodeId}: Labelzeile mit ${line.length} Zeichen: "${line}"`,
        );
      }
    }
    if (/§|Art\.\s*\d/.test(label)) {
      warn(file, `${nodeId}: Verweis im Label, gehört in "refs"`);
    }
  }

  for (const [, edgeLabel] of mermaid.matchAll(EDGE_LABEL_PATTERN)) {
    const text = visibleLines(edgeLabel).join(" ");
    if (text.length > MAX_EDGE) {
      warn(file, `Verbindungslabel mit ${text.length} Zeichen: "${text}"`);
    }
  }
}

console.log(
  errors
    ? `${errors} Fehler, ${warnings} Warnung(en)`
    : `OK: ${files.length} Datei(en), ${warnings} Warnung(en)`,
);
if (errors) process.exit(1);
