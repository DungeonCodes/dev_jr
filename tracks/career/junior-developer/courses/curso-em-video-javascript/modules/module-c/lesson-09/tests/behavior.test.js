import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01/script.js",
    "html": "exercise-01/index.html",
    "cases": [
      {
        "name": "atualiza somente o alvo",
        "actions": "[document.getElementById(\"saida\").textContent, document.getElementById(\"legenda\").textContent]",
        "expected": [
          "Sala disponível",
          "Horário local"
        ]
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02/script.js",
    "html": "exercise-02/index.html",
    "cases": [
      {
        "name": "transfere o conteúdo para a saída",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Peça: X17"
      },
      {
        "name": "lê uma referência diferente quando ela muda no HTML",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Peça: Z28",
        "setup": "document.getElementById(\"referencia\").textContent = \"Z28\""
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03/script.js",
    "html": "exercise-03/index.html",
    "cases": [
      {
        "name": "mostra o aviso",
        "actions": "document.getElementById(\"saida\").textContent",
        "expected": "Revisar lote"
      },
      {
        "name": "aplica a cor diretamente no elemento",
        "actions": "document.getElementById(\"saida\").style.color",
        "expected": "purple"
      },
      {
        "name": "bloqueia o botão de arquivamento",
        "actions": "document.getElementById(\"arquivar\").disabled",
        "expected": true
      }
    ]
  }
]);
