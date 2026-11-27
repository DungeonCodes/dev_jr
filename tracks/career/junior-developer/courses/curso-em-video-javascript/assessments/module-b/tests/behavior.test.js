import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "conversão e lote completo",
        "inputs": {
          "quantidadeDigitada": "12",
          "capacidade": 4
        },
        "expected": [
          [
            0
          ],
          [
            "number"
          ],
          [
            "lote completo"
          ]
        ]
      },
      {
        "name": "lote parcial",
        "inputs": {
          "quantidadeDigitada": "13",
          "capacidade": 4
        },
        "expected": [
          [
            1
          ],
          [
            "number"
          ],
          [
            "lote parcial"
          ]
        ]
      },
      {
        "name": "nenhum item",
        "inputs": {
          "quantidadeDigitada": "0",
          "capacidade": 4
        },
        "expected": [
          [
            0
          ],
          [
            "number"
          ],
          [
            "lote completo"
          ]
        ]
      }
    ]
  }
]);
