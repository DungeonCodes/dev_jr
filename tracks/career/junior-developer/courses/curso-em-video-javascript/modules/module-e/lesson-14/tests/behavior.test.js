import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "decresce até 1",
        "inputs": {
          "inicio": 4
        },
        "expected": [
          [
            4
          ],
          [
            3
          ],
          [
            2
          ],
          [
            1
          ]
        ]
      },
      {
        "name": "partida em 1",
        "inputs": {
          "inicio": 1
        },
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "name": "zero não inicia",
        "inputs": {
          "inicio": 0
        },
        "expected": []
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02.js",
    "cases": [
      {
        "name": "limite par aparece",
        "inputs": {
          "limite": 6
        },
        "expected": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ]
      },
      {
        "name": "limite ímpar não aparece",
        "inputs": {
          "limite": 5
        },
        "expected": [
          [
            2
          ],
          [
            4
          ]
        ]
      },
      {
        "name": "nenhum par positivo",
        "inputs": {
          "limite": 1
        },
        "expected": []
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03.js",
    "cases": [
      {
        "name": "tabuada curta",
        "inputs": {
          "base": 3,
          "quantidade": 3
        },
        "expected": [
          [
            "3 x 1 = 3"
          ],
          [
            "3 x 2 = 6"
          ],
          [
            "3 x 3 = 9"
          ]
        ]
      },
      {
        "name": "base zero",
        "inputs": {
          "base": 0,
          "quantidade": 1
        },
        "expected": [
          [
            "0 x 1 = 0"
          ]
        ]
      },
      {
        "name": "zero linhas",
        "inputs": {
          "base": 9,
          "quantidade": 0
        },
        "expected": []
      }
    ]
  }
]);
