import Cl_Estudiante from "./Cl_Estudiante.js";

export default class Cl_SalonClase {
    private acEdad: number;
    private cntEstudiantes: number;
    private mayEdad: number;
    private auxEstudianteMayorEdad: string;
    private cntChicasMayorEdad: number;
    private cntChicas: number;

    constructor(){
        this.acEdad = 0;
        this.cntEstudiantes = 0;
        this.mayEdad = 0;
        this.auxEstudianteMayorEdad = "";
        this.cntChicasMayorEdad = 0;
        this.cntChicas = 0;
    }
    procesarEstudiante(e: Cl_Estudiante): void {
        // Acumular edad
        this.acEdad += e.edad;
        //Contar estudiantes
        this.cntEstudiantes++;
        //Mayor edad
        if (e.edad > this.mayEdad){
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
    promedioEdad(): number {
        return this.acEdad / this.cntEstudiantes;
    }
    estudianteMayorEdad(): string {
        return this.auxEstudianteMayorEdad
    }
    porcentajeChicasMayorEdad(): number {
        return this.cntChicasMayorEdad*100 / this.cntChicas;
    }    
}