import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "mantém a parte decimal",
        "inputs": {
          "notaDigitada": "8.25"
        },
        "expected": [
          [
            8.25
          ],
          [
            "number"
          ]
        ]
      },
      {
        "name": "converte zero",
        "inputs": {
          "notaDigitada": "0"
        },
        "expected": [
          [
            0
          ],
          [
            "number"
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
        "name": "quantidade positiva",
        "inputs": {
          "quantidade": 14
        },
        "expected": [
          [
            "14"
          ],
          [
            "Estoque: 14"
          ]
        ]
      },
      {
        "name": "quantidade zero",
        "inputs": {
          "quantidade": 0
        },
        "expected": [
          [
            "0"
          ],
          [
            "Estoque: 0"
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
        "name": "formata nome e pontos",
        "inputs": {
          "equipe": "Beta",
          "pontos": 12
        },
        "expected": [
          [
            "BETA marcou 12 ponto(s)"
          ],
          [
            4
          ]
        ]
      },
      {
        "name": "mantém espaço no nome e aceita zero",
        "inputs": {
          "equipe": "Time A",
          "pontos": 0
        },
        "expected": [
          [
            "TIME A marcou 0 ponto(s)"
          ],
          [
            6
          ]
        ]
      }
    ]
  }
]);
