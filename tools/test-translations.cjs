const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, '../js/translations.js'), 'utf8');
const document = {
  documentElement: { lang: 'pt-BR' },
  querySelectorAll: () => [],
  querySelector: () => null,
  dispatchEvent: () => {}
};
const window = {};
Object.defineProperty(window, 'localStorage', {
  get() { throw new Error('Storage unavailable'); }
});
const context = vm.createContext({
  window, document, console,
  CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } }
});
vm.runInContext(code, context);
const api = window.PortfolioI18n;
api.init();
assert.equal(document.documentElement.lang, 'pt-BR');
assert.equal(api.setLanguage('fr'), false);
assert.equal(api.getLanguage(), 'pt-BR');
assert.equal(api.setLanguage('en'), true);
assert.equal(document.documentElement.lang, 'en');
assert.equal(api.t('hero.role'), 'Software Engineering Student');
assert.equal(api.t('missing.key'), '');
assert.equal(api.t('projects.countOther', { count: 2 }), '2 projects displayed.');
assert.equal(api.validateTranslations().issues.length, 0);
assert.equal(api.validateTranslations().keys, 148);
api.init();
assert.equal(api.getLanguage(), 'en');
for (const saved of [null, 'fr', 'pt-BR', 'en']) {
  const page = {
    documentElement: { lang: 'pt-BR' }, querySelectorAll: () => [],
    querySelector: () => null, dispatchEvent: () => {}
  };
  const browserWindow = { localStorage: { getItem: () => saved, setItem() {} } };
  const session = vm.createContext({ window: browserWindow, document: page, console,
    CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options.detail; } }
  });
  vm.runInContext(code, session);
  browserWindow.PortfolioI18n.init();
  assert.equal(page.documentElement.lang, saved === 'en' ? 'en' : 'pt-BR');
}
console.log('PASS: first visit, valid/invalid preferences, blocked storage, interpolation, missing-key fallback, coverage and idempotent initialization.');
