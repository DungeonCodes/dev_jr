# Aula 12 · Condições (Parte 2)

[Vídeo oficial · Gustavo Guanabara, Curso em Vídeo](https://www.youtube.com/watch?v=EEStcIe8rAM)

**Objetivo e conhecimentos avaliados** · Combinar faixas, condições aninhadas, switch e validação de limites.

**Pré-requisitos** · Aula 11.

## Acompanhamento do vídeo

Reproduza uma cadeia de condições e uma seleção com switch. Anote quais valores passaram por qual ramo.

Use [script.js](script.js) para reproduzir o exemplo. Na pasta desta aula, execute `node script.js`.

## Exercícios independentes

Reserve cerca de 5 a 20 minutos por exercício. Trabalhe em AI_MODE=off. O teste fornece as entradas e confere a saída ou o retorno. As entradas são da infraestrutura. Use-as diretamente no código.

### EX01 · Faixas de nota · básico

Mostre uma única mensagem. Notas abaixo de 0 ou acima de 10 são `inválida`. Nos valores válidos, use `refazer` abaixo de 5, `revisar` de 5 até antes de 7 e `prosseguir` a partir de 7.

[Arquivo de resposta](exercises/exercise-01.js)

O teste prepara nota. Use esses nomes no script.

### EX02 · Canal de retirada · básico

Use switch. Para código 1, mostre `balcão`; para 2, `armário`; para 3, `entrega`; para outros números, `código inválido`. Mostre uma saída por execução.

[Arquivo de resposta](exercises/exercise-02.js)

O teste prepara canal. Use esses nomes no script.

### EX03 · Empréstimo de material · transferência

Use condições aninhadas. Cadastro inativo produz `cadastro inativo`. Com cadastro ativo, saldo de pelo menos 1 produz `liberado`. Com cadastro ativo e saldo menor que 1, mostre `sem saldo`.

[Arquivo de resposta](exercises/exercise-03.js)

O teste prepara ativo e saldo. Use esses nomes no script.

## Testar e concluir

Na [pasta do curso](../../../README.md), execute `npm test -- --lesson 12` ou acrescente `--exercise 01` para começar pelo primeiro exercício. Complete a prática guiada, passe nos testes e responda à [reflexão](reflection.md). Registre as evidências e o próximo passo no [progresso](../../../START-HERE.md).
