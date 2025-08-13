export default class Cl_SalonClase {
    constructor() {
        this.acEdad = 0;
        this.cntEstudiantes = 0;
        this.mayEdad = 0;
        this.auxEstudianteMayorEdad = "";
        this.cntChicasMayorEdad = 0;
        this.cntChicas = 0;
    }
    procesarEstudiante(e) {
        // Acumular edad
        this.acEdad += e.edad;
        //Contar estudiantes
        this.cntEstudiantes++;
        //Mayor edad
        if (e.edad > this.mayEdad) {
            this.mayEdad = e.edad;
            this.auxEstudianteMayorEdad = e.nombre;
        }
        //Contar chicas mayores de edad
        if (e.sexo === "F" && e.edad >= 18) {
            this.cntChicasMayorEdad++;
        }
        //Contar chicas
        if (e.sexo === "F") {
            this.cntChicas++;
        }
    }
    promedioEdad() {
        return this.acEdad / this.cntEstudiantes;
    }
    estudianteMayorEdad() {
        return this.auxEstudianteMayorEdad;
    }
    porcentajeChicasMayorEdad() {
        return this.cntChicasMayorEdad * 100 / this.cntChicas;
    }
}
