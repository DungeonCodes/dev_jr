# Aula 16 · Funções

[Vídeo oficial · Gustavo Guanabara, Curso em Vídeo](https://www.youtube.com/watch?v=mc3TKp2XzhI)

**Objetivo e conhecimentos avaliados** · Declarar e chamar funções simples, distinguir parâmetros e argumentos, retornar e reutilizar resultados, e observar escopo local.

**Pré-requisitos** · Aula 15. Use as assinaturas já prontas.

## Acompanhamento do vídeo

Digite uma função simples do vídeo. Chame duas vezes com argumentos diferentes e confira o retorno. Observe onde uma variável local está disponível.

Use [script.js](script.js) para reproduzir o exemplo. Na pasta desta aula, execute `node script.js`.

## Exercícios independentes

Reserve cerca de 5 a 20 minutos por exercício. Trabalhe em AI_MODE=off. O teste fornece as entradas e confere a saída ou o retorno. As entradas são da infraestrutura. Use-as diretamente no código.

### EX01 · Custo de unidades · básico

Implemente `custo(preco, quantidade)` para retornar o preço multiplicado pela quantidade, com entradas numéricas. Guarde o resultado numa variável local antes de retornar.

[Arquivo de resposta](exercises/exercise-01.js)

### EX02 · Pontos da sessão · básico

Implemente `pontosValidos(pontos)`. Retorne true para valores numéricos de 0 a 100 inclusive, false para os demais valores.

[Arquivo de resposta](exercises/exercise-02.js)

### EX03 · Pacote duplo · transferência

Implemente `pacoteDuplo(unidadesA, unidadesB, preco)` para retornar o valor dos dois lotes. Neste arquivo, implemente também `custo(preco, quantidade)`. Você pode reutilizar sua ideia do EX01. Chame essa função para cada lote e some os retornos.

[Arquivo de resposta](exercises/exercise-03.js)

## Testar e concluir

Na [pasta do curso](../../../README.md), execute `npm test -- --lesson 16` ou acrescente `--exercise 01` para começar pelo primeiro exercício. Complete a prática guiada, passe nos testes e responda à [reflexão](reflection.md). Registre as evidências e o próximo passo no [progresso](../../../START-HERE.md).
