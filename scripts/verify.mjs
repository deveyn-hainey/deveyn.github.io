import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = fileURLToPath(new URL('../docs/', import.meta.url));
const layers = ['tokens', 'layout', 'components', 'views', 'study', 'skills', 'responsive'];
const problems = new Set();
const warnings = [];
const studies = new Map();
const media = new Set();

function listFiles(dir) {
  return readdirSync(path.join(docs, dir), { withFileTypes: true }).flatMap(entry => {
    const file = path.posix.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(file) : [file];
  }).sort();
}

const files = new Set(listFiles(''));
const mediaFiles = [...files].filter(file => file.startsWith('assets/'));
const scripts = [...files].filter(file => /\.m?js$/i.test(file));

for (const file of scripts) {
  const check = spawnSync(process.execPath, ['--check', path.join(docs, file)], { encoding: 'utf8' });
  if (check.status !== 0) problems.add(check.stderr.trim() || `Couldn't check docs/${file}`);
}

// Quoted strings may contain comment markers or literal braces.
const cssTokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?(?:\*\/|$)|[{}]/g;
function checkCSS(file, source) {
  let depth = 0;
  for (const [token] of source.matchAll(cssTokens)) {
    if (token === '{') depth++;
    if (token === '}') depth--;
    if (depth < 0) break;
    if (token.startsWith('/*') && !token.endsWith('*/')) problems.add(`${file}: unterminated comment`);
  }
  if (depth !== 0) problems.add(`${file}: unbalanced CSS braces`);
  if (file !== 'styles.css') return;

  const manifest = source.replace(/\/\*[\s\S]*?\*\//g, '').trim();
  const imports = [...manifest.matchAll(/@import\s+(?:url\(\s*)?['"]?([^\s'")]+)['"]?\s*\)?\s*;/gi)];
  const expected = layers.map(layer => `styles/${layer}.css`);
  const actual = imports.map(match => path.posix.normalize(match[1].split(/[?#]/, 1)[0]));
  if (actual.join('\n') !== expected.join('\n') || manifest.replaceAll(/@import[^;]+;/gi, '').trim()) {
    problems.add('styles.css: expected only the seven stylesheet imports in cascade order');
  }
  for (const target of actual) {
    if (!files.has(target)) problems.add(`styles.css: missing import ${target}`);
  }
}

function checkAsset(file, value) {
  let name;
  try {
    name = decodeURIComponent(value.split(/[?#]/, 1)[0]);
  } catch {
    problems.add(`${file}: invalid asset URL ${value}`);
    return;
  }
  // JavaScript image URLs in generated markup resolve against index.html.
  const relativeTo = /\.m?js$/.test(file) ? '' : path.posix.dirname(file);
  const dest = name.startsWith('/') ? name.slice(1) : path.posix.join(relativeTo, name);
  if (!files.has(dest)) problems.add(`${file}: missing asset ${dest}`);
  else media.add(dest);
}

function linkStudy(id, source) {
  if (!studies.has(id)) studies.set(id, new Set());
  studies.get(id).add(source);
}

// Keep private names and internal identifiers out of the public repository.
// Each fingerprint is SHA-256 (first 24 hex digits) of lower-case
// text with whitespace collapsed. Groups count alphanumeric words per entry.
const restricted = new Map([
  [1, new Set([
    '0ee3f9033a8440aa8b5af040', '211c963a9272a1405a2ae774', '39fdbdb8ddf75a006ffec2a3',
    '449e7c4ff29002ee7d7481d9', '5c97b89159ff8b70392cde58', '6e75f2b67fc2de6283a35785',
    '82d67710b3e2d59ab8cdb224', '99e54ef4ffbd384fc6716c41', 'b4b568ab61e07150322fff32',
    'da320561ec9935bfca8dcc06'
  ])],
  [2, new Set([
    '10b25daea7c7761d5f0aa178', '2c1d5334327f47b0b4d758d1', '2ce9d117bd561c6ba48dda9b',
    '516a2842da13b7eb760faad7', '8890fb1162919f48f2bbe927', 'a5205bbe6e526b1dedb68345',
    'd64aac34015903cc6dfcc4af', 'e407244bd1a3a159ad6ad9cd', 'e734bfa503a0c722621525a6'
  ])],
  [3, new Set([
    '3d97b872244da77b0e9d1f9c', '933a82eb8070f16b0082e101', 'cc39cbb3bf9490b5de1c0b17',
    'cda35f5f173e5bf3f540ebc7'
  ])],
  [4, new Set([
    '283846183b93bf2565c08552'
  ])]
]);
const fingerprintCache = new Map();
function checkPrivacy(file, source) {
  const privateReference = /\b(?:learn|sh)-\d+|\b[\w.-]+\.atlassian\.net\b|@quizlet\.com\b|github\.com\/quizlet\//i;
  if (/\bLEARN-/.test(source) || privateReference.test(source)) {
    problems.add(`${file}: private issue, account, or repository reference`);
  }
  if (/\bLive Demo\b/.test(source) || />\s*live demo\b[^<]*<|\b(?:label|title|text)['"]?\s*:\s*['"]live demo\b/i.test(source)) {
    problems.add(`${file}: unpublished demo link`);
  }

  const normalized = source.toLowerCase().replace(/\s+/g, ' ');
  const words = [...normalized.matchAll(/[a-z0-9]+/g)];
  for (const [length, fingerprints] of restricted) {
    for (let i = 0; i <= words.length - length; i++) {
      const last = words[i + length - 1];
      const phrase = normalized.slice(words[i].index, last.index + last[0].length);
      if (!fingerprintCache.has(phrase)) {
        const digest = createHash('sha256').update(phrase).digest('hex').slice(0, 24);
        fingerprintCache.set(phrase, fingerprints.has(digest));
      }
      if (fingerprintCache.get(phrase)) {
        problems.add(`${file}: restricted name, domain, or phrase`);
        return;
      }
    }
  }
}

const emDash = /—|&(?:mdash|#0*8212|#x0*2014);|\\u(?:2014|\{0*2014\})/i;
const jsTokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g;
function checkCopy(file, source) {
  let copy = source;
  if (/\.m?js$/i.test(file)) {
    copy = source.replace(jsTokens, token => token.startsWith('/') ? '' : token);
  } else if (file.endsWith('.css')) {
    copy = [...source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\bcontent\s*:\s*([^;}]+)/gi)]
      .map(match => match[1]).join('\n');
  } else {
    copy = source.replace(/<!--[\s\S]*?-->/g, '');
  }
  if (emDash.test(copy)) problems.add(`${file}: em dash in published copy`);
}

if (!files.has('styles.css')) problems.add('Missing docs/styles.css');
for (const file of files) {
  checkPrivacy(file, file);
  const bytes = readFileSync(path.join(docs, file));
  // Scan every UTF-8 text file, including notes accidentally added under docs/.
  if (bytes.includes(0)) continue;
  const source = bytes.toString('utf8');
  checkPrivacy(file, source);
  checkCopy(file, source);
  if (file.endsWith('.css')) checkCSS(file, source);

  // A quoted URL can contain spaces. The second branch covers unquoted HTML,
  // srcset entries, CSS url() and Markdown references.
  const urls = /["'`(]((?:\/|(?:\.\.?\/)*)assets\/[\w.%@~+/ -]+\.[\w-]+)(?=["'`)])|(?<![\w./:-])((?:\/|(?:\.\.?\/)*)assets\/[\w.%@~+/-]+)/g;
  for (const [, quoted, bare] of source.matchAll(urls)) checkAsset(file, quoted ?? bare);
  for (const [, id] of source.matchAll(/\b(?:studyId["']?\s*:\s*|data-open-study\s*=\s*)["']([\w-]+)["']/g)) {
    linkStudy(id, file);
  }
}

for (const file of mediaFiles) {
  if (!media.has(file)) warnings.push(`Unreferenced asset: ${file}`);
}

let caseCount = 0;
try {
  const { ALL_PROJECTS, ALL_CASE_STUDIES } = await import('../docs/js/data/projects.js');
  const { SKILLS_DATA } = await import('../docs/js/data/skills.js');
  const defined = new Set();
  for (const { id } of ALL_CASE_STUDIES) {
    if (!id || defined.has(id)) problems.add(`Missing or duplicate case study ID: ${id}`);
    defined.add(id);
  }
  caseCount = defined.size;
  for (const project of ALL_PROJECTS) {
    if (project.studyId != null) linkStudy(project.studyId, project.title);
  }
  for (const skill of SKILLS_DATA) {
    for (const study of skill.studies || []) linkStudy(study.id, skill.name);
  }
  for (const [id, sources] of studies) {
    if (!defined.has(id)) problems.add(`Unknown case study "${id}" linked from ${[...sources].join(', ')}`);
  }
} catch (error) {
  problems.add(`Couldn't verify case study data: ${error.message}`);
}

for (const message of warnings) console.warn(`Warning: ${message}`);
for (const message of problems) console.error(`Error: ${message}`);
if (problems.size) {
  process.exitCode = 1;
} else {
  console.log(`Verified ${scripts.length} scripts, ${layers.length} CSS imports, ${media.size} assets and ${caseCount} case studies. Privacy and copy checks passed.`);
}
