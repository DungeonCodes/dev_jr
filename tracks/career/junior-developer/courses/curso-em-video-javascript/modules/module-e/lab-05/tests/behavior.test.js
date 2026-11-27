import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "crescente com chegada exata",
        "actions": "document.getElementById(\"inicio\").value = \"-2\"; document.getElementById(\"fim\").value = \"4\"; document.getElementById(\"passo\").value = \"3\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "-2 → 1 → 4"
      },
      {
        "name": "decrescente sem ultrapassar o fim",
        "actions": "document.getElementById(\"inicio\").value = \"8\"; document.getElementById(\"fim\").value = \"0\"; document.getElementById(\"passo\").value = \"3\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "8 → 5 → 2"
      },
      {
        "name": "extremos iguais mostram uma vez",
        "actions": "document.getElementById(\"inicio\").value = \"3\"; document.getElementById(\"fim\").value = \"3\"; document.getElementById(\"passo\").value = \"2\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "3"
      },
      {
        "name": "passo zero",
        "actions": "document.getElementById(\"inicio\").value = \"1\"; document.getElementById(\"fim\").value = \"9\"; document.getElementById(\"passo\").value = \"0\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "passo negativo",
        "actions": "document.getElementById(\"inicio\").value = \"1\"; document.getElementById(\"fim\").value = \"9\"; document.getElementById(\"passo\").value = \"-1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "fim fora da faixa",
        "actions": "document.getElementById(\"inicio\").value = \"1\"; document.getElementById(\"fim\").value = \"21\"; document.getElementById(\"passo\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      },
      {
        "name": "início vazio",
        "actions": "document.getElementById(\"inicio\").value = \"\"; document.getElementById(\"fim\").value = \"9\"; document.getElementById(\"passo\").value = \"1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Entrada inválida"
      }
    ]
  }
]);
