function filtrarYTransformar(arr) {
  const positivos = arr.filter(num => num >= 0);
  const cuadrados = positivos.map(num => num ** 2);
  const sumaTotal = cuadrados.reduce((acum, num) => acum + num, 0);
  return sumaTotal;
}

const resultado = filtrarYTransformar([2, -3, 4, -1, 5]);
console.log(resultado); 