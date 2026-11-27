# Aula 13 · Repetições (Parte 1)

[Vídeo oficial · Gustavo Guanabara, Curso em Vídeo](https://www.youtube.com/watch?v=5rZqYPKIwkY)

**Objetivo e conhecimentos avaliados** · Escrever while e do...while, delimitar condições de parada e rastrear contador e acumulador.

**Pré-requisitos** · Aula 12. As entradas são inteiros pequenos.

## Acompanhamento do vídeo

Reproduza while e do...while. Faça uma tabela com contador antes do corpo, contador depois do corpo e resultado do teste de parada.

Use [script.js](script.js) para reproduzir o exemplo. Na pasta desta aula, execute `node script.js`.

## Exercícios independentes

Reserve cerca de 5 a 20 minutos por exercício. Trabalhe em AI_MODE=off. O teste fornece as entradas e confere a saída ou o retorno. As entradas são da infraestrutura. Use-as diretamente no código.

### EX01 · Contagem do balcão · básico

Use while para escrever os inteiros de 1 até o limite inclusive, um número por chamada. Para limite menor que 1, o console fica vazio.

[Arquivo de resposta](exercises/exercise-01.js)

O teste prepara limite. Use esses nomes no script.

### EX02 · Verificação inicial · básico

Use do...while. Mostre 1 em uma primeira rodada de verificação, mesmo que a meta seja 0. Depois mostre 2 em diante até alcançar a meta, um número por rodada.

[Arquivo de resposta](exercises/exercise-02.js)

O teste prepara meta. Use esses nomes no script.

### EX03 · Total de fichas · transferência

Use while e um acumulador para somar os inteiros de 1 até a quantidade inclusive, e mostre apenas o total. A quantidade é não negativa.

[Arquivo de resposta](exercises/exercise-03.js)

O teste prepara quantidade. Use esses nomes no script.

## Testar e concluir

Na [pasta do curso](../../../README.md), execute `npm test -- --lesson 13` ou acrescente `--exercise 01` para começar pelo primeiro exercício. Complete a prática guiada, passe nos testes e responda à [reflexão](reflection.md). Registre as evidências e o próximo passo no [progresso](../../../START-HERE.md).
