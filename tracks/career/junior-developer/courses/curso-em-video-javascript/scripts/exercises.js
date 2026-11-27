import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { runBrowser, runNode } from './execute.js';

export function isPending(source, starter = '') {
  function withoutCommentsAndWhitespace(text) {
    // Mantém código em strings, inclusive barras e espaços.
    return text.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|\s+/g, '$1');
  }
  const code = withoutCommentsAndWhitespace(source);
  return code === '' || code === withoutCommentsAndWhitespace(starter);
}

export function defineExercises(testUrl, exercises) {
  for (const exercise of exercises) {
    const file = new URL(`../exercises/${exercise.file}`, testUrl);
    const filename = fileURLToPath(file);
    describe(exercise.id, () => {
      for (const check of exercise.cases) {
        test(check.name, () => {
          let source;
          try {
            source = readFileSync(file, 'utf8');
          } catch (error) {
            if (error.code !== 'ENOENT') throw new Error(`BLOCKED — ${error.message}`);
            throw new Error(`Arquivo da tentativa ausente: ${exercise.file}`);
          }
          if (isPending(source, exercise.starter)) {
            throw new Error(`PENDING — implemente ${exercise.file} e rode novamente.`);
          }

          if (exercise.html) {
            const html = new URL(`../exercises/${exercise.html}`, testUrl);
            const result = runBrowser(source, html, check.actions, filename, check.setup);
            expect(result, check.name).toEqual({ result: check.expected, dialogs: check.dialogs ?? [] });
          } else {
            const result = runNode(source, check.inputs, check.call, filename);
            expect(result, check.name).toEqual(check.expected);
          }
        });
      }
    });
  }
}
