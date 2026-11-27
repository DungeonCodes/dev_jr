import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "lista os múltiplos e soma",
        "inputs": {
          "limite": 10
        },
        "expected": [
          [
            3
          ],
          [
            6
          ],
          [
            9
          ],
          [
            18
          ]
        ]
      },
      {
        "name": "inclui o limite quando é múltiplo",
        "inputs": {
          "limite": 6
        },
        "expected": [
          [
            3
          ],
          [
            6
          ],
          [
            9
          ]
        ]
      },
      {
        "name": "nenhum múltiplo produz total zero",
        "inputs": {
          "limite": 2
        },
        "expected": [
          [
            0
          ]
        ]
      },
      {
        "name": "limite zero",
        "inputs": {
          "limite": 0
        },
        "expected": [
          [
            0
          ]
        ]
      }
    ]
  }
]);
