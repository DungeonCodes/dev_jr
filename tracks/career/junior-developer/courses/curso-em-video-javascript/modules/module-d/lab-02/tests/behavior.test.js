import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "meia-noite",
        "actions": "document.getElementById(\"hora\").value = \"0\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Plantão"
      },
      {
        "name": "início da abertura",
        "actions": "document.getElementById(\"hora\").value = \"6\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Abertura"
      },
      {
        "name": "meio-dia",
        "actions": "document.getElementById(\"hora\").value = \"12\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Atendimento"
      },
      {
        "name": "início do fechamento",
        "actions": "document.getElementById(\"hora\").value = \"18\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Fechamento"
      },
      {
        "name": "fim do dia",
        "actions": "document.getElementById(\"hora\").value = \"23\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Fechamento"
      },
      {
        "name": "fora do dia",
        "actions": "document.getElementById(\"hora\").value = \"24\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Hora inválida"
      },
      {
        "name": "abaixo de zero",
        "actions": "document.getElementById(\"hora\").value = \"-1\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Hora inválida"
      },
      {
        "name": "vazio",
        "actions": "document.getElementById(\"hora\").value = \"\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Hora inválida"
      },
      {
        "name": "fração",
        "actions": "document.getElementById(\"hora\").value = \"6.5\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Hora inválida"
      },
      {
        "name": "texto",
        "actions": "document.getElementById(\"hora\").value = \"cedo\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Hora inválida"
      }
    ]
  }
]);
