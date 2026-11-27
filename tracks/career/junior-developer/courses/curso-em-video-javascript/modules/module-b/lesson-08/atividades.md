# Aula 08 · Operadores (Parte 2)

[Vídeo oficial · Gustavo Guanabara, Curso em Vídeo](https://www.youtube.com/watch?v=BP63NhITvao)

**Objetivo e conhecimentos avaliados** · Comparar valores, combinar condições e escolher um valor com o operador ternário.

**Pré-requisitos** · Aula 07. Resolva com expressões e ternário.

## Acompanhamento do vídeo

Experimente combinações de verdadeiro e falso com operadores lógicos. Compare entradas de tipos distintos com igualdade e igualdade estrita.

Use [script.js](script.js) para reproduzir o exemplo. Na pasta desta aula, execute `node script.js`.

## Exercícios independentes

Reserve cerca de 5 a 20 minutos por exercício. Trabalhe em AI_MODE=off. O teste fornece as entradas e confere a saída ou o retorno. As entradas são da infraestrutura. Use-as diretamente no código.

### EX01 · Código de lote · básico

Compare as duas entradas, primeiro com igualdade que permite coerção e depois com igualdade estrita. Mostre um booleano por chamada, nessa ordem.

[Arquivo de resposta](exercises/exercise-01.js)

O teste prepara recebido e esperado. Use esses nomes no script.

### EX02 · Produto disponível · básico

Mostre um booleano. A liberação exige estoque positivo, produto ativo e ausência de bloqueio.

[Arquivo de resposta](exercises/exercise-02.js)

O teste prepara estoque, ativo e bloqueado. Use esses nomes no script.

### EX03 · Resultado de recuperação · transferência

Use um ternário para mostrar `segue` quando a nota é pelo menos 7 ou a recuperação foi aprovada. Mostre `revisar` nos demais casos.

[Arquivo de resposta](exercises/exercise-03.js)

O teste prepara nota e recuperacao. Use esses nomes no script.

## Testar e concluir

Na [pasta do curso](../../../README.md), execute `npm test -- --lesson 08` ou acrescente `--exercise 01` para começar pelo primeiro exercício. Complete a prática guiada, passe nos testes e responda à [reflexão](reflection.md). Registre as evidências e o próximo passo no [progresso](../../../START-HERE.md).
