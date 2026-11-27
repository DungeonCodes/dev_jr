import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "cases": [
      {
        "name": "mostra uma única mensagem",
        "inputs": {},
        "expected": [
          [
            "Laboratório aberto"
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
        "name": "preserva a ordem e o tipo de cada valor",
        "inputs": {},
        "expected": [
          [
            7
          ],
          [
            "7"
          ]
        ]
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03/script.js",
    "html": "exercise-03/index.html",
    "cases": [
      {
        "name": "emite os dois avisos na ordem",
        "actions": "",
        "dialogs": [
          "Modo treino",
          "Console pronto"
        ]
      }
    ]
  }
]);
