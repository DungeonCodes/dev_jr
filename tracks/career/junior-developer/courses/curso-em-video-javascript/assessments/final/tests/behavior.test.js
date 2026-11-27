import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "starter": "function contarLotes(lotes, minimo) {\n}\n",
    "cases": [
      {
        "name": "inclui par no limite e ignora ímpares",
        "call": "contarLotes([1, 4, 6, 7], 4)",
        "expected": 2
      },
      {
        "name": "zero atende filtro com mínimo zero",
        "call": "contarLotes([0, 1], 0)",
        "expected": 1
      },
      {
        "name": "ignora pares abaixo do limite",
        "call": "contarLotes([0, 2, 3], 4)",
        "expected": 0
      },
      {
        "name": "conta duplicatas como lotes distintos",
        "call": "contarLotes([2, 2, 8], 2)",
        "expected": 3
      },
      {
        "name": "lista vazia",
        "call": "contarLotes([], 0)",
        "expected": 0
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02/script.js",
    "html": "exercise-02/index.html",
    "cases": [
      {
        "name": "inclui o valor no limiar",
        "actions": "document.getElementById(\"loteA\").value = \"4\"; document.getElementById(\"loteB\").value = \"5\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Lotes aprovados: 1"
      },
      {
        "name": "dois lotes atendem",
        "actions": "document.getElementById(\"loteA\").value = \"6\"; document.getElementById(\"loteB\").value = \"20\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Lotes aprovados: 2"
      },
      {
        "name": "nenhum atende",
        "actions": "document.getElementById(\"loteA\").value = \"2\"; document.getElementById(\"loteB\").value = \"5\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Lotes aprovados: 0"
      },
      {
        "name": "vazio não é zero",
        "actions": "document.getElementById(\"loteA\").value = \"\"; document.getElementById(\"loteB\").value = \"6\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Dados inválidos"
      },
      {
        "name": "rejeita fração",
        "actions": "document.getElementById(\"loteA\").value = \"4.5\"; document.getElementById(\"loteB\").value = \"4\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Dados inválidos"
      },
      {
        "name": "rejeita fora da faixa",
        "actions": "document.getElementById(\"loteA\").value = \"21\"; document.getElementById(\"loteB\").value = \"4\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Dados inválidos"
      },
      {
        "name": "rejeita texto",
        "actions": "document.getElementById(\"loteA\").value = \"quatro\"; document.getElementById(\"loteB\").value = \"4\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Dados inválidos"
      },
      {
        "name": "recalcula após mudar os campos",
        "actions": "document.getElementById(\"loteA\").value = \"4\"; document.getElementById(\"loteB\").value = \"6\"; document.getElementById(\"calcular\").click(); document.getElementById(\"loteA\").value = \"0\"; document.getElementById(\"loteB\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Lotes aprovados: 0"
      }
    ]
  }
]);
