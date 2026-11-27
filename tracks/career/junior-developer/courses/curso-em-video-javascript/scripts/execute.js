import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { createContext, Script } from 'node:vm';
import { JSDOM, VirtualConsole } from 'jsdom';

const timeout = 1000;

function run(source, context, filename) {
  return new Script(source, { filename }).runInContext(context, { timeout });
}

// Normaliza saídas vindas de outro contexto e preserva a saída no momento do log.
export function runNode(source, inputs = {}, call, filename = 'exercise.js') {
  const logs = [];
  const context = createContext({
    console: {
      log: (...values) => {
        if (logs.length >= 1000) throw new Error('Limite de saídas do console excedido. Confira a condição de parada.');
        logs.push(structuredClone(values));
      },
    },
  });
  run(`Object.assign(globalThis, JSON.parse(${JSON.stringify(JSON.stringify(inputs))}));`, context);
  run(source, context, filename);
  if (call) return structuredClone(run(call, context, filename));
  return logs;
}

export function runBrowser(source, htmlFile, actions = '', filename = 'script.js', setup = '') {
  let html;
  try {
    html = readFileSync(htmlFile, 'utf8');
  } catch (error) {
    throw new Error(`BLOCKED — Não foi possível ler o HTML do exercício: ${error.message}`);
  }
  const dialogs = [];
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (error) => errors.push(error.cause ?? error));
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    virtualConsole,
  });
  try {
    const scriptName = basename(filename);
    const script = dom.window.document.querySelector(`script[src="${scriptName}"], script[src="./${scriptName}"]`);
    if (!script) throw new Error(`BLOCKED — O HTML precisa carregar ${scriptName}.`);
    // As páginas locais contêm um script externo no fim do body. Ele é
    // executado aqui com limite de tempo, assim como as ações de teste.
    const context = dom.getInternalVMContext();
    dom.window.alert = (message) => dialogs.push(String(message));
    run(setup, context, 'setup.js');
    run(source, context, filename);
    const result = structuredClone(run(actions, context, 'actions.js'));
    if (errors.length) throw errors[0];
    return { result, dialogs };
  } finally {
    dom.window.close();
  }
}
