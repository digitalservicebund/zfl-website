// Prüft die Kurzlabel-Konvention (flowchart, swimlane, Akteursübersicht):
// Details und Verweise stehen im Frontmatter-Feld `nodes`, die Knoten im
// Diagramm tragen nur Kurzlabels. Siehe SKILL.md, Schritt 4.
// Aufruf aus dem Repo-Root:
//   node .claude/skills/gesetz-visualisieren/check-details.mjs <datei.mmd>...
// Fehler (Exit-Code 1): ungültiges JSON, `nodes`-Schlüssel ohne Knoten,
// unvollständige oder doppelte Verweise, Links oder HTML in Details, Links im
// Diagramm. Warnungen: Knoten ohne Details, zu lange Labels.
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Aufruf: check-details.mjs <datei.mmd>...");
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

for (const file of files) {
  const src = readFileSync(file, "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  const frontmatter = match?.[1] ?? "";
  const body = match ? src.slice(match[0].length) : src;

  // Wie _mmdFrontmatter.ts: `nodes` ist der letzte Schlüssel, als JSON
  let nodes = {};
  const nodesMatch = /^nodes:\s*(\{[\s\S]*\})\s*$/m.exec(frontmatter);
  if (!nodesMatch) {
    error(file, "kein `nodes`-Feld (muss der letzte Schlüssel sein)");
  } else {
    try {
      nodes = JSON.parse(nodesMatch[1]);
    } catch (e) {
      error(file, `\`nodes\` ist kein gültiges JSON: ${e.message}`);
    }
  }

  const defined = new Map(
    [...body.matchAll(NODE_PATTERN)].map(([, id, open, label]) => [
      id,
      { label, decision: open === "{" },
    ]),
  );

  for (const [id, entry] of Object.entries(nodes)) {
    if (!defined.has(id)) {
      error(file, `\`nodes\` enthält "${id}", aber das Diagramm nicht`);
    }
    // Fließtext oder Liste von Punkten mit eigenen Verweisen
    const { details } = entry;
    const items = Array.isArray(details) ? details : [];
    if (details !== undefined && typeof details !== "string") {
      if (!Array.isArray(details)) {
        error(file, `${id}: "details" muss ein String oder eine Liste sein`);
      }
      for (const item of items) {
        if (typeof item?.text !== "string" || !item.text) {
          error(file, `${id}: Listenpunkt ohne "text"`);
        }
      }
    }
    const texts = typeof details === "string" ? [details] : items;
    for (const text of texts.map((t) => t?.text ?? t)) {
      if (/[<>]/.test(text ?? "")) {
        error(file, `${id}: "details" ist Klartext, ohne HTML und Links`);
      }
    }
    // Verweislabels müssen je Liste eindeutig sein (Schlüssel im Wizard)
    for (const refs of [entry.refs, ...items.map((item) => item?.refs)]) {
      const labels = new Set();
      for (const ref of refs ?? []) {
        if (!ref.label || !ref.href) {
          error(file, `${id}: Verweis ohne label/href: ${JSON.stringify(ref)}`);
          continue;
        }
        if (labels.has(ref.label)) {
          error(file, `${id}: Verweislabel "${ref.label}" doppelt`);
        }
        labels.add(ref.label);
      }
    }
    if (!details?.length && !entry.refs?.length) {
      error(file, `${id}: Eintrag ohne "details" und ohne "refs"`);
    }
  }

  if (/<a\b/i.test(body)) {
    error(file, "Links im Diagramm, Verweise gehören in `nodes`");
  }

  for (const [id, { label, decision }] of defined) {
    const text = visibleLines(label);
    if (!Object.hasOwn(nodes, id)) {
      warn(file, `${id}: keine Details ("${text.join(" ")}")`);
    }
    const max = decision ? MAX_DECISION : MAX_LABEL;
    for (const line of text) {
      if (line.length > max) {
        warn(file, `${id}: Labelzeile mit ${line.length} Zeichen: "${line}"`);
      }
    }
    if (/§|Art\.\s*\d/.test(label)) {
      warn(file, `${id}: Verweis im Label, gehört in "refs"`);
    }
  }

  for (const [, edgeLabel] of body.matchAll(EDGE_LABEL_PATTERN)) {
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
