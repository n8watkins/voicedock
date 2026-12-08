// tools/check-names.mjs: the old product name fails the build unless a line
// marks itself as a back-compat exception.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findOldNames } from '../tools/check-names.mjs';

const OLD = ['Piper', 'TTS'].join(' ');

test('every spelling of the old name is caught', () => {
  for (const text of [OLD, 'piper-tts', 'PIPER_TTS_WINDOWS_USER', 'PiperTtsLocalServer', 'com.n8.pipertts.tray']) { // legacy-name
    assert.equal(findOldNames('x.js', `a\n${text}\n`).length, 1, text);
  }
  assert.deepEqual(findOldNames('x.js', 'Piper reads fast. Kokoro TTS server.'), [], 'the engine names alone are fine');
});

test('a marked back-compat line passes, and the hit names the file and line', () => {
  assert.deepEqual(findOldNames('x.ps1', `"${OLD} Tray.lnk" # legacy-name`), []);
  assert.deepEqual(findOldNames('a/b.md', `ok\n${OLD} here`), [{ path: 'a/b.md', line: 2, text: `${OLD} here` }]);
});

test('the tray host\'s old name is caught everywhere except the marked manifest cleanup', () => {
  const old = ['N8', 'Tray'].join(''); // built in two parts so this file stays clean
  for (const text of [old, `N8 ${'Tray'}`, old.toLowerCase(), `${old.toUpperCase()}_RUN_DIR`, `n8-${'tray'}`]) {
    assert.equal(findOldNames('x.js', `a\n${text}\n`).length, 1, text);
    assert.equal(findOldNames('x.js', `${text} // legacy-name`).length, 1, `${text}: the marker alone is not enough elsewhere`);
  }
  assert.deepEqual(findOldNames('servers/piper/hub/traybay.js', `"${old}" // legacy-name`), []);
  assert.equal(findOldNames('servers/piper/hub/traybay.js', `"${old}"`).length, 1, 'unmarked, even there');
});
