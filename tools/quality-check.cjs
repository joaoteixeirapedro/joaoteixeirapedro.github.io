/* Optional development checks; the portfolio does not load this file. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { Script } = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const html = read('index.html');

function readDictionary() {
  const source = read('js/translations.js').split('const translations = ')[1];
  // This literal contains JSON-compatible data, not executable expressions.
  const end = source.indexOf('\n  };');
  return JSON.parse(source.slice(0, end + 4));
}

function checkTranslations() {
  const dictionaries = readDictionary();
  const pt = Object.keys(dictionaries['pt-BR']).sort();
  assert.deepEqual(pt, Object.keys(dictionaries.en).sort(), 'Language keys differ');
  pt.forEach(key => {
    const original = dictionaries['pt-BR'][key];
    const translated = dictionaries.en[key];
    assert(original.trim() && translated.trim(), `Empty translation: ${key}`);
    assert.deepEqual(original.match(/\{\w+\}/g) || [], translated.match(/\{\w+\}/g) || [], key);
  });
  const targets = [...html.matchAll(/\bdata-i18n(?:-[\w-]+)?="([^"]+)"/g)].map(match => match[1]);
  targets.forEach(key => assert(pt.includes(key), `Missing HTML translation: ${key}`));
  assert.equal(targets.length, new Set(targets).size, 'Repeated static translation key');
  return { keysPerLanguage: pt.length, staticTargets: targets.length };
}

function checkStructure() {
  assert(/^<!DOCTYPE html>/i.test(html));
  assert(/<html lang="pt-BR">/.test(html));
  assert(/<meta charset="UTF-8">/.test(html));
  assert(/name="viewport"/.test(html));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Repeated ID');
  for (const match of html.matchAll(/\bhref="#([^"]+)"/g)) assert(ids.includes(match[1]), match[1]);
  for (const match of html.matchAll(/\baria-(?:controls|labelledby|describedby)="([^"]+)"/g)) {
    match[1].split(/\s+/).forEach(id => assert(ids.includes(id), `Invalid ARIA reference: ${id}`));
  }
  assert(!/<style\b|\sstyle=|\son\w+=/.test(html), 'Inline style or event handler');
  assert(!/<script(?![^>]*\bsrc=)/.test(html), 'Inline script');
  const buttons = [...html.matchAll(/<button\b[^>]*>/g)].map(match => match[0]);
  buttons.forEach(tag => {
    assert(/type="button"/.test(tag));
    assert(/\bdisabled(?:\s|>)/.test(tag), 'JS-only control enabled in fallback HTML');
  });
  assert.equal((html.match(/<article\b[^>]*data-category=/g) || []).length, 6);
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    assert(/rel="[^\"]*noopener/.test(match[0]) && /rel="[^\"]*noreferrer/.test(match[0]));
  }
  return { ids: ids.length, projectCards: 6 };
}

function checkResources() {
  const resources = new Set(['index.html', 'assets/resume-pt.pdf']);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (/^(https?:|mailto:|#)/.test(value)) continue;
    assert(!value.startsWith('/'), 'Absolute local URL');
    resources.add(value);
  }
  for (const file of ['css/style.css', 'css/responsive.css']) {
    for (const match of read(file).matchAll(/url\("([^"]+)"\)/g)) {
      resources.add(path.posix.normalize(path.posix.join('css', match[1])));
    }
  }
  resources.forEach(name => {
    const full = path.resolve(root, name);
    assert(full.startsWith(root + path.sep) && fs.statSync(full).isFile(), `Invalid resource: ${name}`);
  });
  assert(!html.includes('resume-en.pdf'), 'Unverified English résumé referenced');
  for (const name of ['js/main.js', 'js/translations.js']) {
    // Compile for syntax validation without executing the browser script.
    new Script(read(name), { filename: name });
    assert(!/\beval\s*\(|\.innerHTML\s*=/.test(read(name)), 'Unsafe JavaScript');
  }
  return { referencedFiles: resources.size, bytes: [...resources].reduce((sum, name) => sum + fs.statSync(path.join(root, name)).size, 0) };
}

async function main() {
  const report = { translations: checkTranslations(), structure: checkStructure(), resources: checkResources() };
  const validatorPath = path.join(root, 'tmp/audit/tools/node_modules/html-validate');
  if (fs.existsSync(validatorPath)) {
    const { HtmlValidate } = require(validatorPath);
    const result = await new HtmlValidate({ extends: ['html-validate:standard'] }).validateFile(path.join(root, 'index.html'));
    assert(result.valid, JSON.stringify(result.results));
    report.html = { validator: 'html-validate:standard', errors: result.errorCount, warnings: result.warningCount };
  } else if (process.argv.includes('--require-html')) {
    throw new Error('Install optional html-validate under tmp/audit/tools first.');
  } else {
    report.html = 'Full validator not installed; structural checks only.';
  }
  console.log(JSON.stringify(report, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
