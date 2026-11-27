import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "estoque baixo",
        "inputs": {
          "quantidade": 2
        },
        "expected": [
          [
            "repor"
          ]
        ]
      },
      {
        "name": "limiar sem aviso",
        "inputs": {
          "quantidade": 3
        },
        "expected": []
      },
      {
        "name": "zero exige reposição",
        "inputs": {
          "quantidade": 0
        },
        "expected": [
          [
            "repor"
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
        "name": "limiar inclusive",
        "inputs": {
          "pontos": 60
        },
        "expected": [
          [
            "classificado"
          ]
        ]
      },
      {
        "name": "logo abaixo do limiar",
        "inputs": {
          "pontos": 59
        },
        "expected": [
          [
            "aguardar"
          ]
        ]
      },
      {
        "name": "acima do limiar",
        "inputs": {
          "pontos": 95
        },
        "expected": [
          [
            "classificado"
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
        "name": "atende às duas condições",
        "inputs": {
          "reserva": true,
          "disponivel": 1
        },
        "expected": [
          [
            "liberado"
          ]
        ]
      },
      {
        "name": "falta reserva",
        "inputs": {
          "reserva": false,
          "disponivel": 4
        },
        "expected": [
          [
            "pendente"
          ]
        ]
      },
      {
        "name": "reserva sem estoque",
        "inputs": {
          "reserva": true,
          "disponivel": 0
        },
        "expected": [
          [
            "pendente"
          ]
        ]
      }
    ]
  }
]);
