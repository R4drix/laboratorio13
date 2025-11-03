// Ejercicio 10
// Crea una función invertirMap(map) que reciba un Map y devuelva uno nuevo donde las claves sean los valores y los valores sean las claves

function invertirMap(map) {
  const nuevo = new Map();
  for (const [clave, valor] of map) {
    nuevo.set(valor, clave);
  }
  return nuevo;
}

// Ejemplo:
const capitales = new Map([
  ["Perú", "Lima"],
  ["Chile", "Santiago"],
]);
console.log(invertirMap(capitales));
