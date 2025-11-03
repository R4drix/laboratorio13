// Ejercicio 8
// Crea un Map con productos y precios, y calcula el precio total de una lista de compras

const productos = new Map([
  ["pan", 2.5],
  ["leche", 4.0],
  ["queso", 10.5],
  ["huevos", 8.0],
]);

const listaCompras = ["pan", "queso", "leche", "pan"];
let total = 0;

for (const item of listaCompras) {
  total += productos.get(item) || 0;
}

console.log("Total de la compra:", total);
