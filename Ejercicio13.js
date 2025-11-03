// Ejercicio 13
// Crea una función combinarCatalogos(tiendaA, tiendaB) que combine ambos catálogos manteniendo el precio más bajo

function combinarCatalogos(tiendaA, tiendaB) {
  const combinado = { ...tiendaA };

  for (const producto in tiendaB) {
    if (combinado.hasOwnProperty(producto)) {
      combinado[producto] = Math.min(combinado[producto], tiendaB[producto]);
    } else {
      combinado[producto] = tiendaB[producto];
    }
  }

  for (const p in combinado) {
    combinado[p] = parseFloat(combinado[p].toFixed(2));
  }

  return combinado;
}

// Ejemplo:
const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };
console.log(combinarCatalogos(tiendaA, tiendaB));
