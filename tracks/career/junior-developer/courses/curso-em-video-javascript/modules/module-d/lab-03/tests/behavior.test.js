import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "exemplar do próprio ano",
        "actions": "document.getElementById(\"origem\").value = \"2024\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "0 ano(s) · recente"
      },
      {
        "name": "logo antes da faixa histórica",
        "actions": "document.getElementById(\"origem\").value = \"2020\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "4 ano(s) · recente"
      },
      {
        "name": "início da faixa histórica",
        "actions": "document.getElementById(\"origem\").value = \"2019\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "5 ano(s) · histórico"
      },
      {
        "name": "origem futura",
        "actions": "document.getElementById(\"origem\").value = \"2025\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Ano inválido"
      },
      {
        "name": "ano fracionário",
        "actions": "document.getElementById(\"origem\").value = \"2020.5\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Ano inválido"
      },
      {
        "name": "campo vazio",
        "actions": "document.getElementById(\"origem\").value = \"\"; document.getElementById(\"referencia\").value = \"2024\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Ano inválido"
      },
      {
        "name": "referência não numérica",
        "actions": "document.getElementById(\"origem\").value = \"2019\"; document.getElementById(\"referencia\").value = \"agora\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Ano inválido"
      }
    ]
  }
]);
