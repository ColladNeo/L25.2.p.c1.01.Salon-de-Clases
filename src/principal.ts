import Cl_Estudiante from "./Cl_Estudiante.js";
import Cl_SalonClase from "./Cl_SalonClase.js";

const estudiante1: Cl_Estudiante = new Cl_Estudiante("Luis", 16, "M");
const estudiante2: Cl_Estudiante = new Cl_Estudiante("Ana", 19, "F");
const estudiante3: Cl_Estudiante = new Cl_Estudiante("José", 20, "M");
const estudiante4: Cl_Estudiante = new Cl_Estudiante("Carmen", 18, "F");
const salonClase: Cl_SalonClase = new Cl_SalonClase();

salonClase.procesarEstudiante(estudiante1);
salonClase.procesarEstudiante(estudiante2);
salonClase.procesarEstudiante(estudiante3);
salonClase.procesarEstudiante(estudiante4);

alert(`Edad Promedio: ${salonClase.promedioEdad()}`);
alert(`Estudiante con Mayor Edad: ${salonClase.estudianteMayorEdad()}`);
alert(`Porcentaje de Chicas Mayores de Edad: ${salonClase.porcentajeChicasMayorEdad()}%`);

console.log(`Edad Promedio: ${salonClase.promedioEdad()}`);
console.log(`Estudiante con Mayor Edad: ${salonClase.estudianteMayorEdad()}`);
console.log(`Porcentaje de Chicas Mayores de Edad: ${salonClase.porcentajeChicasMayorEdad()}%`);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `
        <p>Edad Promedio: ${salonClase.promedioEdad()}</p>
        <p>Estudiante con Mayor Edad: ${salonClase.estudianteMayorEdad()}</p>
        <p>Porcentaje de Chicas Mayores de Edad: ${salonClase.porcentajeChicasMayorEdad()}%</p>
    `;
}
else console.error("No se pudo encontrar el elemento con el id 'salida'.");