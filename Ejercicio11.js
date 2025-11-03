// Ejercicio 11
// Crea un objeto auto con propiedades marca, modelo, año, y un método detalles() que muestre sus datos

const auto = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2022,
  detalles() {
    return `Auto: ${this.marca} ${this.modelo} (${this.año})`;
  },
};

console.log(auto.detalles());
