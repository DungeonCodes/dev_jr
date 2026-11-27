import { mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { runBrowser, runNode } from '../scripts/execute.js';
import { isPending } from '../scripts/exercises.js';

test('reconhece comentários e assinaturas vazias como pendentes', () => {
  expect(isPending('// TODO')).toBe(true);
  expect(isPending('function controle(n) { /* TODO */ }', 'function controle(n) {}')).toBe(true);
  expect(isPending('function controle(n) { return n; }', 'function controle(n) {}')).toBe(false);
  expect(isPending('console.log("https://exemplo.invalid");')).toBe(false);
});

test('avalia valores variados do controle e rejeita saída de tipo diferente', () => {
  const input = { quantidade: 3 };
  const expected = [[30], [3]];
  expect(runNode('console.log(quantidade * 10); console.log(quantidade);', input)).toEqual(expected);
  expect(runNode('console.log("30"); console.log(quantidade);', input)).not.toEqual(expected);
});

test('um contexto novo isola cada entrada e captura o retorno da função', () => {
  const code = 'let usado = false; function controle() { if (usado) return 0; usado = true; return dado; }';
  expect(runNode(code, { dado: 4 }, 'controle()')).toBe(4);
  expect(runNode(code, { dado: 9 }, 'controle()')).toBe(9);
});

test('interrompe um laço síncrono que não termina', () => {
  expect(() => runNode('while (true) {}')).toThrow(/timed out/);
});

test('limita a saída de um laço que escreve sem parar', () => {
  expect(() => runNode('while (true) console.log(0);')).toThrow(/condição de parada/);
});

test('executa eventos DOM com a entrada atual e aponta erros do callback', () => {
  const directory = mkdtempSync(join(tmpdir(), 'dev-jr-js-dom-'));
  const html = join(directory, 'index.html');
  writeFileSync(html, '<button>Registrar</button><input><output></output><script src="script.js"></script>');
  try {
    const source = `
      document.querySelector('button').onclick = function () {
        document.querySelector('output').textContent = document.querySelector('input').value;
      };
    `;
    const actions = `
      document.querySelector('input').value = 'controle';
      document.querySelector('button').click();
      document.querySelector('output').textContent;
    `;
    expect(runBrowser(source, html, actions)).toEqual({ result: 'controle', dialogs: [] });
    const broken = 'document.querySelector("button").onclick = function () { throw new Error("controle com erro"); };';
    expect(() => runBrowser(broken, html, actions)).toThrow(/controle com erro/);
    const infinite = 'document.querySelector("button").onclick = function () { while (true) {} };';
    expect(() => runBrowser(infinite, html, actions)).toThrow(/timed out/);
  } finally {
    unlinkSync(html);
    rmdirSync(directory);
  }
});
