import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "entrada habitual",
        "inputs": {
          "codigo": "A1",
          "nota": 9.5,
          "ativo": true
        },
        "expected": [
          [
            "string"
          ],
          [
            "number"
          ],
          [
            "boolean"
          ]
        ]
      },
      {
        "name": "valores trocados preservam seus tipos reais",
        "inputs": {
          "codigo": 10,
          "nota": "9.5",
          "ativo": false
        },
        "expected": [
          [
            "number"
          ],
          [
            "string"
          ],
          [
            "boolean"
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
        "name": "registra a nova contagem",
        "inputs": {
          "codigo": "P1",
          "inicial": 4,
          "contado": 8
        },
        "expected": [
          [
            4
          ],
          [
            8
          ],
          [
            "P1"
          ]
        ]
      },
      {
        "name": "registra contagem zero",
        "inputs": {
          "codigo": "P2",
          "inicial": 3,
          "contado": 0
        },
        "expected": [
          [
            3
          ],
          [
            0
          ],
          [
            "P2"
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
        "name": "atribuição de texto",
        "inputs": {
          "fornecedor": "Lote A"
        },
        "expected": [
          [
            "undefined"
          ],
          [
            "string"
          ],
          [
            "Lote A"
          ]
        ]
      },
      {
        "name": "atribuição de código numérico",
        "inputs": {
          "fornecedor": 0
        },
        "expected": [
          [
            "undefined"
          ],
          [
            "number"
          ],
          [
            0
          ]
        ]
      }
    ]
  }
]);
