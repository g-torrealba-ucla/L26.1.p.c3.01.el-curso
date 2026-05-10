export default class Cl_vAlumnoPlain {
    inNombre;
    btCancelar;
    btAceptar;
    vista;
    inCedula;
    inNota1;
    inNota2;
    inNota3;
    constructor() {
        this.vista = document.getElementById("alumno");
        this.inNombre = document.getElementById("alumno_inNombre");
        this.inCedula = document.getElementById("alumno_inCedula");
        this.inNota1 = document.getElementById("alumno_inNota1");
        this.inNota2 = document.getElementById("alumno_inNota2");
        this.inNota3 = document.getElementById("alumno_inNota3");
        this.btCancelar = document.getElementById("alumno_btCancelar");
        this.btAceptar = document.getElementById("alumno_btAceptar");
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get cedula() {
        return this.inCedula ? +this.inCedula.value : 0;
    }
    get nota1() {
        return this.inNota1 ? +this.inNota1.value : 0;
    }
    get nota2() {
        return this.inNota2 ? +this.inNota2.value : 0;
    }
    get nota3() {
        return this.inNota3 ? +this.inNota3.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vAlumno.js.map