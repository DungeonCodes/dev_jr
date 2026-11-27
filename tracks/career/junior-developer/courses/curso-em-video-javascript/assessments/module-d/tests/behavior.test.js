import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "canal inválido tem prioridade",
        "inputs": {
          "canal": 7,
          "estoque": 0
        },
        "expected": [
          [
            "código inválido"
          ]
        ]
      },
      {
        "name": "estoque precisa ser positivo",
        "inputs": {
          "canal": 1,
          "estoque": 0
        },
        "expected": [
          [
            "sem estoque"
          ]
        ]
      },
      {
        "name": "retirada",
        "inputs": {
          "canal": 1,
          "estoque": 1
        },
        "expected": [
          [
            "retirada local"
          ]
        ]
      },
      {
        "name": "entrega",
        "inputs": {
          "canal": 2,
          "estoque": 1
        },
        "expected": [
          [
            "entrega"
          ]
        ]
      }
    ]
  }
]);
