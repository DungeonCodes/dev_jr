# Handoff da mentoria externa

Preencha com evidências reais do ChatGPT ou de outra sessão. Copie as respostas originais e a resposta de reforço como foram dadas.

```text
Data ISO 8601:
ID da aula ou lab:
ID estável do conceito:
Tópico:
AI_MODE: off | review | assisted
Ajuda recebida e nível:
Pergunta inicial:
Resposta original:
Avaliação: correct | partial | incorrect
Erro: terminology | conceptual | logic | implementation | interpretation | memory | incomplete-answer
Acerto, erro e correção:
Pergunta equivalente:
Nova resposta:
Estado: not-seen | introduced | partial | consolidated | review-needed
Motivo e data sugerida da próxima revisão:
Próximo passo:
```

Faça a importação manual em [concept-attempts.json](concept-attempts.json) acrescentando uma entrada aos registros anteriores. Use `concept_id`, `topic`, `question`, `student_answer`, `assessment`, `error_type`, `feedback`, `retry_question`, `retry_answer`, `final_state`, `date` e `ai_mode` conforme o [schema Dev Jr](https://github.com/DungeonCodes/dev_jr/blob/eb7e647d601a8dc301550b9b79565d413bc67b1d/docs/pedagogy/assessment-schema.json). Campos de resposta, feedback, reforço e tipo de erro aceitam `null` conforme o schema. Guarde a aula e a ajuda em uma tentativa no [progresso](progress.json).

Para agendar a revisão, acrescente ou atualize na [fila](review-queue.json) `concept_id`, `reason`, `last_attempt` (data ISO 8601) e `recommended_revisit` (AAAA-MM-DD). Uma reavaliação gera uma nova tentativa com o mesmo ID conceitual. A fila aponta para a tentativa mais recente e o histórico continua no arquivo de tentativas.
