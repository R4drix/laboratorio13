// Ejercicio 7
// Crea una función tieneDuplicados(arr) que use un Set para determinar si un arreglo contiene elementos repetidos

function tieneDuplicados(arr) {
  return new Set(arr).size !== arr.length;
}

// Ejemplo:
console.log(tieneDuplicados([1, 2, 3, 2])); // true
console.log(tieneDuplicados(["a", "b", "c"])); // false
