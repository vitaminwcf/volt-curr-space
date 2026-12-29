// Read-only repository checks: JS syntax, local references and tests.
// Run with: node scripts/check.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failed = false;

// 1. Syntax-check every JavaScript file in the root and scripts/.
const jsFiles = [
  ...readdirSync(root).filter((name) => name.endsWith(".js")),
  ...readdirSync(join(root, "scripts"))
    .filter((name) => name.endsWith(".mjs") || name.endsWith(".js"))
    .map((name) => join("scripts", name)),
];
for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ["--check", join(root, file)], {
      stdio: "pipe",
    });
  } catch (error) {
    failed = true;
    console.error(`Syntax check failed: ${file}`);
    console.error(String(error.stderr || error.message));
  }
}
console.log(`Syntax-checked ${jsFiles.length} JavaScript files.`);

// 2. Every local src/href in index.html must point at an existing file,
//    and local JS/CSS references must carry a cache version (?v=...).
const html = readFileSync(join(root, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)].map(
  (match) => match[1],
);
let checked = 0;
for (const ref of refs) {
  const [path, query] = ref.split("?");
  const file = path.replace(/^\.\//, "");
  if (!existsSync(join(root, file))) {
    failed = true;
    console.error(`Missing referenced file: ${ref}`);
    continue;
  }
  if (/\.(js|css)$/.test(file) && !(query && query.startsWith("v="))) {
    failed = true;
    console.error(`Missing cache version (?v=...): ${ref}`);
  }
  checked += 1;
}
console.log(`Checked ${checked} local references in index.html.`);

if (failed) {
  process.exit(1);
}
// 3. Run the streaming decoder and interactive note regression suites.
execFileSync(process.execPath, ["--test", "scripts/serial.test.mjs", "scripts/notes.test.mjs"], {
  cwd: root,
  stdio: "inherit",
});
console.log("All checks passed.");
