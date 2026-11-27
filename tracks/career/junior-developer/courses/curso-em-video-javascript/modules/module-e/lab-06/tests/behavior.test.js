import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "formato e produtos",
        "actions": "document.getElementById(\"base\").value = \"4\"; document.getElementById(\"linhas\").value = \"3\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "4 x 1 = 4 | 4 x 2 = 8 | 4 x 3 = 12"
      },
      {
        "name": "base zero",
        "actions": "document.getElementById(\"base\").value = \"0\"; document.getElementById(\"linhas\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "0 x 1 = 0"
      },
      {
        "name": "vazio inválido",
        "actions": "document.getElementById(\"base\").value = \"\"; document.getElementById(\"linhas\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "quantidade acima do limite",
        "actions": "document.getElementById(\"base\").value = \"4\"; document.getElementById(\"linhas\").value = \"11\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "base acima do limite",
        "actions": "document.getElementById(\"base\").value = \"13\"; document.getElementById(\"linhas\").value = \"2\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "envio seguinte substitui o anterior",
        "actions": "document.getElementById(\"base\").value = \"4\"; document.getElementById(\"linhas\").value = \"2\"; document.getElementById(\"calcular\").click(); document.getElementById(\"base\").value = \"2\"; document.getElementById(\"linhas\").value = \"2\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "2 x 1 = 2 | 2 x 2 = 4"
      }
    ]
  }
]);
