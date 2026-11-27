import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "aplica a taxa a cada item",
        "inputs": {
          "preco": 10,
          "taxa": 2,
          "quantidade": 3
        },
        "expected": [
          [
            36
          ]
        ]
      },
      {
        "name": "lote vazio",
        "inputs": {
          "preco": 3.5,
          "taxa": 1.5,
          "quantidade": 0
        },
        "expected": [
          [
            0
          ]
        ]
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02.js",
    "cases": [
      {
        "name": "há itens fora das caixas completas",
        "inputs": {
          "itens": 14,
          "capacidade": 4
        },
        "expected": [
          [
            2
          ]
        ]
      },
      {
        "name": "divisão exata",
        "inputs": {
          "itens": 12,
          "capacidade": 4
        },
        "expected": [
          [
            0
          ]
        ]
      },
      {
        "name": "todos os itens sobram",
        "inputs": {
          "itens": 2,
          "capacidade": 5
        },
        "expected": [
          [
            2
          ]
        ]
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03.js",
    "cases": [
      {
        "name": "três estados diferentes ao longo da sessão",
        "inputs": {
          "saldo": 4,
          "bonus": 5
        },
        "expected": [
          [
            9
          ],
          [
            10
          ],
          [
            9
          ]
        ]
      },
      {
        "name": "aceita penalidade",
        "inputs": {
          "saldo": 1,
          "bonus": -3
        },
        "expected": [
          [
            -2
          ],
          [
            -1
          ],
          [
            -2
          ]
        ]
      }
    ]
  }
]);
