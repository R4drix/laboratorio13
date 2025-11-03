function reordenarPalabras(oracion) {
  const palabras = oracion.split(" ");

  const mayusculas = palabras.map(palabra => palabra.toUpperCase());

  const ordenadas = mayusculas.sort();

  return ordenadas;
}

const resultado = reordenarPalabras("sol luna estrella planeta");
console.log(resultado); 
