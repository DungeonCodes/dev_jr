import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "mantém a ordem de duas leituras válidas",
        "actions": "document.getElementById(\"numero\").value = \"20\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"numero\").value = \"1\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "20, 1"
      },
      {
        "name": "avisa inserção válida",
        "actions": "document.getElementById(\"numero\").value = \"1\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Adicionado"
      },
      {
        "name": "bloqueia duplicata mantendo a lista",
        "actions": "document.getElementById(\"numero\").value = \"3\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"numero\").value = \"3\"; document.getElementById(\"adicionar\").click(); [document.getElementById(\"saida\").textContent, document.getElementById(\"mensagem\").textContent]",
        "expected": [
          "3",
          "Leitura inválida ou repetida"
        ]
      },
      {
        "name": "bloqueia fração",
        "actions": "document.getElementById(\"numero\").value = \"4.5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Leitura inválida ou repetida"
      },
      {
        "name": "bloqueia entrada vazia",
        "actions": "document.getElementById(\"numero\").value = \"\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Leitura inválida ou repetida"
      },
      {
        "name": "bloqueia valor acima do teto",
        "actions": "document.getElementById(\"numero\").value = \"21\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Leitura inválida ou repetida"
      },
      {
        "name": "bloqueia texto",
        "actions": "document.getElementById(\"numero\").value = \"lote\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Leitura inválida ou repetida"
      }
    ]
  }
]);
