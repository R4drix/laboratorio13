// Ejercicio 12
// Crea una función contarLetras(texto) que cuente cuántas veces aparece cada letra (sin distinguir mayúsculas/minúsculas)

function contarLetras(texto) {
  const resultado = {};
  for (const letra of texto.toLowerCase()) {
    if (/[a-záéíóúüñ]/i.test(letra)) {
      resultado[letra] = (resultado[letra] || 0) + 1;
    }
  }
  return resultado;
}

// Ejemplo:
console.log(contarLetras("banana"));
