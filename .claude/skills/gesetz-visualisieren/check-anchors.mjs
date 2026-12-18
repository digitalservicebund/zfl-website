// Prüft, ob alle Verweise (`at` in `nodes`) der Diagrammdateien eines
// RIS-Gesetzes auf Anker-IDs zeigen, die im RIS-HTML des Gesetzes existieren.
// Aufruf aus dem Repo-Root:
//   node .claude/skills/gesetz-visualisieren/check-anchors.mjs <gesetz.html> <datei.md>...
// Verweise auf Gesetze außerhalb von RIS (`source` ist eine URL) und auf
// andere als das erste Gesetz in `laws` werden übersprungen.
import { readFileSync } from "node:fs";
import { loadLaws, nodeRefs, readDiagram } from "./diagram-file.mjs";

const [, , html, ...files] = process.argv;
if (!html || files.length === 0) {
  console.error("Aufruf: check-anchors.mjs <gesetz.html> <datei.md>...");
  process.exit(1);
}

const ids = new Set(
  [...readFileSync(html, "utf8").matchAll(/id="([^"]+)"/g)].map((m) => m[1]),
);
const laws = loadLaws();

let missing = 0;
let checked = 0;
for (const file of files) {
  const { data } = readDiagram(file);
  const lawId = data.laws?.[0];
  if (laws.get(lawId)?.source.startsWith("http")) {
    console.log(`${file}: ${lawId} liegt nicht in RIS, übersprungen`);
    continue;
  }
  for (const { node, law, label, at = "" } of nodeRefs(data.nodes)) {
    if ((law ?? lawId) !== lawId || at === "") continue;
    checked++;
    // Pfade (art-zN, /art-zN) ergeben unter der Werk-ELI 404
    if (!at.startsWith("#")) {
      console.log(`${file}: ${node} „${label}“: Pfad statt Anker: ${at} → #…`);
      missing++;
    } else if (!ids.has(at.slice(1))) {
      console.log(`${file}: ${node} „${label}“: Anker fehlt im HTML: ${at}`);
      missing++;
    }
  }
}

if (missing) process.exit(1);
console.log(`OK: alle ${checked} Anker in ${files.length} Datei(en) gefunden`);
