import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "mesma representação, tipos diferentes",
        "inputs": {
          "recebido": "12",
          "esperado": 12
        },
        "expected": [
          [
            true
          ],
          [
            false
          ]
        ]
      },
      {
        "name": "igualdade do mesmo tipo",
        "inputs": {
          "recebido": 0,
          "esperado": 0
        },
        "expected": [
          [
            true
          ],
          [
            true
          ]
        ]
      },
      {
        "name": "valores diferentes",
        "inputs": {
          "recebido": "A",
          "esperado": "B"
        },
        "expected": [
          [
            false
          ],
          [
            false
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
        "name": "libera item ativo com estoque",
        "inputs": {
          "estoque": 1,
          "ativo": true,
          "bloqueado": false
        },
        "expected": [
          [
            true
          ]
        ]
      },
      {
        "name": "recusa estoque zero",
        "inputs": {
          "estoque": 0,
          "ativo": true,
          "bloqueado": false
        },
        "expected": [
          [
            false
          ]
        ]
      },
      {
        "name": "recusa bloqueio mesmo com estoque",
        "inputs": {
          "estoque": 7,
          "ativo": true,
          "bloqueado": true
        },
        "expected": [
          [
            false
          ]
        ]
      },
      {
        "name": "recusa item inativo",
        "inputs": {
          "estoque": 7,
          "ativo": false,
          "bloqueado": false
        },
        "expected": [
          [
            false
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
        "name": "aprovação no limiar",
        "inputs": {
          "nota": 7,
          "recuperacao": false
        },
        "expected": [
          [
            "segue"
          ]
        ]
      },
      {
        "name": "recuperação aprovada",
        "inputs": {
          "nota": 5,
          "recuperacao": true
        },
        "expected": [
          [
            "segue"
          ]
        ]
      },
      {
        "name": "abaixo do limiar sem recuperação",
        "inputs": {
          "nota": 6.9,
          "recuperacao": false
        },
        "expected": [
          [
            "revisar"
          ]
        ]
      }
    ]
  }
]);
