import { defineExercises } from '../../../../scripts/exercises.js';

defineExercises(import.meta.url, [
  {
    "id": "EX01",
    "file": "exercise-01.js",
    "starter": "function custo(preco, quantidade) {\n}\n",
    "cases": [
      {
        "name": "retorna custo numérico",
        "call": "custo(2.5, 4)",
        "expected": 10
      },
      {
        "name": "retorna zero para lote vazio",
        "call": "custo(8, 0)",
        "expected": 0
      },
      {
        "name": "retorna preço de uma unidade",
        "call": "custo(12, 1)",
        "expected": 12
      }
    ]
  },
  {
    "id": "EX02",
    "file": "exercise-02.js",
    "starter": "function pontosValidos(pontos) {\n}\n",
    "cases": [
      {
        "name": "limite inferior",
        "call": "pontosValidos(0)",
        "expected": true
      },
      {
        "name": "limite superior",
        "call": "pontosValidos(100)",
        "expected": true
      },
      {
        "name": "fora da faixa",
        "call": "pontosValidos(101)",
        "expected": false
      },
      {
        "name": "texto com aparência numérica",
        "call": "pontosValidos(\"8\")",
        "expected": false
      },
      {
        "name": "valor negativo",
        "call": "pontosValidos(-1)",
        "expected": false
      }
    ]
  },
  {
    "id": "EX03",
    "file": "exercise-03.js",
    "starter": "function custo(preco, quantidade) {\n}\n\nfunction pacoteDuplo(unidadesA, unidadesB, preco) {\n}\n",
    "cases": [
      {
        "name": "dois lotes geram um total",
        "call": "pacoteDuplo(2, 3, 4)",
        "expected": 20
      },
      {
        "name": "primeiro lote vazio",
        "call": "pacoteDuplo(0, 2, 1.5)",
        "expected": 3
      },
      {
        "name": "nenhuma unidade",
        "call": "pacoteDuplo(0, 0, 9)",
        "expected": 0
      }
    ]
  }
]);
