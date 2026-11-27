import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "preserva a saída inicial",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Aguardando"
      },
      {
        "name": "atualiza após editar",
        "actions": "document.getElementById(\"local\").value = \"A1\"; document.getElementById(\"atualizar\").click(); document.getElementById(\"local\").value = \"B2\"; document.getElementById(\"atualizar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Local: B2"
      },
      {
        "name": "aplica estilo no clique",
        "actions": "document.getElementById(\"local\").value = \"B2\"; document.getElementById(\"atualizar\").click(); document.getElementById(\"saida\").style.color",
        "expected": "navy"
      },
      {
        "name": "lê o campo vazio",
        "actions": "document.getElementById(\"local\").value = \"\"; document.getElementById(\"atualizar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Local: "
      }
    ]
  }
]);
