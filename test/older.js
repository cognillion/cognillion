// What an older iPhone can read. An iPhone 7 stays at iOS 15 for good. What Safari got later can be used where the page does without it, but not
// what it has to read first: one such pattern, and none of the scripts run. Nested rules are left out one by one, and take the layout with them.

import assert from 'node:assert/strict';

export function readableScript(name, code) {
  assert.doesNotMatch(code.replace(/^ *(?:\/\*)?\*.*$|(?:^|\s)\/\/ .*$/gm, ''), /\(\?<[=!]/, `${name} has a pattern that looks back: Safari reads those only since 16.4`);
}

export function readableStyle(name, text) {
  const css = text.replace(/\/\*[^]*?\*\//g, '').replace(/url\("[^"]*"\)/g, '');
  const open = [];
  for (const [, before, brace] of css.matchAll(/([^{}]*)([{}])/g)) {
    if (brace === '}') { open.pop(); continue; }
    const rule = before.slice(before.lastIndexOf(';') + 1).trim();
    assert.ok(!open.length || open.at(-1).startsWith('@'), `${name}: "${rule}" stands inside of "${open.at(-1)}". Safari reads nested rules only since 16.5`);
    open.push(rule);
  }
  assert.equal(open.length, 0, name);
}
