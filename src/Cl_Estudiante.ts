export default class Cl_Estudiante{
    private _nombre: string = "";
    private _edad: number = 0;
    private _sexo: string = "";

    constructor(nombre: string, edad: number, sexo: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.sexo = sexo;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    set edad(edad: number){
        this._edad = +edad;
    }
    set sexo(sexo: string){
        this._sexo = sexo;
    }    
    get nombre(): string {
        return this._nombre;
    }
    get edad(): number {
        return this._edad;
    }
    get sexo(): string {
        return this._sexo;
    }
}