export default class Cl_Estudiante {
    constructor(nombre, edad, sexo) {
        this._nombre = "";
        this._edad = 0;
        this._sexo = "";
        this.nombre = nombre;
        this.edad = edad;
        this.sexo = sexo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    set edad(edad) {
        this._edad = +edad;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
    get nombre() {
        return this._nombre;
    }
    get edad() {
        return this._edad;
    }
    get sexo() {
        return this._sexo;
    }
}
