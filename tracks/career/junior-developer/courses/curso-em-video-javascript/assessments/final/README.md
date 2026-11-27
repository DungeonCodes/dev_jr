# Simulado final · Painel de lotes

Trabalhe após a Aula 17 e as avaliações dos módulos. Reserve 60–90 minutos e divida em duas sessões se precisar. Faça primeiro o cálculo isolado. Registre tempos e dúvidas durante a tentativa.

## Implementação

### EX01 · Separação de lotes

Implemente `contarLotes(lotes, minimo)`. Retorne quantos números no array são iguais ou maiores que o mínimo e também pares. Os argumentos são um array de inteiros não negativos e um mínimo inteiro não negativo. Use contador, laço e condições. Para array vazio retorne zero.

[Arquivo de resposta](exercises/exercise-01.js)

### EX02 · Conferência no navegador

Nos campos Lote A e Lote B, aceite inteiros de 0 a 20. O limiar fixo é 4. Quando clicar em `Conferir`, converta os dados e monte um array com os valores. Use uma função para contar quantos são pares e atingem o limiar. Você pode copiar sua implementação do EX01 para o script desta página. Mostre `Lotes aprovados: <total>` em `#saida`, ou `Dados inválidos` se qualquer campo estiver vazio, não numérico, fracionário ou fora da faixa. Recalcule em cada clique.

[Enunciado no navegador](exercises/exercise-02/index.html) · [Arquivo de resposta](exercises/exercise-02/script.js)

## Leitura e debugging

1. Em `for (let i = 0; i <= [2, 4].length; i++) console.log(i)`, liste os índices percorridos. Explique os limites de um índice válido. Para um input com valor "4", diga em que ponto você faria a conversão antes da comparação.
2. Investigue um caso em que incluir valores apenas maiores que o mínimo produz resultado errado. Depois reproduza uma sequência com um clique válido seguido de um inválido. Registre esperado, observado, hipótese, correção e reteste.

## Explicação técnica

Explique como o evento alimenta o cálculo, por que o contador termina, quais entradas considera inválidas e qual conceito escolheria para uma reavaliação sem consulta.

## Execução e evidência

Na [pasta do curso](../../README.md), rode `npm test -- --assessment final`. Registre tempo, modo de IA, resultado por exercício e a explicação. Use a [rubrica](../README.md) para avaliar cada dimensão observada.
