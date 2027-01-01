// Read-only repository checks: JS syntax, local references and tests.
// Run with: node scripts/check.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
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

// 3. Exercise the site's registration, menus, note renderers and search in memory.
// Record only links emitted into the page, not every hash mentioned in source.
function checkReachability() {
  class Element {
    dataset = {};
    children = [];
    href = "";
    set innerHTML(markup) {
      this.children = [];
      this.insertAdjacentHTML("beforeend", markup);
    }
    set textContent(_) { this.children = []; }
    insertAdjacentHTML(_, markup) {
      for (const [, id] of markup.matchAll(/<a\b[^>]*?\shref=["']#([^"']+)["']/gi)) {
        this.children.push({ href: "#" + id, children: [] });
      }
    }
    append(...nodes) { this.children.push(...nodes); }
    before(node) { this.append(node); }
    after(node) { this.append(node); }
    // Nested insertions (e.g. after .dc-nav) belong to this same page.
    querySelector() {
      const child = new Element();
      this.append(child);
      return child;
    }
    querySelectorAll(selector) {
      return selector === ".power-pair figure" ? [new Element(), new Element()] : [];
    }
    setAttribute() {}
  }
  function links(node) {
    return [node.href, ...node.children.flatMap(links)].filter(h => h.startsWith("#"));
  }
  const grid = new Element(), article = new Element(), results = new Element();
  const elements = new Map([[".grid", grid], ["article", article], ["#results", results]]);
  const template = html.match(/<template id="fsbb-template">([\s\S]*?)<\/template>/)[1];
  function cloneNode() {
    const node = new Element();
    node.innerHTML = template;
    return node;
  }
  elements.set("#fsbb-template", { content: { firstElementChild: { cloneNode } } });
  const context = createContext({ document: {
    createElement: () => new Element(),
    querySelector: selector => elements.get(selector) ?? new Element(),
  } });
  for (const [, file] of html.matchAll(/<script src="\.\/([^"?]+\.js)\?[^"]*"/g)) {
    if (["serial.js", "wave.js", "cover.js"].includes(file)) continue;
    let source = readFileSync(join(root, file), "utf8");
    // The protocol renderer binds its player privately after emitting the tabs.
    if (file === "protocols.js") source = source.replace("bind(article,m);", "");
    runInContext(source, context, { filename: file });
  }
  const script = html.split("<script>").find(s => s.includes("const lessonText ="));
  const end = script.indexOf("search.oninput");
  if (end < 0) throw new Error("Cannot locate the end of searchNotes");
  const app = runInContext(script.slice(0, end) + `
    // Skip interactive widgets, keeping the page and navigation renderers.
    const noop = () => {};
    mountSourceBridge = mountStudio = exercise = noop;
    for (const lab of [circuits, componentLab, acChapter, svChapter, workbench,
                       wirelessLab, lccDesign, lccDesign.dual, protocolLab]) {
      lab.mount = lab.bind = noop;
    }
    ({ directory, topics, chapters, readTopic, readNote, search, searchNotes });
  `, context, { filename: "index.html" });

  if (!app.chapters.length) throw new Error("No notes registered");
  app.directory();
  const graph = new Map([["#notes", links(grid)]]);
  for (const item of [...app.topics, ...app.chapters]) {
    const hash = "#" + item.id;
    if (graph.has(hash)) throw new Error("Duplicate route " + hash);
    article.textContent = "";
    if (item.notes) app.readTopic(item);
    else app.readNote(item);
    graph.set(hash, links(article));
  }
  // Traverse from the actual directory. Self-links and disconnected cycles
  // cannot establish reachability. Search never seeds the traversal.
  const reachable = new Set(["#notes"]);
  for (const hash of reachable) {
    for (const target of graph.get(hash) ?? []) reachable.add(target);
  }
  // Only explicitly approved search-only or direct-only notes may be listed.
  // Add a reason in a comment alongside each exception.
  const exceptions = new Set();
  const counts = { linked: 0, searchOnly: 0, directOnly: 0 };
  for (const note of app.chapters) {
    const hash = "#" + note.id;
    app.search.value = note.title;
    app.searchNotes();
    const found = links(results).includes(hash);
    if (reachable.has(hash)) {
      counts.linked++;
      if (!found) {
        console.error("Title search missed:", hash, note.title);
        failed = true;
      }
      continue;
    }
    const kind = found ? "searchOnly" : "directOnly";
    counts[kind]++;
    console.warn(kind, hash, note.title);
    if (!exceptions.delete(hash)) failed = true;
  }
  if (exceptions.size) throw new Error("Stale reachability exceptions: " + [...exceptions].join(", "));
  console.log("Note reachability:", counts);
}
checkReachability();

if (failed) {
  process.exit(1);
}
// 4. Run the streaming decoder and interactive note regression suites.
execFileSync(process.execPath, ["--test", "scripts/serial.test.mjs", "scripts/notes.test.mjs"], {
  cwd: root,
  stdio: "inherit",
});
console.log("All checks passed.");
