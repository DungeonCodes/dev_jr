# Aula 11 · Condições (Parte 1)

[Vídeo oficial · Gustavo Guanabara, Curso em Vídeo](https://www.youtube.com/watch?v=cOdG4eACN2A)

**Objetivo e conhecimentos avaliados** · Usar if, else e condições compostas para decidir quando produzir uma mensagem.

**Pré-requisitos** · Aula 10 e comparações das Aulas 07 e 08.

## Acompanhamento do vídeo

Reproduza uma condição simples e uma condição com dois caminhos. Compare entradas no limite e logo acima.

Use [script.js](script.js) para reproduzir o exemplo. Na pasta desta aula, execute `node script.js`.

## Exercícios independentes

Reserve cerca de 5 a 20 minutos por exercício. Trabalhe em AI_MODE=off. O teste fornece as entradas e confere a saída ou o retorno. As entradas são da infraestrutura. Use-as diretamente no código.

### EX01 · Aviso de estoque · básico

Se a quantidade for menor que 3, mostre `repor`. Nos demais casos, o script não deve escrever no console. Use if simples.

[Arquivo de resposta](exercises/exercise-01.js)

O teste prepara quantidade. Use esses nomes no script.

### EX02 · Ingresso de treino · básico

Se a pontuação atingir 60, mostre `classificado`. Caso contrário, mostre `aguardar`. Use if e else.

[Arquivo de resposta](exercises/exercise-02.js)

O teste prepara pontos. Use esses nomes no script.

### EX03 · Retirada no balcão · transferência

Mostre `liberado` somente com reserva confirmada e quantidade disponível positiva. Se alguma condição faltar, mostre `pendente`.

[Arquivo de resposta](exercises/exercise-03.js)

O teste prepara reserva e disponivel. Use esses nomes no script.

## Testar e concluir

Na [pasta do curso](../../../README.md), execute `npm test -- --lesson 11` ou acrescente `--exercise 01` para começar pelo primeiro exercício. Complete a prática guiada, passe nos testes e responda à [reflexão](reflection.md). Registre as evidências e o próximo passo no [progresso](../../../START-HERE.md).
