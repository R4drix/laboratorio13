// Ejercicio 14
// Crea una función gestionarEmpleados(empleados) que agrupe por área y calcule el promedio salarial

function gestionarEmpleados(empleados) {
  const resultado = {};

  for (const emp of empleados) {
    if (!resultado[emp.area]) {
      resultado[emp.area] = { empleados: [], salarios: [] };
    }
    resultado[emp.area].empleados.push(emp.nombre);
    resultado[emp.area].salarios.push(emp.salario);
  }

  for (const area in resultado) {
    const salarios = resultado[area].salarios;
    const promedio = salarios.reduce((a, b) => a + b, 0) / salarios.length;
    resultado[area] = {
      empleados: resultado[area].empleados,
      promedio: promedio,
    };
  }

  return resultado;
}

// Ejemplo:
const listaEmpleados = [
  { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
  { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
  { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
  { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 },
];

console.log(gestionarEmpleados(listaEmpleados));
