import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('../', import.meta.url));
const usage = 'npm test -- [--module a-f | --lesson 01-17 ou lab-01 a lab-08 | --assessment a-f ou final] [--exercise 01-03]';

function selectTests() {
  const { values } = parseArgs({
    options: {
      module: { type: 'string' },
      lesson: { type: 'string' },
      assessment: { type: 'string' },
      exercise: { type: 'string' },
    },
  });
  const { module, lesson, assessment, exercise } = values;
  if ([module, lesson, assessment].filter(Boolean).length > 1 ||
      (module && !/^[a-f]$/i.test(module)) ||
      (assessment && !/^(?:[a-f]|final)$/i.test(assessment)) ||
      (exercise && (!/^(?:0?[1-3])$/.test(exercise) || !(lesson || assessment)))) {
    throw new Error('Seleção inválida.');
  }

  let paths = ['modules/', 'assessments/'];
  if (module) {
    const id = module.toLowerCase();
    paths = [`modules/module-${id}/`, `assessments/module-${id}/`];
  }
  if (assessment) {
    const id = assessment.toLowerCase();
    paths = [id === 'final' ? 'assessments/final/' : `assessments/module-${id}/`];
  }
  if (lesson) {
    const { lessons } = JSON.parse(readFileSync(join(root, 'progress/progress.json'), 'utf8'));
    const id = /^\d{1,2}$/.test(lesson) ? `lesson-${lesson.padStart(2, '0')}` : lesson;
    const entry = lessons.find((item) => item.id === id);
    if (!entry) throw new Error(`Aula ou lab desconhecido: ${lesson}`);
    paths = [`${entry.path}/`];
    if (entry.validation !== 'automated') throw new Error('Esta atividade usa o checklist do README da aula.');
  }

  const exerciseId = exercise ? `EX${exercise.padStart(2, '0')}` : null;
  const testName = exerciseId ? ['-t', `(?:^| )${exerciseId} `] : [];
  return { filters: [...testName, ...paths], exerciseId };
}

function reportTests(report, processResult, exerciseId) {
  const totals = { PASS: 0, PENDING: 0, FAIL: 0, BLOCKED: 0 };
  for (const file of report.testResults) {
    const exercises = new Map();
    for (const assertion of file.assertionResults) {
      const id = assertion.ancestorTitles[0];
      if (exerciseId && id !== exerciseId) continue;
      const cases = exercises.get(id) ?? [];
      cases.push(assertion);
      exercises.set(id, cases);
    }
    const filename = file.name.slice(root.length).replaceAll('\\', '/');
    if (file.status === 'failed' && exercises.size === 0) {
      console.error(`BLOCKED ${filename}\n${file.message}`);
      totals.BLOCKED++;
    }
    for (const [id, cases] of exercises) {
      const failed = cases.filter((item) => item.status !== 'passed');
      const hasMessage = (item, label) => item.failureMessages.some((message) => message.startsWith(`Error: ${label} —`));
      let status = 'PASS';
      if (failed.length) {
        if (failed.some((item) => item.status !== 'failed' || hasMessage(item, 'BLOCKED'))) status = 'BLOCKED';
        else if (failed.length === cases.length && failed.every((item) => hasMessage(item, 'PENDING'))) status = 'PENDING';
        else status = 'FAIL';
      }
      totals[status]++;
      console.log(`${status.padEnd(7)} ${filename} ${id} (${cases.length - failed.length}/${cases.length})`);
      if (status === 'PENDING') {
        console.log(`  ${failed.map((item) => item.title).join(' | ')}`);
      } else {
        for (const item of failed) {
          const message = item.failureMessages.join('\n').split(/\r?\n\s+at /)[0] ||
            `Caso obrigatório sem resultado (${item.status}).`;
          console.log(`  ${item.title}\n  ${message}`);
        }
      }
    }
  }
  if (processResult.status !== 0 && !totals.FAIL && !totals.PENDING && !totals.BLOCKED) {
    totals.BLOCKED++;
    console.error(processResult.stderr || processResult.stdout || 'Execução interrompida antes da conclusão.');
  }
  if (Object.values(totals).every((count) => count === 0)) {
    console.error('Nenhum teste foi selecionado. Confira o ID e os filtros.');
    return 2;
  }
  console.log(Object.entries(totals).map(([status, count]) => `${status} ${count}`).join(' | '));
  return totals.BLOCKED || totals.FAIL || totals.PENDING ? 1 : 0;
}

function main() {
  let selection;
  try {
    selection = selectTests();
  } catch (error) {
    console.error(`${error.message}\n${usage}`);
    return 2;
  }
  const reportDir = mkdtempSync(join(tmpdir(), 'dev-jr-js-test-'));
  const output = join(reportDir, 'results.json');
  try {
    const require = createRequire(import.meta.url);
    const vitest = join(dirname(require.resolve('vitest/package.json')), 'vitest.mjs');
    const result = spawnSync(process.execPath, [
      vitest, 'run', '--reporter=json', '--outputFile', output, ...selection.filters,
    ], { cwd: root, encoding: 'utf8', timeout: 120_000, windowsHide: true });
    if (!existsSync(output)) throw new Error(result.error?.message ?? (result.stderr || result.stdout));
    return reportTests(JSON.parse(readFileSync(output, 'utf8')), result, selection.exerciseId);
  } catch (error) {
    console.error(`BLOCKED — ${error.message}`);
    return 1;
  } finally {
    if (existsSync(output)) unlinkSync(output);
    rmdirSync(reportDir);
  }
}

process.exitCode = main();
