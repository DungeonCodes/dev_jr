import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "nota negativa",
        "inputs": {
          "nota": -1
        },
        "expected": [
          [
            "inválida"
          ]
        ]
      },
      {
        "name": "transição para revisão",
        "inputs": {
          "nota": 5
        },
        "expected": [
          [
            "revisar"
          ]
        ]
      },
      {
        "name": "antes da aprovação",
        "inputs": {
          "nota": 6.9
        },
        "expected": [
          [
            "revisar"
          ]
        ]
      },
      {
        "name": "transição para aprovação",
        "inputs": {
          "nota": 7
        },
        "expected": [
          [
            "prosseguir"
          ]
        ]
      },
      {
        "name": "teto inclusivo",
        "inputs": {
          "nota": 10
        },
        "expected": [
          [
            "prosseguir"
          ]
        ]
      },
      {
        "name": "fora do teto",
        "inputs": {
          "nota": 10.1
        },
        "expected": [
          [
            "inválida"
          ]
        ]
      },
      {
        "name": "nota baixa válida",
        "inputs": {
          "nota": 0
        },
        "expected": [
          [
            "refazer"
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
        "name": "canal 1 sem cair em outro caso",
        "inputs": {
          "canal": 1
        },
        "expected": [
          [
            "balcão"
          ]
        ]
      },
      {
        "name": "canal 2",
        "inputs": {
          "canal": 2
        },
        "expected": [
          [
            "armário"
          ]
        ]
      },
      {
        "name": "canal 3",
        "inputs": {
          "canal": 3
        },
        "expected": [
          [
            "entrega"
          ]
        ]
      },
      {
        "name": "caso padrão",
        "inputs": {
          "canal": 0
        },
        "expected": [
          [
            "código inválido"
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
        "name": "cadastro inativo tem prioridade",
        "inputs": {
          "ativo": false,
          "saldo": 4
        },
        "expected": [
          [
            "cadastro inativo"
          ]
        ]
      },
      {
        "name": "saldo no limite",
        "inputs": {
          "ativo": true,
          "saldo": 1
        },
        "expected": [
          [
            "liberado"
          ]
        ]
      },
      {
        "name": "sem saldo",
        "inputs": {
          "ativo": true,
          "saldo": 0
        },
        "expected": [
          [
            "sem saldo"
          ]
        ]
      }
    ]
  }
]);
