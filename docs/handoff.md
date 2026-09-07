# Handoff — dev_jr

Snapshot para quem (pessoa ou agente) assume o repositório. Data: 2026-09-07. Commit: `08a5e63`. Branch `main`, sincronizada com `origin/main`, árvore limpa.

Remoto: `https://github.com/DungeonCodes/dev_jr.git`.

## O que este repositório é

Ambiente **local de treinamento**, não uma aplicação. Não há frontend, backend, banco ou Docker, e isso é decisão registrada em [`docs/decisions.md`](decisions.md) — não "falta implementar".

O repositório hospeda **duas trilhas isoladas** por contrato:

| Trilha | `track_id` | Onde vive | Stack |
| --- | --- | --- | --- |
| Preparação Dev Jr (legada) | `career-junior-developer` | `training/`, `learning/`, `references/`, `progress/`, `simulations/`, `docs/` | Node, TypeScript, Vitest |
| UNIVESP COM510 Redes Neurais | `university-univesp-com510-redes-neurais` | `tracks/university/univesp/ciencia-de-dados/com510-redes-neurais/` | Python, NumPy, scikit-learn, pytest |

A separação é o principal invariante do repo: conteúdo acadêmico **não entra** em `training/`, `learning/` ou `references/`. Cada `TRACK.json` declara `allowed_write`, `forbidden_write` e `validation_commands`; o verificador é `scripts/check-track-scope.mjs`.

## Estado real do progresso

**Nenhuma atividade de aluno foi realizada até aqui.** Toda a infraestrutura existe; todo o conteúdo de resposta está zerado.

- `progress/progress.json`: `attempts` vazio, `topicStatus` vazio, `nextTopic` nulo.
- `progress/concept-attempts.json` e `progress/review-queue.json` (raiz e trilha COM510): arrays vazios.
- Os 8 exercícios de `training/` continuam como stub (`throw new Error('TODO: ...')`, query em branco, `response.md` com comentários-guia). EX006 é debugging: `calculateDiscountedPrice` subtrai o percentual do preço — o bug é intencional e faz parte do enunciado.
- COM510: `practical/01-first-mlp` e `labs/week-06-hopfield` têm todos os checkpoints em `NotImplementedError`. `results/experiment-log.md` é uma tabela vazia.
- `learning/study-log.md` tem só o modelo de entrada; `docs/run_log.md` registra apenas as duas montagens de infraestrutura (2026-09-03).

## Verificações executadas hoje

```powershell
npm test          # 8 arquivos, 15 testes — PASSA (roda contra references/, não contra a tentativa)
npm run typecheck # PASSA
node scripts/check-track-scope.mjs --track university-univesp-com510-redes-neurais  # PASS, 0 arquivos
```

`npm test` valida a **infraestrutura**, não o aluno: `run-tests.mjs` injeta `SOLUTION_ROOT=references`. Para avaliar a tentativa use `npm run test:exercise -- ex001` ou `npm run test:category -- 02-javascript`, que rodam contra `training/`.

## Bloqueio conhecido

**Python não executa nesta máquina.** `python --version` falha com `uv trampoline failed to spawn Python child process — entity not found (os error 2)`: há um shim do `uv` no PATH apontando para um interpretador que não existe mais. Consequência: toda a trilha COM510 está parada — nem `python -m pytest tracks/.../tests` nem as dependências de `requirements.txt` (`numpy==2.5.2`, `scikit-learn==1.7.2`, `pytest==9.1.1`) podem ser verificadas. Resolver isso é pré-requisito para qualquer trabalho no COM510.

## Prazos acadêmicos

- **Semana 6 (Hopfield / memória associativa): venceu em 2026-09-06 23:59.** O progresso da trilha ainda marca `status: studying`, `lab: not-started`. O prazo passou com o lab não iniciado.
- **Semana 7 (RNN, BPTT, sequências): vence em 2026-09-11 23:59.** Quatro dias. Nada iniciado.

Ambos estão registrados em `tracks/.../progress/progress.json` e no [currículo observado](../tracks/university/univesp/ciencia-de-dados/com510-redes-neurais/syllabus/observed-curriculum.md). Os títulos das semanas 6 e 7 são placeholders do sistema acadêmico (`Tema_da_Semana_6`); os `internal_label` foram inferidos do conteúdo e não são títulos oficiais.

## Regras que quem assume precisa respeitar

Estão em [`AGENTS.md`](../AGENTS.md) e [`docs/agent_rules.md`](agent_rules.md). As que mais mudam o comportamento esperado:

1. **Não revelar solução antes da tentativa.** `references/` existe para a validação de infraestrutura, não para responder ao aluno.
2. **Não sobrescrever a resposta do aluno** sem pedido explícito.
3. **Um conceito por vez, pergunta antes da correção.** A metodologia está em [`docs/pedagogy/active-learning.md`](pedagogy/active-learning.md); o formato de sessão em [`session-template.md`](pedagogy/session-template.md); os registros seguem [`assessment-schema.json`](pedagogy/assessment-schema.json). `consolidated` só depois de uma pergunta de reforço respondida sem consulta.
4. **`AI_MODE` padrão `off`** para checagem de compreensão (`off` | `review` | `assisted`, sempre registrado).
5. **Antes de escrever**: identificar a trilha ativa, ler o contrato, rodar `git status --short`. **Depois de escrever**: `git diff --name-only` + `check-track-scope.mjs`. Nunca corrigir silenciosamente alteração fora do escopo.
6. **Sem refatoração oportunista** entre trilhas. `AGENTS.md` e `scripts/check-track-scope.mjs` só mudam em tarefa que peça isso explicitamente (`--allow-governance`).
7. Registrar decisões em `docs/decisions.md` e execuções em `docs/run_log.md`.

## Próximos passos sugeridos

1. Consertar o Python (remover/refazer o shim do `uv`, ou apontar para um interpretador válido) e instalar `requirements.txt` — desbloqueia o COM510.
2. Decidir o que fazer com a semana 6 vencida: entregar atrasado, ou registrar como não entregue e ir direto para a semana 7 (`labs/week-06-hopfield` continua útil como prática mesmo fora do prazo).
3. Semana 7 antes de 2026-09-11.
4. Na trilha Dev Jr, o ponto de entrada documentado é o Sprint 0 de [`learning/roadmap.md`](../learning/roadmap.md), seguido de EX001 com `AI_MODE=off`. Nada disso foi iniciado.

## Armadilhas

- `npm test` passando **não** significa que algum exercício foi resolvido. Confira `git diff` em `training/` e as tentativas em `progress/progress.json`.
- Um checkpoint COM510 "aprovado" no pytest também não fecha a atividade: os `reflection-questions.md` e a explicação técnica fazem parte da avaliação.
- `progress/` na raiz é da trilha Dev Jr. A trilha COM510 tem o **seu próprio** `progress/` — não misture.
