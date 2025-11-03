function doblarNumeros(numeros) {
  return numeros.map(num => num * 2);
}

const arreglo = [1, 2, 3, 4, 5];
const resultado = doblarNumeros(arreglo);

console.log("Arreglo original:", arreglo);
console.log("Nuevo arreglo:", resultado);
