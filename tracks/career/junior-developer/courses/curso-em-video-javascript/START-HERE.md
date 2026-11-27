# Iniciar ou retomar o estudo

## Primeira sessão

A playlist começa com o [teaser](teaser/README.md). Abra o [índice por posição](README.md#aulas-e-ambientes) para seguir os 33 vídeos e abra `anotacoes.md` na pasta de cada vídeo.

1. Abra a [apresentação do professor Gustavo Guanabara](https://www.youtube.com/watch?v=BXqUH86F-kA).
2. Faça o [checklist da introdução](intro/README.md) e responda à primeira pergunta com suas palavras.
3. Registre o próximo passo em `currentSession` no [progresso](progress/progress.json). Se sobrar tempo, abra a [Aula 01](modules/module-a/lesson-01/README.md).

## Sessões seguintes

Abra [progress.json](progress/progress.json) e procure `currentSession.unitId`, `videoTimestamp` e `nextStep`. Use o ponto de retomada registrado na sessão. Para teaser e aberturas, anote a posição e o próximo passo no caderno do vídeo. Em `lessons`, localize o mesmo ID e abra o `README.md` da pasta indicada em `path`. O [catálogo](COURSE.md) tem os links para cada etapa.

| Tempo disponível | O que cabe na sessão |
| --- | --- |
| 10–15 min | Retome um conceito da fila, responda uma pergunta nova e faça um exercício curto. |
| 25–30 min | Veja um trecho, digite um exemplo e tente um exercício. |
| 60–90 min | Conclua uma etapa, teste, depure, explique os resultados e registre a reavaliação. |

Pare em um ponto específico mesmo com a atividade aberta. Registre o minuto do vídeo, o ID do exercício e a ação seguinte, por exemplo qual caso reproduzir ou qual conceito revisar.

## Registrar a sessão

1. Atualize a aula em `lessons` com tempo aproximado, minuto do vídeo, modo de IA, reflexões e próximo passo. Use `watching`, `practicing` ou `review` conforme a etapa. Marque vídeo e prática guiada separadamente. Use `consolidated` quando houver evidência nos exercícios ou no checklist, nas perguntas e na reavaliação.
2. Acrescente uma entrada em `attempts` por tentativa, com data, `unitId` ou `assessmentId`, IDs dos exercícios, tempo, `aiMode`, ajuda recebida, resultado, erro, explicação e próximo passo. Para uma avaliação, use `scores` com as dimensões observadas de 0 a 10 e `null` quando faltar evidência. Atualize `exercisesAttempted` e `exercisesPassed` com os IDs correspondentes. Registre um caso falho em `errorsFound` e conceitos em `weakConcepts` ou `consolidatedConcepts`.
3. Para uma pergunta conceitual, use o [formato de handoff](progress/HANDOFF.md) e acrescente a evidência a [concept-attempts.json](progress/concept-attempts.json). Para um erro, crie ou atualize o item do conceito em [review-queue.json](progress/review-queue.json) e a data de `nextReview` na aula.
4. Atualize `currentSession` com o ID, a minutagem e a ação de retomada.

## Revisar

Quando um conceito ficar frágil, agende uma pergunta equivalente para o dia seguinte. Conforme o desempenho, experimente intervalos de 3, 7, 14 e 30 dias. Escolha uma entrada diferente e responda sem consulta. Se errar novamente, registre uma nova tentativa e use `review-needed` no conceito que já havia consolidado. A fila guarda um item ativo por conceito. Atualize a data quando ele continuar frágil e retire o item após registrar evidência de consolidação e concluir as revisões previstas. Consulte a fila manualmente ao abrir cada sessão.
