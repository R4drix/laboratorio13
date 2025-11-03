// Ejercicio 9
// Crea una función contarPalabras(texto) que use un Map para contar cuántas veces aparece cada palabra en una cadena

function contarPalabras(texto) {
  const palabras = texto.toLowerCase().split(/\s+/);
  const mapa = new Map();

  for (const p of palabras) {
    mapa.set(p, (mapa.get(p) || 0) + 1);
  }

  return mapa;
}

// Ejemplo:
console.log(contarPalabras("sol luna sol sol estrella luna"));
