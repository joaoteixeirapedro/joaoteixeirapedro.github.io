/* Loaded only by the optional local audit server, never by index.html. */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const output = document.createElement('output');
  output.id = 'audit-result';
  output.hidden = true;
  document.body.append(output);
  let running = false;
  let run = 0;

  async function audit() {
    if (running) return;
    running = true;
    output.dataset.ready = 'false';
    try {
      const result = await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] }
      });
      const report = {
        phase: params.get('phase') || 'after', language: document.documentElement.lang,
        width: innerWidth, height: innerHeight, userAgent: navigator.userAgent,
        axe: result.testEngine.version, timestamp: result.timestamp,
        filter: document.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'all',
        menuOpen: document.querySelector('[data-menu-toggle]')?.getAttribute('aria-expanded') === 'true',
        passes: result.passes.length,
        violations: result.violations.map(({id,impact,description,help,helpUrl,nodes}) => ({id,impact,description,help,helpUrl,nodes})),
        incomplete: result.incomplete.map(({id,nodes}) => ({id,nodes}))
      };
      output.textContent = JSON.stringify(report);
      output.dataset.run = String(++run);
      output.dataset.ready = 'true';
      await fetch('/__audit_result', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(report) });
    } catch (error) {
      output.textContent = JSON.stringify({error:String(error)});
      output.dataset.ready = 'true';
    } finally {
      running = false;
    }
  }

  // F8 reruns the audit after keyboard/manual changes to menu, filters or focus.
  document.addEventListener('keydown', event => {
    if (event.key === 'F8') { event.preventDefault(); audit(); }
  });
  audit();
});
