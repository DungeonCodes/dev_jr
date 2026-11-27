import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "limite comum",
        "inputs": {
          "limite": 4
        },
        "expected": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ]
        ]
      },
      {
        "name": "uma execução",
        "inputs": {
          "limite": 1
        },
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "name": "sem execução",
        "inputs": {
          "limite": 0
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
        "name": "deve executar mesmo com meta zero",
        "inputs": {
          "meta": 0
        },
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "name": "meta um",
        "inputs": {
          "meta": 1
        },
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "name": "meta três",
        "inputs": {
          "meta": 3
        },
        "expected": [
          [
            1
          ],
          [
            2
          ],
          [
            3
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
        "name": "soma várias fichas",
        "inputs": {
          "quantidade": 5
        },
        "expected": [
          [
            15
          ]
        ]
      },
      {
        "name": "nenhuma ficha",
        "inputs": {
          "quantidade": 0
        },
        "expected": [
          [
            0
          ]
        ]
      },
      {
        "name": "uma ficha",
        "inputs": {
          "quantidade": 1
        },
        "expected": [
          [
            1
          ]
        ]
      }
    ]
  }
]);
