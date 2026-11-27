import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "aguarda ação do usuário",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Aguardando"
      },
      {
        "name": "responde ao clique",
        "actions": "document.getElementById(\"confirmar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Confirmado"
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02/script.js",
    "html": "exercise-02/index.html",
    "cases": [
      {
        "name": "lê o texto informado",
        "actions": "document.getElementById(\"etiqueta\").value = \"P-04\"; document.getElementById(\"mostrar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Etiqueta: P-04"
      },
      {
        "name": "usa a nova entrada no segundo clique",
        "actions": "document.getElementById(\"etiqueta\").value = \"P-04\"; document.getElementById(\"mostrar\").click(); document.getElementById(\"etiqueta\").value = \"P-05\"; document.getElementById(\"mostrar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Etiqueta: P-05"
      },
      {
        "name": "reage ao envio vazio",
        "actions": "document.getElementById(\"etiqueta\").value = \"\"; document.getElementById(\"mostrar\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Etiqueta: "
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03/script.js",
    "html": "exercise-03/index.html",
    "cases": [
      {
        "name": "soma números em vez de juntar o texto",
        "actions": "document.getElementById(\"loteA\").value = \"12\"; document.getElementById(\"loteB\").value = \"7\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Total: 19"
      },
      {
        "name": "processa zero nos dois campos",
        "actions": "document.getElementById(\"loteA\").value = \"0\"; document.getElementById(\"loteB\").value = \"0\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Total: 0"
      },
      {
        "name": "mantém resultado negativo quando informado",
        "actions": "document.getElementById(\"loteA\").value = \"-5\"; document.getElementById(\"loteB\").value = \"2\"; document.getElementById(\"calcular\").click(); document.getElementById(\"saida\").textContent",
        "expected": "Total: -3"
      }
    ]
  }
]);
