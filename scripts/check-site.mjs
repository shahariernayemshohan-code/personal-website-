import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const report = (message) => console.log(\`✓ \${message}\`);
const fail = (message) => failures.push(message);
const read = (file) => readFileSync(path.join(root, file), "utf8");

for (const file of ["index.html", "styles.css", "script.js", "favicon.svg"]) {
  if (existsSync(path.join(root, file))) report(\`Found \${file}\`);
  else fail(\`Missing required file: \${file}\`);
}

const html = read("index.html");
const css = read("styles.css");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) fail(\`Duplicate HTML IDs: \${[...new Set(duplicateIds)].join(", ")}\`);
else report(\`HTML IDs are unique (\${ids.length} found)\`);

const tags = [...html.matchAll(/<([a-z][\w:-]*)\b([^>]*)>/gi)];
for (const [, tagName, attributes] of tags) {
  const names = [...attributes.matchAll(/(?:^|\s)([a-z_:][\w:.-]*)\s*=/gi)].map((match) => match[1].toLowerCase());
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
  if (duplicates.length) fail(\`Duplicate attribute on <\${tagName}>: \${[...new Set(duplicates)].join(", ")}\`);
  if (tagName.toLowerCase() === "img" && !/\balt\s*=/.test(attributes)) {
    fail(\`Image is missing alt text: \${attributes.slice(0, 100)}\`);
  }
}
report(\`Checked \${tags.length} HTML elements for duplicate attributes and image alt text\`);

const fragments = [...html.matchAll(/href=["']#([^"'#]+)["']/g)].map((match) => match[1]);
for (const fragment of fragments) {
  if (!ids.includes(fragment)) fail(\`Broken in-page link: #\${fragment}\`);
}
report(\`Checked \${fragments.length} in-page links\`);

const localReferences = [...html.matchAll(/(?:src|href)=["']([^"'#]+)["']/gi)]
  .map((match) => match[1])
  .filter((value) => !/^(?:[a-z]+:|\/\/|#)/i.test(value) && !value.startsWith("data:"));
for (const reference of localReferences) {
  const clean = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  const target = path.resolve(root, clean);
  if (!target.startsWith(root + path.sep) && target !== root) {
    fail(\`Local reference escapes project root: \${reference}\`);
  } else if (!existsSync(target)) {
    fail(\`Missing local asset: \${reference}\`);
  }
}
report(\`Checked \${localReferences.length} local asset references\`);

for (const requiredId of ["main", "about", "selected", "archive", "contact", "photo-lightbox", "archive-count"]) {
  if (!ids.includes(requiredId)) fail(\`Missing required page element: #\${requiredId}\`);
}
if (html.includes("IMG_3683.jpg")) report("Existing IMG_3683.jpg archive photo reference is preserved");

const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
let depth = 0;
for (const character of withoutComments) {
  if (character === "{") depth += 1;
  if (character === "}") depth -= 1;
  if (depth < 0) break;
}
if (depth !== 0) fail("CSS braces are unbalanced");
else report("CSS braces are balanced");

if (failures.length) {
  console.error("\nQuality check failed:");
  for (const failure of failures) console.error(\`- \${failure}\`);
  process.exitCode = 1;
} else {
  console.log("\nAll site quality checks passed.");
}
