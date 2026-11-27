import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "resume lista vazia",
        "actions": "document.getElementById(\"resumir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Sem leituras"
      },
      {
        "name": "calcula resumo de um elemento",
        "actions": "document.getElementById(\"numero\").value = \"5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"resumir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "N=1; min=5; max=5; soma=5; média=5"
      },
      {
        "name": "calcula resumo com média decimal",
        "actions": "document.getElementById(\"numero\").value = \"8\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"numero\").value = \"3\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"resumir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "N=2; min=3; max=8; soma=11; média=5.5"
      },
      {
        "name": "ignora duplicata e valor inválido",
        "actions": "document.getElementById(\"numero\").value = \"5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"numero\").value = \"5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"numero\").value = \"23\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"resumir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "N=1; min=5; max=5; soma=5; média=5"
      },
      {
        "name": "aceita a adição depois de resumir",
        "actions": "document.getElementById(\"numero\").value = \"3\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"resumir\").click(); document.getElementById(\"numero\").value = \"5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"resumir\").click(); document.getElementById(\"saida\").textContent",
        "expected": "N=2; min=3; max=5; soma=8; média=4"
      },
      {
        "name": "informa status de inclusão",
        "actions": "document.getElementById(\"numero\").value = \"5\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Adicionado"
      },
      {
        "name": "informa status de rejeição",
        "actions": "document.getElementById(\"numero\").value = \"\"; document.getElementById(\"adicionar\").click(); document.getElementById(\"mensagem\").textContent",
        "expected": "Leitura inválida ou repetida"
      }
    ]
  }
]);
