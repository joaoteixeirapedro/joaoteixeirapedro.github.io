/* Regression for the zero-height resize found during the quality audit. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const listeners = { document: {}, window: {} };
const observers = [];
const errors = [];
const sections = {
  about: { id:'about', getBoundingClientRect:() => ({top:500}) },
  contact: { id:'contact', getBoundingClientRect:() => ({top:3000}) }
};
const links = Object.keys(sections).map(id => ({
  hash:'#' + id, classList:{toggle() {}},
  setAttribute() {}, removeAttribute() {}, addEventListener() {}
}));
const header = { getBoundingClientRect:() => ({height:81}) };
const document = {
  readyState:'loading',
  getElementById:id => sections[id] || null,
  querySelector:selector => selector === '.site-header' ? header : null,
  querySelectorAll:selector => selector.startsWith('.navigation-link') ? links : [],
  addEventListener(type, callback) { listeners.document[type] = callback; }
};
const window = {
  innerHeight:0,
  IntersectionObserver:class {},
  requestAnimationFrame:() => 1,
  addEventListener(type, callback) { listeners.window[type] = callback; }
};
class IntersectionObserver {
  constructor(callback, options) { this.options=options; observers.push(this); }
  observe() {}
  disconnect() {}
}
const context = vm.createContext({
  window, document, IntersectionObserver,
  getComputedStyle:() => ({position:'sticky'}),
  console:{error:(...args) => errors.push(args)}
});
const code=fs.readFileSync(path.join(__dirname,'../js/main.js'),'utf8');
vm.runInContext(code,context);
listeners.document.DOMContentLoaded();
assert.equal(observers.length,0,'Do not create a section observer at height zero');
for (const height of [1,-1,NaN,Infinity]) {
  window.innerHeight=height;
  listeners.window.resize();
  assert.equal(observers.length,0,'Do not construct observers for an invalid viewport');
}
for (const height of [2,390,900]) {
  window.innerHeight=height;
  listeners.window.resize();
  const margin=observers.at(-1).options.rootMargin;
  assert(/^-?\d+(?:\.\d+)?px 0px -?\d+(?:\.\d+)?px 0px$/.test(margin),margin);
  assert(!margin.includes('--'),'Invalid double negative in rootMargin');
}
assert.equal(errors.length,0,'No initialization errors');
console.log('PASS: invalid/zero-height viewports skipped; valid margins restored at 2, 390 and 900 pixels.');
