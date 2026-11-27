import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "indica que o script foi carregado",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Painel pronto"
      },
      {
        "name": "responde à ação prevista",
        "actions": "document.getElementById(\"conferir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Modelo conferido"
      }
    ]
  }
]);
