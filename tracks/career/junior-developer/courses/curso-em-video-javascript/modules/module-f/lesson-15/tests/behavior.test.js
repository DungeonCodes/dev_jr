import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "altera e acrescenta códigos em ordem",
        "inputs": {
          "primeiro": "X",
          "segundo": "Y",
          "novo": "Z",
          "extra": "W"
        },
        "expected": [
          [
            "X"
          ],
          [
            "Z"
          ],
          [
            3
          ],
          [
            [
              "X",
              "Z",
              "W"
            ]
          ]
        ]
      },
      {
        "name": "entradas repetidas ocupam posições diferentes",
        "inputs": {
          "primeiro": "A",
          "segundo": "B",
          "novo": "A",
          "extra": "A"
        },
        "expected": [
          [
            "A"
          ],
          [
            "A"
          ],
          [
            3
          ],
          [
            [
              "A",
              "A",
              "A"
            ]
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
        "name": "encontra no índice zero",
        "inputs": {
          "codigos": [
            "A",
            "B"
          ],
          "alvo": "A"
        },
        "expected": [
          [
            0
          ]
        ]
      },
      {
        "name": "encontra a primeira entre duplicatas",
        "inputs": {
          "codigos": [
            "X",
            "A",
            "A"
          ],
          "alvo": "A"
        },
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "name": "não encontra em lista vazia",
        "inputs": {
          "codigos": [],
          "alvo": "A"
        },
        "expected": [
          [
            -1
          ]
        ]
      },
      {
        "name": "não encontra em lista preenchida",
        "inputs": {
          "codigos": [
            "X"
          ],
          "alvo": "A"
        },
        "expected": [
          [
            -1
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
        "name": "ordena antes de percorrer",
        "inputs": {
          "letras": [
            "D",
            "A",
            "C"
          ]
        },
        "expected": [
          [
            "A"
          ],
          [
            "C"
          ],
          [
            "D"
          ]
        ]
      },
      {
        "name": "preserva duplicatas",
        "inputs": {
          "letras": [
            "B",
            "B",
            "A"
          ]
        },
        "expected": [
          [
            "A"
          ],
          [
            "B"
          ],
          [
            "B"
          ]
        ]
      },
      {
        "name": "sem saída quando vazio",
        "inputs": {
          "letras": []
        },
        "expected": []
      }
    ]
  }
]);
