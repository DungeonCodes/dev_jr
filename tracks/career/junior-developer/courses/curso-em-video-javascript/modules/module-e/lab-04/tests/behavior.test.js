import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "uma estação",
        "actions": "document.getElementById(\"quantidade\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "1"
      },
      {
        "name": "limite de estações",
        "actions": "document.getElementById(\"quantidade\").value = \"5\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "1 2 3 4 5"
      },
      {
        "name": "quantidade acima do limite",
        "actions": "document.getElementById(\"quantidade\").value = \"6\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Quantidade inválida"
      },
      {
        "name": "quantidade zero",
        "actions": "document.getElementById(\"quantidade\").value = \"0\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Quantidade inválida"
      },
      {
        "name": "campo vazio",
        "actions": "document.getElementById(\"quantidade\").value = \"\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Quantidade inválida"
      },
      {
        "name": "fração",
        "actions": "document.getElementById(\"quantidade\").value = \"2.5\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Quantidade inválida"
      }
    ]
  }
]);
