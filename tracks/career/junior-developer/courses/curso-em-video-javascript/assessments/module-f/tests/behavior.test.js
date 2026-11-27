import { defineExercises } from '../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "starter": "function temQuorum(presencas, minimo) {\n}\n",
    "cases": [
      {
        "name": "atinge mínimo exato",
        "call": "temQuorum([false, true, true], 2)",
        "expected": true
      },
      {
        "name": "abaixo do mínimo",
        "call": "temQuorum([false, true], 2)",
        "expected": false
      },
      {
        "name": "lista vazia atende mínimo zero",
        "call": "temQuorum([], 0)",
        "expected": true
      },
      {
        "name": "lista vazia com mínimo positivo",
        "call": "temQuorum([], 1)",
        "expected": false
      }
    ]
  }
]);
